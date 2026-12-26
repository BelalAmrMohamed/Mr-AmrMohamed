alter table public.admin_emails add column if not exists is_owner boolean not null default false;
alter table public.admin_emails add column if not exists added_by text;
alter table public.admin_emails add column if not exists notifications_seen_at timestamptz not null default now();

-- Owners can add and remove admins, and cannot be removed from the admin page.
update public.admin_emails set is_owner = true
  where email in ('amrmohammed4111@gmail.com', 'belalamrofficial@gmail.com');
