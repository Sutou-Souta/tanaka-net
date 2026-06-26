'use client';
import { Post } from '@/lib/types';
import { toggleLike } from '@/lib/storage';
import { useAuth } from '@/lib/auth-context';
import { useRouter } from 'next/navigation';
import { useState } from 'react';

const ACTIVITY_COLORS: Record<string, string> = {
  '公園内菜園': 'bg-green-100 text-green-700',
  '収穫体験': 'bg-yellow-100 text-yellow-700',
  '種まき・苗植え': 'bg-lime-100 text-lime-700',
  '草刈り・除草': 'bg-emerald-100 text-emerald-700',
  '農業講座': 'bg-blue-100 text-blue-700',
  '収穫祭': 'bg-orange-100 text-orange-700',
  'その他': 'bg-gray-100 text-gray-700',
};

interface Props {
  post: Post;
  onUpdate?: () => void;
}

export default function PostCard({ post, onUpdate }: Props) {
  const { user } = useAuth();
  const router = useRouter();
  const [likes, setLikes] = useState(post.likes);

  const preview = post.body.length > 120 ? post.body.slice(0, 120) + '…' : post.body;
  const liked = user ? likes.includes(user.id) : false;

  function handleLike() {
    if (!user) { router.push('/auth'); return; }
    const updated = toggleLike(post.id, user.id);
    if (updated) setLikes([...updated.likes]);
    onUpdate?.();
  }

  const dateStr = new Date(post.createdAt).toLocaleDateString('ja-JP', { year: 'numeric', month: 'long', day: 'numeric' });

  return (
    <div className="bg-white rounded-xl shadow hover:shadow-md transition-shadow p-5">
      <div className="flex items-start justify-between gap-2 mb-2">
        <div>
          <span className="font-bold text-green-800">{post.nickname}</span>
          <span className="text-gray-400 text-sm ml-2">{dateStr}</span>
        </div>
        {post.activityType && (
          <span className={`text-xs px-2 py-1 rounded-full font-semibold whitespace-nowrap ${ACTIVITY_COLORS[post.activityType] || 'bg-gray-100 text-gray-700'}`}>
            {post.activityType}
          </span>
        )}
      </div>
      {post.type === 'blog' && post.title && (
        <h3 className="font-bold text-gray-800 text-lg mb-1">{post.title}</h3>
      )}
      <p className="text-gray-600 text-base leading-relaxed">{preview}</p>
      <div className="mt-3 flex items-center gap-2">
        <button
          onClick={handleLike}
          className={`flex items-center gap-1 px-3 py-1.5 rounded-full text-sm font-semibold transition-colors ${liked ? 'bg-red-100 text-red-500' : 'bg-gray-100 text-gray-500 hover:bg-red-50 hover:text-red-400'}`}
        >
          {liked ? '❤️' : '🤍'} {likes.length}
        </button>
      </div>
    </div>
  );
}
