export const USER_ERROR = {
  save: '保存に失敗しました。時間をおいて再度お試しください。',
  delete: '削除に失敗しました。時間をおいて再度お試しください。',
  deleteDenied: '削除できませんでした。権限を確認するか、時間をおいて再度お試しください。',
  send: '送信に失敗しました。時間をおいて再度お試しください。',
  login: 'ログインに失敗しました。メールアドレスとパスワードをご確認ください。',
  signup: '登録に失敗しました。時間をおいて再度お試しください。',
  password: '更新に失敗しました。時間をおいて再度お試しください。',
  load: 'データの取得に失敗しました。時間をおいて再度お試しください。',
  qualification: '資格の登録に失敗しました。時間をおいて再度お試しください。',
  loginRequired: '投稿するにはログインが必要です。',
  plan: 'マイプランの作成に失敗しました。時間をおいて再度お試しください。',
  avatar: '画像は JPEG / PNG / WebP / GIF のみアップロードできます。',
} as const;

export function logAndUserMessage(context: string, err: unknown, fallback: string) {
  console.error(context, err);
  return fallback;
}
