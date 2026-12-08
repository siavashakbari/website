begin;

create table public.studio_clients (
  id uuid primary key default gen_random_uuid(),
  name text not null check (length(trim(name)) between 1 and 160),
  email text not null default '',
  notes text not null default '',
  created_at timestamptz not null default now()
);

create table public.studio_templates (
  id uuid primary key default gen_random_uuid(),
  name text not null unique,
  workflow text not null,
  created_at timestamptz not null default now()
);
insert into public.studio_templates (name, workflow) values
  ('Brand / Visual Identity','Brief → Research → Moodboard → Concepts → Presentation → Revisions → Delivery'),
  ('Graphic Design','Brief → Research → Design → Review → Final files'),
  ('Art Direction / Campaign','Strategy → Concept → Visual system → Production → Rollout'),
  ('Photography','Brief → Shot list → Preparation → Shoot → Selection → Retouching → Delivery'),
  ('Video & Motion','Brief → Concept → Pre-production → Filming → Editing → Review → Delivery'),
  ('Content Production / Retainer','Monthly plan → Research → Production → Approval → Delivery'),
  ('Event Production','Event identity → Announcement → Sponsor assets → Production → Delivery'),
  ('Website / SEO','Audit → Strategy → Implementation → QA → Launch'),
  ('Personal / Internal','Goal → Research → Plan → Execution → Review');

create table public.studio_projects (
  id uuid primary key default gen_random_uuid(),
  name text not null check (length(trim(name)) between 1 and 160),
  client_id uuid not null references public.studio_clients(id),
  project_type text not null,
  brief text not null default '',
  scope text not null default '',
  deliverables text not null default '',
  next_action text not null default '',
  status text not null check (status in ('Planned','In progress','Waiting on client','In review','Delivered','On hold','Archived')),
  priority text not null check (priority in ('low','medium','high')),
  start_date date not null,
  deadline date check (deadline >= start_date),
  expected_payment_date date,
  contract_amount numeric(18,2) not null default 0 check (contract_amount >= 0),
  currency text not null check (currency ~ '^[A-Z]{3}$' or currency = 'TOMAN'),
  tududi_project_id integer unique,
  tududi_link_claim uuid,
  created_at timestamptz not null default now()
);
create index studio_projects_client_idx on public.studio_projects(client_id);
create index studio_projects_deadline_idx on public.studio_projects(deadline);

create table public.studio_entries (
  id uuid primary key default gen_random_uuid(),
  project_id uuid not null references public.studio_projects(id),
  kind text not null check (kind in ('note','milestone','reference','file','board','time')),
  title text not null,
  body text not null default '',
  date date,
  minutes integer check (minutes > 0),
  asset_path text unique,
  asset_type text,
  position integer not null default 0,
  created_at timestamptz not null default now()
);
create index studio_entries_project_idx on public.studio_entries(project_id, kind, position);

create table public.studio_invoice_links (
  invoice_id text primary key,
  project_id uuid not null references public.studio_projects(id),
  status text not null check (status in ('Draft','Sent','Paid','Cancelled')),
  due_date date,
  created_at timestamptz not null default now(),
  unique (invoice_id, project_id)
);

create table public.studio_transactions (
  id uuid primary key default gen_random_uuid(),
  project_id uuid not null references public.studio_projects(id),
  invoice_id text,
  kind text not null check (kind in ('income','expense')),
  amount numeric(18,2) not null check (amount > 0),
  currency text not null check (currency ~ '^[A-Z]{3}$' or currency = 'TOMAN'),
  date date not null,
  expected_date date,
  status text not null check (status in ('Recorded','Expected','Cancelled')),
  category text not null default '',
  description text not null default '',
  telegram_origin boolean not null default false,
  created_at timestamptz not null default now(),
  foreign key (invoice_id, project_id) references public.studio_invoice_links(invoice_id, project_id),
  check (invoice_id is null or kind = 'income')
);
create index studio_transactions_project_idx on public.studio_transactions(project_id, date);
create index studio_transactions_invoice_idx on public.studio_transactions(invoice_id);

create table public.studio_inbox (
  id uuid primary key default gen_random_uuid(),
  body text not null,
  processed_at timestamptz,
  created_at timestamptz not null default now()
);
create table public.studio_settings (
  id integer primary key check (id = 1),
  timezone text not null default 'Asia/Tehran',
  reminder_hour integer not null default 9 check (reminder_hour between 0 and 23),
  created_at timestamptz not null default now()
);
insert into public.studio_settings (id) values (1);

