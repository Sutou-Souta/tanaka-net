import Link from 'next/link';

const pointTable = [
  { action: '新規登録', points: '50pt', notes: '1回のみ' },
  { action: 'チェックイン', points: '30pt', notes: '同日2回目以降は付与しない' },
  { action: 'チェックイン後のブログ投稿', points: '50pt', notes: 'チェックイン済みの日のみ解放' },
  { action: 'つぶやき投稿', points: '5pt', notes: 'チェックイン不要' },
  { action: '1日のブログ系獲得上限', points: '100pt', notes: 'チェックインの30ptは含まない' },
];

export default function PointHirobaPage() {
  return (
    <div className="max-w-3xl mx-auto px-4 py-12">
      <div className="text-center mb-10">
        <span className="text-sm font-semibold text-green-600 bg-green-50 px-3 py-1 rounded-full">ログインして使える機能</span>
        <h1 className="text-4xl font-extrabold text-green-800 mt-3 mb-3">たなかポイント広場</h1>
        <p className="text-gray-600 text-lg leading-relaxed">
          活動に参加してポイントを貯めよう！<br />
          チェックイン・ブログ・つぶやきでポイントが貯まります。
        </p>
      </div>

      {/* チェックイン */}
      <section className="bg-white rounded-2xl shadow p-6 mb-6">
        <div className="flex items-start gap-4">
          <span className="text-4xl">📲</span>
          <div>
            <h2 className="text-xl font-bold text-green-800 mb-2">チェックイン機能</h2>
            <p className="text-gray-600 leading-relaxed">
              活動会場に設置されたQRコードをスマートフォンで読み取るだけでチェックインできます。
              チェックインすると<strong className="text-green-700">30ポイント</strong>が付与されます。
              また、チェックインした日はブログ投稿が解放されます。
            </p>
            <div className="mt-4 bg-green-50 rounded-xl p-4 flex items-center gap-3">
              <span className="text-3xl">🔲</span>
              <div>
                <p className="font-bold text-green-800">使い方</p>
                <p className="text-sm text-gray-600">会場のQRコードを読み取る → チェックインページが開く → メールアドレスと活動名を選んで送信！</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ブログ・つぶやき */}
      <section className="bg-white rounded-2xl shadow p-6 mb-6">
        <div className="flex items-start gap-4">
          <span className="text-4xl">✏️</span>
          <div>
            <h2 className="text-xl font-bold text-green-800 mb-2">ブログ・つぶやき機能</h2>
            <p className="text-gray-600 leading-relaxed mb-4">
              活動の感想や気づきを投稿して、地域のみんなと共有しましょう。
            </p>
            <div className="grid md:grid-cols-2 gap-4">
              <div className="bg-green-50 rounded-xl p-4">
                <p className="font-bold text-green-800 mb-1">📝 ブログ</p>
                <p className="text-sm text-gray-600">100文字以上の記事を書ける本格的な投稿。チェックインした日のみ投稿可能。<strong className="text-green-700">50pt</strong>獲得。</p>
              </div>
              <div className="bg-green-50 rounded-xl p-4">
                <p className="font-bold text-green-800 mb-1">💬 つぶやき</p>
                <p className="text-sm text-gray-600">140文字以内の短い投稿。チェックイン不要でいつでも投稿可能。<strong className="text-green-700">5pt</strong>獲得。</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ポイント一覧 */}
      <section className="bg-white rounded-2xl shadow p-6 mb-6">
        <h2 className="text-xl font-bold text-green-800 mb-4">ポイントの貯め方</h2>
        <div className="overflow-x-auto">
          <table className="w-full text-base">
            <thead>
              <tr className="bg-green-700 text-white">
                <th className="py-2 px-4 text-left rounded-tl-lg">行動</th>
                <th className="py-2 px-4 text-center">獲得ポイント</th>
                <th className="py-2 px-4 text-left rounded-tr-lg">備考</th>
              </tr>
            </thead>
            <tbody>
              {pointTable.map((row, i) => (
                <tr key={i} className={i % 2 === 0 ? 'bg-white' : 'bg-green-50'}>
                  <td className="py-2.5 px-4 font-medium">{row.action}</td>
                  <td className="py-2.5 px-4 text-center font-bold text-green-700">{row.points}</td>
                  <td className="py-2.5 px-4 text-gray-500 text-sm">{row.notes}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      {/* 交換 */}
      <section className="bg-white rounded-2xl shadow p-6 mb-10">
        <div className="flex items-start gap-4">
          <span className="text-4xl">🎁</span>
          <div>
            <h2 className="text-xl font-bold text-green-800 mb-2">ポイント交換</h2>
            <p className="text-gray-600 leading-relaxed mb-3">
              貯めたポイントは地域の特典と交換できます。交換できる内容は順次拡充予定です。
            </p>
            <div className="bg-yellow-50 border border-yellow-200 rounded-xl px-5 py-3 text-yellow-800 font-semibold text-center">
              🚧 交換コンテンツは近日公開予定です
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <div className="flex flex-col sm:flex-row gap-4 justify-center">
        <Link
          href="/auth"
          className="bg-green-600 text-white font-bold py-4 px-8 rounded-full text-center text-lg hover:bg-green-700 min-h-[56px] flex items-center justify-center transition-colors"
        >
          新規登録して始める（+50pt）
        </Link>
        <Link
          href="/auth"
          className="border-2 border-green-600 text-green-700 font-bold py-4 px-8 rounded-full text-center text-lg hover:bg-green-50 min-h-[56px] flex items-center justify-center transition-colors"
        >
          ログインする
        </Link>
      </div>
    </div>
  );
}
