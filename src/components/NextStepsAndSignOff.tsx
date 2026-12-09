import { useState } from 'react';
import { Check } from 'lucide-react';
import { NEXT_STEPS } from '../data/proposalData';

export function NextStepsAndSignOff() {
  const [checkedSteps, setCheckedSteps] = useState<string[]>([]);

  const toggleStep = (num: string) => {
    setCheckedSteps((prev) =>
      prev.includes(num) ? prev.filter((item) => item !== num) : [...prev, num],
    );
  };

  return (
    <section id="next-steps" className="bg-[#F7F7F9] border-b border-[#E4E4E8]">
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6 py-12 sm:py-16 lg:py-20">
        <div className="max-w-3xl">
          <p className="text-xs font-semibold uppercase tracking-widest text-[#B50819]">
            Next Steps
          </p>
          <h2 className="mt-2 font-serif text-2xl sm:text-3xl lg:text-4xl font-semibold text-[#0D0D10] tracking-tight">
            Four things to get us started
          </h2>
          <p className="mt-2 text-sm text-[#52525B]">
            Click any item to mark it ready ahead of the Week 1 kickoff.
          </p>
        </div>

        <div className="mt-7 sm:mt-8 divide-y divide-[#E4E4E8] border-t border-b border-[#E4E4E8]">
          {NEXT_STEPS.map((item) => {
            const isChecked = checkedSteps.includes(item.number);
            return (
              <button
                key={item.number}
                type="button"
                onClick={() => toggleStep(item.number)}
                aria-pressed={isChecked}
                className="w-full text-left py-4 sm:py-5 min-h-[56px] flex items-start gap-4 sm:gap-5 group focus-visible:outline-2 focus-visible:outline-[#DC0A20] rounded-sm"
              >
                <span className="font-mono text-base font-semibold text-[#DC0A20] tabular-nums pt-0.5 shrink-0">
                  {item.number}
                </span>
                <span
                  className={`flex-1 text-sm sm:text-base leading-relaxed transition-colors ${
                    isChecked ? 'text-[#52525B] line-through' : 'text-[#0D0D10]'
                  }`}
                >
                  {item.text}
                </span>
                <span
                  aria-hidden="true"
                  className={`mt-0.5 w-6 h-6 rounded border flex items-center justify-center shrink-0 transition-colors ${
                    isChecked
                      ? 'bg-[#DC0A20] border-[#DC0A20] text-white'
                      : 'bg-white border-[#D4D4D8] group-hover:border-[#0D0D10]'
                  }`}
                >
                  {isChecked && <Check className="w-4 h-4" />}
                </span>
              </button>
            );
          })}
        </div>
      </div>
    </section>
  );
}
