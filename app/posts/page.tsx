'use client';
import { useState, useEffect } from 'react';
import { Post } from '@/lib/types';
import { getPosts } from '@/lib/storage';
import PostCard from '@/components/PostCard';
import Link from 'next/link';
import { useAuth } from '@/lib/auth-context';

export default function PostsPage() {
  const { user } = useAuth();
  const [tab, setTab] = useState<'blog' | 'tweet'>('blog');
  const [posts, setPosts] = useState<Post[]>([]);

  useEffect(() => {
    setPosts(getPosts());
  }, []);

  const filtered = posts.filter(p => p.type === tab);

  return (
    <div className="max-w-3xl mx-auto px-4 py-10">
      <div className="flex items-center justify-between mb-6 flex-wrap gap-3">
        <h1 className="text-3xl font-bold text-green-800">みんなの投稿</h1>
        {user && (
          <div className="flex gap-2">
            <Link href="/posts/new/tweet" className="bg-green-100 text-green-700 font-bold px-4 py-2 rounded-lg hover:bg-green-200 min-h-[48px] flex items-center transition-colors">
              💬 つぶやく
            </Link>
            <Link href="/posts/new/blog" className="bg-green-600 text-white font-bold px-4 py-2 rounded-lg hover:bg-green-700 min-h-[48px] flex items-center transition-colors">
              📝 ブログを書く
            </Link>
          </div>
        )}
      </div>

      {/* Tab */}
      <div className="flex rounded-xl overflow-hidden border border-green-200 mb-6">
        {(['blog', 'tweet'] as const).map(t => (
          <button
            key={t}
            onClick={() => setTab(t)}
            className={`flex-1 py-3 font-bold text-base transition-colors ${tab === t ? 'bg-green-600 text-white' : 'bg-white text-green-700 hover:bg-green-50'}`}
          >
            {t === 'blog' ? '📝 ブログ' : '💬 つぶやき'}
          </button>
        ))}
      </div>

      {filtered.length === 0 ? (
        <div className="text-center py-16 text-gray-400">
          <p className="text-4xl mb-3">🌱</p>
          <p>まだ投稿がありません</p>
          {user && (
            <Link href={tab === 'blog' ? '/posts/new/blog' : '/posts/new/tweet'} className="mt-4 inline-block text-green-600 underline">
              最初の投稿をしてみましょう
            </Link>
          )}
        </div>
      ) : (
        <div className="space-y-4">
          {filtered.map(post => (
            <PostCard key={post.id} post={post} onUpdate={() => setPosts(getPosts())} />
          ))}
        </div>
      )}

      {!user && (
        <div className="mt-8 bg-green-50 border border-green-200 rounded-xl p-5 text-center">
          <p className="text-gray-700 mb-3">いいね・返信はログインが必要です</p>
          <Link href="/auth" className="bg-green-600 text-white font-bold px-6 py-3 rounded-lg min-h-[48px] inline-flex items-center hover:bg-green-700 transition-colors">
            ログイン / 新規登録
          </Link>
        </div>
      )}
    </div>
  );
}
