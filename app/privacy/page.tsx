import Link from 'next/link';

export default function PrivacyPage() {
  return (
    <main className="min-h-screen bg-gray-50 px-4 py-10">
      <article className="mx-auto max-w-3xl space-y-5 rounded-2xl border bg-white p-6 text-sm leading-relaxed text-gray-700 sm:p-8">
        <Link href="/" className="text-xs text-navy hover:underline">
          ← トップへ
        </Link>
        <h1 className="text-2xl font-extrabold text-gray-900">プライバシーポリシー</h1>
        <p>
          吉岡秀斗（以下「運営者」）は、資格合格体験談・ロードマッププラットフォーム「Milestory」（以下「本サービス」）における個人情報の取扱いについて、以下のとおりプライバシーポリシーを定めます。
        </p>

        <h2 className="text-base font-bold text-gray-900">1. 取得する情報</h2>
        <p>運営者は、本サービスの提供にあたり、次の情報を取得します。</p>
        <ul className="list-disc space-y-1 pl-5">
          <li>アカウント情報：メールアドレス、パスワード（認証事業者により適切に保護されます）、表示名</li>
          <li>任意のプロフィール：年代、業種、職種、SNS URL、アイコン画像</li>
          <li>投稿情報：合格体験談、学習ロードマップ、学習者の属性、学習方法、学習時間・期間等</li>
          <li>利用状況：ログイン状態、お気に入り、いいね、マイプラン、お問い合わせ内容</li>
          <li>技術情報：Cookie、端末・ブラウザ情報、アクセス日時など、サービス運営に必要な通信情報</li>
        </ul>

        <h2 className="text-base font-bold text-gray-900">2. 利用目的</h2>
        <p>取得した情報は、次の目的で利用します。</p>
        <ul className="list-disc space-y-1 pl-5">
          <li>ユーザー認証、アカウント管理、投稿の表示および保存</li>
          <li>学習プラン・お気に入り等の機能提供</li>
          <li>お問い合わせへの対応、不正利用の防止、規約違反への対応</li>
          <li>サービス改善、不具合対応、利用状況の把握</li>
          <li>法令に基づく対応、およびこれらに付随する業務</li>
        </ul>

        <h2 className="text-base font-bold text-gray-900">3. 外部サービスの利用</h2>
        <p>
          本サービスは、認証・データベース・ファイル保管のために Supabase を利用します。また、ホスティングのために Vercel を利用する場合があります。これらの事業者は、本サービスの提供に必要な範囲で情報を取り扱います。各事業者の取扱いは、それぞれのプライバシーポリシーに従います。教材リンク先（Amazon 等）へ遷移した場合、当該外部サイトのプライバシーポリシーが適用されます。
        </p>

        <h2 className="text-base font-bold text-gray-900">4. 第三者提供</h2>
        <p>
          運営者は、法令に基づく場合、人の生命・身体・財産の保護に必要な場合、または本人の同意がある場合を除き、個人情報を第三者に提供しません。業務委託先（クラウド事業者等）へ取り扱いを委託する場合は、委託先を適切に監督します。
        </p>

        <h2 className="text-base font-bold text-gray-900">5. 保管・安全管理</h2>
        <p>
          個人情報は、認証・データベース事業者のインフラ上に保管し、アクセス制御等の合理的な安全管理措置を講じます。ただし、インターネット通信の性質上、完全な安全性を保証するものではありません。
        </p>

        <h2 className="text-base font-bold text-gray-900">6. 開示・訂正・削除</h2>
        <p>
          ユーザーは、マイページの機能またはお問い合わせにより、保有する個人情報の開示、訂正、利用停止、削除を請求できます。本人確認のため、追加の情報提供をお願いする場合があります。
        </p>

        <h2 className="text-base font-bold text-gray-900">7. お問い合わせ窓口</h2>
        <p>
          個人情報の取扱いに関するお問い合わせは、次の窓口までご連絡ください。
        </p>
        <p>
          運営者：吉岡秀斗
          <br />
          メール：
          <a href="mailto:milestory.support@gmail.com" className="text-navy hover:underline">
            milestory.support@gmail.com
          </a>
          <br />
          フォーム：
          <Link href="/contact" className="text-navy hover:underline">
            お問い合わせページ
          </Link>
        </p>

        <p className="text-xs text-gray-500">制定日：2026年12月29日</p>
      </article>
    </main>
  );
}
