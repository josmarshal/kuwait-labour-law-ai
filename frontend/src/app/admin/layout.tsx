import React from 'react';
import Link from 'next/link';

export default function AdminLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <div className="flex min-h-[calc(100vh-65px)] bg-gray-50">
      {/* Admin Sidebar */}
      <aside className="w-64 bg-[var(--color-surface-elevated)] border-r border-[var(--color-border-default)] hidden md:block">
        <div className="p-4 border-b border-[var(--color-border-default)]">
          <h2 className="font-bold text-[var(--color-brand-secondary)] text-sm tracking-widest uppercase">Admin Portal</h2>
        </div>
        <nav className="p-4 space-y-2 text-sm font-medium text-[var(--color-text-secondary)]">
          <Link href="/admin" className="block px-3 py-2 rounded bg-green-50 text-[var(--color-brand-primary)]">Dashboard Overview</Link>
          <Link href="/admin/sources" className="block px-3 py-2 rounded hover:bg-[var(--color-surface-secondary)]">Source Management</Link>
          <Link href="/admin/source-monitor" className="block px-3 py-2 rounded hover:bg-[var(--color-surface-secondary)]">Website Monitor</Link>
          <Link href="/admin/rag-health" className="block px-3 py-2 rounded hover:bg-[var(--color-surface-secondary)]">RAG Health Diagnostics</Link>
          <Link href="/admin/query-quality" className="block px-3 py-2 rounded hover:bg-[var(--color-surface-secondary)]">Query Quality Review</Link>
          <Link href="/admin/settings" className="block px-3 py-2 rounded hover:bg-[var(--color-surface-secondary)]">System Settings</Link>
        </nav>
      </aside>

      {/* Admin Content Area */}
      <main className="flex-1 overflow-y-auto">
        {children}
      </main>
    </div>
  );
}
