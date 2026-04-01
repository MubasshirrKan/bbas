"use client";

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { ThemeToggle } from '@/components/ThemeToggle';
import { LanguageToggle } from '@/components/LanguageToggle';

export default function LoginPage() {
  const router = useRouter();
  const [emailPhone, setEmailPhone] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const isValid = emailPhone.trim() !== '' && password.trim() !== '';

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!isValid) return;

    setLoading(true);
    setError('');

    try {
      const res = await fetch('/api/auth/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ emailPhone, password })
      });
      const data = await res.json();

      if (data.success) {
        localStorage.setItem('token', data.token);
        if (data.user?.userType === 'ADMIN') {
          router.push('/admin/dashboard');
        } else if (data.user?.userType === 'OFFICER') {
          router.push('/admin/dashboard');
        } else {
          router.push('/owner/dashboard');
        }
      } else {
        setError(data.error || 'Login failed');
      }
    } catch (err) {
      setError('A network error occurred');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-[var(--bg-secondary)] text-[var(--text-primary)]">
      <div className="flex justify-end p-4 space-x-4">
        <LanguageToggle />
        <ThemeToggle />
      </div>

      <div className="flex-1 flex items-center justify-center p-4">
        <div className="bg-[var(--bg-primary)] border border-[var(--border-color)] rounded-xl shadow-xl w-full max-w-[400px] p-8">
          <div className="text-center mb-8">
            <h1 className="text-2xl font-bold text-green-700 dark:text-green-500 mb-2">Building Approval System</h1>
            <p className="text-[var(--text-secondary)]">Login to your account</p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-6">
            <div>
              <label className="block text-sm font-medium mb-1">Email or Phone</label>
              <input
                type="text"
                value={emailPhone}
                onChange={(e) => setEmailPhone(e.target.value)}
                className="w-full px-4 py-2 border rounded-md bg-transparent border-[var(--border-color)] focus:outline-none focus:ring-2 focus:ring-green-500"
                placeholder="Enter email or phone"
              />
              {emailPhone.trim() === '' && (
                <p className="text-red-500 text-xs mt-1">Field is required</p>
              )}
            </div>

            <div>
              <label className="block text-sm font-medium mb-1">Password</label>
              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full px-4 py-2 border rounded-md bg-transparent border-[var(--border-color)] focus:outline-none focus:ring-2 focus:ring-green-500"
                placeholder="Enter password"
              />
              {password.trim() === '' && (
                <p className="text-red-500 text-xs mt-1">Field is required</p>
              )}
            </div>

            {error && <div className="text-red-500 text-sm text-center font-medium bg-red-100 dark:bg-red-900/30 p-2 rounded">{error}</div>}

            <button
              type="submit"
              disabled={!isValid || loading}
              className={`w-full py-2 px-4 rounded-md font-medium text-white transition-colors duration-200 
                ${!isValid || loading ? 'bg-green-400 cursor-not-allowed' : 'bg-green-700 hover:bg-green-800'}`}
            >
              {loading ? (
                <span className="flex items-center justify-center">
                  <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-white" fill="none" viewBox="0 0 24 24">
                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                  </svg>
                  Logging in...
                </span>
              ) : 'Login'}
            </button>
          </form>

          <div className="mt-6 text-center text-sm">
            <span className="text-[var(--text-secondary)]">New user? </span>
            <Link href="/register" className="text-green-600 hover:text-green-700 font-medium">Register here</Link>
          </div>
        </div>
      </div>
    </div>
  );
}
