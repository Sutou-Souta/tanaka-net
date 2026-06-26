'use client';
import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { useAuth } from '@/lib/auth-context';
import { getUserByEmail, addCheckin, addPointHistory, updateUserPoints, hasCheckedInOnDate } from '@/lib/storage';
import { ACTIVITY_TYPES } from '@/lib/types';
import Link from 'next/link';

function genId() { return Math.random().toString(36).slice(2) + Date.now().toString(36); }

export default function CheckinPage() {
  const { user, refresh } = useAuth();
  const router = useRouter();
  const today = new Date().toISOString().slice(0, 10);
  const [form, setForm] = useState({ email: '', activity: ACTIVITY_TYPES[0], date: today });
  const [error, setError] = useState('');
  const [done, setDone] = useState(false);
  const [earnedPts, setEarnedPts] = useState(0);

  useEffect(() => {
    if (user) setForm(f => ({ ...f, email: user.email }));
  }, [user]);

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError('');
    const found = getUserByEmail(form.email);
    if (!found) { setError('このメールアドレスは登録されていません。先に新規登録してください。'); return; }

    const alreadyDone = hasCheckedInOnDate(found.id, form.date);
    addCheckin({ id: genId(), userId: found.id, date: form.date, activityName: form.activity });

    let pts = 0;
    if (!alreadyDone) {
      pts = 30;
      updateUserPoints(found.id, pts);
      addPointHistory({ id: genId(), userId: found.id, date: form.date, action: `チェックイン（${form.activity}）`, points: pts });
    }
    setEarnedPts(alreadyDone ? 0 : pts);
    refresh();
    setDone(true);
  }

  if (done) {
    return (
      <div className="max-w-xl mx-auto px-4 py-16 text-center">
        <div className="text-5xl mb-4">✅</div>
        <h2 className="text-2xl font-bold text-green-800 mb-2">チェックイン完了！</h2>
        {earnedPts > 0
          ? <p className="text-gray-600 mb-2">{earnedPts}ポイントが付与されました。</p>
          : <p className="text-gray-600 mb-2">本日はすでにチェックイン済みのためポイントの付与はありません。</p>
        }
        <p className="text-green-700 font-semibold mb-6">今日はブログ投稿が解放されています！</p>
        <div className="flex flex-col sm:flex-row gap-3 justify-center">
          <Link href="/posts/new/blog" className="bg-green-600 text-white font-bold px-6 py-3 rounded-lg hover:bg-green-700">ブログを書く</Link>
          <Link href="/mypage" className="border-2 border-green-600 text-green-700 font-bold px-6 py-3 rounded-lg hover:bg-green-50">マイページへ</Link>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-xl mx-auto px-4 py-10">
      <h1 className="text-3xl font-bold text-green-800 mb-2">チェックイン</h1>
      <p className="text-gray-500 mb-6">活動会場のQRコードを読み取った方はこちらから記録してください。</p>

      <div className="bg-green-50 border border-green-200 rounded-xl p-4 mb-6">
        <p className="text-green-800 text-sm font-semibold">📲 チェックイン完了で <strong>+30pt</strong></p>
        <p className="text-green-700 text-sm mt-1">チェックインした日はブログ投稿が解放されます</p>
      </div>

      <form onSubmit={handleSubmit} className="bg-white rounded-2xl shadow p-6 space-y-5">
        <div>
          <label className="block font-semibold text-gray-700 mb-1">登録済みメールアドレス <span className="text-red-500">*</span></label>
          <input
            type="email"
            value={form.email}
            onChange={e => setForm(f => ({ ...f, email: e.target.value }))}
            className="w-full border border-gray-300 rounded-lg px-4 py-3 text-base focus:outline-none focus:ring-2 focus:ring-green-400"
            placeholder="example@email.com"
          />
          {!user && (
            <p className="text-sm text-gray-500 mt-1">
              アカウントをお持ちでない方は先に<Link href="/auth" className="text-green-600 underline">新規登録</Link>してください。
            </p>
          )}
        </div>
        <div>
          <label className="block font-semibold text-gray-700 mb-1">活動の種類 <span className="text-red-500">*</span></label>
          <select
            value={form.activity}
            onChange={e => setForm(f => ({ ...f, activity: e.target.value }))}
            className="w-full border border-gray-300 rounded-lg px-4 py-3 text-base focus:outline-none focus:ring-2 focus:ring-green-400"
          >
            {ACTIVITY_TYPES.map(t => <option key={t}>{t}</option>)}
          </select>
        </div>
        <div>
          <label className="block font-semibold text-gray-700 mb-1">活動日 <span className="text-red-500">*</span></label>
          <input
            type="date"
            value={form.date}
            onChange={e => setForm(f => ({ ...f, date: e.target.value }))}
            max={today}
            className="w-full border border-gray-300 rounded-lg px-4 py-3 text-base focus:outline-none focus:ring-2 focus:ring-green-400"
          />
        </div>
        {error && <p className="text-red-500 text-sm">{error}</p>}
        <button type="submit" className="w-full bg-green-600 text-white font-bold py-3 rounded-lg min-h-[48px] hover:bg-green-700 transition-colors">
          チェックインする（+30pt）
        </button>
      </form>
    </div>
  );
}
