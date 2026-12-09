import { useState } from 'react';
import { ArrowDownRight, Printer } from 'lucide-react';
import { KPI_STRIP, PROPOSAL_META } from '../data/proposalData';

export function HeroSection() {
  const [imgError, setImgError] = useState(false);

  return (
    <section id="top" className="bg-[#0D0D10] text-white border-b border-[#24242A]">
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6 pt-8 pb-10 sm:pt-12 sm:pb-12 lg:pt-16 lg:pb-14">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-7 lg:gap-10 items-stretch">
          {/* Left editorial column */}
          <div className="lg:col-span-7 flex flex-col justify-between">
            <div>
              <p className="text-xs sm:text-sm font-medium tracking-wider uppercase text-[#FF4D5E] mb-3 sm:mb-4">
                {PROPOSAL_META.eyebrow}
              </p>

              <h1 className="font-serif font-semibold tracking-tight text-white text-[clamp(2rem,4.2vw,3.75rem)] leading-[1.08] mb-4 sm:mb-5">
                {PROPOSAL_META.title}
              </h1>

              <p className="text-base sm:text-lg text-[#D4D4D8] leading-relaxed max-w-2xl">
                {PROPOSAL_META.subtitle}
              </p>

              {/* Signature ECG pulse waveform motif */}
              <div className="mt-6 mb-6 sm:mt-8 sm:mb-8" aria-hidden="true">
                <svg
                  viewBox="0 0 640 76"
                  fill="none"
                  className="w-full max-w-xl h-11 sm:h-14 text-[#DC0A20]"
                  preserveAspectRatio="none"
                >
                  <path
                    d="M0 44 H76 Q84 36 92 44 H116 L124 52 L138 10 L152 64 L162 44 H182 Q196 30 210 44 H284 Q292 36 300 44 H324 L332 52 L346 10 L360 64 L370 44 H390 Q404 30 418 44 H492 Q500 36 508 44 H532 L540 52 L554 10 L568 64 L578 44 H598 Q612 30 626 44 H640"
                    stroke="currentColor"
                    strokeWidth="2.25"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </div>
            </div>

            <div className="flex flex-col sm:flex-row sm:flex-wrap items-stretch sm:items-center gap-3 pt-1">
              <a
                href="#strategy"
                className="inline-flex items-center justify-center gap-2 px-5 min-h-[44px] py-2.5 text-sm font-semibold text-white bg-[#DC0A20] hover:bg-[#B50819] rounded-lg transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#DC0A20]"
              >
                <span>Explore the Programme</span>
                <ArrowDownRight className="w-4 h-4" aria-hidden="true" />
              </a>

              <button
                type="button"
                onClick={() => window.print()}
                className="no-print inline-flex items-center justify-center gap-2 px-5 min-h-[44px] py-2.5 text-sm font-medium text-[#E4E4E7] bg-[#17171C] hover:bg-[#23232A] border border-[#2E2E36] rounded-lg transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
              >
                <Printer className="w-4 h-4" aria-hidden="true" />
                <span>Print / Save PDF</span>
              </button>
            </div>
          </div>

          {/* Right documentary studio shoot column */}
          <div className="lg:col-span-5 flex flex-col">
            <figure className="relative flex-1 min-h-[220px] sm:min-h-[260px] lg:min-h-full rounded-xl overflow-hidden border border-[#24242A] bg-[#17171C]">
              {!imgError ? (
                <img
                  src={PROPOSAL_META.heroImageSrc}
                  alt="Senior cardiologist recording a clinical education video during a monthly batch shoot"
                  referrerPolicy="no-referrer"
                  onError={() => setImgError(true)}
                  className="w-full h-full object-cover"
                />
              ) : (
                <div className="w-full h-full flex flex-col items-center justify-center p-8 text-center bg-gradient-to-br from-[#17171C] to-[#0D0D10]">
                  <p className="font-serif text-lg text-white">In-Clinic Production</p>
                  <p className="text-xs text-[#A1A1AA] mt-1">One batch shoot day per month</p>
                </div>
              )}
              <div
                aria-hidden="true"
                className="absolute inset-0 bg-gradient-to-t from-[#0D0D10]/85 via-[#0D0D10]/20 to-transparent pointer-events-none"
              />
              <figcaption className="absolute bottom-3.5 left-4 right-4 flex items-center justify-between gap-3 text-xs text-[#E4E4E7]">
                <span className="font-medium">Batch In-Clinic Production</span>
                <span className="font-mono tabular-nums text-[#D4D4D8] whitespace-nowrap">9:16 Reels · WhatsApp</span>
              </figcaption>
            </figure>
          </div>
        </div>

        {/* Full-width 4-column KPI strip below hero split */}
        <div className="mt-8 sm:mt-10 pt-7 sm:pt-8 border-t border-[#24242A] grid grid-cols-2 lg:grid-cols-4 gap-x-5 gap-y-6 lg:gap-0 lg:divide-x lg:divide-[#24242A]">
          {KPI_STRIP.map((kpi, idx) => (
            <div
              key={kpi.label}
              className={`${idx === 0 ? 'lg:pr-6' : idx === KPI_STRIP.length - 1 ? 'lg:pl-6' : 'lg:px-6'}`}
            >
              <p className="text-xs font-medium text-[#A1A1AA]">{kpi.label}</p>
              <p className="mt-1 font-serif text-xl sm:text-2xl lg:text-[1.65rem] font-semibold text-white tabular-nums tracking-tight">
                {kpi.value}
              </p>
              <p className="mt-1 text-xs text-[#A1A1AA] leading-snug">{kpi.detail}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
