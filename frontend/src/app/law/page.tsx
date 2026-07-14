import React from 'react';
import Link from 'next/link';

export default function LawExplorer() {
  return (
    <div className="max-w-7xl mx-auto px-4 py-12 flex flex-col md:flex-row gap-8">
      
      {/* Left Sidebar */}
      <div className="w-full md:w-64 shrink-0">
        <h1 className="text-xl font-bold text-[var(--color-brand-secondary)] mb-6">Explore the Law</h1>
        
        <div className="space-y-4">
          <div>
            <h2 className="text-xs font-bold uppercase tracking-widest text-[var(--color-text-muted)] mb-2">Available Laws</h2>
            <div className="flex flex-col gap-2">
              <button className="text-left px-3 py-2 bg-[var(--color-surface-elevated)] border border-[var(--color-brand-primary)] text-[var(--color-brand-primary)] font-semibold rounded-md shadow-sm">
                Private Sector Law (2010)
              </button>
              <button className="text-left px-3 py-2 bg-transparent text-[var(--color-text-secondary)] hover:bg-[var(--color-surface-elevated)] border border-transparent hover:border-[var(--color-border-default)] rounded-md transition-colors">
                Domestic Workers Law (2015)
              </button>
            </div>
          </div>

          <div className="pt-4 border-t border-[var(--color-border-default)]">
            <h2 className="text-xs font-bold uppercase tracking-widest text-[var(--color-text-muted)] mb-2">Chapters</h2>
            <div className="flex flex-col gap-1 text-sm text-[var(--color-text-secondary)]">
              <button className="text-left px-2 py-1.5 hover:text-[var(--color-brand-primary)] hover:bg-[var(--color-surface-elevated)] rounded">Chapter 1: General Provisions</button>
              <button className="text-left px-2 py-1.5 hover:text-[var(--color-brand-primary)] hover:bg-[var(--color-surface-elevated)] rounded">Chapter 2: Employment Contracts</button>
              <button className="text-left px-2 py-1.5 text-[var(--color-brand-primary)] font-medium bg-[var(--color-surface-elevated)] rounded shadow-sm">Chapter 3: Wages & Working Hours</button>
              <button className="text-left px-2 py-1.5 hover:text-[var(--color-brand-primary)] hover:bg-[var(--color-surface-elevated)] rounded">Chapter 4: Leave</button>
              <button className="text-left px-2 py-1.5 hover:text-[var(--color-brand-primary)] hover:bg-[var(--color-surface-elevated)] rounded">Chapter 5: End of Service</button>
            </div>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="flex-1">
        <div className="mb-6 relative">
          <input 
            type="text" 
            placeholder="Search this law..." 
            className="w-full bg-[var(--color-surface-elevated)] border border-[var(--color-border-default)] rounded-lg pl-10 pr-4 py-3 outline-none focus:ring-2 focus:ring-[var(--color-brand-primary)]"
          />
          <span className="absolute left-3 top-3.5 opacity-50" aria-hidden>🔍</span>
        </div>

        <div className="space-y-4">
          <ArticleCard 
            id="51" 
            title="End of Service Indemnity" 
            preview="The worker shall be entitled to an end of service indemnity as follows: 15 days remuneration for each of the first five years..."
          />
          <ArticleCard 
            id="53" 
            title="Resignation Multipliers" 
            preview="If the worker resigns, he shall be entitled to half of the indemnity if the period of service is not less than three years and not more than five years..."
          />
          <ArticleCard 
            id="55" 
            title="Deductions" 
            preview="The employer may deduct from the worker's end of service indemnity any debts or loans due to the employer..."
          />
        </div>
      </div>

    </div>
  );
}

function ArticleCard({ id, title, preview }: { id: string, title: string, preview: string }) {
  return (
    <div className="bg-[var(--color-surface-elevated)] border border-[var(--color-border-default)] p-5 rounded-xl shadow-sm hover:border-[var(--color-brand-primary)] transition-colors group">
      <div className="flex justify-between items-start mb-2">
        <h3 className="font-bold text-[var(--color-text-primary)] group-hover:text-[var(--color-brand-primary)] transition-colors">
          ARTICLE {id} <span className="mx-2 opacity-30">|</span> <span className="font-medium text-[var(--color-text-secondary)]">{title}</span>
        </h3>
      </div>
      <p className="text-sm text-[var(--color-text-secondary)] leading-relaxed italic border-l-2 border-[var(--color-border-default)] pl-3 mb-4">
        "{preview}"
      </p>
      <div className="flex gap-3">
        <Link href={`/law/article/${id}`} className="text-xs font-semibold bg-[var(--color-surface-secondary)] text-[var(--color-text-primary)] border border-[var(--color-border-default)] px-3 py-1.5 rounded hover:bg-[var(--color-border-default)] transition-colors">
          Read Article
        </Link>
        <Link href={`/ask?q=Explain+Article+${id}`} className="text-xs font-semibold bg-green-50 text-[var(--color-brand-primary)] border border-green-200 px-3 py-1.5 rounded hover:bg-green-100 transition-colors">
          Ask AI to explain
        </Link>
      </div>
    </div>
  );
}
