import React from 'react';
import Link from 'next/link';

export default function ArticlePage({ params }: { params: { id: string } }) {
  // In reality, this data would be fetched using params.id
  const articleId = params.id || '51';

  return (
    <div className="max-w-4xl mx-auto px-4 py-12">
      <Link href="/law" className="text-sm font-medium text-[var(--color-brand-primary)] hover:underline mb-8 inline-block">
        ← Back to Law Explorer
      </Link>

      <div className="bg-[var(--color-surface-elevated)] border border-[var(--color-border-default)] shadow-sm rounded-2xl overflow-hidden mb-8">
        {/* Header */}
        <div className="bg-[var(--color-surface-secondary)] px-8 py-6 border-b border-[var(--color-border-default)]">
          <div className="flex flex-wrap gap-2 mb-4">
            <span className="text-[10px] font-bold uppercase tracking-wider bg-white border border-[var(--color-border-default)] px-2 py-1 rounded text-[var(--color-text-secondary)]">Kuwait Private Sector Labour Law (2010)</span>
            <span className="text-[10px] font-bold uppercase tracking-wider bg-blue-50 border border-blue-200 px-2 py-1 rounded text-[var(--color-status-information)]">English Translation</span>
          </div>
          <h1 className="text-3xl font-extrabold text-[var(--color-text-primary)]">Article {articleId}</h1>
          <p className="text-[var(--color-text-secondary)] mt-1">End of Service Indemnity</p>
        </div>

        {/* Original Text */}
        <div className="p-8 border-b border-[var(--color-border-default)]">
          <h2 className="text-xs font-bold tracking-widest text-[var(--color-text-muted)] uppercase mb-4">Original Legal Text</h2>
          <div className="prose prose-sm max-w-none text-[var(--color-text-primary)] leading-loose">
            <p>The worker shall be entitled to an end of service indemnity as follows:</p>
            <ol className="list-decimal pl-5 space-y-2">
              <li>Fifteen days remuneration for each of the first five years.</li>
              <li>One month remuneration for every year thereafter.</li>
            </ol>
            <p>The total of the indemnity shall not exceed one and a half year remuneration for workers who are paid on a monthly basis.</p>
          </div>
        </div>

        {/* AI Explainer Box */}
        <div className="p-8 bg-green-50">
          <div className="flex justify-between items-center mb-4">
            <h2 className="text-xs font-bold tracking-widest text-[var(--color-brand-primary)] uppercase flex items-center gap-2">
              <span aria-hidden>🤖</span> AI-Assisted Explanation
            </h2>
            <Link href={`/ask?q=Does+Article+${articleId}+apply+to+me`} className="text-xs font-semibold bg-white text-[var(--color-brand-primary)] border border-green-200 px-3 py-1.5 rounded shadow-sm hover:bg-gray-50 transition-colors">
              Ask about my situation
            </Link>
          </div>
          <div className="text-sm text-[var(--color-text-primary)] leading-relaxed space-y-4">
            <p>This Article explains how much money you receive when your job ends (your "indemnity").</p>
            <ul className="list-disc pl-5 space-y-1 text-[var(--color-text-secondary)]">
              <li>For your <strong>first 5 years</strong>, you get paid for 15 days of work for every year you worked.</li>
              <li>From <strong>year 6 onwards</strong>, you get paid for a full month (30 days) for every year you worked.</li>
              <li>There is a maximum limit: Your total payout cannot be more than 18 months (one and a half years) of your current salary.</li>
            </ul>
          </div>
        </div>
      </div>

    </div>
  );
}
