import Link from 'next/link';

export default function TermsPage() {
  return (
    <main className="min-h-screen bg-gray-50 px-4 py-10">
      <article className="mx-auto max-w-3xl space-y-5 rounded-2xl border bg-white p-6 text-sm leading-relaxed text-gray-700 sm:p-8">
        <Link href="/" className="text-xs text-navy hover:underline">
          ← トップへ
        </Link>
        <h1 className="text-2xl font-extrabold text-gray-900">利用規約</h1>
        <p>
          本利用規約（以下「本規約」）は、吉岡秀斗（以下「運営者」）が提供する資格合格体験談・ロードマッププラットフォーム「Milestory」（以下「本サービス」）の利用条件を定めるものです。ユーザーは、本サービスを利用することにより本規約に同意したものとみなされます。
        </p>

        <h2 className="text-base font-bold text-gray-900">1. サービスの内容</h2>
        <p>
          本サービスは、資格学習の体験談および学習ロードマップを投稿・閲覧・保存するための情報共有サービスです。掲載情報は個人の体験に基づく参考情報であり、合格や学習成果を保証するものではありません。
        </p>

        <h2 className="text-base font-bold text-gray-900">2. アカウント</h2>
        <p>
          ユーザーは、登録情報を正確に管理し、パスワード等の認証情報を第三者に開示してはなりません。アカウントの管理不十分により生じた損害について、運営者は故意または重過失がある場合を除き責任を負いません。不正利用が疑われる場合は直ちにパスワードを変更し、運営者へご連絡ください。
        </p>

        <h2 className="text-base font-bold text-gray-900">3. 著作権・利用許諾</h2>
        <p>
          本サービス上のプログラム、デザイン、文章その他のコンテンツ（ユーザー投稿を除く）に関する著作権その他の権利は、運営者または正当な権利者に帰属します。ユーザーが投稿した体験談、ロードマップ、プロフィール情報等（以下「投稿コンテンツ」）の著作権は、当該ユーザーに留保されます。ただしユーザーは、本サービスの提供、表示、保存、バックアップ、改善、および広報のために必要な範囲で、運営者が投稿コンテンツを無償かつ非独占的に利用（複製、公衆送信、翻訳、要約、編集を含みます）することを許諾します。ユーザーは、投稿コンテンツが第三者の著作権、商標権、肖像権、プライバシーその他の権利を侵害しないことを保証するものとします。
        </p>

        <h2 className="text-base font-bold text-gray-900">4. 禁止事項</h2>
        <p>ユーザーは、本サービスの利用にあたり、次の行為をしてはなりません。</p>
        <ul className="list-disc space-y-1 pl-5">
          <li>虚偽の合格体験、他人へのなりすまし、または誤解を招く投稿</li>
          <li>第三者の個人情報、秘密情報、または無断で取得したコンテンツの掲載</li>
          <li>誹謗中傷、差別、脅迫、わいせつ、または公序良俗に反する表現</li>
          <li>違法行為、詐欺、無限連鎖講、または悪質な勧誘・広告</li>
          <li>本サービスまたは関連システムの不正アクセス、改ざん、過度な負荷、スクレイピング</li>
          <li>運営者または第三者の権利を侵害し、または本サービスの運営を妨害する行為</li>
        </ul>

        <h2 className="text-base font-bold text-gray-900">5. 投稿の削除権限</h2>
        <p>
          運営者は、投稿コンテンツが本規約に違反する、またはそのおそれがあると判断した場合、事前の通知なく当該投稿の非公開、削除、アカウント制限その他必要な措置を行うことができます。ユーザーは、自らが作成した投稿について、本サービスが提供する機能の範囲で削除を求めることができます。ただし、バックアップやキャッシュ、他ユーザーが保存したマイプラン等に複製が残る場合があります。
        </p>

        <h2 className="text-base font-bold text-gray-900">6. 免責事項</h2>
        <p>
          本サービスの情報は現状有姿で提供されます。運営者は、掲載内容の正確性、完全性、有用性、特定目的への適合性、および本サービスの継続的な提供を保証しません。教材リンク先での取引は、ユーザーと当該販売事業者との契約であり、運営者は当該取引について責任を負いません。本サービスの利用、投稿の削除、システムの停止、データの消失、第三者との紛争により生じた損害について、運営者は法令上許容される範囲で責任を負いません。ただし、運営者の故意または重過失による場合はこの限りではありません。
        </p>

        <h2 className="text-base font-bold text-gray-900">7. 規約の変更</h2>
        <p>
          運営者は、必要に応じて本規約を変更できます。変更後の規約は、本サービス上に掲載した時点から効力を生じます。
        </p>

        <h2 className="text-base font-bold text-gray-900">8. お問い合わせ</h2>
        <p>
          本規約に関するお問い合わせは、
          <a href="mailto:milestory.support@gmail.com" className="text-navy hover:underline">
            milestory.support@gmail.com
          </a>
          または
          <Link href="/contact" className="text-navy hover:underline">
            お問い合わせページ
          </Link>
          までご連絡ください。
        </p>

        <p className="text-xs text-gray-500">運営者：吉岡秀斗　制定日：2026年12月29日</p>
      </article>
    </main>
  );
}
