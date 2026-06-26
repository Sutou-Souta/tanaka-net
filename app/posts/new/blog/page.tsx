'use client';
import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { useAuth } from '@/lib/auth-context';
import { hasCheckedInOnDate, addPost, addPointHistory, updateUserPoints, getBlogPointsEarnedToday } from '@/lib/storage';
import { ACTIVITY_TYPES } from '@/lib/types';
import Link from 'next/link';

function genId() { return Math.random().toString(36).slice(2) + Date.now().toString(36); }

export default function NewBlogPage() {
  const { user, refresh } = useAuth();
  const router = useRouter();
  const today = new Date().toISOString().slice(0, 10);
  const [form, setForm] = useState({ title: '', body: '', activityType: ACTIVITY_TYPES[0], date: today });
  const [error, setError] = useState('');
  const [done, setDone] = useState(false);

  useEffect(() => {
    if (!user) router.push('/auth');
  }, [user, router]);

  if (!user) return null;

  const checkedIn = hasCheckedInOnDate(user.id, form.date);
  const earned = getBlogPointsEarnedToday(user.id, form.date);
  const canEarnMore = earned < 100;

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError('');
    if (!form.title.trim()) { setError('タイトルを入力してください'); return; }
    if (form.body.length < 100) { setError(`本文は100文字以上必要です（現在${form.body.length}文字）`); return; }
    if (!checkedIn) { setError('この日のチェックインが必要です'); return; }

    const pts = Math.min(50, 100 - earned);
    addPost({
      id: genId(), userId: user!.id, nickname: user!.nickname,
      type: 'blog', title: form.title, body: form.body,
      activityType: form.activityType, checkinDate: form.date,
      likes: [], createdAt: new Date().toISOString(),
    });
    if (pts > 0) {
      updateUserPoints(user!.id, pts);
      addPointHistory({ id: genId(), userId: user!.id, date: today, action: 'ブログ投稿', points: pts });
    }
    refresh();
    setDone(true);
  }

  if (done) {
    return (
      <div className="max-w-xl mx-auto px-4 py-16 text-center">
        <div className="text-5xl mb-4">🎉</div>
        <h2 className="text-2xl font-bold text-green-800 mb-2">投稿が完了しました！</h2>
        <p className="text-gray-600 mb-6">ブログが公開され、ポイントが付与されました。</p>
        <div className="flex gap-3 justify-center">
          <Link href="/posts" className="bg-green-600 text-white font-bold px-6 py-3 rounded-lg hover:bg-green-700">投稿一覧へ</Link>
          <Link href="/mypage" className="border-2 border-green-600 text-green-700 font-bold px-6 py-3 rounded-lg hover:bg-green-50">マイページへ</Link>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-2xl mx-auto px-4 py-10">
      <h1 className="text-3xl font-bold text-green-800 mb-2">ブログを書く</h1>
      <p className="text-gray-500 mb-6">チェックインした日の活動を詳しく記録しましょう</p>

      <div className="bg-green-50 rounded-xl p-4 mb-6 flex items-start gap-3">
        <span className="text-xl">💡</span>
        <div className="text-sm text-green-800">
          <p>チェックインした日のみブログを投稿できます。</p>
          <p className="mt-1">1日のブログ系獲得上限は <strong>100pt</strong>（つぶやき含む）です。現在の獲得済み: <strong>{earned}pt</strong></p>
        </div>
      </div>

      <form onSubmit={handleSubmit} className="bg-white rounded-2xl shadow p-6 space-y-5">
        <div>
          <label className="block font-semibold text-gray-700 mb-1">活動日 <span className="text-red-500">*</span></label>
          <input
            type="date"
            value={form.date}
            onChange={e => setForm(f => ({ ...f, date: e.target.value }))}
            max={today}
            className="w-full border border-gray-300 rounded-lg px-4 py-3 text-base focus:outline-none focus:ring-2 focus:ring-green-400"
          />
          {!checkedIn && (
            <p className="text-orange-600 text-sm mt-1">⚠️ この日のチェックインが必要です。<Link href="/checkin" className="underline">チェックインする</Link></p>
          )}
          {checkedIn && <p className="text-green-600 text-sm mt-1">✅ チェックイン済み</p>}
        </div>
        <div>
          <label className="block font-semibold text-gray-700 mb-1">活動の種類 <span className="text-red-500">*</span></label>
          <select
            value={form.activityType}
            onChange={e => setForm(f => ({ ...f, activityType: e.target.value }))}
            className="w-full border border-gray-300 rounded-lg px-4 py-3 text-base focus:outline-none focus:ring-2 focus:ring-green-400"
          >
            {ACTIVITY_TYPES.map(t => <option key={t}>{t}</option>)}
          </select>
        </div>
        <div>
          <label className="block font-semibold text-gray-700 mb-1">タイトル <span className="text-red-500">*</span></label>
          <input
            type="text"
            value={form.title}
            onChange={e => setForm(f => ({ ...f, title: e.target.value }))}
            disabled={!checkedIn}
            className="w-full border border-gray-300 rounded-lg px-4 py-3 text-base focus:outline-none focus:ring-2 focus:ring-green-400 disabled:bg-gray-100 disabled:text-gray-400"
            placeholder="今日の収穫が最高でした！"
          />
        </div>
        <div>
          <label className="block font-semibold text-gray-700 mb-1">
            本文 <span className="text-red-500">*</span>
            <span className="text-sm text-gray-400 ml-2">100文字以上</span>
          </label>
          <textarea
            value={form.body}
            onChange={e => setForm(f => ({ ...f, body: e.target.value }))}
            disabled={!checkedIn}
            rows={8}
            className="w-full border border-gray-300 rounded-lg px-4 py-3 text-base focus:outline-none focus:ring-2 focus:ring-green-400 disabled:bg-gray-100 disabled:text-gray-400 resize-none"
            placeholder={checkedIn ? '活動の様子や感想を詳しく書いてください（100文字以上）' : 'この日のチェックインが必要です'}
          />
          <p className={`text-sm mt-1 ${form.body.length >= 100 ? 'text-green-600' : 'text-gray-400'}`}>
            {form.body.length} / 100文字以上
          </p>
        </div>
        {error && <p className="text-red-500 text-sm">{error}</p>}
        {!canEarnMore && <p className="text-orange-500 text-sm">今日のブログ系ポイント上限（100pt）に達しています。投稿は可能ですがポイントは付与されません。</p>}
        <button
          type="submit"
          disabled={!checkedIn}
          className="w-full bg-green-600 text-white font-bold py-3 rounded-lg min-h-[48px] hover:bg-green-700 disabled:bg-gray-300 disabled:cursor-not-allowed transition-colors"
        >
          {checkedIn ? `投稿する${canEarnMore ? `（+${Math.min(50, 100 - earned)}pt）` : '（ポイントなし）'}` : 'チェックインが必要です'}
        </button>
      </form>
    </div>
  );
}
