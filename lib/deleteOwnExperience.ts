import { supabase } from '@/lib/supabase';
import { USER_ERROR } from '@/lib/userFacingError';

function ignoreMissingTable(error: { message?: string; code?: string } | null) {
  if (!error) return true;
  return /schema cache|does not exist|relation|column/i.test(error.message || '');
}

async function cleanupRelated(table: 'experience_likes' | 'favorites', experienceId: string, userId: string) {
  const own = await supabase.from(table).delete().eq('experience_id', experienceId).eq('user_id', userId);
  if (own.error && !ignoreMissingTable(own.error)) {
    console.error(`${table} own delete`, own.error);
  }

  const all = await supabase.from(table).delete().eq('experience_id', experienceId);
  if (all.error && !ignoreMissingTable(all.error)) {
    console.error(`${table} related delete`, all.error);
  }
}

export async function deleteOwnExperience(experienceId: string, userId: string) {
  await cleanupRelated('experience_likes', experienceId, userId);
  await cleanupRelated('favorites', experienceId, userId);

  const ownPlans = await supabase
    .from('my_plans')
    .update({ source_experience_id: null })
    .eq('source_experience_id', experienceId)
    .eq('user_id', userId);
  if (ownPlans.error && !ignoreMissingTable(ownPlans.error)) {
    console.error('my_plans unlink own', ownPlans.error);
  }

  const plans = await supabase
    .from('my_plans')
    .update({ source_experience_id: null })
    .eq('source_experience_id', experienceId);
  if (plans.error && !ignoreMissingTable(plans.error)) {
    console.error('my_plans unlink related', plans.error);
  }

  const { data, error } = await supabase
    .from('experiences')
    .delete()
    .eq('id', experienceId)
    .eq('user_id', userId)
    .select('id');

  if (error) {
    console.error('experiences delete', error);
    throw new Error(USER_ERROR.delete);
  }

  if (!data || data.length === 0) {
    throw new Error(USER_ERROR.deleteDenied);
  }
}
