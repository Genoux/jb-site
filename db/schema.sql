create table if not exists projects (
  id text primary key check (id ~ '^[a-z0-9]+(-[a-z0-9]+)*$'),
  position integer not null,
  year integer not null,
  category text not null check (category in ('tools', 'web', 'installations')),
  stack text[] not null default '{}',
  built_with_agents boolean not null default false,
  title jsonb not null,
  description jsonb not null,
  detail jsonb not null,
  url text,
  github text,
  images text[] not null default '{}',
  updated_at timestamptz not null default now()
);

-- Site copy defaults live in messages/*.json; a row here replaces one string (by its dot path) in one locale.
create table if not exists copy_overrides (
  key text not null,
  locale text not null check (locale in ('fr', 'en')),
  value text not null,
  updated_at timestamptz not null default now(),
  primary key (key, locale)
);

-- One row of site-wide switches the admin flips without a deploy.
create table if not exists site_settings (
  id boolean primary key default true check (id),
  maintenance boolean not null default true,
  updated_at timestamptz not null default now()
);
insert into site_settings default values on conflict do nothing;

-- What the public site shows. The admin edits projects and copy_overrides as drafts; publishing replaces these
-- with a copy of them. Publish copies with select *, so a column added to a draft table goes here too, in order.
create table if not exists published_projects (like projects including all);
create table if not exists published_copy_overrides (like copy_overrides including all);

create table if not exists profile (
  id boolean primary key default true check (id),
  github_url text not null,
  linkedin_url text not null,
  email text not null,
  resume_url text not null,
  photo_credit text not null,
  updated_at timestamptz not null default now()
);
create table if not exists published_profile (like profile including all);
