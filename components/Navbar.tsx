'use client';
import Link from 'next/link';
import { useState } from 'react';
import { useAuth } from '@/lib/auth-context';

export default function Navbar() {
  const { user, logout } = useAuth();
  const [open, setOpen] = useState(false);

  return (
    <nav className="bg-green-700 text-white shadow-md sticky top-0 z-50">
      <div className="max-w-5xl mx-auto px-4 flex items-center justify-between h-14">
        <Link href="/" className="text-xl font-bold tracking-wide hover:opacity-80">
          🌿 たなかネット
        </Link>
        {/* Desktop nav */}
        <div className="hidden md:flex items-center gap-5 text-sm font-medium">
          <Link href="/" className="hover:opacity-80">トップ</Link>
          <Link href="/point-hiroba" className="hover:opacity-80">ポイント広場</Link>
          <Link href="/posts" className="hover:opacity-80">投稿一覧</Link>
          {user ? (
            <>
              <Link href="/mypage" className="hover:opacity-80">マイページ</Link>
              <button onClick={logout} className="bg-white text-green-700 px-3 py-1 rounded font-bold hover:bg-green-50">
                ログアウト
              </button>
            </>
          ) : (
            <Link href="/auth" className="bg-white text-green-700 px-3 py-1 rounded font-bold hover:bg-green-50">
              ログイン
            </Link>
          )}
        </div>
        {/* Mobile hamburger */}
        <button className="md:hidden" onClick={() => setOpen(o => !o)} aria-label="メニュー">
          <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            {open
              ? <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              : <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />}
          </svg>
        </button>
      </div>
      {open && (
        <div className="md:hidden bg-green-800 px-4 pb-4 flex flex-col gap-3 text-sm font-medium">
          <Link href="/" onClick={() => setOpen(false)} className="py-2 border-b border-green-700">トップ</Link>
          <Link href="/point-hiroba" onClick={() => setOpen(false)} className="py-2 border-b border-green-700">ポイント広場</Link>
          <Link href="/posts" onClick={() => setOpen(false)} className="py-2 border-b border-green-700">投稿一覧</Link>
          {user ? (
            <>
              <Link href="/mypage" onClick={() => setOpen(false)} className="py-2 border-b border-green-700">マイページ</Link>
              <button onClick={() => { logout(); setOpen(false); }} className="text-left py-2">ログアウト</button>
            </>
          ) : (
            <Link href="/auth" onClick={() => setOpen(false)} className="py-2">ログイン / 新規登録</Link>
          )}
        </div>
      )}
    </nav>
  );
}
