create table if not exists users (
  id text primary key,
  email text not null unique,
  password_hash text not null,
  full_name text not null,
  role text not null check (role in ('tutor', 'student')),
  whatsapp text,
  bio text,
  created_at timestamptz not null default now()
);

create table if not exists materials (
  id text primary key,
  uploader_id text not null references users(id) on delete cascade,
  title text not null,
  description text,
  file_name text not null,
  mime_type text not null,
  file_size integer not null,
  file_data bytea not null,
  created_at timestamptz not null default now()
);

create index if not exists materials_uploader_idx on materials (uploader_id);
create index if not exists users_role_idx on users (role);
