begin;

create table public.studio_tasks (
  id uuid primary key default gen_random_uuid(),
  project_id uuid not null references public.studio_projects(id),
  parent_id uuid,
  position integer not null default 0 check (position >= 0),
  name text not null check (length(btrim(name)) between 1 and 240),
  note text not null default '' check (length(note) <= 8000),
  due_date date,
  priority text not null default 'medium' check (priority in ('low','medium','high')),
  status text not null default 'open' check (status in ('open','waiting','completed')),
  created_at timestamptz not null default now(),
  unique (id, project_id),
  foreign key (parent_id, project_id) references public.studio_tasks(id, project_id),
  check (parent_id is null or parent_id <> id)
);

create index studio_tasks_project_idx on public.studio_tasks(project_id, created_at desc, id);
create index studio_tasks_parent_idx on public.studio_tasks(parent_id) where parent_id is not null;

alter table public.studio_tasks enable row level security;
revoke all on public.studio_tasks from public, anon, authenticated;
grant select, insert, update on public.studio_tasks to service_role;

create trigger studio_task_insert_audit after insert on public.studio_tasks
for each row execute function public.studio_audit_change();
create trigger studio_task_update_audit after update on public.studio_tasks
for each row when (old.* is distinct from new.*) execute function public.studio_audit_change();

create function public.studio_create_task(
  target_project uuid,
  task_name text,
  task_note text,
  task_due_date date,
  task_priority text,
  task_status text,
  child_names text[],
  capture_id uuid
) returns uuid
language plpgsql set search_path = '' as $$
declare
  task_id uuid;
  capture_body text;
begin
  perform 1 from public.studio_projects
  where id = target_project and status <> 'Archived' for share;
  if not found then
    raise exception 'studio_task_project_unavailable';
  end if;

  if cardinality(child_names) > 30 then
    raise exception 'studio_task_subtask_limit';
  end if;

  if capture_id is not null then
    update public.studio_inbox set processed_at = now()
    where id = capture_id and processed_at is null returning body into capture_body;
    if not found then
      raise exception 'studio_task_capture_processed';
    end if;
  end if;

  insert into public.studio_tasks(project_id, name, note, due_date, priority, status)
  values (target_project, task_name, coalesce(capture_body, task_note), task_due_date, task_priority, task_status)
  returning id into task_id;

  insert into public.studio_tasks(project_id, parent_id, position, name)
  select target_project, task_id, child.ordinality, child.name
  from unnest(child_names) with ordinality as child(name, ordinality);

  return task_id;
end $$;

revoke all on function public.studio_create_task(uuid, text, text, date, text, text, text[], uuid)
from public, anon, authenticated;
grant execute on function public.studio_create_task(uuid, text, text, date, text, text, text[], uuid)
to service_role;

commit;
