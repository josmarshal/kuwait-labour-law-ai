import React from 'react';

export default function SourcesPage() {
  return (
    <div className="max-w-6xl mx-auto px-4 py-12">
      <div className="text-center max-w-2xl mx-auto mb-16">
        <h1 className="text-3xl font-extrabold text-[var(--color-brand-secondary)] mb-4">LEGAL SOURCES</h1>
        <p className="text-lg text-[var(--color-text-secondary)]">
          This service answers legal questions using indexed source materials. You can inspect the transparency logs of the exact sources used by the AI below.
        </p>
      </div>

      {/* Filters */}
      <div className="flex flex-wrap gap-2 mb-8 pb-6 border-b border-[var(--color-border-default)]">
        <button className="px-4 py-2 text-sm font-bold rounded-full bg-[var(--color-brand-secondary)] text-white">All Sources</button>
        <button className="px-4 py-2 text-sm font-medium rounded-full bg-[var(--color-surface-elevated)] border border-[var(--color-border-default)] text-[var(--color-text-secondary)] hover:bg-[var(--color-surface-secondary)]">Private Sector</button>
        <button className="px-4 py-2 text-sm font-medium rounded-full bg-[var(--color-surface-elevated)] border border-[var(--color-border-default)] text-[var(--color-text-secondary)] hover:bg-[var(--color-surface-secondary)]">Domestic Workers</button>
        <button className="px-4 py-2 text-sm font-medium rounded-full bg-[var(--color-surface-elevated)] border border-[var(--color-border-default)] text-[var(--color-text-secondary)] hover:bg-[var(--color-surface-secondary)]">Arabic</button>
        <button className="px-4 py-2 text-sm font-medium rounded-full bg-[var(--color-surface-elevated)] border border-[var(--color-border-default)] text-[var(--color-text-secondary)] hover:bg-[var(--color-surface-secondary)]">English</button>
      </div>

      <div className="space-y-4">
        <SourceCard 
          title="Kuwait Private Sector Labour Law (No. 6 of 2010)"
          type="Legal Document"
          language="English"
          authority="Verified translation"
          version="v1.0"
          lastVerified="13 Jul 2026"
          articles={150}
        />
        <SourceCard 
          title="قانون العمل في القطاع الأهلي (رقم 6 لسنة 2010)"
          type="Legal Document"
          language="Arabic"
          authority="Official legislation"
          version="v1.0"
          lastVerified="13 Jul 2026"
          articles={150}
        />
        <SourceCard 
          title="Domestic Workers Law (No. 68 of 2015)"
          type="Legal Document"
          language="English"
          authority="Verified translation"
          version="v1.0"
          lastVerified="13 Jul 2026"
          articles={53}
        />
      </div>
    </div>
  );
}

function SourceCard({ title, type, language, authority, version, lastVerified, articles }: any) {
  let authorityColor = 'text-[var(--color-text-secondary)] bg-gray-50 border-gray-200';
  if (authority === 'Official legislation') authorityColor = 'text-[var(--color-brand-primary)] bg-green-50 border-green-200';
  if (authority === 'Verified translation') authorityColor = 'text-[var(--color-status-information)] bg-blue-50 border-blue-200';

  return (
    <div className="bg-[var(--color-surface-elevated)] border border-[var(--color-border-default)] p-6 rounded-2xl shadow-sm flex flex-col md:flex-row md:items-center justify-between gap-6">
      <div className="flex-1">
        <div className="flex gap-2 mb-3">
          <span className="text-[10px] uppercase font-bold tracking-wider px-2 py-1 rounded bg-gray-100 text-gray-600">{type}</span>
          <span className="text-[10px] uppercase font-bold tracking-wider px-2 py-1 rounded bg-gray-100 text-gray-600">{language}</span>
          <span className={`text-[10px] uppercase font-bold tracking-wider px-2 py-1 rounded border ${authorityColor}`}>{authority}</span>
        </div>
        <h2 className="text-xl font-bold text-[var(--color-text-primary)]" dir="auto">{title}</h2>
        <div className="mt-3 flex gap-6 text-sm text-[var(--color-text-muted)]">
          <div><strong className="text-[var(--color-text-secondary)]">Version:</strong> {version}</div>
          <div><strong className="text-[var(--color-text-secondary)]">Indexed Articles:</strong> {articles}</div>
          <div><strong className="text-[var(--color-text-secondary)]">Last Verified:</strong> {lastVerified}</div>
        </div>
      </div>
      
      <button className="px-6 py-2.5 bg-transparent border border-[var(--color-border-default)] text-[var(--color-text-primary)] font-semibold rounded-lg hover:bg-[var(--color-surface-secondary)] transition-colors shrink-0">
        View Source
      </button>
    </div>
  );
}
