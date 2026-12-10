begin;

alter table public.studio_settings
  add column telegram_pair_hash text,
  add column telegram_pair_until timestamptz,
  add column telegram_bot_id text,
  add column telegram_owner_chat text;

create table public.studio_flow_nodes (
  project_id uuid not null references public.studio_projects(id) on delete cascade,
  id text not null,
  parent_id text,
  priority text not null default 'medium' check (priority in ('low','medium','high')),
  created_at timestamptz not null default now(),
  primary key (project_id,id),
  foreign key (project_id,parent_id) references public.studio_flow_nodes(project_id,id)
    on delete set null (parent_id)
);
alter table public.studio_flow_nodes enable row level security;
revoke all on public.studio_flow_nodes from public, anon, authenticated;
grant select,insert,update,delete on public.studio_flow_nodes to service_role;
grant delete on public.studio_tasks to service_role;

-- Node identity follows the source record. This also covers tasks created by Telegram.
create function public.studio_sync_node() returns trigger
language plpgsql set search_path = '' as $$
declare row_data jsonb; node_id text;
begin
  if tg_op in ('DELETE','UPDATE') then
    row_data := to_jsonb(old);
    if tg_op = 'UPDATE' and new.project_id = old.project_id then return null; end if;
    delete from public.studio_flow_nodes
      where project_id=old.project_id and id=tg_argv[0] || ':' || (row_data->>tg_argv[1]);
  end if;
  if tg_op <> 'DELETE' then
    row_data := to_jsonb(new);
    node_id := tg_argv[0] || ':' || (row_data->>tg_argv[1]);
    insert into public.studio_flow_nodes(project_id,id,parent_id)
      values(new.project_id,node_id,'task:' || (row_data->>'parent_id'));
  end if;
  return null;
end $$;
revoke all on function public.studio_sync_node() from public,anon,authenticated;

do $$
declare src record;
begin
  for src in select * from (values
    ('studio_tasks','task','id'),('studio_entries','entry','id'),
    ('studio_transactions','transaction','id'),('studio_invoice_links','invoice','invoice_id')
  ) as sources(tbl,kind,col) loop
    execute format('create trigger studio_sync_node after insert or delete or update of project_id on public.%I for each row execute function public.studio_sync_node(%L,%L)',src.tbl,src.kind,src.col);
    execute format('insert into public.studio_flow_nodes(project_id,id) select project_id,%L || %I::text from public.%I',src.kind || ':',src.col,src.tbl);
  end loop;
end $$;
update public.studio_flow_nodes n set parent_id='task:' || t.parent_id::text
  from public.studio_tasks t where t.parent_id is not null and n.id='task:' || t.id::text;

create function public.studio_connect_node(target_project uuid,node_id text,parent_node text,node_priority text)
returns void language plpgsql set search_path = '' as $$
begin
  perform 1 from public.studio_projects where id=target_project for update;
  if exists (
    with recursive ancestors(id,parent_id) as (
      select n.id,n.parent_id from public.studio_flow_nodes n where n.project_id=target_project and n.id=parent_node
      union
      select n.id,n.parent_id from public.studio_flow_nodes n join ancestors a on n.id=a.parent_id where n.project_id=target_project
    ) select 1 from ancestors where id=node_id
  ) then raise exception 'studio_flow_cycle'; end if;
  update public.studio_flow_nodes set parent_id=parent_node,priority=node_priority
    where project_id=target_project and id=node_id;
  if not found then raise exception 'studio_flow_missing'; end if;
  if node_id like 'task:%' then
    update public.studio_tasks set priority=node_priority where project_id=target_project and id=substr(node_id,6)::uuid;
  end if;
end $$;

