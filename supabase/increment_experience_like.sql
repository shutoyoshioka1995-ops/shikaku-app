-- いいね数はクライアントからの直接 UPDATE ではなく RPC で増減する（SQL Editor で実行）

create or replace function public.increment_experience_like(target_id uuid)
returns integer
language plpgsql
security definer
set search_path = public
as $$
declare
  next_count integer;
begin
  if auth.uid() is null then
    raise exception 'not authenticated';
  end if;

  update public.experiences
  set likes_count = coalesce(likes_count, 0) + 1
  where id = target_id
  returning likes_count into next_count;

  return next_count;
end;
$$;

create or replace function public.decrement_experience_like(target_id uuid)
returns integer
language plpgsql
security definer
set search_path = public
as $$
declare
  next_count integer;
begin
  if auth.uid() is null then
    raise exception 'not authenticated';
  end if;

  update public.experiences
  set likes_count = greatest(coalesce(likes_count, 0) - 1, 0)
  where id = target_id
  returning likes_count into next_count;

  return next_count;
end;
$$;

revoke all on function public.increment_experience_like(uuid) from public;
revoke all on function public.decrement_experience_like(uuid) from public;
grant execute on function public.increment_experience_like(uuid) to authenticated;
grant execute on function public.decrement_experience_like(uuid) to authenticated;
