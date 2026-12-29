import Link from 'next/link';

export default function AboutPage() {
  return (
    <main className="min-h-screen bg-gray-50 px-4 py-10">
      <article className="mx-auto max-w-3xl space-y-5 rounded-2xl border bg-white p-6 text-sm leading-relaxed text-gray-700 sm:p-8">
        <Link href="/" className="text-xs text-navy hover:underline">
          ← トップへ
        </Link>
        <h1 className="text-2xl font-extrabold text-gray-900">Milestoryについて</h1>
        <p className="text-xs font-bold text-navy">運営者の想い</p>

        <p>はじめまして、Milestoryを運営している吉岡です。</p>

        <p>
          Milestoryは、毎日必死に頑張るあなたの勉強のMilestoneになってほしいという想い、そして勉強を「合格までの単なる作業」ではなく「これからの人生のStory」として捉えてほしいという想いから名付けました。
        </p>

        <p>
          私はこれまで、簿記2級や財務報告実務検定に<strong className="font-extrabold text-gray-900">独学</strong>
          で挑戦してきました。
        </p>

        <p>
          勉強を続けていて一番大変だったのは、「今の勉強ペースで本当にいいのか」「あとどれくらいかかるのか」が見えず、常に不安と戦わなければならなかったことです。
        </p>

        <p>教材探しや参考になるWebページ・YouTubeの検索まで、すべて自分で手探りする日々。</p>

        <p>
          「自分と同じように頑張っている人は、どう乗り越えたんだろう？」——そんなリアルな声がすぐに見つかる場所があれば、もっと前向きに頑張れるのに。そう思ったのが、Milestoryを作ったきっかけです。
        </p>

        <p>資格の勉強は、決して楽な道ではありません。</p>

        <p>
          だからこそMilestoryでは、合格という結果だけでなく、そこにたどり着くまでの道のり（ストーリー）を共有してほしいと思っています。
        </p>

        <ul className="list-disc space-y-3 pl-5">
          <li>
            <strong className="font-extrabold text-gray-900">これから挑戦する人へ：</strong>
            <br />
            うまくいかないときや迷ったときは、先人たちのリアルな足跡をのぞいてみてください。「自分にもできるかもしれない」というモチベーションにつながれば嬉しいです。
          </li>
          <li>
            <strong className="font-extrabold text-gray-900">すでに合格を手にした人へ：</strong>
            <br />
            あなたが積み重ねてきた努力は、胸を張って誇れるものです。ぜひその経験をここに残してください。あなたの「頑張った証」が、次に挑戦する誰かの道しるべになります。
          </li>
        </ul>

        <p>
          Milestoryが、
          <strong className="font-extrabold text-gray-900">挑戦するすべての人の背中を押せる場所</strong>
          になることを願っています。
        </p>
      </article>
    </main>
  );
}
