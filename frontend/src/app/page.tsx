import React from 'react';
import Link from 'next/link';

export default function Home() {
  return (
    <div className="flex-1 flex flex-col items-center pt-16 px-4 pb-24">
      {/* HERO SECTION */}
      <div className="w-full max-w-4xl text-center space-y-6 mb-12">
        <h1 className="text-4xl md:text-5xl lg:text-6xl font-extrabold text-[var(--color-brand-secondary)] tracking-tight leading-tight">
          Understand Kuwait Labour Law.<br/>
          <span className="text-[var(--color-brand-primary)]">Backed by Sources.</span>
        </h1>
        <p className="text-lg md:text-xl text-[var(--color-text-secondary)] max-w-2xl mx-auto">
          Ask employment-law questions and receive source-grounded answers linked to the relevant Kuwait labour-law materials.
        </p>
        
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-4">
          <Link href="/ask" className="w-full sm:w-auto bg-[var(--color-brand-primary)] text-white px-8 py-3 rounded-full font-semibold hover:bg-[var(--color-brand-primary-hover)] transition-colors shadow-sm">
            ASK A QUESTION
          </Link>
          <Link href="/calculators" className="w-full sm:w-auto bg-[var(--color-surface-elevated)] text-[var(--color-brand-secondary)] border border-[var(--color-border-default)] px-8 py-3 rounded-full font-semibold hover:bg-[var(--color-surface-secondary)] transition-colors shadow-sm">
            CALCULATE ENTITLEMENT
          </Link>
        </div>
        
        {/* Trust Indicators */}
        <div className="flex flex-wrap items-center justify-center gap-6 pt-8 text-sm font-medium text-[var(--color-text-muted)]">
          <div className="flex items-center gap-2"><span aria-hidden>⚖️</span> Source-grounded answers</div>
          <div className="flex items-center gap-2"><span aria-hidden>📄</span> Article-level citations</div>
          <div className="flex items-center gap-2"><span aria-hidden>🌍</span> Multilingual support</div>
        </div>
      </div>

      {/* HERO QUESTION INPUT */}
      <div className="w-full max-w-3xl mb-16 relative">
        <form action="/ask" className="relative shadow-md rounded-2xl bg-[var(--color-surface-elevated)] p-2 flex items-center border border-[var(--color-border-default)] focus-within:ring-2 focus-within:ring-[var(--color-brand-primary)] transition-shadow">
          <input 
            type="text" 
            name="q"
            placeholder="e.g. Can my employer force me to take annual leave?" 
            className="flex-1 px-4 py-3 bg-transparent outline-none text-lg text-[var(--color-text-primary)] placeholder-[var(--color-text-muted)]"
          />
          <button type="submit" className="bg-[var(--color-brand-primary)] text-white rounded-xl px-6 py-3 font-semibold hover:bg-[var(--color-brand-primary-hover)] transition-colors">
            Ask
          </button>
        </form>
        <p className="text-center text-xs text-[var(--color-text-muted)] mt-4">
          Do not enter your Civil ID, passport number, bank details, or passwords.
        </p>
      </div>

      {/* SUGGESTED QUESTION CARDS */}
      <div className="w-full max-w-5xl">
        <h2 className="text-sm font-bold tracking-widest uppercase text-[var(--color-text-muted)] mb-6 text-center">Suggested Topics</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          <QuestionCard 
            category="ANNUAL LEAVE" 
            question="Can my employer decide when I take annual leave?" 
          />
          <QuestionCard 
            category="END OF SERVICE" 
            question="Calculate my end-of-service benefit." 
          />
          <QuestionCard 
            category="NOTICE PERIOD" 
            question="What notice period applies to me?" 
          />
          <QuestionCard 
            category="TERMINATION" 
            question="What are my rights if my contract is terminated?" 
          />
          <QuestionCard 
            category="DOMESTIC WORKERS" 
            question="What weekly rest rights apply to domestic workers?" 
          />
          <QuestionCard 
            category="ARTICLE EXPLAINER" 
            question="Explain Article 70 in simple language." 
          />
        </div>
      </div>
    </div>
  );
}

function QuestionCard({ category, question }: { category: string, question: string }) {
  return (
    <Link href={`/ask?q=${encodeURIComponent(question)}`} className="block group">
      <div className="bg-[var(--color-surface-elevated)] border border-[var(--color-border-default)] p-6 rounded-2xl shadow-sm hover:shadow-md transition-all h-full flex flex-col items-start gap-3">
        <span className="text-[10px] font-bold tracking-wider text-[var(--color-brand-primary)] bg-green-50 px-2 py-1 rounded-md uppercase">
          {category}
        </span>
        <p className="text-[var(--color-text-primary)] font-medium leading-snug group-hover:text-[var(--color-brand-primary)] transition-colors">
          "{question}"
        </p>
      </div>
    </Link>
  );
}

