import type { Metadata } from "next";
import "./globals.css";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Kuwait Labour Law AI",
  description: "Source-grounded legal AI for Kuwait Labour Law",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" dir="auto">
      <body className="antialiased flex flex-col min-h-screen bg-[var(--background)]">
        {/* GLOBAL HEADER */}
        <header className="bg-[var(--color-surface-elevated)] border-b border-[var(--color-border-default)] px-4 py-3 shadow-sm sticky top-0 z-50">
          <div className="max-w-7xl mx-auto flex items-center justify-between">
            
            {/* Logical Start: Product Mark */}
            <Link href="/" className="flex flex-col">
              <div className="flex items-center gap-2">
                <span className="text-xl font-bold text-[var(--color-brand-primary)] tracking-tight">
                  KUWAIT LABOUR LAW AI
                </span>
                <span className="text-[var(--color-brand-primary)] opacity-80" aria-hidden="true">
                  ⚖️
                </span>
              </div>
              <span className="text-[10px] text-[var(--color-text-secondary)] font-medium" dir="rtl">
                الذكاء القانوني لقانون العمل الكويتي
              </span>
            </Link>

            {/* Primary Navigation (Desktop) */}
            <nav className="hidden md:flex items-center gap-6 text-sm font-medium text-[var(--color-text-secondary)]">
              <Link href="/ask" className="hover:text-[var(--color-brand-primary)] transition-colors">Ask the Law</Link>
              <Link href="/calculators" className="hover:text-[var(--color-brand-primary)] transition-colors">Calculators</Link>
              <Link href="/law" className="hover:text-[var(--color-brand-primary)] transition-colors">Explore the Law</Link>
              <Link href="/sources" className="hover:text-[var(--color-brand-primary)] transition-colors">Legal Sources</Link>
              <Link href="/about" className="hover:text-[var(--color-brand-primary)] transition-colors">About</Link>
            </nav>

            {/* Utility Area */}
            <div className="flex items-center gap-3">
              <select 
                className="bg-transparent border border-[var(--color-border-default)] text-sm rounded-md px-2 py-1 text-[var(--color-text-primary)] focus:ring-1 focus:ring-[var(--color-brand-primary)] outline-none"
                aria-label="Select Language"
              >
                <option value="en">English</option>
                <option value="ar">العربية</option>
                <option value="hi">हिन्दी</option>
                <option value="tl">Filipino</option>
              </select>
              <button className="hidden sm:inline-flex px-3 py-1.5 text-xs font-semibold bg-[var(--color-surface-secondary)] text-[var(--color-text-primary)] hover:bg-[var(--color-border-default)] border border-[var(--color-border-default)] rounded-md transition-colors">
                New Case
              </button>
            </div>
          </div>
        </header>

        {/* MAIN CONTENT AREA */}
        <div className="flex-1 flex flex-col">
          {children}
        </div>
      </body>
    </html>
  );
}
