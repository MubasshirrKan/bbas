"use client";

import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import { ThemeToggle } from '@/components/ThemeToggle';
import { LanguageToggle } from '@/components/LanguageToggle';

export default function OwnerLayout({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const router = useRouter();

  const handleLogout = () => {
    localStorage.removeItem('token');
    router.push('/login');
  };

  return (
    <div className="min-h-screen bg-[var(--bg-secondary)] flex flex-col sm:flex-row">
      {/* Sidebar */}
      <aside className="w-full sm:w-64 bg-[var(--bg-primary)] border-r border-[var(--border-color)] p-4 flex flex-col">
        <div className="text-xl font-bold text-green-700 dark:text-green-500 mb-8 border-b pb-4">
          BBAS
        </div>

        <nav className="flex-1 space-y-2">
          <Link 
            href="/owner/dashboard" 
            className={`block px-4 py-2 rounded-md ${pathname === '/owner/dashboard' ? 'bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-400 font-medium' : 'hover:bg-gray-100 dark:hover:bg-gray-800 text-[var(--text-secondary)]'}`}
          >
            Dashboard
          </Link>
          <Link 
            href="/owner/application/new" 
            className={`block px-4 py-2 rounded-md ${pathname === '/owner/application/new' ? 'bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-400 font-medium' : 'hover:bg-gray-100 dark:hover:bg-gray-800 text-[var(--text-secondary)]'}`}
          >
            New Application
          </Link>
        </nav>

        <div className="mt-auto border-t pt-4 space-y-4">
          <button onClick={handleLogout} className="w-full text-left px-4 py-2 text-red-600 hover:bg-red-50 dark:hover:bg-red-900/20 rounded-md">
            Logout
          </button>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 flex flex-col h-screen overflow-y-auto">
        <header className="bg-[var(--bg-primary)] p-4 border-b border-[var(--border-color)] flex justify-end space-x-4 items-center sticky top-0 z-10">
          <LanguageToggle />
          <ThemeToggle />
        </header>
        <div className="p-6 text-[var(--text-primary)] relative flex-1">
          {children}
        </div>
      </main>
    </div>
  );
}
