begin;

create function public.studio_add_described_node(
  target_project uuid, parent_node text, node_kind text, node_name text,
  node_priority text, node_date date, node_description text
) returns uuid
language plpgsql set search_path = '' as $$
declare new_id uuid;
begin
  new_id := public.studio_add_node(
    target_project, parent_node, node_kind, node_name, node_priority, node_date
  );
  if node_kind in ('task', 'client_request') then
    update public.studio_tasks set note = coalesce(node_description, '') where id = new_id;
  else
    update public.studio_entries set body = coalesce(node_description, '') where id = new_id;
  end if;
  return new_id;
end $$;

revoke all on function public.studio_add_described_node(uuid,text,text,text,text,date,text)
  from public, anon, authenticated;
grant execute on function public.studio_add_described_node(uuid,text,text,text,text,date,text)
  to service_role;

commit;
