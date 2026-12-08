begin;
create function public.studio_capture_note(capture_id uuid, target_project uuid) returns uuid
language plpgsql set search_path = '' as $$
declare note_body text;
declare note_id uuid;
begin
  update public.studio_inbox set processed_at = now()
  where id = capture_id and processed_at is null returning body into note_body;
  if note_body is null then return null; end if;
  insert into public.studio_entries(project_id, kind, title, body)
  values (target_project, 'note', left(note_body, 160), note_body) returning id into note_id;
  return note_id;
end $$;
revoke all on function public.studio_capture_note(uuid, uuid) from public, anon, authenticated;
grant execute on function public.studio_capture_note(uuid, uuid) to service_role;
commit;
