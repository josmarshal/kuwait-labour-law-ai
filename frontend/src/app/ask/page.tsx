"use client";

import React, { useState } from 'react';
import Link from 'next/link';

// --- Types (Mocking Backend Pydantic Schemas) ---
type EvidenceStatus = 'Strong source support' | 'Source support found' | 'Limited source support' | 'Conflicting sources' | 'Insufficient source support';
type SourceAuthority = 'Official legislation' | 'Official legal document' | 'Verified translation' | 'Government guidance' | 'Secondary reference';

interface Citation {
  id: string;
  law: string;
  article: string;
  language: string;
  page: number;
  text: string;
  authority: SourceAuthority;
}

interface LegalAnswer {
  topic: string;
  sector: string;
  language: string;
  evidenceStatus: EvidenceStatus;
  whatTheLawSays: string;
  application: string;
  conditions: string[];
  citations: Citation[];
  abstained: boolean;
  abstentionReason?: string;
}

// --- Development Fixtures ---
const mockAnswer: LegalAnswer = {
  topic: 'Annual Leave',
  sector: 'Private Sector',
  language: 'English',
  evidenceStatus: 'Strong source support',
  whatTheLawSays: 'The worker is entitled to a 30-day paid annual leave. However, the worker shall not be entitled to a leave for the first year of work except after at least 9 months of service for the employer.',
  application: 'Based on the facts provided, since you have worked less than 9 months, you are not yet legally entitled to take paid annual leave.',
  conditions: [
    'The employer has the right to determine the date of the annual leave.',
    'The employer may divide the leave after the first 14 days with your consent.'
  ],
  citations: [
    {
      id: 'cit-1',
      law: 'Private Sector Labour Law (No. 6 of 2010)',
      article: 'Article 70',
      language: 'English',
      page: 24,
      text: 'The worker shall be entitled to a 30-day paid annual leave... The worker shall not be entitled to a leave for the first year of work except after at least 9 months of service for the employer.',
      authority: 'Verified translation'
    }
  ],
  abstained: false
};

const mockAbstention: LegalAnswer = {
  topic: 'Unknown',
  sector: 'Unknown',
  language: 'English',
  evidenceStatus: 'Insufficient source support',
  whatTheLawSays: '',
  application: '',
  conditions: [],
  citations: [],
  abstained: true,
  abstentionReason: 'Employment sector is unclear and no matching legal provision was retrieved.'
};

