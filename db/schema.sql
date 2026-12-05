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
