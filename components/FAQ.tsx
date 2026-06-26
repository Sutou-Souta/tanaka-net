'use client';
import { useState } from 'react';

const faqs = [
  { q: '虫が苦手でも大丈夫ですか？', a: 'はい、もちろん大丈夫です！虫が苦手な方でも楽しめる作業が沢山あります。収穫体験や水やりなど、虫に触れる機会が少ないメニューもご用意しています。不安な方はスタッフにご相談ください。' },
  { q: '子連れでも参加できますか？', a: '大歓迎です！小さなお子さんも土に触れる体験をとても喜んでくれます。お子さんの年齢に合わせた作業を案内しますので、安心してお越しください。' },
  { q: '雨の日は中止になりますか？', a: '小雨の場合は実施することが多いですが、大雨・荒天の場合は中止になることがあります。当日の開催状況はこのサイトのお知らせ欄やSNSでご確認ください。' },
  { q: '知り合いがいなくても参加できますか？', a: 'もちろんです！おひとりで初めて参加される方も大勢います。スタッフが気さくに声をかけますので、ひとりでも安心してご参加いただけます。' },
  { q: '農業の知識がなくても大丈夫ですか？', a: 'まったく問題ありません！農業経験ゼロの方がほとんどです。スタッフが丁寧に教えますので、初めての方も安心してご参加ください。' },
  { q: '道具や汚れてもいい服を持参する必要がありますか？', a: '手ぶらでOKです！道具はすべて用意しています。服装は普段着で構いませんが、汚れてもいい服や靴を着用されると安心です。' },
  { q: '参加費はかかりますか？', a: '基本的な参加は無料です。一部のイベントでは実費（種代・苗代など）をいただく場合がありますが、事前にお知らせします。' },
];

export default function FAQ() {
  const [openIdx, setOpenIdx] = useState<number | null>(null);

  return (
    <div className="space-y-2">
      {faqs.map((faq, i) => (
        <div key={i} className="border border-green-200 rounded-lg overflow-hidden">
          <button
            className="w-full text-left px-5 py-4 flex justify-between items-center bg-green-50 hover:bg-green-100 font-semibold text-gray-800 text-base"
            onClick={() => setOpenIdx(openIdx === i ? null : i)}
          >
            <span>Q. {faq.q}</span>
            <span className="ml-2 text-green-600 text-xl">{openIdx === i ? '−' : '+'}</span>
          </button>
          {openIdx === i && (
            <div className="px-5 py-4 bg-white text-gray-700 leading-relaxed">
              A. {faq.a}
            </div>
          )}
        </div>
      ))}
    </div>
  );
}