export default function AskPage() {
  const [query, setQuery] = useState('');
  const [activeCitation, setActiveCitation] = useState<Citation | null>(null);
  const [showFacts, setShowFacts] = useState(false);
  
  // For demo purposes, we toggle between an answer and abstention
  const [submitted, setSubmitted] = useState(false);
  const [isAbstentionMode, setIsAbstentionMode] = useState(false);

  const currentAnswer = isAbstentionMode ? mockAbstention : mockAnswer;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!query) return;
    setSubmitted(true);
  };

  return (
    <div className="flex-1 flex flex-col md:flex-row overflow-hidden relative">
      
      {/* LEFT: Conversation / Case Controls (Hidden on mobile unless toggled) */}
      <div className={`w-full md:w-64 lg:w-80 bg-[var(--color-surface-secondary)] border-r border-[var(--color-border-default)] flex-col overflow-y-auto ${showFacts ? 'flex' : 'hidden md:flex'}`}>
        <div className="p-4 border-b border-[var(--color-border-default)] flex justify-between items-center sticky top-0 bg-[var(--color-surface-secondary)]">
          <h2 className="font-bold text-sm tracking-widest uppercase text-[var(--color-text-secondary)]">Facts I'm Using</h2>
          <button className="text-xs text-[var(--color-brand-accent)] font-medium hover:underline">Clear</button>
        </div>
        <div className="p-4 space-y-4">
          <CaseFactItem label="Employment sector" value="Private sector" source="Provided by you" />
          <CaseFactItem label="Employment start" value="Not provided" missing />
          <CaseFactItem label="Monthly salary" value="Not provided" missing />
          
          <div className="mt-8 bg-[var(--color-status-warning)] bg-opacity-10 border border-[var(--color-status-warning)] border-opacity-30 p-3 rounded-lg">
            <h3 className="text-xs font-bold text-[var(--color-status-warning)] uppercase mb-1 flex items-center gap-1">
              <span aria-hidden>⚠️</span> Missing Information
            </h3>
            <p className="text-xs text-[var(--color-text-secondary)]">Providing your employment dates and salary allows the AI to provide more accurate rules.</p>
            <button className="mt-2 text-xs font-semibold bg-white border border-[var(--color-border-default)] px-3 py-1.5 rounded hover:bg-gray-50 transition-colors w-full">Edit Facts</button>
          </div>
          
          <div className="text-[10px] text-[var(--color-text-muted)] text-center mt-4">
            These facts are used only for this session unless otherwise stated.
          </div>
          
          <div className="mt-4 pt-4 border-t border-[var(--color-border-default)]">
             <label className="text-xs flex items-center gap-2 text-[var(--color-text-secondary)]">
               <input type="checkbox" checked={isAbstentionMode} onChange={(e) => setIsAbstentionMode(e.target.checked)} />
               Toggle Abstention Demo
             </label>
          </div>
        </div>
      </div>

      {/* CENTER: AI Legal Conversation */}
      <div className="flex-1 flex flex-col h-full bg-[var(--background)]">
        <div className="flex-1 overflow-y-auto p-4 md:p-8">
          <div className="max-w-3xl mx-auto space-y-6">
            
            {/* Mobile Controls */}
            <div className="md:hidden flex justify-between items-center mb-4 pb-2 border-b border-[var(--color-border-default)]">
              <button onClick={() => setShowFacts(!showFacts)} className="text-sm font-medium text-[var(--color-brand-primary)]">
                {showFacts ? 'Hide Facts' : 'View Case Facts'}
              </button>
            </div>

            {submitted ? (
              <>
                <UserMessage content={query} />
                {currentAnswer.abstained ? (
                  <AbstentionCard answer={currentAnswer} />
                ) : (
                  <LegalAnswerCard answer={currentAnswer} onCiteClick={setActiveCitation} />
                )}
              </>
            ) : (
              <div className="h-full flex flex-col items-center justify-center text-center space-y-4 text-[var(--color-text-muted)] mt-20">
                <span className="text-4xl opacity-50" aria-hidden>💬</span>
                <p>Start a conversation to see source-grounded answers.</p>
              </div>
            )}
          </div>
        </div>
        
        {/* Chat Input */}
        <div className="p-4 bg-[var(--background)] border-t border-[var(--color-border-default)]">
          <form onSubmit={handleSubmit} className="max-w-3xl mx-auto relative shadow-sm rounded-xl bg-[var(--color-surface-elevated)] border border-[var(--color-border-default)] focus-within:ring-2 focus-within:ring-[var(--color-brand-primary)]">
            <input 
              type="text" 
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Ask a legal question..." 
              className="w-full px-4 py-4 pr-24 bg-transparent outline-none text-[var(--color-text-primary)] placeholder-[var(--color-text-muted)]"
            />
            <button type="submit" className="absolute right-2 top-2 bottom-2 bg-[var(--color-brand-primary)] text-white rounded-lg px-6 font-semibold hover:bg-[var(--color-brand-primary-hover)] transition-colors">
              Send
            </button>
          </form>
        </div>
      </div>

      {/* RIGHT: Citation Viewer (Drawer on mobile, side-panel on large screens) */}
      {activeCitation && (
        <div className="absolute inset-y-0 right-0 w-full md:w-80 lg:w-96 bg-[var(--color-surface-elevated)] border-l border-[var(--color-border-default)] shadow-2xl z-40 flex flex-col transform transition-transform">
          <div className="p-4 border-b border-[var(--color-border-default)] flex justify-between items-start bg-[var(--color-surface-secondary)]">
            <div>
              <h2 className="font-bold text-[var(--color-text-primary)]">{activeCitation.article}</h2>
              <p className="text-xs text-[var(--color-text-secondary)]">{activeCitation.law}</p>
            </div>
            <button onClick={() => setActiveCitation(null)} className="text-[var(--color-text-muted)] hover:text-[var(--color-text-primary)] p-1">
              ✕
            </button>
          </div>
          
          <div className="flex-1 overflow-y-auto p-4 space-y-6">
            <div>
              <div className="text-[10px] font-bold tracking-wider text-[var(--color-brand-primary)] uppercase mb-2">Authority Level</div>
              <SourceAuthorityBadge authority={activeCitation.authority} />
            </div>

            <div>
              <div className="text-[10px] font-bold tracking-wider text-[var(--color-text-muted)] uppercase mb-2">Source Passage</div>
              <div className="bg-yellow-50 border-l-4 border-yellow-400 p-3 text-sm text-[var(--color-text-primary)] leading-relaxed italic rounded-r-md shadow-inner">
                "{activeCitation.text}"
              </div>
            </div>

            <div className="space-y-2 pt-4 border-t border-[var(--color-border-default)]">
              <button className="w-full py-2 text-sm font-medium border border-[var(--color-border-default)] rounded hover:bg-[var(--color-surface-secondary)] transition-colors">Show previous paragraph</button>
              <button className="w-full py-2 text-sm font-medium border border-[var(--color-border-default)] rounded hover:bg-[var(--color-surface-secondary)] transition-colors">Show next paragraph</button>
              <button className="w-full py-2 text-sm font-medium bg-[var(--color-brand-secondary)] text-white rounded hover:bg-gray-800 transition-colors">Open Full Document</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

// --- Subcomponents ---

function UserMessage({ content }: { content: string }) {
  return (
    <div className="flex justify-end mb-6">
      <div className="bg-[var(--color-brand-secondary)] text-white max-w-[85%] rounded-2xl rounded-tr-sm px-5 py-3 shadow-sm">
        <p className="leading-relaxed">{content}</p>
      </div>
    </div>
  );
}

function LegalAnswerCard({ answer, onCiteClick }: { answer: LegalAnswer, onCiteClick: (c: Citation) => void }) {
  return (
    <div className="bg-[var(--color-surface-elevated)] border border-[var(--color-border-default)] rounded-2xl shadow-sm overflow-hidden mb-6">
      
      {/* Header Metadata */}
      <div className="bg-[var(--color-surface-secondary)] px-5 py-3 border-b border-[var(--color-border-default)] flex flex-wrap gap-3 items-center justify-between">
        <div className="flex gap-2">
          <span className="text-[10px] font-bold tracking-wider text-[var(--color-brand-primary)] bg-green-50 px-2 py-1 rounded border border-green-100 uppercase">{answer.topic}</span>
          <span className="text-[10px] font-bold tracking-wider text-[var(--color-text-secondary)] bg-gray-100 px-2 py-1 rounded border border-gray-200 uppercase">{answer.sector}</span>
        </div>
        <EvidenceStatusBadge status={answer.evidenceStatus} />
      </div>

      <div className="p-5 md:p-6 space-y-6">
        
        <div>
          <h3 className="text-xs font-bold tracking-widest text-[var(--color-brand-primary)] uppercase mb-2">What The Law Says</h3>
          <p className="text-[var(--color-text-primary)] leading-relaxed">
            {answer.whatTheLawSays}
            <sup 
              onClick={() => onCiteClick(answer.citations[0])}
              className="ml-1 text-[var(--color-brand-primary)] cursor-pointer hover:underline font-bold"
            >[1]</sup>
          </p>
        </div>

        <div className="bg-[var(--color-surface-primary)] p-4 rounded-lg border border-[var(--color-border-default)] border-l-4 border-l-[var(--color-status-information)]">
          <h3 className="text-xs font-bold tracking-widest text-[var(--color-status-information)] uppercase mb-2">How This May Apply To Your Situation</h3>
          <p className="text-[var(--color-text-primary)] leading-relaxed text-sm">
            {answer.application}
          </p>
        </div>

        {answer.conditions.length > 0 && (
          <div>
            <h3 className="text-xs font-bold tracking-widest text-[var(--color-status-warning)] uppercase mb-2">Important Conditions</h3>
            <ul className="list-disc pl-5 space-y-1 text-sm text-[var(--color-text-secondary)]">
              {answer.conditions.map((cond, i) => (
                <li key={i}>{cond}</li>
              ))}
            </ul>
          </div>
        )}

        <div className="pt-4 border-t border-[var(--color-border-default)]">
          <h3 className="text-xs font-bold tracking-widest text-[var(--color-text-muted)] uppercase mb-3">Sources</h3>
          <div className="flex flex-wrap gap-2">
            {answer.citations.map((cit, i) => (
              <button 
                key={cit.id}
                onClick={() => onCiteClick(cit)}
                className="text-left bg-[var(--color-surface-secondary)] border border-[var(--color-border-default)] rounded-md px-3 py-2 hover:border-[var(--color-brand-primary)] hover:bg-green-50 transition-colors flex items-center gap-2 group"
              >
                <span className="text-[var(--color-brand-primary)] font-bold text-xs bg-white rounded-full w-5 h-5 flex items-center justify-center shadow-sm">{i+1}</span>
                <div>
                  <div className="text-xs font-bold text-[var(--color-text-primary)] group-hover:text-[var(--color-brand-primary)]">{cit.article}</div>
                  <div className="text-[10px] text-[var(--color-text-muted)]">{cit.law}</div>
                </div>
              </button>
            ))}
          </div>
        </div>
      </div>
      
      {/* Feedback Footer */}
      <div className="bg-[var(--color-surface-secondary)] px-5 py-3 border-t border-[var(--color-border-default)] flex justify-between items-center text-xs">
        <span className="text-[var(--color-text-muted)] font-medium">Was this helpful?</span>
        <div className="flex gap-2">
          <button className="px-3 py-1 bg-white border border-[var(--color-border-default)] rounded hover:bg-gray-50 transition-colors">Yes</button>
          <button className="px-3 py-1 bg-white border border-[var(--color-border-default)] rounded hover:bg-gray-50 transition-colors">No</button>
        </div>
      </div>
    </div>
  );
}

function AbstentionCard({ answer }: { answer: LegalAnswer }) {
  return (
    <div className="bg-[var(--color-surface-elevated)] border border-[var(--color-status-warning)] rounded-2xl shadow-sm overflow-hidden mb-6">
      <div className="bg-amber-50 px-5 py-4 border-b border-amber-100 flex items-start gap-3">
        <span className="text-2xl" aria-hidden>🤔</span>
        <div>
          <h3 className="font-bold text-[var(--color-status-warning)]">I don't have enough source support to answer this safely.</h3>
          <p className="text-sm text-[var(--color-text-secondary)] mt-1">I could not find sufficient support in the currently indexed Kuwait labour-law sources.</p>
        </div>
      </div>
      <div className="p-5 md:p-6 space-y-4">
        <div>
          <h4 className="text-xs font-bold tracking-widest text-[var(--color-text-muted)] uppercase mb-2">Why?</h4>
          <p className="text-sm text-[var(--color-text-primary)] bg-[var(--color-surface-secondary)] p-3 rounded-lg border border-[var(--color-border-default)]">
            {answer.abstentionReason}
          </p>
        </div>
        <div className="flex flex-wrap gap-2 pt-2">
          <button className="text-sm font-semibold bg-[var(--color-brand-primary)] text-white px-4 py-2 rounded-lg hover:bg-[var(--color-brand-primary-hover)] transition-colors">Clarify My Question</button>
          <button className="text-sm font-semibold bg-[var(--color-surface-secondary)] text-[var(--color-text-primary)] border border-[var(--color-border-default)] px-4 py-2 rounded-lg hover:bg-[var(--color-border-default)] transition-colors">View Related Sources</button>
        </div>
      </div>
    </div>
  );
}

function CaseFactItem({ label, value, source, missing }: { label: string, value: string, source?: string, missing?: boolean }) {
  return (
    <div className="flex justify-between items-start pb-3 border-b border-[var(--color-border-default)] last:border-0 last:pb-0">
      <div>
        <div className="text-xs font-bold text-[var(--color-text-primary)]">{label}</div>
        {source && <div className="text-[10px] text-[var(--color-text-muted)] mt-0.5">{source}</div>}
      </div>
      <div className={`text-sm font-medium ${missing ? 'text-[var(--color-status-warning)] italic' : 'text-[var(--color-brand-primary)]'}`}>
        {value}
      </div>
    </div>
  );
}

function EvidenceStatusBadge({ status }: { status: EvidenceStatus }) {
  let color = 'bg-gray-100 text-gray-700 border-gray-200';
  let icon = 'ℹ️';
  
  if (status === 'Strong source support') {
    color = 'bg-green-100 text-green-800 border-green-200';
    icon = '✓';
  } else if (status === 'Conflicting sources') {
    color = 'bg-amber-100 text-amber-800 border-amber-200';
    icon = '⚠️';
  } else if (status === 'Insufficient source support') {
    color = 'bg-red-100 text-red-800 border-red-200';
    icon = '❌';
  }

  return (
    <div className={`flex items-center gap-1.5 px-2 py-1 rounded text-[10px] font-bold uppercase tracking-wide border ${color}`}>
      <span aria-hidden>{icon}</span> {status}
    </div>
  );
}

function SourceAuthorityBadge({ authority }: { authority: SourceAuthority }) {
  let color = 'text-[var(--color-text-secondary)] border-[var(--color-border-default)]';
  if (authority === 'Official legislation' || authority === 'Official legal document') {
    color = 'text-[var(--color-brand-primary)] border-[var(--color-brand-primary)] bg-green-50';
  } else if (authority === 'Verified translation') {
    color = 'text-[var(--color-status-information)] border-[var(--color-status-information)] bg-blue-50';
  }

  return (
    <span className={`inline-block px-2 py-1 border rounded text-xs font-bold ${color}`}>
      {authority}
    </span>
  );
}
