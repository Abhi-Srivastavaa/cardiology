import { PRODUCTION_STEPS, ROADMAP_90_DAYS, WORKFLOW_STAGES } from '../data/proposalData';

export function ProductionAndWorkflow() {
  return (
    <div id="workflow">
      {/* Slide 17: Production & Editing */}
      <section className="bg-white border-b border-[#E4E4E8]">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 py-12 sm:py-16 lg:py-20">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-3 mb-8 sm:mb-10">
            <div>
              <p className="text-xs font-semibold uppercase tracking-widest text-[#B50819]">
                Production and Editing
              </p>
              <h2 className="mt-2 font-serif text-2xl sm:text-3xl lg:text-4xl font-semibold text-[#0D0D10] tracking-tight">
                How we make and edit the videos
              </h2>
            </div>
            <p className="font-mono text-xs text-[#52525B] tabular-nums leading-relaxed">
              Specs: 1080×1920 Reels · 1080×1350 feed · 30–90 seconds · MP4, captions burned in
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-6">
            {PRODUCTION_STEPS.map((step, index) => (
              <div
                key={step.title}
                className="bg-[#F7F7F9] border border-[#E4E4E8] rounded-xl p-5 sm:p-7"
              >
                <div className="flex items-baseline justify-between gap-4">
                  <h3 className="font-serif text-xl font-semibold text-[#0D0D10]">
                    {step.title}
                  </h3>
                  <span className="font-mono text-xs font-semibold text-[#B50819] tabular-nums">
                    0{index + 1}
                  </span>
                </div>
                <p className="mt-2.5 text-sm sm:text-base text-[#3F3F46] leading-relaxed">
                  {step.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Slide 18: Monthly Workflow — 4 weeks */}
      <section className="bg-[#F7F7F9] border-b border-[#E4E4E8]">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 py-12 sm:py-16 lg:py-20">
          <div className="max-w-2xl mb-8 sm:mb-10">
            <p className="text-xs font-semibold uppercase tracking-widest text-[#B50819]">
              Monthly Workflow
            </p>
            <h2 className="mt-2 font-serif text-2xl sm:text-3xl lg:text-4xl font-semibold text-[#0D0D10] tracking-tight">
              From topic to post in four weeks
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
            {WORKFLOW_STAGES.map((stage) => (
              <div
                key={stage.title}
                className="bg-white border border-[#E4E4E8] rounded-xl p-5 flex flex-col justify-between"
              >
                <div>
                  <p className="text-xs font-semibold uppercase tracking-wider text-[#B50819] tabular-nums">
                    {stage.timing}
                  </p>
                  <h3 className="mt-2 font-serif text-lg font-semibold text-[#0D0D10]">
                    {stage.title}
                  </h3>
                  <p className="mt-2 text-sm text-[#3F3F46] leading-relaxed">
                    {stage.description}
                  </p>
                </div>
              </div>
            ))}
          </div>

          <p className="mt-6 text-sm text-[#52525B] leading-relaxed">
            After month one the cycle overlaps: next month’s scripts are in review while this month’s videos publish.
          </p>
        </div>
      </section>

      {/* Slide 22: First 90 Days */}
      <section className="bg-white border-b border-[#E4E4E8]">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 py-12 sm:py-16 lg:py-20">
          <div className="max-w-2xl mb-8 sm:mb-10">
            <p className="text-xs font-semibold uppercase tracking-widest text-[#B50819]">
              First 90 Days
            </p>
            <h2 className="mt-2 font-serif text-2xl sm:text-3xl lg:text-4xl font-semibold text-[#0D0D10] tracking-tight">
              Launch, optimise, scale
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 sm:gap-6">
            {ROADMAP_90_DAYS.map((item) => (
              <div
                key={item.month}
                className="bg-[#F7F7F9] border border-[#E4E4E8] rounded-xl p-5 sm:p-7"
              >
                <p className="text-xs font-semibold uppercase tracking-wider text-[#B50819]">
                  {item.month}
                </p>
                <h3 className="mt-1.5 font-serif text-xl font-semibold text-[#0D0D10]">
                  {item.phase}
                </h3>
                <ul className="mt-4 space-y-2.5 text-sm text-[#3F3F46]">
                  {item.points.map((point) => (
                    <li key={point} className="flex items-start gap-2.5">
                      <span aria-hidden="true" className="text-[#DC0A20] font-bold shrink-0">
                        ·
                      </span>
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          <div className="mt-6 sm:mt-8 bg-[#0D0D10] text-white rounded-xl px-5 sm:px-6 py-4 border border-[#24242A]">
            <p className="text-sm text-[#E4E4E7] leading-relaxed">
              <strong className="font-semibold text-white">Reported every month:</strong> reach · video views · leads · cost per lead · share of verified doctors. A weekly snapshot goes out in between.
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}
