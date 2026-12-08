begin;
create table public.studio_invoice_archive (
  id integer primary key check (id = 1),
  revision bigint not null check (revision >= 0),
  data jsonb not null check (
    jsonb_typeof(data) = 'object' and data ?& array['invoices','savedCards','defaultPreset']
    and jsonb_typeof(data->'invoices') = 'array' and jsonb_typeof(data->'savedCards') = 'array'
    and jsonb_typeof(data->'defaultPreset') in ('null','object')
  )
);
alter table public.studio_invoice_archive enable row level security;
revoke all on public.studio_invoice_archive from public, anon, authenticated;
grant select, insert, update on public.studio_invoice_archive to service_role;
commit;
