begin;

alter table public.studio_tasks
  add column kind text not null default 'task' check (kind in ('task', 'client_request'));

create function public.studio_create_client_request(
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
  request_id uuid;
begin
  request_id := public.studio_create_task(
    target_project, task_name, task_note, task_due_date, task_priority,
    task_status, child_names, capture_id
  );
  update public.studio_tasks set kind = 'client_request' where id = request_id;
  return request_id;
end $$;

revoke all on function public.studio_create_client_request(uuid, text, text, date, text, text, text[], uuid)
from public, anon, authenticated;
grant execute on function public.studio_create_client_request(uuid, text, text, date, text, text, text[], uuid)
to service_role;

commit;