create table public.studio_activity (
  id bigint generated always as identity primary key,
  action text not null,
  object_id text not null,
  project_id uuid,
  created_at timestamptz not null default now()
);
create index studio_activity_project_idx on public.studio_activity(project_id, created_at);
create table public.studio_telegram_updates (
  id bigint primary key,
  created_at timestamptz not null default now()
);
create table public.studio_telegram_pending (
  id uuid primary key default gen_random_uuid(),
  payload jsonb not null,
  created_at timestamptz not null default now()
);
create table public.studio_daily_digests (
  id date primary key,
  status text not null check (status in ('sending','sent','failed','uncertain')),
  created_at timestamptz not null default now()
);
create table public.studio_rate_limits (
  id text primary key,
  hits integer not null,
  expires_at timestamptz not null
);

do $$
declare item text;
begin
  foreach item in array array['clients','templates','projects','entries','invoice_links','transactions',
    'inbox','settings','activity','telegram_updates','telegram_pending','daily_digests','rate_limits']
  loop
    execute format('alter table public.%I enable row level security', 'studio_' || item);
    execute format('revoke all on public.%I from public, anon, authenticated', 'studio_' || item);
    execute format('grant select, insert, update, delete on public.%I to service_role', 'studio_' || item);
  end loop;
end $$;
grant usage, select on sequence public.studio_activity_id_seq to service_role;

create function public.studio_audit_change() returns trigger
language plpgsql set search_path = '' as $$
begin
  insert into public.studio_activity(action, object_id, project_id)
  values (tg_table_name || ':' || lower(tg_op),
    coalesce(to_jsonb(new)->>'id', to_jsonb(old)->>'id',
             to_jsonb(new)->>'invoice_id', to_jsonb(old)->>'invoice_id'),
    case when tg_table_name = 'studio_projects' then coalesce(to_jsonb(new)->>'id', to_jsonb(old)->>'id')::uuid
         else coalesce(to_jsonb(new)->>'project_id', to_jsonb(old)->>'project_id')::uuid end);
  return null;
end $$;
revoke all on function public.studio_audit_change() from public, anon, authenticated;

do $$
declare item text;
begin
  foreach item in array array['clients','templates','projects','entries','invoice_links','transactions','inbox','settings']
  loop
    execute format('create trigger studio_audit after insert or update or delete on public.%I for each row execute function public.studio_audit_change()', 'studio_' || item);
  end loop;
end $$;

create function public.studio_take_rate_limit(scope text, max_hits integer) returns boolean
language plpgsql set search_path = '' as $$
declare count_now integer;
begin
  insert into public.studio_rate_limits as limits(id, hits, expires_at)
  values (scope, 1, now() + interval '1 minute')
  on conflict (id) do update
    set hits = case when limits.expires_at <= now() then 1 else least(limits.hits + 1, max_hits + 1) end,
        expires_at = case when limits.expires_at <= now() then excluded.expires_at else limits.expires_at end
  returning hits into count_now;
  return count_now <= max_hits;
end $$;
revoke all on function public.studio_take_rate_limit(text, integer) from public, anon, authenticated;
grant execute on function public.studio_take_rate_limit(text, integer) to service_role;

create function public.studio_confirm_payment(command_id uuid) returns boolean
language plpgsql set search_path = '' as $$
declare payment jsonb;
begin
  delete from public.studio_telegram_pending
  where id = command_id and created_at > now() - interval '15 minutes'
  returning payload into payment;
  if payment is null then return false; end if;
  if payment->>'undo_id' is not null then
    update public.studio_transactions set status = 'Cancelled'
    where id = (payment->>'undo_id')::uuid and telegram_origin and status = 'Recorded';
    return found;
  end if;
  if payment->>'invoice_id' is not null then
    perform 1 from public.studio_invoice_links
    where invoice_id = payment->>'invoice_id'
      and project_id = (payment->>'project_id')::uuid and status <> 'Cancelled'
    for share;
    if not found then return false; end if;
  end if;
  insert into public.studio_transactions(project_id, invoice_id, kind, amount, currency, date, status, description, telegram_origin)
  values ((payment->>'project_id')::uuid, payment->>'invoice_id', payment->>'kind',
    (payment->>'amount')::numeric, payment->>'currency', (payment->>'date')::date, 'Recorded', payment->>'description', true);
  return true;
end $$;
revoke all on function public.studio_confirm_payment(uuid) from public, anon, authenticated;
grant execute on function public.studio_confirm_payment(uuid) to service_role;
commit;
