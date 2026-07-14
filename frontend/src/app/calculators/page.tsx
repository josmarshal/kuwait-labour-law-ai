import React from 'react';
import Link from 'next/link';

export default function CalculatorsLanding() {
  return (
    <div className="max-w-6xl mx-auto px-4 py-12">
      <div className="text-center max-w-2xl mx-auto mb-16">
        <h1 className="text-3xl font-extrabold text-[var(--color-brand-secondary)] mb-4">LABOUR CALCULATORS</h1>
        <p className="text-lg text-[var(--color-text-secondary)]">
          Estimate employment entitlements using calculation rules linked to the indexed Kuwait labour-law sources.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        <CalculatorCard 
          title="END-OF-SERVICE BENEFIT" 
          description="Calculate your legal indemnity upon termination, resignation, or contract expiration." 
          href="/calculators/end-of-service"
          active={true}
        />
        <CalculatorCard 
          title="ANNUAL LEAVE VALUE" 
          description="Estimate the financial value of unused annual leave days." 
          href="/calculators/annual-leave"
          active={false}
        />
        <CalculatorCard 
          title="NOTICE PERIOD" 
          description="Calculate the required notice duration and final working date." 
          href="/calculators/notice-period"
          active={false}
        />
      </div>
    </div>
  );
}

function CalculatorCard({ title, description, href, active }: { title: string, description: string, href: string, active: boolean }) {
  if (!active) {
    return (
      <div className="bg-[var(--color-surface-elevated)] border border-[var(--color-border-default)] p-6 rounded-2xl shadow-sm opacity-60 flex flex-col items-start gap-4 cursor-not-allowed relative overflow-hidden">
        <div className="bg-gray-100 text-[10px] font-bold px-2 py-1 rounded text-gray-500 uppercase tracking-widest">
          Calculation rule not currently verified
        </div>
        <h2 className="text-lg font-bold text-[var(--color-text-primary)]">{title}</h2>
        <p className="text-sm text-[var(--color-text-secondary)] flex-1">{description}</p>
      </div>
    );
  }

  return (
    <Link href={href} className="block group h-full">
      <div className="bg-[var(--color-surface-elevated)] border border-[var(--color-border-default)] p-6 rounded-2xl shadow-sm hover:shadow-md hover:border-[var(--color-brand-primary)] transition-all flex flex-col items-start gap-4 h-full relative overflow-hidden">
        <div className="absolute top-0 right-0 w-24 h-24 bg-[var(--color-brand-primary)] opacity-5 rounded-bl-full"></div>
        <div className="bg-green-50 text-[10px] font-bold px-2 py-1 rounded text-[var(--color-brand-primary)] uppercase tracking-widest border border-green-100">
          Verified Rule Available
        </div>
        <h2 className="text-lg font-bold text-[var(--color-text-primary)] group-hover:text-[var(--color-brand-primary)] transition-colors">{title}</h2>
        <p className="text-sm text-[var(--color-text-secondary)] flex-1">{description}</p>
        <div className="text-sm font-semibold text-[var(--color-brand-primary)] flex items-center gap-1 mt-2">
          Start Calculation <span>→</span>
        </div>
      </div>
    </Link>
  );
}
