-- Shared counter used to limit the AI chat and test submissions per visitor.
create table if not exists public.rate_limits (
  key text not null,
  window_start timestamptz not null,
  hits integer not null default 0,
  primary key (key, window_start)
);
alter table public.rate_limits enable row level security;

create or replace function public.hit_rate_limit(p_key text, p_window_seconds integer)
returns integer language plpgsql security definer set search_path = public as $$
declare
  w timestamptz := to_timestamp(floor(extract(epoch from now()) / p_window_seconds) * p_window_seconds);
  n integer;
begin
  delete from rate_limits where key = p_key and window_start < now() - interval '2 days';
  insert into rate_limits as r (key, window_start, hits) values (p_key, w, 1)
    on conflict (key, window_start) do update set hits = r.hits + 1
    returning r.hits into n;
  return n;
end $$;
revoke all on function public.hit_rate_limit(text, integer) from public, anon, authenticated;
grant execute on function public.hit_rate_limit(text, integer) to service_role;

-- Open the placement test and list it on /quiz (the "Find your level" button links to it).
update public.quizzes set is_published = true, is_listed = true where code = 'place1';
