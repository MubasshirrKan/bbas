"use client";

import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import { ThemeToggle } from '@/components/ThemeToggle';
import { LanguageToggle } from '@/components/LanguageToggle';

export default function AdminLayout({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const router = useRouter();

  const handleLogout = () => {
    localStorage.removeItem('token');
    router.push('/login');
  };

  const navs = [
    { label: 'Dashboard', path: '/admin/dashboard' },
    { label: 'Batch Analysis', path: '/admin/batch' },
    { label: 'Analytics', path: '/admin/analytics' },
  ];

  return (
    <div className="min-h-screen bg-[var(--bg-secondary)] flex flex-col sm:flex-row">
      <aside className="w-full sm:w-64 bg-[var(--bg-primary)] border-r border-[var(--border-color)] p-4 flex flex-col">
        <div className="text-xl font-bold text-blue-700 dark:text-blue-500 mb-8 border-b pb-4">
          BBAS Admin
        </div>
        <nav className="flex-1 space-y-2">
          {navs.map(nav => (
            <Link 
              key={nav.path}
              href={nav.path} 
              className={`block px-4 py-2 rounded-md ${pathname === nav.path ? 'bg-blue-100 text-blue-800 dark:bg-blue-900/30 dark:text-blue-400 font-medium' : 'hover:bg-gray-100 dark:hover:bg-gray-800 text-[var(--text-secondary)]'}`}
            >
              {nav.label}
            </Link>
          ))}
        </nav>
        <div className="mt-auto border-t pt-4 space-y-4">
          <button onClick={handleLogout} className="w-full text-left px-4 py-2 text-red-600 hover:bg-red-50 dark:hover:bg-red-900/20 rounded-md">
            Logout
          </button>
        </div>
      </aside>

      <main className="flex-1 flex flex-col h-screen overflow-y-auto">
        <header className="bg-[var(--bg-primary)] p-4 border-b border-[var(--border-color)] flex justify-end space-x-4 items-center sticky top-0 z-10">
          <LanguageToggle />
          <ThemeToggle />
        </header>
        <div className="p-6 text-[var(--text-primary)] fade-in">
          {children}
        </div>
      </main>
    </div>
  );
}
