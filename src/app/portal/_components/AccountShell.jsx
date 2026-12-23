'use client';

import Image from 'next/image';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useDispatch } from 'react-redux';
import { ArrowLeft, LogOut } from 'lucide-react';
import { logout } from '@/store/authSlice';

export function dashboardFor(role) {
  if (role === 'admin') return '/admin/dashboard';
  if (role === 'client') return '/portal/dashboard';
  return '/admin/login';
}

export const fieldClass = 'block w-full min-w-0 min-h-12 rounded-xl border border-[#b6aebf] bg-white px-3 text-base font-medium text-[var(--ink)] focus:border-[var(--plum)] focus:outline-2 focus:outline-offset-2 focus:outline-[var(--plum)]';

export default function AccountShell({ user, children }) {
  const dispatch = useDispatch();
  const router = useRouter();

  function signOut() {
    dispatch(logout());
    router.replace('/admin/login');
  }

  return (
    <div className="min-h-screen bg-[var(--mist)] text-[var(--ink)] [overflow-wrap:anywhere]">
      <header className="border-b border-[var(--line)] bg-white shadow-sm">
        <div className="an-wrap flex min-h-20 flex-wrap items-center justify-between gap-x-3 py-3">
          <Link href="/" aria-label="Admire Nutra home">
            <Image src="/admire-nutra-logo.png" alt="Admire Nutra" width={1208} height={470}
              className="h-auto w-[120px] sm:w-[155px]" />
          </Link>
          {user ? (
            <div className="flex items-center gap-5">
              <span className="hidden max-w-64 truncate text-sm font-semibold sm:inline">{user.name}</span>
              <button type="button" onClick={signOut} className="an-link min-h-11">
                <LogOut size={17} aria-hidden="true" /> Sign out
              </button>
            </div>
          ) : (
            <Link href="/" className="an-link min-h-11">
              <ArrowLeft size={17} aria-hidden="true" /> Back to site
            </Link>
          )}
        </div>
      </header>
      {children}
    </div>
  );
}
