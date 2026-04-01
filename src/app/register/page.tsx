"use client";

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { ThemeToggle } from '@/components/ThemeToggle';
import { LanguageToggle } from '@/components/LanguageToggle';

export default function RegisterPage() {
  const router = useRouter();
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [agree, setAgree] = useState(false);
  
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const [step, setStep] = useState(1);
  const [otp, setOtp] = useState('');

  // Validations
  const isValidPhone = /^01[3-9]\d{8}$/.test(phone);
  const isValidPassword = password.length >= 12;
  const isMatch = password === confirmPassword;
  const isValidEmail = email === '' || /^\S+@\S+\.\S+$/.test(email);

  const isForm1Valid = isValidPhone && isValidPassword && isMatch && isValidEmail && agree;

  const handleRegister = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!isForm1Valid) return;

    setLoading(true);
    setError('');

    try {
      const res = await fetch('/api/auth/register', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ phone, email, password })
      });
      const data = await res.json();

      if (data.success) {
        setStep(2); // Move to OTP
      } else {
        setError(data.error || 'Registration failed');
      }
    } catch (err) {
      setError('A network error occurred');
    } finally {
      setLoading(false);
    }
  };

  const handleVerifyOTP = async (e: React.FormEvent) => {
    e.preventDefault();
    if (otp.length !== 6) return;
    
    setLoading(true);
    setError('');

    try {
      const res = await fetch('/api/auth/verify-otp', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ phone, otp_code: otp })
      });
      const data = await res.json();

      if (data.verified) {
        router.push('/login');
      } else {
        setError(data.error || 'Invalid OTP');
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
            <h1 className="text-2xl font-bold text-green-700 dark:text-green-500 mb-2">Create Account</h1>
            <p className="text-[var(--text-secondary)]">Register as a building owner</p>
          </div>

          {step === 1 ? (
            <form onSubmit={handleRegister} className="space-y-4">
              <div>
                <label className="block text-sm font-medium mb-1">Phone Number *</label>
                <input
                  type="text"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  className="w-full px-4 py-2 border rounded-md bg-transparent border-[var(--border-color)] focus:outline-none focus:ring-2 focus:ring-green-500"
                  placeholder="01XXXXXXXXX"
                />
                {phone && !isValidPhone && <p className="text-red-500 text-xs mt-1">Must be valid Bangladesh number starting with 01</p>}
              </div>

              <div>
                <label className="block text-sm font-medium mb-1">Email (Optional)</label>
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full px-4 py-2 border rounded-md bg-transparent border-[var(--border-color)] focus:outline-none focus:ring-2 focus:ring-green-500"
                  placeholder="name@example.com"
                />
              </div>

              <div>
                <label className="block text-sm font-medium mb-1">Password *</label>
                <input
                  type="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="w-full px-4 py-2 border rounded-md bg-transparent border-[var(--border-color)] focus:outline-none focus:ring-2 focus:ring-green-500"
                  placeholder="Min 12 characters"
                />
                {password && !isValidPassword && <p className="text-red-500 text-xs mt-1">Minimum 12 characters</p>}
              </div>

              <div>
                <label className="block text-sm font-medium mb-1">Confirm Password *</label>
                <input
                  type="password"
                  value={confirmPassword}
                  onChange={(e) => setConfirmPassword(e.target.value)}
                  className="w-full px-4 py-2 border rounded-md bg-transparent border-[var(--border-color)] focus:outline-none focus:ring-2 focus:ring-green-500"
                  placeholder="Confirm password"
                />
                {confirmPassword && !isMatch && <p className="text-red-500 text-xs mt-1">Passwords do not match</p>}
              </div>

              <div className="flex items-center space-x-2 pt-2">
                <input 
                  type="checkbox" 
                  id="terms" 
                  checked={agree}
                  onChange={(e) => setAgree(e.target.checked)}
                  className="w-4 h-4 text-green-600 focus:ring-green-500" 
                />
                <label htmlFor="terms" className="text-sm">I agree to terms and conditions</label>
              </div>

              {error && <div className="text-red-500 text-sm text-center font-medium bg-red-100 dark:bg-red-900/30 p-2 rounded">{error}</div>}

              <button
                type="submit"
                disabled={!isForm1Valid || loading}
                className={`w-full py-2 px-4 rounded-md font-medium text-white transition-colors duration-200 mt-4
                  ${!isForm1Valid || loading ? 'bg-green-400 cursor-not-allowed' : 'bg-green-700 hover:bg-green-800'}`}
              >
                {loading ? 'Registering...' : 'Register'}
              </button>
            </form>
          ) : (
            <form onSubmit={handleVerifyOTP} className="space-y-6">
              <div className="text-center text-sm text-green-600 bg-green-50 dark:bg-green-900/20 p-3 rounded mb-4">
                Verification code sent to your phone!
              </div>

              <div>
                <label className="block text-sm font-medium mb-1">Enter 6-digit OTP</label>
                <input
                  type="text"
                  value={otp}
                  onChange={(e) => setOtp(e.target.value)}
                  maxLength={6}
                  className="w-full px-4 py-3 text-center tracking-widest text-xl border rounded-md bg-transparent border-[var(--border-color)] focus:outline-none focus:ring-2 focus:ring-green-500"
                  placeholder="123456"
                />
              </div>

              {error && <div className="text-red-500 text-sm text-center font-medium bg-red-100 dark:bg-red-900/30 p-2 rounded">{error}</div>}

              <button
                type="submit"
                disabled={otp.length !== 6 || loading}
                className={`w-full py-2 px-4 rounded-md font-medium text-white transition-colors duration-200
                  ${otp.length !== 6 || loading ? 'bg-green-400 cursor-not-allowed' : 'bg-green-700 hover:bg-green-800'}`}
              >
                {loading ? 'Verifying...' : 'Verify & Continue'}
              </button>
            </form>
          )}

          <div className="mt-6 text-center text-sm">
            <span className="text-[var(--text-secondary)]">Already have an account? </span>
            <Link href="/login" className="text-green-600 hover:text-green-700 font-medium">Login here</Link>
          </div>
        </div>
      </div>
    </div>
  );
}
