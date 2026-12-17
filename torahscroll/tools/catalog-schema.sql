begin;
-- Do not apply to an existing project until its owner has chosen that project.
-- Catalog only. No notebook records, unpublished drafts, or other app data.
create table public.torahscroll_catalog_pages (
  portion text not null check (portion ~ '^[a-z]{2,32}$'),
  edition text not null check (edition = 'current' or edition ~ '^[0-9a-f]{32}$'),
  page integer not null check (page between 0 and 2000),
  payload jsonb not null,
  primary key (portion, edition, page),
  check ((page = 0) = (edition = 'current')),
  check (jsonb_typeof(payload) = 'object' and payload @> '{"schemaVersion":1}'::jsonb),
  check (octet_length(payload::text) <= 500000)
);
alter table public.torahscroll_catalog_pages enable row level security;
revoke all on table public.torahscroll_catalog_pages from public, anon, authenticated;
grant select on table public.torahscroll_catalog_pages to anon, authenticated;
create policy torahscroll_approved_public_read on public.torahscroll_catalog_pages
  for select to anon, authenticated using (true);
commit;
