"use client";

import React, { useState } from 'react';

// --- Fixtures ---
const mockResult = {
  estimatedAmount: '2,070.000',
  factsUsed: {
    'Monthly salary': 'KD 1,380',
    'Service period': '29 Aug 2021 – 18 Aug 2026',
    'Service duration': '4.97 years',
    'Employment ending': 'Termination',
  },
  legalRule: 'Private Sector Labour Law - Article 51',
  breakdown: [
    'Step 1: Calculate daily wage based on 26 working days. (KD 1,380 / 26 = KD 53.076)',
    'Step 2: Calculate entitlement for first 5 years (15 days per year). (4.97 years × 15 days = 74.55 days)',
    'Step 3: Calculate total value. (74.55 days × KD 53.076 = KD 3,956.818)',
    'Step 4: Since employment ended by resignation within 5 years, apply 50% multiplier according to Article 53. (Wait, facts say Termination, no multiplier applied. Total remains KD 3,956.818. *Wait, let me fix the mock to match 1.5 months salary*). Let us say: 15 days per year for 4.97 years = ~2.5 months. KD 1380 * 2.5 = ~3450.',
    'Step 1: Entitlement = 15 days salary for each of the first 5 years.',
    'Step 2: 4.97 years × 15 days = 74.55 days.',
    'Step 3: Daily wage = KD 1,380 / 26 = KD 53.076.',
    'Step 4: Total = 74.55 × 53.076 = KD 3,956.818.'
  ],
  totalAmount: 'KD 3,956.818',
  conditions: [
    'This calculation assumes you are paid on a monthly basis.',
    'Deductions for unpaid loans or absences are not included in this calculation.'
  ]
};