-- Remove related rows atomically. Invoice documents belong to the separate archive.
create function public.studio_add_node(target_project uuid,parent_node text,node_kind text,node_name text,node_priority text,node_date date)
returns uuid language plpgsql set search_path = '' as $$
declare new_id uuid; prefix text;
begin
  perform 1 from public.studio_projects where id=target_project and status<>'Archived' for update;
  if not found then raise exception 'studio_task_project_unavailable'; end if;
  if node_kind in ('task','client_request') then
    prefix := 'task:';
    new_id := public.studio_create_task(target_project,node_name,'',node_date,node_priority,
      case when node_kind='client_request' then 'waiting' else 'open' end,'{}',null);
    update public.studio_tasks set kind=node_kind where id=new_id;
  elsif node_kind in ('milestone','note') then
    prefix := 'entry:';
    insert into public.studio_entries(project_id,kind,title,date) values(target_project,node_kind,node_name,node_date) returning id into new_id;
  else raise exception 'unsupported node type'; end if;
  perform public.studio_connect_node(target_project,prefix || new_id::text,parent_node,node_priority);
  return new_id;
end $$;
revoke all on function public.studio_add_node(uuid,text,text,text,text,date) from public,anon,authenticated;
grant execute on function public.studio_add_node(uuid,text,text,text,text,date) to service_role;

create function public.studio_entry_to_task(target_project uuid,entry_id uuid) returns public.studio_tasks
language plpgsql set search_path = '' as $$
declare entry public.studio_entries; node public.studio_flow_nodes; task public.studio_tasks; task_id uuid;
begin
  perform 1 from public.studio_projects where id=target_project for update;
  select * into entry from public.studio_entries where id=entry_id and project_id=target_project and kind in ('note','milestone') for update;
  if not found then raise exception 'studio_flow_missing'; end if;
  if length(entry.body)>8000 then raise exception 'studio_note_too_long'; end if;
  select * into strict node from public.studio_flow_nodes where project_id=target_project and id='entry:' || entry_id::text;
  task_id := public.studio_create_task(target_project,entry.title,entry.body,entry.date,node.priority,'open','{}',null);
  update public.studio_flow_nodes set parent_id=node.parent_id where project_id=target_project and id='task:' || task_id::text;
  update public.studio_flow_nodes set parent_id='task:' || task_id::text where project_id=target_project and parent_id=node.id;
  delete from public.studio_entries where id=entry_id;
  select * into task from public.studio_tasks where id=task_id;
  return task;
end $$;
revoke all on function public.studio_entry_to_task(uuid,uuid) from public,anon,authenticated;
grant execute on function public.studio_entry_to_task(uuid,uuid) to service_role;

create function public.studio_remove_project(target_project uuid) returns text[]
language plpgsql set search_path = '' as $$
declare paths text[];
begin
  perform 1 from public.studio_projects where id=target_project for update;
  with removed as (delete from public.studio_entries where project_id=target_project returning asset_path)
    select array_agg(asset_path) filter(where asset_path is not null) into paths from removed;
  delete from public.studio_tasks where project_id=target_project;
  delete from public.studio_transactions where project_id=target_project;
  delete from public.studio_invoice_links where project_id=target_project;
  delete from public.studio_projects where id=target_project;
  return coalesce(paths,'{}');
end $$;
create function public.studio_remove_client(target_client uuid) returns text[]
language plpgsql set search_path = '' as $$
declare project uuid; paths text[] := '{}';
begin
  perform 1 from public.studio_clients where id=target_client for update;
  for project in select id from public.studio_projects where client_id=target_client order by id for update loop
    paths := paths || public.studio_remove_project(project);
  end loop;
  delete from public.studio_clients where id=target_client;
  return paths;
end $$;
alter table public.studio_tasks drop constraint studio_tasks_parent_id_project_id_fkey,
  add foreign key (parent_id,project_id) references public.studio_tasks(id,project_id) on delete cascade;
create trigger studio_task_delete_audit after delete on public.studio_tasks
for each row execute function public.studio_audit_change();
revoke all on function public.studio_connect_node(uuid,text,text,text),public.studio_remove_client(uuid),public.studio_remove_project(uuid) from public, anon, authenticated;
grant execute on function public.studio_connect_node(uuid,text,text,text),public.studio_remove_client(uuid),public.studio_remove_project(uuid) to service_role;
commit;
