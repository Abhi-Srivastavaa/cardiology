import { useState } from 'react';
import { Menu, X } from 'lucide-react';
import { PROPOSAL_META } from '../data/proposalData';

const NAV_LINKS = [
  { label: 'Strategy', href: '#strategy' },
  { label: 'Content Buckets', href: '#video-series' },
  { label: 'Workflow', href: '#workflow' },
  { label: 'Investment', href: '#investment' },
  { label: 'Next Steps', href: '#next-steps' },
];

export function Navbar() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 bg-white/95 backdrop-blur-sm border-b border-[#E4E4E8]">
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6 h-14 sm:h-16 flex items-center justify-between gap-4 sm:gap-8">
        {/* Zone 1: Single-line proposal wordmark */}
        <a
          href="#top"
          className="flex items-center whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#DC0A20] rounded-sm min-h-[44px]"
        >
          <span className="font-serif text-base sm:text-xl font-semibold tracking-tight text-[#0D0D10] whitespace-nowrap shrink-0">
            {PROPOSAL_META.proposalTitle}
          </span>
        </a>

        {/* Zone 2: 5 concise single-line navigation links */}
        <nav
          aria-label="Proposal sections"
          className="hidden md:flex items-center gap-6 text-sm font-medium text-[#52525B]"
        >
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="hover:text-[#0D0D10] transition-colors duration-150 whitespace-nowrap shrink-0 py-1 border-b border-transparent hover:border-[#DC0A20] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#DC0A20]"
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Mobile menu trigger */}
        <button
          type="button"
          onClick={() => setMobileMenuOpen((prev) => !prev)}
          aria-expanded={mobileMenuOpen}
          aria-label={mobileMenuOpen ? 'Close menu' : 'Open menu'}
          className="md:hidden inline-flex items-center justify-center w-11 h-11 rounded-lg text-[#0D0D10] hover:bg-[#F7F7F9] transition-colors focus-visible:outline-2 focus-visible:outline-[#DC0A20]"
        >
          {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
        </button>
      </div>

      {/* Mobile navigation drawer */}
      {mobileMenuOpen && (
        <div className="md:hidden border-t border-[#E4E4E8] bg-white px-4 py-3">
          <nav aria-label="Mobile proposal sections" className="flex flex-col space-y-1">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMobileMenuOpen(false)}
                className="px-3 min-h-[44px] flex items-center text-sm font-medium text-[#0D0D10] hover:bg-[#F7F7F9] rounded-lg transition-colors whitespace-nowrap"
              >
                {link.label}
              </a>
            ))}
          </nav>
        </div>
      )}
    </header>
  );
}
