-- 本人が自分の体験談を削除できるようにする（Supabase SQL Editor で実行）

alter table public.experiences enable row level security;

drop policy if exists "delete own experiences" on public.experiences;
create policy "delete own experiences"
  on public.experiences for delete
  using (auth.uid() = user_id);

alter table public.favorites enable row level security;

drop policy if exists "delete own favorites" on public.favorites;
create policy "delete own favorites"
  on public.favorites for delete
  using (auth.uid() = user_id);

drop policy if exists "owners can delete favorites on own experience" on public.favorites;
create policy "owners can delete favorites on own experience"
  on public.favorites for delete
  using (
    exists (
      select 1 from public.experiences e
      where e.id = experience_id and e.user_id = auth.uid()
    )
  );

alter table public.experience_likes enable row level security;

drop policy if exists "delete own likes" on public.experience_likes;
create policy "delete own likes"
  on public.experience_likes for delete
  using (auth.uid() = user_id);

drop policy if exists "owners can delete likes on own experience" on public.experience_likes;
create policy "owners can delete likes on own experience"
  on public.experience_likes for delete
  using (
    exists (
      select 1 from public.experiences e
      where e.id = experience_id and e.user_id = auth.uid()
    )
  );

alter table public.my_plans enable row level security;

drop policy if exists "update own plans" on public.my_plans;
create policy "update own plans"
  on public.my_plans for update
  using (auth.uid() = user_id)
  with check (auth.uid() = user_id);
