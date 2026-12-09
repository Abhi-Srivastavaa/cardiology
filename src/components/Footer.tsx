import { PROPOSAL_META } from '../data/proposalData';

export function Footer() {
  return (
    <footer className="bg-white text-[#52525B]">
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6 py-8 sm:py-10 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-5">
        <div className="flex flex-wrap items-center gap-2 sm:gap-3">
          <span className="font-serif text-base font-semibold text-[#0D0D10]">
            {PROPOSAL_META.proposalTitle}
          </span>
          <span aria-hidden="true" className="text-[#D4D4D8]">·</span>
          <span className="text-xs">Cardiology HCP Video &amp; Meta Ads</span>
        </div>

        <div className="flex flex-wrap items-center gap-x-5 gap-y-2 text-xs">
          <a href="#strategy" className="py-1.5 hover:text-[#0D0D10] transition-colors">
            Strategy
          </a>
          <a href="#video-series" className="py-1.5 hover:text-[#0D0D10] transition-colors">
            Content Buckets
          </a>
          <a href="#workflow" className="py-1.5 hover:text-[#0D0D10] transition-colors">
            Workflow
          </a>
          <a href="#investment" className="py-1.5 hover:text-[#0D0D10] transition-colors">
            Investment
          </a>
          <a href="#next-steps" className="py-1.5 hover:text-[#0D0D10] transition-colors">
            Next Steps
          </a>
        </div>
      </div>
    </footer>
  );
}
