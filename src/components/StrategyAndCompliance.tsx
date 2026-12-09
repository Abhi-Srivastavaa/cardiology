import {
  AUDIENCE_ONLINE,
  AUDIENCE_STATS,
  AUDIENCE_TARGETING_MEANING,
  CHALLENGE_CONTENT,
  COMPLIANCE_RULES,
  FUNNEL_STAGES,
  INTEREST_CLUSTERS,
  TARGETING_NOTE,
  TEST_AD_SETS,
  TEST_PLAN_RULES,
} from '../data/proposalData';

export function StrategyAndCompliance() {
  return (
    <div id="strategy">
      {/* Slide 2: The Challenge */}
      <section className="bg-white border-b border-[#E4E4E8]">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 py-12 sm:py-16 lg:py-20">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-12 items-start">
            <div className="lg:col-span-3">
              <p className="text-xs font-semibold uppercase tracking-widest text-[#B50819]">
                {CHALLENGE_CONTENT.kicker}
              </p>
              <p className="mt-2.5 text-xs text-[#52525B] leading-relaxed">
                {CHALLENGE_CONTENT.source}
              </p>
            </div>
            <div className="lg:col-span-9">
              <h2 className="font-serif text-2xl sm:text-3xl lg:text-4xl font-semibold text-[#0D0D10] leading-[1.18] tracking-tight">
                {CHALLENGE_CONTENT.headline}
              </h2>
              <p className="mt-4 sm:mt-5 text-base sm:text-lg text-[#3F3F46] leading-relaxed max-w-3xl">
                {CHALLENGE_CONTENT.body}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Slide 3: Strategy at a Glance — 4-Stage Funnel */}
      <section className="bg-[#F7F7F9] border-b border-[#E4E4E8]">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 py-12 sm:py-16 lg:py-20">
          <div className="max-w-2xl mb-8 sm:mb-10">
            <p className="text-xs font-semibold uppercase tracking-widest text-[#B50819]">
              Strategy at a Glance
            </p>
            <h2 className="mt-2 font-serif text-2xl sm:text-3xl lg:text-4xl font-semibold text-[#0D0D10] tracking-tight">
              One funnel, from a cold scroll to a verified doctor
            </h2>
          </div>

          <div className="space-y-4">
            {FUNNEL_STAGES.map((stage) => {
              const stageBg =
                stage.accentTone === 'slate'
                  ? 'bg-[#1F2937] text-white'
                  : stage.accentTone === 'obsidian'
                    ? 'bg-[#0D0D10] text-white'
                    : stage.accentTone === 'crimson'
                      ? 'bg-[#DC0A20] text-white'
                      : 'bg-[#8B0614] text-white';

              return (
                <div
                  key={stage.step}
                  className="bg-white border border-[#E4E4E8] rounded-xl p-4 sm:p-6 grid grid-cols-1 lg:grid-cols-12 gap-4 lg:gap-8 items-center"
                >
                  <div className={`lg:col-span-4 rounded-lg px-4 py-3.5 ${stageBg}`}>
                    <p className="font-mono text-xs font-semibold uppercase tracking-wider text-white/85 tabular-nums">
                      {stage.step} · {stage.title}
                    </p>
                    <p className="mt-1 font-serif text-lg font-semibold text-white">
                      {stage.audience}
                    </p>
                  </div>

                  <div className="lg:col-span-4">
                    <p className="text-xs font-semibold uppercase tracking-wider text-[#B50819]">
                      Sees
                    </p>
                    <p className="mt-1 text-sm sm:text-base text-[#0D0D10] leading-relaxed">
                      {stage.sees}
                    </p>
                  </div>

                  <div className="lg:col-span-4 pt-3 border-t border-[#E4E4E8] lg:pt-0 lg:border-t-0 lg:pl-6 lg:border-l lg:border-[#E4E4E8]">
                    <p className="text-xs font-semibold uppercase tracking-wider text-[#52525B]">
                      We track
                    </p>
                    <p className="mt-1 text-sm sm:text-base text-[#3F3F46] leading-relaxed tabular-nums">
                      {stage.weTrack}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Slide 4: The Audience — Market Numbers & Online Habits */}
      <section className="bg-white border-b border-[#E4E4E8]">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 py-12 sm:py-16 lg:py-20">
          <div className="max-w-2xl mb-8 sm:mb-10">
            <p className="text-xs font-semibold uppercase tracking-widest text-[#B50819]">
              The Audience
            </p>
            <h2 className="mt-2 font-serif text-2xl sm:text-3xl lg:text-4xl font-semibold text-[#0D0D10] tracking-tight">
              A small, precise audience, and where it is online
            </h2>
          </div>

          {/* 3-stat strip */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 sm:gap-6">
            {AUDIENCE_STATS.map((stat) => (
              <div
                key={stat.figure}
                className="bg-[#F7F7F9] border border-[#E4E4E8] rounded-xl p-5 sm:p-6"
              >
                <p className="font-serif text-3xl sm:text-4xl font-semibold text-[#DC0A20] tabular-nums tracking-tight">
                  {stat.figure}
                </p>
                <p className="mt-2 text-sm text-[#3F3F46] leading-relaxed">
                  {stat.description}
                </p>
              </div>
            ))}
          </div>

          {/* 2-column explanation */}
          <div className="mt-6 grid grid-cols-1 lg:grid-cols-2 gap-4 sm:gap-6">
            <div className="bg-[#F7F7F9] border border-[#E4E4E8] rounded-xl p-5 sm:p-7">
              <h3 className="font-serif text-xl font-semibold text-[#0D0D10]">
                What it means for targeting
              </h3>
              <ul className="mt-4 space-y-3 text-sm sm:text-base text-[#3F3F46] leading-relaxed">
                {AUDIENCE_TARGETING_MEANING.map((point) => (
                  <li key={point} className="flex items-start gap-2.5">
                    <span aria-hidden="true" className="text-[#DC0A20] font-bold shrink-0">
                      ·
                    </span>
                    <span>{point}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="bg-[#F7F7F9] border border-[#E4E4E8] rounded-xl p-5 sm:p-7 flex flex-col justify-between">
              <div>
                <h3 className="font-serif text-xl font-semibold text-[#0D0D10]">
                  Where they are online
                </h3>
                <div className="mt-4 space-y-3 text-sm sm:text-base text-[#3F3F46] leading-relaxed">
                  {AUDIENCE_ONLINE.paragraphs.map((p) => (
                    <p key={p}>{p}</p>
                  ))}
                </div>
              </div>
            </div>
          </div>

          <p className="mt-5 text-xs text-[#52525B] leading-relaxed">
            {AUDIENCE_ONLINE.sources}
          </p>
        </div>
      </section>

      {/* Slide 5 / Uploaded Section: Top-of-Funnel Targeting — 5 Interest Clusters */}
      <section className="bg-[#F7F7F9] border-b border-[#E4E4E8]">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 py-12 sm:py-16 lg:py-20">
          <div className="max-w-2xl mb-8 sm:mb-10">
            <p className="text-xs font-semibold uppercase tracking-widest text-[#B50819]">
              Top-of-Funnel Targeting
            </p>
            <h2 className="mt-2 font-serif text-2xl sm:text-3xl lg:text-4xl font-semibold text-[#0D0D10] tracking-tight">
              Five interest clusters, and why each earns its place
            </h2>
          </div>

          {/* Mobile stacked cards (< md) */}
          <div className="md:hidden space-y-3">
            {INTEREST_CLUSTERS.map((cluster) => (
              <div
                key={cluster.code}
                className="bg-white border border-[#E4E4E8] rounded-xl p-4 space-y-2.5"
              >
                <h3 className="font-semibold text-base text-[#0D0D10]">
                  <span className="font-mono text-[#DC0A20] mr-1.5">{cluster.code} ·</span>
                  {cluster.name}
                </h3>
                <div>
                  <p className="text-[11px] font-semibold uppercase tracking-wider text-[#52525B]">
                    Interests to test
                  </p>
                  <p className="mt-0.5 text-sm text-[#0D0D10] leading-snug">{cluster.interests}</p>
                </div>
                <div>
                  <p className="text-[11px] font-semibold uppercase tracking-wider text-[#52525B]">
                    India size
                  </p>
                  <p className="mt-0.5 text-xs font-medium text-[#B50819] leading-snug tabular-nums">
                    {cluster.indiaSize}
                  </p>
                </div>
              </div>
            ))}
          </div>

          {/* Desktop 3-column table (md+) */}
          <div className="hidden md:block bg-white border border-[#E4E4E8] rounded-xl overflow-hidden">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-[#F7F7F9] border-b border-[#E4E4E8] text-xs font-semibold uppercase tracking-wider text-[#B50819]">
                  <th className="py-3.5 px-6">Cluster</th>
                  <th className="py-3.5 px-6">Interests to test</th>
                  <th className="py-3.5 px-6">India size</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#E4E4E8] text-sm">
                {INTEREST_CLUSTERS.map((cluster) => (
                  <tr key={cluster.code} className="hover:bg-[#F7F7F9]/60 transition-colors">
                    <td className="py-4 px-6 font-semibold text-[#0D0D10] whitespace-nowrap">
                      {cluster.code} · {cluster.name}
                    </td>
                    <td className="py-4 px-6 text-[#3F3F46]">{cluster.interests}</td>
                    <td className="py-4 px-6 text-[#0D0D10] tabular-nums">{cluster.indiaSize}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* Why this works */}
          <div className="mt-8 bg-white border border-[#E4E4E8] rounded-xl p-5 sm:p-7">
            <h3 className="font-serif text-xl font-semibold text-[#0D0D10]">Why this works</h3>
            <div className="mt-4 divide-y divide-[#E4E4E8] border-t border-[#E4E4E8]">
              {INTEREST_CLUSTERS.map((cluster) => (
                <div
                  key={cluster.code}
                  className="py-3.5 grid grid-cols-1 md:grid-cols-12 gap-1.5 md:gap-6 items-baseline"
                >
                  <p className="md:col-span-3 text-sm font-semibold text-[#0D0D10]">
                    <span className="font-mono text-[#DC0A20] mr-1">{cluster.code} ·</span>
                    {cluster.name}
                  </p>
                  <p className="md:col-span-9 text-sm text-[#3F3F46] leading-relaxed">
                    {cluster.whyItWorks}
                  </p>
                </div>
              ))}
            </div>
          </div>

          <p className="mt-5 text-xs sm:text-sm text-[#52525B] leading-relaxed">
            <strong className="font-semibold text-[#0D0D10]">Targeting note:</strong>{' '}
            {TARGETING_NOTE}
          </p>
        </div>
      </section>

      {/* Slide 6: Top-of-Funnel Test Plan */}
      <section className="bg-[#0D0D10] text-white border-b border-[#24242A]">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 py-12 sm:py-16 lg:py-20">
          <div className="max-w-2xl mb-8 sm:mb-10">
            <p className="text-xs font-semibold uppercase tracking-widest text-[#FF4D5E]">
              Top-of-Funnel Test Plan
            </p>
            <h2 className="mt-2 font-serif text-2xl sm:text-3xl lg:text-4xl font-semibold text-white tracking-tight">
              Three ad sets, 14 days, one winner
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 sm:gap-6">
            {TEST_AD_SETS.map((adSet) => (
              <div
                key={adSet.label}
                className="bg-[#17171C] border border-[#2E2E36] rounded-xl p-5 sm:p-6"
              >
                <p className="font-mono text-xs font-semibold uppercase tracking-wider text-[#FF4D5E] tabular-nums">
                  {adSet.label} · {adSet.dailyBudget}
                </p>
                <h3 className="mt-2 font-serif text-xl font-semibold text-white">
                  {adSet.title}
                </h3>
                <p className="mt-1.5 text-sm text-[#D4D4D8]">{adSet.clusters}</p>
              </div>
            ))}
          </div>

          <div className="mt-8 divide-y divide-[#24242A] border-t border-b border-[#24242A]">
            {TEST_PLAN_RULES.map((rule) => (
              <div
                key={rule.title}
                className="py-4 sm:py-5 grid grid-cols-1 md:grid-cols-12 gap-2 md:gap-8 items-baseline"
              >
                <div className="md:col-span-4">
                  <h3 className="text-sm sm:text-base font-semibold text-white">{rule.title}</h3>
                </div>
                <div className="md:col-span-8">
                  <p className="text-sm sm:text-base text-[#D4D4D8] leading-relaxed">
                    {rule.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Slide 16: Compliance — Built to stay inside the rules */}
      <section className="bg-white border-b border-[#E4E4E8]">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 py-12 sm:py-16 lg:py-20">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8 sm:mb-10">
            <div>
              <p className="text-xs font-semibold uppercase tracking-widest text-[#B50819]">
                Compliance
              </p>
              <h2 className="mt-2 font-serif text-2xl sm:text-3xl lg:text-4xl font-semibold text-[#0D0D10] tracking-tight">
                Built to stay inside the rules
              </h2>
            </div>
            <p className="text-xs text-[#52525B] max-w-md">
              Sources: UCPMP 2024 (Dept. of Pharmaceuticals); Meta Advertising Standards; DPDP Rules 2025 (MeitY)
            </p>
          </div>

          <div className="divide-y divide-[#E4E4E8] border-t border-b border-[#E4E4E8]">
            {COMPLIANCE_RULES.map((rule) => (
              <div
                key={rule.title}
                className="py-4 sm:py-5 grid grid-cols-1 md:grid-cols-12 gap-2 md:gap-8 items-baseline"
              >
                <div className="md:col-span-4">
                  <h3 className="text-sm sm:text-base font-semibold text-[#0D0D10]">
                    {rule.title}
                  </h3>
                </div>
                <div className="md:col-span-8">
                  <p className="text-sm sm:text-base text-[#3F3F46] leading-relaxed">
                    {rule.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
