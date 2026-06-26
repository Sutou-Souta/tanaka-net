import FAQ from '@/components/FAQ';
import ContactForm from '@/components/ContactForm';
import ParticipantCharts from '@/components/ParticipantCharts';
import Link from 'next/link';

const activities = [
  { icon: '🌱', title: '公園内菜園', desc: '柏たなか公園内の区画を活用した家庭菜園です。トマト・きゅうり・なすなど季節の野菜を育てます。初心者でも丁寧に指導します。' },
  { icon: '🌾', title: '収穫体験', desc: '実際に野菜を収穫する体験イベントです。自分の手でもぎ取る喜びを感じてください。収穫した野菜はお持ち帰りいただけます。' },
  { icon: '🌻', title: '種まき・苗植え', desc: '春と秋に開催する種まき・苗植えのワークショップです。一から野菜を育てる醍醐味を体験できます。' },
  { icon: '🌿', title: '草刈り・除草', desc: '菜園や公園の環境整備ボランティアです。みんなで力を合わせて作業することで、自然と会話が生まれます。' },
  { icon: '📚', title: '農業講座', desc: '土づくり・肥料・病害虫対策などを専門家から学ぶ講座です。家庭菜園にも役立つ知識が満載です。' },
  { icon: '🎉', title: '収穫祭', desc: '年に一度の大型イベント。地域みんなで収穫した野菜を使った料理や販売、ゲームコーナーなど盛りだくさん。' },
];

const schedules = [
  { day: '第1土曜日', time: '10:00〜12:00', activity: '公園内菜園（定期活動）', notes: '雨天中止' },
  { day: '第2土曜日', time: '09:00〜11:00', activity: '草刈り・除草ボランティア', notes: '道具貸し出しあり' },
  { day: '第3日曜日', time: '10:00〜13:00', activity: '農業講座 or 収穫体験', notes: '要事前確認' },
  { day: '第4土曜日', time: '10:00〜12:00', activity: '公園内菜園（定期活動）', notes: '雨天中止' },
];

const events = [
  { year: '2023年10月', title: '柏たなか収穫祭2023', participants: '約200名', desc: '地元野菜の販売・料理体験・子ども縁日など多数のブースを設置。過去最多の参加者数を記録しました。' },
  { year: '2023年5月', title: '春の大苗植え祭り', participants: '約80名', desc: 'ゴールデンウィーク中に開催した苗植えイベント。親子連れで賑わい、50区画すべての苗植えが完了しました。' },
  { year: '2024年10月（予定）', title: '柏たなか収穫祭2024', participants: '目標250名', desc: '今年は新コーナーとして料理ワークショップを追加予定。詳細は決まり次第お知らせします。' },
];

