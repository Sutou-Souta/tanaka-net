'use client';
import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { useAuth } from '@/lib/auth-context';
import { getUserPointHistory, getUserPosts } from '@/lib/storage';
import { PointHistory, Post } from '@/lib/types';
import PostCard from '@/components/PostCard';
import Link from 'next/link';

export default function MyPage() {
  const { user, logout, refresh } = useAuth();
  const router = useRouter();
  const [history, setHistory] = useState<PointHistory[]>([]);
  const [posts, setPosts] = useState<Post[]>([]);
  const [tab, setTab] = useState<'blog' | 'tweet'>('blog');
  const [showExchange, setShowExchange] = useState(false);

  useEffect(() => {
    if (!user) { router.push('/auth'); return; }
    setHistory(getUserPointHistory(user.id));
    setPosts(getUserPosts(user.id));
  }, [user, router]);

  if (!user) return null;

  const myPosts = posts.filter(p => p.type === tab);

  return (
    <div className="max-w-3xl mx-auto px-4 py-10">
      <h1 className="text-3xl font-bold text-green-800 mb-6">マイページ</h1>

      {/* Points */}
      <div className="bg-gradient-to-br from-green-600 to-green-400 text-white rounded-2xl p-8 mb-6 text-center shadow-lg">
        <p className="text-green-100 font-semibold mb-1">@{user.nickname}</p>
        <p className="text-6xl font-extrabold mb-1">{user.points.toLocaleString()}</p>
        <p className="text-green-100 text-lg">ポイント</p>
        <button
          onClick={() => setShowExchange(true)}
          className="mt-5 bg-white text-green-700 font-bold px-6 py-2.5 rounded-full hover:bg-green-50 transition-colors min-h-[44px]"
        >
          🎁 ポイント交換
        </button>
      </div>

      {showExchange && (
        <div className="fixed inset-0 bg-black/40 flex items-center justify-center z-50 px-4" onClick={() => setShowExchange(false)}>
          <div className="bg-white rounded-2xl shadow-xl p-8 max-w-sm w-full text-center" onClick={e => e.stopPropagation()}>
            <p className="text-3xl mb-3">🚧</p>
            <h3 className="text-xl font-bold text-green-800 mb-2">近日公開予定</h3>
            <p className="text-gray-600 mb-5">ポイント交換コンテンツを準備中です。楽しみにお待ちください！</p>
            <button onClick={() => setShowExchange(false)} className="bg-green-600 text-white font-bold px-6 py-2.5 rounded-lg hover:bg-green-700">閉じる</button>
          </div>
        </div>
      )}

      {/* Quick actions */}
      <div className="grid grid-cols-3 gap-3 mb-6">
        <Link href="/checkin" className="bg-green-50 border border-green-200 rounded-xl p-4 text-center hover:bg-green-100 transition-colors">
          <p className="text-2xl">📲</p>
          <p className="text-sm font-semibold text-green-800 mt-1">チェックイン</p>
        </Link>
        <Link href="/posts/new/blog" className="bg-green-50 border border-green-200 rounded-xl p-4 text-center hover:bg-green-100 transition-colors">
          <p className="text-2xl">📝</p>
          <p className="text-sm font-semibold text-green-800 mt-1">ブログ</p>
        </Link>
        <Link href="/posts/new/tweet" className="bg-green-50 border border-green-200 rounded-xl p-4 text-center hover:bg-green-100 transition-colors">
          <p className="text-2xl">💬</p>
          <p className="text-sm font-semibold text-green-800 mt-1">つぶやき</p>
        </Link>
      </div>

      {/* Point history */}
      <div className="bg-white rounded-2xl shadow p-6 mb-6">
        <h2 className="text-xl font-bold text-green-800 mb-4">ポイント履歴</h2>
        {history.length === 0 ? (
          <p className="text-gray-400 text-center py-4">まだ履歴がありません</p>
        ) : (
          <div className="space-y-2">
            {history.slice(0, 20).map(h => (
              <div key={h.id} className="flex items-center justify-between py-2.5 border-b border-gray-100 last:border-0">
                <div>
                  <p className="font-medium text-gray-800">{h.action}</p>
                  <p className="text-sm text-gray-400">{h.date}</p>
                </div>
                <span className="font-bold text-green-700">+{h.points}pt</span>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* My posts */}
      <div className="bg-white rounded-2xl shadow p-6 mb-6">
        <h2 className="text-xl font-bold text-green-800 mb-4">自分の投稿</h2>
        <div className="flex rounded-xl overflow-hidden border border-green-200 mb-4">
          {(['blog', 'tweet'] as const).map(t => (
            <button key={t} onClick={() => setTab(t)}
              className={`flex-1 py-2.5 font-bold text-sm transition-colors ${tab === t ? 'bg-green-600 text-white' : 'bg-white text-green-700 hover:bg-green-50'}`}>
              {t === 'blog' ? '📝 ブログ' : '💬 つぶやき'}
            </button>
          ))}
        </div>
        {myPosts.length === 0 ? (
          <p className="text-gray-400 text-center py-4">まだ投稿がありません</p>
        ) : (
          <div className="space-y-3">
            {myPosts.map(post => <PostCard key={post.id} post={post} />)}
          </div>
        )}
      </div>

      <button
        onClick={() => { logout(); router.push('/'); }}
        className="w-full border-2 border-red-300 text-red-600 font-bold py-3 rounded-xl hover:bg-red-50 min-h-[48px] transition-colors"
      >
        ログアウト
      </button>
    </div>
  );
}
