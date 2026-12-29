import { supabase } from '@/lib/supabase';

export async function incrementExperienceLike(experienceId: string, currentCount: number) {
  const { data, error } = await supabase.rpc('increment_experience_like', {
    target_id: experienceId,
  });

  if (error) throw error;
  if (typeof data === 'number') return data;
  return currentCount + 1;
}

export async function decrementExperienceLike(experienceId: string, currentCount: number) {
  const { data, error } = await supabase.rpc('decrement_experience_like', {
    target_id: experienceId,
  });

  if (error) throw error;
  if (typeof data === 'number') return data;
  return Math.max(currentCount - 1, 0);
}
