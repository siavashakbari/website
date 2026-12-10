begin;

create table public.vault_resources (
  id uuid primary key default gen_random_uuid(),
  name text not null check (char_length(btrim(name)) between 1 and 2048),
  url text,
  description text not null default '' check (char_length(description) <= 12000),
  tags text[] not null default '{}' check (cardinality(tags) <= 24),
  created_at timestamptz not null default now()
);

create index vault_resources_recent on public.vault_resources (created_at desc, id desc);

create table public.vault_resource_telegram_sessions (
  chat_id text primary key,
  id uuid not null default gen_random_uuid(),
  stage text not null check (stage in ('name', 'description', 'tags', 'preview', 'search', 'results')),
  name text not null default '',
  url text,
  description text not null default '',
  tags text[] not null default '{}',
  query text not null default '',
  last_update bigint not null,
  expires_at timestamptz not null
);

alter table public.vault_resources enable row level security;
alter table public.vault_resource_telegram_sessions enable row level security;
revoke all on public.vault_resources, public.vault_resource_telegram_sessions from public, anon, authenticated;
grant select, insert, update, delete on public.vault_resources, public.vault_resource_telegram_sessions to service_role;

create function public.vault_search_resources(search_query text, page_start integer, page_size integer)
returns setof public.vault_resources language sql stable set search_path = '' as $$
  select resource.*
  from public.vault_resources resource
  where not exists (
    select 1
    from regexp_split_to_table(lower(btrim(search_query)), '[[:space:]]+') as terms(term)
    where strpos(lower(concat_ws(' ', resource.name, resource.url, resource.description, array_to_string(resource.tags, ' '))), terms.term) = 0
  )
  order by resource.created_at desc, resource.id desc
  offset greatest(page_start, 0)
  limit least(greatest(page_size, 1), 51);
$$;

create function public.vault_confirm_resource(chat text, draft_id uuid)
returns boolean language sql set search_path = '' as $$
  with draft as (
    delete from public.vault_resource_telegram_sessions
    where chat_id = chat and id = draft_id and stage = 'preview' and expires_at > now()
    returning name, url, description, tags
  ), saved as (
    insert into public.vault_resources (name, url, description, tags)
    select name, url, description, tags from draft returning id
  )
  select exists (select 1 from saved);
$$;

create function public.vault_start_resource_prompt(chat text, next_stage text, update_number bigint)
returns boolean language sql set search_path = '' as $$
  with started as (
    insert into public.vault_resource_telegram_sessions as session (chat_id, stage, last_update, expires_at)
    values (chat, next_stage, update_number, now() + interval '30 minutes')
    on conflict (chat_id) do update
      set id = excluded.id, stage = excluded.stage, last_update = excluded.last_update,
          expires_at = excluded.expires_at, name = '', url = null, description = '', tags = '{}', query = ''
      where session.last_update < excluded.last_update or session.expires_at <= now()
    returning id
  )
  select exists (select 1 from started);
$$;

revoke all on function public.vault_search_resources(text,integer,integer), public.vault_confirm_resource(text,uuid) from public, anon, authenticated;
grant execute on function public.vault_search_resources(text,integer,integer), public.vault_confirm_resource(text,uuid) to service_role;
revoke all on function public.vault_start_resource_prompt(text,text,bigint) from public, anon, authenticated;
grant execute on function public.vault_start_resource_prompt(text,text,bigint) to service_role;

commit;
