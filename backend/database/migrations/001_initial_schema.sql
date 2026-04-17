create table if not exists users (
  id uuid primary key,
  name text not null,
  email text not null unique,
  password_hash text not null,
  role text not null default 'admin',
  created_at timestamptz not null default now()
);

create table if not exists clients (
  id uuid primary key,
  owner_id uuid not null references users(id) on delete restrict,
  name text not null,
  industry text not null,
  plan text not null,
  annual_value numeric(12, 2) not null default 0,
  health_score integer not null default 75 check (health_score between 0 and 100),
  created_at timestamptz not null default now()
);

create table if not exists leads (
  id uuid primary key,
  client_id uuid not null references clients(id) on delete cascade,
  owner_id uuid not null references users(id) on delete restrict,
  contact_name text not null,
  email text not null,
  source text not null,
  stage text not null check (stage in ('New', 'Contacted', 'Qualified', 'Converted')),
  estimated_value numeric(12, 2) not null default 0,
  created_at timestamptz not null default now()
);

create table if not exists tasks (
  id uuid primary key,
  client_id uuid not null references clients(id) on delete cascade,
  owner_id uuid not null references users(id) on delete restrict,
  title text not null,
  description text,
  priority text not null check (priority in ('High', 'Medium', 'Low')),
  status text not null check (status in ('Todo', 'In Progress', 'Done')),
  due_at timestamptz not null,
  created_at timestamptz not null default now()
);

create table if not exists activities (
  id uuid primary key,
  lead_id uuid references leads(id) on delete set null,
  client_id uuid references clients(id) on delete set null,
  task_id uuid references tasks(id) on delete set null,
  type text not null check (type in ('lead', 'task', 'client')),
  title text not null,
  description text not null,
  created_at timestamptz not null default now()
);

create index if not exists idx_leads_stage on leads(stage);
create index if not exists idx_tasks_status_due_at on tasks(status, due_at);
create index if not exists idx_activities_created_at on activities(created_at desc);
