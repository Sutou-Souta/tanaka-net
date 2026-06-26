'use client';
import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { useAuth } from '@/lib/auth-context';
import { addPost, addPointHistory, updateUserPoints, getBlogPointsEarnedToday } from '@/lib/storage';
import Link from 'next/link';

function genId() { return Math.random().toString(36).slice(2) + Date.now().toString(36); }

export default function NewTweetPage() {
  const { user, refresh } = useAuth();
  const router = useRouter();
  const today = new Date().toISOString().slice(0, 10);
  const [body, setBody] = useState('');
  const [error, setError] = useState('');
  const [done, setDone] = useState(false);

  useEffect(() => {
    if (!user) router.push('/auth');
  }, [user, router]);

  if (!user) return null;

  const earned = getBlogPointsEarnedToday(user.id, today);
  const canEarn = earned < 100;

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!body.trim()) { setError('つぶやきを入力してください'); return; }
    if (body.length > 140) { setError('140文字以内で入力してください'); return; }

    addPost({
      id: genId(), userId: user!.id, nickname: user!.nickname,
      type: 'tweet', body,
      likes: [], createdAt: new Date().toISOString(),
    });

    if (canEarn) {
      const pts = Math.min(5, 100 - earned);
      updateUserPoints(user!.id, pts);
      addPointHistory({ id: genId(), userId: user!.id, date: today, action: 'つぶやき投稿', points: pts });
    }
    refresh();
    setDone(true);
  }

  if (done) {
    return (
      <div className="max-w-xl mx-auto px-4 py-16 text-center">
        <div className="text-5xl mb-4">💬</div>
        <h2 className="text-2xl font-bold text-green-800 mb-2">つぶやきを投稿しました！</h2>
        <p className="text-gray-600 mb-6">{canEarn ? '5ptが付与されました。' : 'ポイント上限のため付与なし。'}</p>
        <div className="flex gap-3 justify-center">
          <Link href="/posts" className="bg-green-600 text-white font-bold px-6 py-3 rounded-lg hover:bg-green-700">投稿一覧へ</Link>
          <button onClick={() => { setDone(false); setBody(''); }} className="border-2 border-green-600 text-green-700 font-bold px-6 py-3 rounded-lg hover:bg-green-50">続けてつぶやく</button>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-xl mx-auto px-4 py-10">
      <h1 className="text-3xl font-bold text-green-800 mb-2">つぶやく</h1>
      <p className="text-gray-500 mb-6">140文字以内の短い投稿です。チェックイン不要でいつでも投稿できます。</p>
      <form onSubmit={handleSubmit} className="bg-white rounded-2xl shadow p-6 space-y-4">
        <div>
          <textarea
            value={body}
            onChange={e => setBody(e.target.value)}
            maxLength={140}
            rows={5}
            className="w-full border border-gray-300 rounded-lg px-4 py-3 text-base focus:outline-none focus:ring-2 focus:ring-green-400 resize-none"
            placeholder="今日の活動の感想や気づきをシェアしましょう！"
          />
          <p className={`text-sm mt-1 text-right ${body.length > 130 ? 'text-orange-500' : 'text-gray-400'}`}>
            {body.length} / 140
          </p>
        </div>
        {error && <p className="text-red-500 text-sm">{error}</p>}
        {!canEarn && <p className="text-orange-500 text-sm">今日のポイント上限（100pt）に達しています。投稿は可能ですがポイントは付与されません。</p>}
        <button type="submit" className="w-full bg-green-600 text-white font-bold py-3 rounded-lg min-h-[48px] hover:bg-green-700 transition-colors">
          {canEarn ? 'つぶやく（+5pt）' : 'つぶやく（ポイントなし）'}
        </button>
      </form>
    </div>
  );
}