export default function TopPage() {
  return (
    <div className="w-full">
      {/* Hero */}
      <section className="bg-gradient-to-b from-green-700 to-green-500 text-white py-16 px-4">
        <div className="max-w-3xl mx-auto text-center">
          <p className="text-green-200 text-sm font-semibold tracking-widest mb-2">千葉県柏市 柏たなか地区</p>
          <h1 className="text-4xl md:text-5xl font-extrabold leading-tight mb-4">
            🌿 <ruby>農<rt>のう</rt></ruby>あるまちづくり
          </h1>
          <p className="text-lg md:text-xl leading-relaxed mb-8 text-green-50">
            土を触り、野菜を育て、地域の人とつながる。<br />
            柏たなかの新しい暮らし方を一緒に見つけませんか？
          </p>
          <div className="flex flex-col sm:flex-row gap-3 justify-center">
            <a href="#join" className="bg-white text-green-700 font-bold py-3 px-8 rounded-full text-base hover:bg-green-50 min-h-[48px] flex items-center justify-center transition-colors">
              参加方法を見る
            </a>
            <Link href="/point-hiroba" className="border-2 border-white text-white font-bold py-3 px-8 rounded-full text-base hover:bg-white hover:text-green-700 min-h-[48px] flex items-center justify-center transition-colors">
              ポイント広場とは
            </Link>
          </div>
        </div>
      </section>

      {/* 1. コンセプト */}
      <section className="py-14 px-4 bg-white">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-3xl font-bold text-green-800 text-center mb-8">
            <ruby>農<rt>のう</rt></ruby>あるまちづくりとは？
          </h2>
          <div className="grid md:grid-cols-3 gap-6 text-center">
            {[
              { icon: '🌱', title: '土と触れる', text: '農業は特別なことではありません。家の近くの公園で、気軽に野菜を育てることができます。' },
              { icon: '🤝', title: '人とつながる', text: '作業をしながら自然に会話が生まれます。移住したばかりの方も、地域のつながりを作るきっかけになります。' },
              { icon: '🏘️', title: 'まちを育てる', text: '緑豊かな環境を住民みんなで守り育てることで、柏たなかをもっと住みやすいまちにしていきます。' },
            ].map((item, i) => (
              <div key={i} className="bg-green-50 rounded-xl p-6">
                <div className="text-5xl mb-3">{item.icon}</div>
                <h3 className="font-bold text-green-800 text-lg mb-2">{item.title}</h3>
                <p className="text-gray-600 leading-relaxed">{item.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 2. 活動紹介 */}
      <section className="py-14 px-4 bg-gray-50">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-3xl font-bold text-green-800 text-center mb-2">活動紹介</h2>
          <p className="text-center text-gray-500 mb-8">様々な活動があります。自分のペースで参加できます</p>
          <div className="grid md:grid-cols-3 gap-5">
            {activities.map((a, i) => (
              <div key={i} className="bg-white rounded-xl shadow p-5 hover:shadow-md transition-shadow">
                <div className="text-4xl mb-2">{a.icon}</div>
                <h3 className="font-bold text-green-800 text-lg mb-2">{a.title}</h3>
                <p className="text-gray-600 text-sm leading-relaxed">{a.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 3. 活動場所 */}
      <section className="py-14 px-4 bg-white">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-3xl font-bold text-green-800 text-center mb-8">活動場所</h2>
          <div className="grid md:grid-cols-2 gap-8 items-center">
            <div className="rounded-xl overflow-hidden shadow" style={{ minHeight: '240px' }}>
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3232.5!2d139.9936!3d35.8975!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x6018b56a2d2f5e05%3A0x621c09c9e2f7c7f!2z5p2x5qCh44Gf44Gq44GL5YWl5Zub5YmN5Zub!5e0!3m2!1sja!2sjp!4v1719379200000"
                width="100%"
                height="240"
                style={{ border: 0 }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                title="柏たなか地区の地図"
              />
            </div>
            <div className="space-y-4">
              <div className="flex gap-3 items-start">
                <span className="text-2xl">📍</span>
                <div>
                  <p className="font-bold text-green-800">柏たなか公園・周辺エリア</p>
                  <p className="text-gray-600 text-sm">千葉県柏市柏たなか地区</p>
                </div>
              </div>
              <div className="flex gap-3 items-start">
                <span className="text-2xl">🚃</span>
                <div>
                  <p className="font-bold text-gray-800">アクセス</p>
                  <p className="text-gray-600 text-sm">TX（つくばエクスプレス）柏たなか駅 徒歩約10分</p>
                </div>
              </div>
              <div className="flex gap-3 items-start">
                <span className="text-2xl">🅿️</span>
                <div>
                  <p className="font-bold text-gray-800">駐車場</p>
                  <p className="text-gray-600 text-sm">公園に無料駐車場があります（台数に限りあり）</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 4. 参加方法 */}
      <section id="join" className="py-14 px-4 bg-green-50">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-3xl font-bold text-green-800 text-center mb-2">参加方法</h2>
          <p className="text-center text-gray-500 mb-8">気軽に来てください！難しいことは何もありません</p>
          <div className="grid md:grid-cols-2 gap-5">
            {[
              { icon: '📝', title: '申込不要', text: '事前の申込みは一切必要ありません。当日そのままお越しください。' },
              { icon: '🙌', title: '手ぶらでOK', text: '道具はすべて会場に用意しています。何も持参する必要はありません。' },
              { icon: '👕', title: '服装は普段着でOK', text: '特別な作業服は不要です。汚れてもいい普段着でお越しください。' },
              { icon: '👨‍👩‍👧', title: '初めての方も大歓迎', text: '農業経験ゼロでも安心です。スタッフが丁寧にご案内します。' },
            ].map((item, i) => (
              <div key={i} className="bg-white rounded-xl p-5 flex gap-4 items-start shadow">
                <span className="text-3xl">{item.icon}</span>
                <div>
                  <p className="font-bold text-green-800 text-lg">{item.title}</p>
                  <p className="text-gray-600 text-sm mt-1 leading-relaxed">{item.text}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 5. 運営スタッフ募集 */}
      <section className="py-14 px-4 bg-white">
        <div className="max-w-3xl mx-auto text-center">
          <h2 className="text-3xl font-bold text-green-800 mb-4">運営スタッフ募集</h2>
          <p className="text-gray-600 mb-6 leading-relaxed">
            大型イベント（収穫祭など）の運営をお手伝いいただけるボランティアスタッフを募集しています。<br />
            受付・案内・ゲームコーナー担当など、経験不問・短時間でも大歓迎です！
          </p>
          <div className="bg-green-50 rounded-xl p-6 text-left space-y-3 mb-6">
            <p>✅ 当日2〜3時間のお手伝いでOK</p>
            <p>✅ 事前の説明会は30分程度（任意参加）</p>
            <p>✅ スタッフTシャツをプレゼント</p>
            <p>✅ 活動後の懇親会に参加できます</p>
          </div>
          <a href="#contact" className="inline-block bg-green-600 text-white font-bold py-3 px-8 rounded-full min-h-[48px] hover:bg-green-700 transition-colors">
            スタッフに応募する（お問い合わせフォームへ）
          </a>
        </div>
      </section>

      {/* 6. 活動日程 */}
      <section className="py-14 px-4 bg-gray-50">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-3xl font-bold text-green-800 text-center mb-2">活動日程</h2>
          <p className="text-center text-gray-500 mb-8">毎月の定期スケジュール（目安）</p>
          <div className="overflow-x-auto">
            <table className="w-full bg-white rounded-xl shadow text-base">
              <thead>
                <tr className="bg-green-700 text-white">
                  <th className="py-3 px-4 text-left rounded-tl-xl">開催日</th>
                  <th className="py-3 px-4 text-left">時間</th>
                  <th className="py-3 px-4 text-left">活動内容</th>
                  <th className="py-3 px-4 text-left rounded-tr-xl">備考</th>
                </tr>
              </thead>
              <tbody>
                {schedules.map((s, i) => (
                  <tr key={i} className={i % 2 === 0 ? 'bg-white' : 'bg-green-50'}>
                    <td className="py-3 px-4 font-semibold text-green-800">{s.day}</td>
                    <td className="py-3 px-4">{s.time}</td>
                    <td className="py-3 px-4">{s.activity}</td>
                    <td className="py-3 px-4 text-gray-500 text-sm">{s.notes}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="text-center text-gray-400 text-sm mt-4">※天候や行事により変更になる場合があります。最新情報はお知らせをご確認ください。</p>
        </div>
      </section>

      {/* 7. 大型イベント */}
      <section className="py-14 px-4 bg-white">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-3xl font-bold text-green-800 text-center mb-8">大型イベント情報</h2>
          <div className="space-y-5">
            {events.map((e, i) => (
              <div key={i} className="border border-green-200 rounded-xl p-5">
                <div className="flex items-start justify-between gap-2 flex-wrap">
                  <div>
                    <span className="text-sm font-semibold text-green-600 bg-green-50 px-3 py-1 rounded-full">{e.year}</span>
                    <h3 className="font-bold text-gray-800 text-xl mt-2">{e.title}</h3>
                  </div>
                  <span className="text-sm font-semibold text-white bg-green-600 px-3 py-1.5 rounded-full whitespace-nowrap">参加者 {e.participants}</span>
                </div>
                <p className="text-gray-600 mt-3 leading-relaxed">{e.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 8. 参加者データ */}
      <section className="py-14 px-4 bg-gray-50">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-3xl font-bold text-green-800 text-center mb-2">参加者データ</h2>
          <p className="text-center text-gray-500 mb-8">こんな人たちが参加しています（2023年度実績）</p>
          <ParticipantCharts />
          <p className="text-center text-gray-400 text-sm mt-4">※グラフはダミーデータです</p>
        </div>
      </section>

      {/* 9. FAQ */}
      <section className="py-14 px-4 bg-white">
        <div className="max-w-3xl mx-auto">
          <h2 className="text-3xl font-bold text-green-800 text-center mb-8">よくある質問</h2>
          <FAQ />
        </div>
      </section>

      {/* 10. お問い合わせ */}
      <section id="contact" className="py-14 px-4 bg-green-50">
        <div className="max-w-xl mx-auto">
          <h2 className="text-3xl font-bold text-green-800 text-center mb-2">ご質問・お問い合わせ</h2>
          <p className="text-center text-gray-500 mb-8">気になることがあればお気軽にどうぞ</p>
          <ContactForm />
        </div>
      </section>
    </div>
  );
}
