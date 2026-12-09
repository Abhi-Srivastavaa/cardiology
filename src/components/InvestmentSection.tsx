import { useState } from 'react';
import { ArrowRight } from 'lucide-react';
import { BUDGET_LINE_ITEMS, PRICING_FIXED } from '../data/proposalData';

function formatINR(amount: number): string {
  return `₹${amount.toLocaleString('en-IN')}`;
}

export function InvestmentSection() {
  const [dailyAwareness, setDailyAwareness] = useState<number>(350);
  const [leadGenBudget, setLeadGenBudget] = useState<number>(40000);

  const monthlyAwareness = dailyAwareness * 30;
  const totalAdBudget = monthlyAwareness + leadGenBudget;
  const totalMonthlyInvestment = totalAdBudget + PRICING_FIXED.agencyTotal;

  // Estimated leads range at ₹75–₹150 CPL based on selected lead-gen budget
  const estLeadsHigh = Math.round(leadGenBudget / 75);
  const estLeadsLow = Math.round(leadGenBudget / 150);

  const applyPreset = (daily: number, leadGen: number) => {
    setDailyAwareness(daily);
    setLeadGenBudget(leadGen);
  };

  return (
    <section id="investment" className="bg-[#0D0D10] text-white border-b border-[#24242A]">
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6 py-12 sm:py-16 lg:py-20">
        {/* Slide 19: Meta Ads — Two campaigns, one funnel */}
        <div className="mb-12 sm:mb-16">
          <p className="text-xs font-semibold uppercase tracking-widest text-[#FF4D5E]">
            Meta Ads
          </p>
          <h2 className="mt-2 font-serif text-2xl sm:text-3xl lg:text-4xl font-semibold text-white tracking-tight">
            Two campaigns, one funnel
          </h2>

          <div className="mt-7 sm:mt-8 grid grid-cols-1 lg:grid-cols-11 gap-4 items-stretch">
            {/* Stage 1 · Awareness */}
            <div className="lg:col-span-5 bg-[#17171C] border border-[#2E2E36] rounded-xl p-5 sm:p-7 flex flex-col justify-between">
              <div>
                <p className="text-xs font-semibold uppercase tracking-wider text-[#FF4D5E]">
                  Stage 1 · Awareness
                </p>
                <h3 className="mt-2 font-serif text-xl font-semibold text-white">
                  Brand awareness campaign
                </h3>
                <p className="mt-3 sm:mt-4 font-serif text-2xl sm:text-3xl font-semibold text-white tabular-nums">
                  ₹300–400 a day
                </p>
                <p className="mt-1 text-sm text-[#A1A1AA] tabular-nums">
                  ₹9,000–12,000 over 30 days
                </p>
                <ul className="mt-5 space-y-2.5 text-sm text-[#D4D4D8]">
                  <li className="flex items-start gap-2.5">
                    <span aria-hidden="true" className="text-[#FF4D5E] font-bold shrink-0">·</span>
                    <span>Objective: brand visibility, reach and awareness across India</span>
                  </li>
                  <li className="flex items-start gap-2.5">
                    <span aria-hidden="true" className="text-[#FF4D5E] font-bold shrink-0">·</span>
                    <span>Runs as three ad sets, one per audience cluster group</span>
                  </li>
                  <li className="flex items-start gap-2.5">
                    <span aria-hidden="true" className="text-[#FF4D5E] font-bold shrink-0">·</span>
                    <span>Builds the audience we retarget in stage 2</span>
                  </li>
                </ul>
              </div>
            </div>

            {/* Funnel connector arrow */}
            <div className="lg:col-span-1 flex items-center justify-center py-1 lg:py-0" aria-hidden="true">
              <div className="w-10 h-10 rounded-full bg-[#17171C] border border-[#2E2E36] flex items-center justify-center text-[#FF4D5E] rotate-90 lg:rotate-0">
                <ArrowRight className="w-5 h-5" />
              </div>
            </div>

            {/* Stage 2 · Lead Generation */}
            <div className="lg:col-span-5 bg-[#17171C] border border-[#2E2E36] rounded-xl p-5 sm:p-7 flex flex-col justify-between">
              <div>
                <p className="text-xs font-semibold uppercase tracking-wider text-[#FF4D5E]">
                  Stage 2 · Lead Generation
                </p>
                <h3 className="mt-2 font-serif text-xl font-semibold text-white">
                  Lead generation campaign
                </h3>
                <p className="mt-3 sm:mt-4 font-serif text-2xl sm:text-3xl font-semibold text-white tabular-nums">
                  ₹35,000–45,000 a month
                </p>
                <p className="mt-1 text-sm text-[#A1A1AA] tabular-nums">
                  Estimated cost per lead: ₹75–150
                </p>
                <ul className="mt-5 space-y-2.5 text-sm text-[#D4D4D8]">
                  <li className="flex items-start gap-2.5">
                    <span aria-hidden="true" className="text-[#FF4D5E] font-bold shrink-0">·</span>
                    <span>Instant form: name, specialty, city, phone and NMC registration number</span>
                  </li>
                  <li className="flex items-start gap-2.5">
                    <span aria-hidden="true" className="text-[#FF4D5E] font-bold shrink-0">·</span>
                    <span>Offers: a CME seat, a clinical summary or a call from the medical team</span>
                  </li>
                  <li className="flex items-start gap-2.5">
                    <span aria-hidden="true" className="text-[#FF4D5E] font-bold shrink-0">·</span>
                    <span>Pan-India audience targeting through Meta Ads</span>
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </div>

        {/* Monthly Investment Summary (preserved ₹45k video production pricing) */}
        <div className="pt-10 sm:pt-12 border-t border-[#24242A]">
          <p className="text-xs font-semibold uppercase tracking-widest text-[#FF4D5E]">
            Monthly Investment
          </p>
          <h2 className="mt-2 font-serif text-2xl sm:text-3xl lg:text-4xl font-semibold text-white tracking-tight">
            One monthly figure, no surprises
          </h2>

          {/* Headline Monthly Total Card */}
          <div className="mt-7 sm:mt-8 bg-[#DC0A20] text-white rounded-xl p-6 sm:p-9">
            <p className="text-xs font-semibold uppercase tracking-widest text-white/90">
              Total Per Month
            </p>
            <p className="mt-2 font-serif text-3xl sm:text-5xl font-semibold tracking-tight tabular-nums">
              ₹1,24,000–1,37,000
            </p>
            <p className="mt-2 text-sm sm:text-base text-white/90">
              Ad budget plus agency fees
            </p>
          </div>

          {/* 2-Column Split: Ad Budget vs Agency Fees */}
          <div className="mt-4 sm:mt-5 grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-5">
            <div className="bg-[#17171C] border border-[#2E2E36] rounded-xl p-5 sm:p-7">
              <p className="text-xs font-semibold uppercase tracking-wider text-[#FF4D5E]">
                Ad Budget
              </p>
              <p className="mt-2 font-serif text-2xl sm:text-3xl font-semibold text-white tabular-nums">
                ₹44,000–57,000
              </p>
              <p className="mt-2 text-sm text-[#D4D4D8] tabular-nums">
                ₹35,000–45,000 lead generation plus ₹9,000–12,000 awareness
              </p>
            </div>

            <div className="bg-[#17171C] border border-[#2E2E36] rounded-xl p-5 sm:p-7">
              <p className="text-xs font-semibold uppercase tracking-wider text-[#FF4D5E]">
                Agency Fees
              </p>
              <p className="mt-2 font-serif text-2xl sm:text-3xl font-semibold text-white tabular-nums">
                ₹80,000
              </p>
              <p className="mt-2 text-sm text-[#D4D4D8] tabular-nums">
                ₹45,000 for 20 videos (₹2,250 a video) plus ₹35,000 ad management
              </p>
            </div>
          </div>

          {/* Itemised Breakdown — Mobile cards (< md) + Desktop Table (md+) */}
          <div className="mt-8 sm:mt-10 bg-white text-[#0D0D10] rounded-xl border border-[#E4E4E8] overflow-hidden">
            <div className="px-4 sm:px-6 py-4 sm:py-5 border-b border-[#E4E4E8] flex flex-col sm:flex-row sm:items-center justify-between gap-1.5">
              <div>
                <h3 className="font-serif text-lg sm:text-xl font-semibold text-[#0D0D10]">
                  What each part costs and what to expect
                </h3>
                <p className="text-xs text-[#52525B] mt-0.5">
                  Production fee locked at ₹45,000/month
                </p>
              </div>
              <span className="font-mono text-xs text-[#52525B] tabular-nums">
                INR · Monthly Retainer &amp; Media
              </span>
            </div>

            {/* Mobile stacked breakdown cards (< md) */}
            <div className="md:hidden divide-y divide-[#E4E4E8]">
              {BUDGET_LINE_ITEMS.map((row) => (
                <div key={row.item} className="p-4 space-y-1.5">
                  <p className="font-semibold text-sm text-[#0D0D10]">{row.item}</p>
                  <p className="font-mono text-sm font-semibold text-[#DC0A20] tabular-nums">
                    {row.monthlyFigure}
                  </p>
                  <p className="text-xs text-[#3F3F46] leading-relaxed tabular-nums">
                    {row.deliverable}
                  </p>
                </div>
              ))}
            </div>

            {/* Desktop table (md+) */}
            <div className="hidden md:block">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="bg-[#F7F7F9] border-b border-[#E4E4E8] text-xs font-semibold text-[#52525B]">
                    <th className="py-3.5 px-6">Item</th>
                    <th className="py-3.5 px-6">Monthly figure</th>
                    <th className="py-3.5 px-6">What it delivers</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#E4E4E8] text-sm">
                  {BUDGET_LINE_ITEMS.map((row) => (
                    <tr key={row.item} className="hover:bg-[#F7F7F9]/60 transition-colors">
                      <td className="py-4 px-6 font-medium text-[#0D0D10]">{row.item}</td>
                      <td className="py-4 px-6 font-mono font-medium text-[#0D0D10] tabular-nums">
                        {row.monthlyFigure}
                      </td>
                      <td className="py-4 px-6 text-[#3F3F46] tabular-nums">{row.deliverable}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          {/* Interactive Ad Spend Scenario Planner */}
          <div className="no-print mt-6 sm:mt-8 bg-[#17171C] border border-[#2E2E36] rounded-xl p-5 sm:p-7">
            <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 pb-5 border-b border-[#24242A]">
              <div>
                <h3 className="font-serif text-lg sm:text-xl font-semibold text-white">
                  Monthly Budget Scenario Calculator
                </h3>
                <p className="text-xs text-[#A1A1AA] mt-1">
                  Adjust variable Meta ad spend within the recommended monthly range while keeping agency fees fixed at ₹80,000.
                </p>
              </div>

              <div className="grid grid-cols-1 sm:inline-flex items-center gap-1.5 sm:gap-1 p-1 bg-[#0D0D10] border border-[#2E2E36] rounded-lg shrink-0">
                <button
                  type="button"
                  onClick={() => applyPreset(300, 35000)}
                  className={`min-h-[40px] px-3 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap ${
                    dailyAwareness === 300 && leadGenBudget === 35000
                      ? 'bg-[#DC0A20] text-white'
                      : 'text-[#A1A1AA] hover:text-white'
                  }`}
                >
                  Minimum (₹1,24,000)
                </button>
                <button
                  type="button"
                  onClick={() => applyPreset(350, 40000)}
                  className={`min-h-[40px] px-3 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap ${
                    dailyAwareness === 350 && leadGenBudget === 40000
                      ? 'bg-[#DC0A20] text-white'
                      : 'text-[#A1A1AA] hover:text-white'
                  }`}
                >
                  Midpoint (₹1,30,500)
                </button>
                <button
                  type="button"
                  onClick={() => applyPreset(400, 45000)}
                  className={`min-h-[40px] px-3 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap ${
                    dailyAwareness === 400 && leadGenBudget === 45000
                      ? 'bg-[#DC0A20] text-white'
                      : 'text-[#A1A1AA] hover:text-white'
                  }`}
                >
                  Max Scale (₹1,37,000)
                </button>
              </div>
            </div>

            <div className="mt-6 grid grid-cols-1 lg:grid-cols-12 gap-6 sm:gap-8 items-center">
              <div className="lg:col-span-7 space-y-5">
                <div>
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-1 text-sm">
                    <label htmlFor="awareness-slider" className="font-medium text-[#E4E4E7]">
                      Daily Brand Awareness Spend
                    </label>
                    <span className="font-mono font-semibold text-white tabular-nums">
                      {formatINR(dailyAwareness)} / day ({formatINR(monthlyAwareness)} / 30d)
                    </span>
                  </div>
                  <div className="py-2">
                    <input
                      id="awareness-slider"
                      type="range"
                      min={300}
                      max={400}
                      step={25}
                      value={dailyAwareness}
                      onChange={(e) => setDailyAwareness(Number(e.target.value))}
                      className="w-full h-2 accent-[#DC0A20] cursor-pointer"
                    />
                  </div>
                  <div className="flex justify-between text-xs font-mono text-[#A1A1AA] tabular-nums">
                    <span>₹300/day</span>
                    <span>₹400/day</span>
                  </div>
                </div>

                <div>
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-1 text-sm">
                    <label htmlFor="leadgen-slider" className="font-medium text-[#E4E4E7]">
                      Monthly Lead Generation Ad Budget
                    </label>
                    <span className="font-mono font-semibold text-white tabular-nums">
                      {formatINR(leadGenBudget)} / month
                    </span>
                  </div>
                  <div className="py-2">
                    <input
                      id="leadgen-slider"
                      type="range"
                      min={35000}
                      max={45000}
                      step={2500}
                      value={leadGenBudget}
                      onChange={(e) => setLeadGenBudget(Number(e.target.value))}
                      className="w-full h-2 accent-[#DC0A20] cursor-pointer"
                    />
                  </div>
                  <div className="flex justify-between text-xs font-mono text-[#A1A1AA] tabular-nums">
                    <span>₹35,000/mo</span>
                    <span>₹45,000/mo</span>
                  </div>
                </div>
              </div>

              <div className="lg:col-span-5 bg-[#0D0D10] border border-[#2E2E36] rounded-xl p-5 space-y-3">
                <div className="flex items-center justify-between gap-3 text-sm">
                  <span className="text-[#A1A1AA]">Agency Fees (20 videos + Mgmt)</span>
                  <span className="font-mono text-white tabular-nums shrink-0">
                    {formatINR(PRICING_FIXED.agencyTotal)}
                  </span>
                </div>
                <div className="flex items-center justify-between gap-3 text-sm">
                  <span className="text-[#A1A1AA]">Selected Ad Budget</span>
                  <span className="font-mono text-white tabular-nums shrink-0">
                    {formatINR(totalAdBudget)}
                  </span>
                </div>
                <div className="pt-3 border-t border-[#24242A] flex items-baseline justify-between gap-3">
                  <span className="text-sm font-semibold text-white">Projected Monthly Total</span>
                  <span className="font-serif text-2xl font-semibold text-[#FF4D5E] tabular-nums shrink-0">
                    {formatINR(totalMonthlyInvestment)}
                  </span>
                </div>
                <div className="flex items-center justify-between gap-3 text-xs text-[#A1A1AA] pt-1">
                  <span>Estimated Doctor Leads (₹75–150 CPL)</span>
                  <span className="font-mono text-white tabular-nums shrink-0">
                    {estLeadsLow}–{estLeadsHigh} leads/mo
                  </span>
                </div>
              </div>
            </div>
          </div>

          <p className="mt-6 text-xs text-[#A1A1AA] leading-relaxed">
            Disclaimer: All figures are approximate estimates for planning purposes. Actual results may vary depending on audience response, competition, creatives, targeting and campaign performance. Leads and CPL are not guaranteed.
          </p>
        </div>
      </div>
    </section>
  );
}
