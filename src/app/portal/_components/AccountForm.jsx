'use client';

import { useState } from 'react';
import { useDispatch } from 'react-redux';
import { useRouter } from 'next/navigation';
import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight, Eye, EyeOff } from 'lucide-react';
import API from '@/services/api';
import { loginStart, loginSuccess, loginFail } from '@/store/authSlice';
import AccountShell, { dashboardFor, fieldClass } from './AccountShell';

export default function AccountForm({ register = false }) {
  const router = useRouter();
  const dispatch = useDispatch();
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState('');
  const [showPassword, setShowPassword] = useState(false);

  async function submit(event) {
    event.preventDefault();
    if (busy) return;
    const values = Object.fromEntries(new FormData(event.currentTarget));
    values.email = values.email.trim().toLowerCase();
    if (register) {
      values.name = values.name.trim();
      values.phone = values.phone.trim();
      if (!values.name || !/^\+?[() 0-9.-]+$/.test(values.phone) || !/^\d{7,15}$/.test(values.phone.replace(/\D/g, ''))) {
        setError('Enter your name and a phone number with 7 to 15 digits.');
        return;
      }
    }
    setBusy(true);
    setError('');
    dispatch(loginStart());
    try {
      const { data } = await API.post(register ? '/users/' : '/auth/login/', values, { timeout: 20000 });
      if (!data?.token || !['admin', 'client'].includes(data.role)) throw new Error('Invalid account response');
      dispatch(loginSuccess(data));
      router.replace(dashboardFor(data.role));
    } catch (err) {
      const status = err.response?.status;
      const message = status >= 400 && status < 500 && typeof err.response.data?.message === 'string'
        ? err.response.data.message
        : 'We could not connect to your account. Please try again or contact our team.';
      setError(message);
      setBusy(false);
      dispatch(loginFail(message));
    }
  }

  const labelClass = 'grid min-w-0 gap-2 text-sm font-bold';
  return (
    <AccountShell>
      <div className="an-wrap flex min-h-[calc(100svh-84px)] items-center py-7 sm:py-12">
        <div className="an-card mx-auto grid w-full max-w-xl overflow-hidden lg:max-w-5xl lg:grid-cols-[0.9fr_1.1fr]">
          <aside className="hidden min-w-0 flex-col bg-[var(--plum)] text-white lg:flex">
            <div className="relative min-h-[240px] flex-1">
              <Image src="/blog-post1.jpeg" alt="" fill sizes="460px" className="object-cover object-[65%_center]" />
            </div>
            <div className="px-10 py-9">
              <div className="mb-5 h-1 w-9 rounded bg-[var(--orange)]" />
              <p className="text-2xl font-bold leading-snug tracking-tight">Your manufacturing requests in one place.</p>
              <p className="mt-3 text-base leading-7 text-white/85">Review product details, follow progress and get in touch with our team.</p>
            </div>
          </aside>
          <div className="min-w-0 p-5 sm:p-10 lg:p-12">
            <p className="an-kicker">{register ? 'Partner registration' : 'Account access'}</p>
            <h1 className="mt-3 text-3xl font-extrabold leading-tight tracking-tight sm:text-4xl">
              {register ? 'Create your account' : 'Welcome back'}
            </h1>
            <p className="mt-3 leading-6 text-[var(--muted)]">
              {register ? 'Sign in before submitting a brief to track it in your account.' : 'Sign in with your partner or staff email.'}
            </p>
            <form onSubmit={submit} className="mt-7 grid gap-5" aria-busy={busy}>
              {register && (
                <div className="grid gap-5 sm:grid-cols-2">
                  <label className={labelClass}>Full name
                    <input className={fieldClass} name="name" autoComplete="name" required maxLength={120} />
                  </label>
                  <label className={labelClass}>Phone number
                    <input className={fieldClass} name="phone" autoComplete="tel" type="tel" required maxLength={32} />
                  </label>
                </div>
              )}
              <label className={labelClass}>Email address
                <input className={fieldClass} name="email" autoComplete={register ? 'email' : 'username'} type="email" required maxLength={254} />
              </label>
              <div className={labelClass}>
                <label htmlFor="account-password">Password</label>
                <div className="relative">
                  <input className={fieldClass + ' pr-14'} name="password" id="account-password"
                    type={showPassword ? 'text' : 'password'} autoComplete={register ? 'new-password' : 'current-password'}
                    minLength={register ? 8 : undefined} aria-describedby={register ? 'password-hint' : undefined} required />
                  <button type="button" className="absolute inset-y-0 right-0 grid w-12 place-items-center rounded-xl text-[var(--plum)]"
                    onClick={() => setShowPassword(!showPassword)} aria-label={showPassword ? 'Hide password' : 'Show password'}>
                    {showPassword ? <EyeOff size={19} /> : <Eye size={19} />}
                  </button>
                </div>
                {register && <p className="font-medium text-[var(--muted)]" id="password-hint">Use at least 8 characters.</p>}
              </div>
              {error && <p role="alert" className="rounded-lg bg-red-50 p-3 text-sm font-semibold text-red-900">{error}</p>}
              <button type="submit" className="an-btn w-full disabled:opacity-60" disabled={busy}>
                {busy ? 'Please wait…' : register ? 'Create account' : 'Sign in'}
                <ArrowRight size={17} aria-hidden="true" />
              </button>
            </form>
            <div className="mt-6 space-y-3 border-t border-[var(--line)] pt-5 text-sm leading-6 text-[var(--muted)]">
              <p>{register ? 'Already have an account? ' : 'New to Admire Nutra? '}
                <Link className="an-link" href={register ? '/admin/login' : '/portal/register'}>
                  {register ? 'Sign in' : 'Create a partner account'}
                </Link>
              </p>
              {register
                ? <p>Read our <Link href="/terms" className="underline">terms</Link> and <Link href="/privacy" className="underline">privacy policy</Link>.</p>
                : <Link href="/contact" className="underline underline-offset-4">Need help signing in?</Link>}
            </div>
          </div>
        </div>
      </div>
    </AccountShell>
  );
}
