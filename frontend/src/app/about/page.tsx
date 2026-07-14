import React from 'react';

export default function AboutPage() {
  return (
    <div className="max-w-3xl mx-auto px-4 py-16">
      <h1 className="text-3xl font-extrabold text-[var(--color-brand-secondary)] mb-6">About Kuwait Labour Law AI</h1>
      
      <div className="prose prose-sm md:prose-base max-w-none text-[var(--color-text-primary)] leading-loose">
        <p>
          Kuwait Labour Law AI is a public legal intelligence portal designed to provide clear, source-grounded information regarding employment rights and responsibilities in Kuwait.
        </p>

        <h2 className="text-lg font-bold text-[var(--color-brand-primary)] mt-8 mb-4">How it works (RAG System)</h2>
        <p>
          This service uses a <strong>Retrieval-Augmented Generation (RAG)</strong> architecture. Unlike generic AI chatbots that rely on internal memory (which can lead to fabricated answers), this system does not invent legal information. 
        </p>
        <p>
          When you ask a question, the system searches an indexed database of official Kuwait labour laws (such as the Private Sector Labour Law and Domestic Workers Law). It retrieves the specific legal Articles relevant to your question, and then uses AI <em>only</em> to read those retrieved Articles and explain them in plain language.
        </p>

        <h2 className="text-lg font-bold text-[var(--color-brand-primary)] mt-8 mb-4">Why Citations Matter</h2>
        <p>
          Every answer provided by the AI is backed by a <strong>Citation</strong>. You can click on any citation to open the Source Viewer and inspect the original legal text that the AI used to generate its explanation. The source is the evidence.
        </p>

        <div className="bg-amber-50 border-l-4 border-amber-400 p-4 my-8 rounded-r-lg">
          <h3 className="font-bold text-amber-800 mb-2">Legal Disclaimer</h3>
          <p className="text-amber-900 text-sm">
            This system provides legal <strong>information</strong>, not legal <strong>advice</strong>. While we strive for accuracy by strictly grounding answers in indexed legal sources, interpretations of the law can vary and may depend on specific facts not provided to the system. You should consult a qualified Kuwaiti lawyer for official legal advice.
          </p>
        </div>

        <h2 className="text-lg font-bold text-[var(--color-brand-primary)] mt-8 mb-4">Privacy & Data Handling</h2>
        <p>
          To provide accurate answers and calculations, the system may ask for "Case Facts" (such as your employment dates, salary, and sector). 
        </p>
        <ul className="list-disc pl-5 space-y-2 mt-4">
          <li>These facts are stored temporarily in your active session.</li>
          <li>We <strong>do not</strong> ask for your Civil ID, passport number, name, or bank details. Please do not provide them.</li>
          <li>You can clear your session facts at any time using the "Clear Case Facts" button.</li>
        </ul>
      </div>
    </div>
  );
}
