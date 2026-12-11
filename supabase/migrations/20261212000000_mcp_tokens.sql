-- One access token for the Claude connector (only its SHA-256 hash is stored).
create table if not exists public.mcp_tokens (
  id integer primary key default 1 check (id = 1),
  token_hash text not null,
  created_by text,
  created_at timestamptz not null default now()
);
alter table public.mcp_tokens enable row level security;
grant select, insert, update, delete on public.mcp_tokens to service_role;
