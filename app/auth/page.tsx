'use client';
import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { useAuth } from '@/lib/auth-context';
import { getUserByEmail, saveUser, addPointHistory } from '@/lib/storage';
import { User } from '@/lib/types';

function genId() {
  return Math.random().toString(36).slice(2) + Date.now().toString(36);
}

export default function AuthPage() {
  const [tab, setTab] = useState<'login' | 'register'>('login');
  const [form, setForm] = useState({ nickname: '', email: '', password: '', confirm: '' });
  const [error, setError] = useState('');
  const { login } = useAuth();
  const router = useRouter();

  function handleLogin(e: React.FormEvent) {
    e.preventDefault();
    setError('');
    const user = getUserByEmail(form.email);
    if (!user || user.password !== form.password) {
      setError('メールアドレスまたはパスワードが正しくありません');
      return;
    }
    login(user);
    router.push('/mypage');
  }

  function handleRegister(e: React.FormEvent) {
    e.preventDefault();
    setError('');
    if (!form.nickname.trim()) { setError('ニックネームを入力してください'); return; }
    if (!form.email.trim()) { setError('メールアドレスを入力してください'); return; }
    if (form.password.length < 6) { setError('パスワードは6文字以上で入力してください'); return; }
    if (form.password !== form.confirm) { setError('パスワードが一致しません'); return; }
    if (getUserByEmail(form.email)) { setError('このメールアドレスはすでに登録されています'); return; }

    const newUser: User = {
      id: genId(),
      nickname: form.nickname,
      email: form.email,
      password: form.password,
      points: 50,
      createdAt: new Date().toISOString().slice(0, 10),
    };
    saveUser(newUser);
    addPointHistory({ id: genId(), userId: newUser.id, date: newUser.createdAt, action: '新規登録', points: 50 });
    login(newUser);
    router.push('/mypage');
  }

  const field = (label: string, type: string, key: keyof typeof form, placeholder: string) => (
    <div>
      <label className="block font-semibold text-gray-700 mb-1">{label}</label>
      <input
        type={type}
        value={form[key]}
        onChange={e => setForm(f => ({ ...f, [key]: e.target.value }))}
        className="w-full border border-gray-300 rounded-lg px-4 py-3 text-base focus:outline-none focus:ring-2 focus:ring-green-400"
        placeholder={placeholder}
      />
    </div>
  );

  return (
    <div className="max-w-md mx-auto px-4 py-12">
      <h1 className="text-3xl font-bold text-green-800 text-center mb-8">たなかポイント広場</h1>
      <div className="flex rounded-xl overflow-hidden border border-green-200 mb-6">
        {(['login', 'register'] as const).map(t => (
          <button
            key={t}
            onClick={() => { setTab(t); setError(''); }}
            className={`flex-1 py-3 font-bold text-base transition-colors ${tab === t ? 'bg-green-600 text-white' : 'bg-white text-green-700 hover:bg-green-50'}`}
          >
            {t === 'login' ? 'ログイン' : '新規登録'}
          </button>
        ))}
      </div>

      {error && <div className="bg-red-50 border border-red-200 text-red-700 rounded-lg px-4 py-3 mb-4">{error}</div>}

      {tab === 'login' ? (
        <form onSubmit={handleLogin} className="bg-white rounded-2xl shadow p-6 space-y-4">
          {field('メールアドレス', 'email', 'email', 'example@email.com')}
          {field('パスワード', 'password', 'password', '••••••')}
          <button type="submit" className="w-full bg-green-600 text-white font-bold py-3 rounded-lg min-h-[48px] hover:bg-green-700 transition-colors">
            ログイン
          </button>
          <p className="text-center text-sm text-gray-500">
            アカウントをお持ちでない方は{' '}
            <button type="button" onClick={() => setTab('register')} className="text-green-600 font-semibold underline">新規登録</button>
          </p>
        </form>
      ) : (
        <form onSubmit={handleRegister} className="bg-white rounded-2xl shadow p-6 space-y-4">
          <div className="bg-green-50 border border-green-200 rounded-lg px-4 py-3 text-green-800 text-sm font-semibold text-center">
            🎉 新規登録で 50ポイント プレゼント！
          </div>
          {field('ニックネーム', 'text', 'nickname', 'たなか太郎')}
          {field('メールアドレス', 'email', 'email', 'example@email.com')}
          {field('パスワード（6文字以上）', 'password', 'password', '••••••')}
          {field('パスワード（確認）', 'password', 'confirm', '••••••')}
          <button type="submit" className="w-full bg-green-600 text-white font-bold py-3 rounded-lg min-h-[48px] hover:bg-green-700 transition-colors">
            登録してポイントをもらう
          </button>
          <p className="text-center text-sm text-gray-500">
            すでにアカウントをお持ちの方は{' '}
            <button type="button" onClick={() => setTab('login')} className="text-green-600 font-semibold underline">ログイン</button>
          </p>
        </form>
      )}
    </div>
  );
}