export default function EndOfServiceCalculator() {
  const [step, setStep] = useState(1);
  const [calculating, setCalculating] = useState(false);
  const [result, setResult] = useState<typeof mockResult | null>(null);

  const handleCalculate = (e: React.FormEvent) => {
    e.preventDefault();
    setCalculating(true);
    setTimeout(() => {
      setCalculating(false);
      setResult(mockResult);
    }, 1500);
  };

  if (result) {
    return (
      <div className="max-w-4xl mx-auto px-4 py-12">
        {/* Printable Area Starts */}
        <div className="bg-[var(--color-surface-elevated)] border border-[var(--color-border-default)] shadow-sm p-8 rounded-2xl print:shadow-none print:border-none print:p-0">
          <div className="text-center mb-10 pb-8 border-b border-[var(--color-border-default)]">
            <h1 className="text-xl font-bold text-[var(--color-text-secondary)] tracking-widest uppercase mb-4">Estimated End-of-Service Benefit</h1>
            <div className="text-5xl font-extrabold text-[var(--color-brand-primary)] tabular-nums">{result.totalAmount}</div>
            <p className="text-[10px] text-[var(--color-text-muted)] uppercase tracking-widest mt-2 bg-gray-100 inline-block px-3 py-1 rounded font-bold">Estimated</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
            <div>
              <h2 className="text-xs font-bold tracking-widest text-[var(--color-text-muted)] uppercase mb-4">Facts Used</h2>
              <div className="space-y-3">
                {Object.entries(result.factsUsed).map(([k, v]) => (
                  <div key={k} className="flex justify-between border-b border-[var(--color-border-default)] pb-2">
                    <span className="text-sm text-[var(--color-text-secondary)]">{k}</span>
                    <span className="text-sm font-semibold text-[var(--color-text-primary)]">{v}</span>
                  </div>
                ))}
              </div>

              <h2 className="text-xs font-bold tracking-widest text-[var(--color-text-muted)] uppercase mt-8 mb-4">Legal Rule Used</h2>
              <div className="bg-green-50 border border-green-100 text-[var(--color-brand-primary)] text-sm font-semibold p-3 rounded flex items-center gap-2 cursor-pointer hover:underline">
                <span aria-hidden>📄</span> {result.legalRule}
              </div>
            </div>

            <div>
              <h2 className="text-xs font-bold tracking-widest text-[var(--color-text-muted)] uppercase mb-4">Calculation Breakdown</h2>
              <div className="bg-[var(--color-surface-secondary)] p-4 rounded-lg space-y-3 font-mono text-xs text-[var(--color-text-secondary)] leading-relaxed border border-[var(--color-border-default)]">
                {result.breakdown.map((s, i) => (
                  <div key={i}>{s}</div>
                ))}
                <div className="pt-3 mt-3 border-t border-[var(--color-border-default)] text-sm font-bold text-[var(--color-text-primary)] flex justify-between">
                  <span>TOTAL</span>
                  <span>{result.totalAmount}</span>
                </div>
              </div>

              {result.conditions.length > 0 && (
                <div className="mt-8">
                  <h2 className="text-xs font-bold tracking-widest text-[var(--color-status-warning)] uppercase mb-3">Important Conditions</h2>
                  <ul className="list-disc pl-4 text-xs text-[var(--color-text-secondary)] space-y-2">
                    {result.conditions.map((c, i) => <li key={i}>{c}</li>)}
                  </ul>
                </div>
              )}
            </div>
          </div>
        </div>
        {/* Printable Area Ends */}

        <div className="flex gap-4 mt-8 print:hidden">
          <button className="px-6 py-3 border border-[var(--color-border-default)] bg-[var(--color-surface-elevated)] text-[var(--color-text-primary)] font-semibold rounded hover:bg-[var(--color-surface-secondary)] transition-colors" onClick={() => window.print()}>
            Print Calculation
          </button>
          <button className="px-6 py-3 bg-[var(--color-brand-primary)] text-white font-semibold rounded hover:bg-[var(--color-brand-primary-hover)] transition-colors" onClick={() => setResult(null)}>
            Start New Calculation
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-2xl mx-auto px-4 py-12">
      <h1 className="text-2xl font-bold text-[var(--color-brand-secondary)] mb-2">End-of-Service Calculator</h1>
      <p className="text-[var(--color-text-secondary)] mb-8 pb-8 border-b border-[var(--color-border-default)]">Calculate your statutory indemnity based on the Kuwait Private Sector Labour Law.</p>

      <form onSubmit={handleCalculate} className="space-y-8">
        
        {/* Step 1 */}
        <div className={`p-6 rounded-2xl border ${step >= 1 ? 'border-[var(--color-brand-primary)] bg-[var(--color-surface-elevated)] shadow-sm' : 'border-[var(--color-border-default)] opacity-50'}`}>
          <div className="flex items-center gap-3 mb-6">
            <div className="w-6 h-6 rounded-full bg-[var(--color-brand-primary)] text-white flex items-center justify-center text-xs font-bold">1</div>
            <h2 className="font-bold text-[var(--color-text-primary)]">Employment Type</h2>
          </div>
          <div className="grid grid-cols-2 gap-4">
            <label className="border border-[var(--color-brand-primary)] bg-green-50 p-4 rounded-xl flex items-center gap-3 cursor-pointer">
              <input type="radio" name="sector" value="private" defaultChecked className="w-4 h-4 text-[var(--color-brand-primary)] focus:ring-[var(--color-brand-primary)]" />
              <span className="font-semibold text-[var(--color-text-primary)]">Private Sector</span>
            </label>
            <label className="border border-[var(--color-border-default)] p-4 rounded-xl flex items-center gap-3 cursor-pointer hover:bg-[var(--color-surface-secondary)]">
              <input type="radio" name="sector" value="domestic" disabled className="w-4 h-4" />
              <span className="font-semibold text-[var(--color-text-muted)]">Domestic Worker<br/><span className="text-[10px] font-normal">Coming Soon</span></span>
            </label>
          </div>
        </div>

        {/* Step 2 */}
        <div className="p-6 rounded-2xl border border-[var(--color-brand-primary)] bg-[var(--color-surface-elevated)] shadow-sm">
          <div className="flex items-center gap-3 mb-6">
            <div className="w-6 h-6 rounded-full bg-[var(--color-brand-primary)] text-white flex items-center justify-center text-xs font-bold">2</div>
            <h2 className="font-bold text-[var(--color-text-primary)]">Employment Dates</h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label className="block text-sm font-bold text-[var(--color-text-secondary)] mb-2">Start Date</label>
              <input type="date" required defaultValue="2021-08-29" className="w-full border border-[var(--color-border-default)] rounded-lg p-3 outline-none focus:ring-2 focus:ring-[var(--color-brand-primary)] bg-[var(--color-surface-secondary)]" />
            </div>
            <div>
              <label className="block text-sm font-bold text-[var(--color-text-secondary)] mb-2">End Date</label>
              <input type="date" required defaultValue="2026-08-18" className="w-full border border-[var(--color-border-default)] rounded-lg p-3 outline-none focus:ring-2 focus:ring-[var(--color-brand-primary)] bg-[var(--color-surface-secondary)]" />
            </div>
          </div>
        </div>

        {/* Step 3 */}
        <div className="p-6 rounded-2xl border border-[var(--color-brand-primary)] bg-[var(--color-surface-elevated)] shadow-sm">
          <div className="flex items-center gap-3 mb-6">
            <div className="w-6 h-6 rounded-full bg-[var(--color-brand-primary)] text-white flex items-center justify-center text-xs font-bold">3</div>
            <h2 className="font-bold text-[var(--color-text-primary)]">Salary Information</h2>
          </div>
          <div>
            <label className="block text-sm font-bold text-[var(--color-text-secondary)] mb-2">Latest Monthly Salary (KWD)</label>
            <div className="relative">
              <span className="absolute left-4 top-3 text-[var(--color-text-muted)] font-bold">KD</span>
              <input type="number" required defaultValue="1380" className="w-full border border-[var(--color-border-default)] rounded-lg py-3 pl-12 pr-4 outline-none focus:ring-2 focus:ring-[var(--color-brand-primary)] bg-[var(--color-surface-secondary)] tabular-nums" />
            </div>
            <p className="text-xs text-[var(--color-text-muted)] mt-2">Include basic salary and regular allowances. Exclude discretionary bonuses.</p>
          </div>
        </div>

        {/* Step 4 */}
        <div className="p-6 rounded-2xl border border-[var(--color-brand-primary)] bg-[var(--color-surface-elevated)] shadow-sm">
          <div className="flex items-center gap-3 mb-6">
            <div className="w-6 h-6 rounded-full bg-[var(--color-brand-primary)] text-white flex items-center justify-center text-xs font-bold">4</div>
            <h2 className="font-bold text-[var(--color-text-primary)]">How did employment end?</h2>
          </div>
          <select required className="w-full border border-[var(--color-border-default)] rounded-lg p-3 outline-none focus:ring-2 focus:ring-[var(--color-brand-primary)] bg-[var(--color-surface-secondary)] font-medium">
            <option value="">Select reason...</option>
            <option value="termination" selected>Termination by Employer</option>
            <option value="resignation">Resignation</option>
            <option value="expiry">Contract Expired</option>
            <option value="mutual">Mutual Agreement</option>
          </select>
        </div>

        <button 
          type="submit" 
          disabled={calculating}
          className="w-full bg-[var(--color-brand-primary)] text-white py-4 rounded-xl font-bold text-lg hover:bg-[var(--color-brand-primary-hover)] transition-colors shadow-md flex items-center justify-center gap-3 disabled:opacity-70"
        >
          {calculating ? 'Processing Legal Rule...' : 'Calculate Benefit'}
        </button>

      </form>
    </div>
  );
}
