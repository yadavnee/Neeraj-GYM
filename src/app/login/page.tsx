"use client";
import React, { useState } from 'react';
import { useRouter } from 'next/navigation';
import { loginUser, registerUser } from '../../lib/actions';

export default function LoginPage() {
  const [isLogin, setIsLogin] = useState(true);
  const [error, setError] = useState('');
  const router = useRouter();

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setError('');
    const formData = new FormData(e.currentTarget);

    const res = isLogin ? await loginUser(formData) : await registerUser(formData);

    if (res?.error) {
      setError(res.error);
    } else {
      router.push('/dashboard');
    }
  }

  return (
    <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', minHeight: 'calc(100vh - 90px)', padding: '40px' }}>
      <form onSubmit={handleSubmit} className="glass-panel" style={{ padding: '36px', width: '100%', maxWidth: '420px', display: 'flex', flexDirection: 'column', gap: '18px' }}>
        <h2 style={{ fontSize: '1.8rem', textAlign: 'center', marginBottom: '8px' }}>
          {isLogin ? 'MEMBER ' : 'CREATE '}
          <span style={{ color: 'var(--accent-electric-blue)' }}>ACCOUNT</span>
        </h2>

        {error && <div style={{ color: '#fca5a5', textAlign: 'center', padding: '10px', background: 'rgba(220, 38, 38, 0.14)', borderRadius: '6px', border: '1px solid rgba(220, 38, 38, 0.35)' }}>{error}</div>}

        {!isLogin && (
          <input name="name" type="text" placeholder="Full Name" required style={{ width: '100%', padding: '13px', background: '#0b0f17', border: '1px solid #334155', color: 'white', borderRadius: '6px', outline: 'none' }} />
        )}
        <input name="email" type="email" placeholder="Email Address" required style={{ width: '100%', padding: '13px', background: '#0b0f17', border: '1px solid #334155', color: 'white', borderRadius: '6px', outline: 'none' }} />
        <input name="password" type="password" placeholder="Password" required style={{ width: '100%', padding: '13px', background: '#0b0f17', border: '1px solid #334155', color: 'white', borderRadius: '6px', outline: 'none' }} />

        <button type="submit" className="btn-primary" style={{ width: '100%', marginTop: '6px' }}>{isLogin ? 'SIGN IN' : 'CREATE ACCOUNT'}</button>

        <p style={{ textAlign: 'center', color: 'var(--text-secondary)', marginTop: '12px', cursor: 'pointer', fontSize: '0.92rem' }} onClick={() => setIsLogin(!isLogin)}>
          {isLogin ? "New member? Create an account." : 'Already registered? Sign in.'}
        </p>
      </form>
    </div>
  );
}
