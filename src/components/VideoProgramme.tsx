import { useEffect, useState } from 'react';
import { Pause, Play } from 'lucide-react';
import {
  CONTENT_BUCKETS,
  PROPOSAL_META,
  SAMPLE_MONTH_WEEKS,
  SAMPLE_STORYBOARD,
} from '../data/proposalData';

export function VideoProgramme() {
  const [selectedBucketId, setSelectedBucketId] = useState<string>(CONTENT_BUCKETS[0].id);
  const [selectedWeekIndex, setSelectedWeekIndex] = useState<number>(0);
  const [activeBeatIndex, setActiveBeatIndex] = useState<number>(0);
  const [isPlaying, setIsPlaying] = useState<boolean>(false);
  const [storyboardImgErr, setStoryboardImgErr] = useState<boolean>(false);

  const activeBucket =
    CONTENT_BUCKETS.find((b) => b.id === selectedBucketId) ?? CONTENT_BUCKETS[0];

  useEffect(() => {
    if (!isPlaying) return;
    const timer = window.setInterval(() => {
      setActiveBeatIndex((prev) => (prev + 1) % SAMPLE_STORYBOARD.length);
    }, 2800);
    return () => window.clearInterval(timer);
  }, [isPlaying]);

  const currentBeat = SAMPLE_STORYBOARD[activeBeatIndex];
  const activeWeek = SAMPLE_MONTH_WEEKS[selectedWeekIndex];

  return (
    <section id="video-series" className="bg-[#F7F7F9] border-b border-[#E4E4E8]">
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6 py-12 sm:py-16 lg:py-20">
        {/* Slides 7–13: Six Content Buckets */}
        <div className="max-w-3xl mb-8 sm:mb-10">
          <p className="text-xs font-semibold uppercase tracking-widest text-[#B50819]">
            Content Buckets
          </p>
          <h2 className="mt-2 font-serif text-2xl sm:text-3xl lg:text-4xl font-semibold text-[#0D0D10] tracking-tight">
            Six buckets, 20 videos a month
          </h2>
          <p className="mt-2 text-sm sm:text-base text-[#52525B]">
            Select any bucket below to review why it stops the scroll and the episode ideas planned for it.
          </p>
        </div>

        {/* 6 Bucket Overview Selector Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {CONTENT_BUCKETS.map((bucket) => {
            const isSelected = bucket.id === activeBucket.id;
            return (
              <button
                key={bucket.id}
                type="button"
                onClick={() => setSelectedBucketId(bucket.id)}
                aria-pressed={isSelected}
                className={`text-left rounded-xl p-5 border transition-colors duration-150 flex flex-col justify-between min-h-[132px] focus-visible:outline-2 focus-visible:outline-[#DC0A20] ${
                  isSelected
                    ? 'bg-[#0D0D10] text-white border-[#0D0D10]'
                    : 'bg-white text-[#0D0D10] border-[#E4E4E8] hover:border-[#0D0D10]/40'
                }`}
              >
                <div className="flex items-baseline justify-between gap-3 w-full">
                  <span
                    className={`font-mono text-2xl font-semibold tabular-nums ${
                      isSelected ? 'text-[#FF4D5E]' : 'text-[#DC0A20]'
                    }`}
                  >
                    {bucket.countPerMonth}
                  </span>
                  <span
                    className={`font-mono text-xs uppercase tracking-wider ${
                      isSelected ? 'text-[#A1A1AA]' : 'text-[#71717A]'
                    }`}
                  >
                    {bucket.code} · {bucket.countPerMonth}/mo
                  </span>
                </div>

                <div className="mt-3">
                  <h3 className="font-serif text-lg font-semibold">
                    {bucket.index} · {bucket.title}
                  </h3>
                  <p
                    className={`mt-1 text-sm leading-snug ${
                      isSelected ? 'text-[#D4D4D8]' : 'text-[#52525B]'
                    }`}
                  >
                    {bucket.shortSummary}
                  </p>
                </div>
              </button>
            );
          })}
        </div>

        <p className="mt-4 text-xs sm:text-sm text-[#52525B]">
          The mix is a starting point. We shift volume toward the buckets doctors finish, save and share.
        </p>

        {/* Active Bucket Deep-Dive Panel (Slides 8–13 detail) */}
        <div className="mt-6 bg-white border border-[#E4E4E8] rounded-xl p-5 sm:p-8">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pb-5 border-b border-[#E4E4E8]">
            <div>
              <p className="text-xs font-semibold uppercase tracking-widest text-[#B50819] tabular-nums">
                Bucket {activeBucket.index} of 6 · {activeBucket.title} · {activeBucket.countPerMonth} videos a month
              </p>
              <h3 className="mt-1.5 font-serif text-xl sm:text-2xl lg:text-3xl font-semibold text-[#0D0D10]">
                {activeBucket.headline}
              </h3>
            </div>
          </div>

          <div className="mt-6 grid grid-cols-1 lg:grid-cols-2 gap-6 sm:gap-8">
            <div className="bg-[#F7F7F9] border border-[#E4E4E8] rounded-xl p-5 sm:p-6">
              <h4 className="font-serif text-lg font-semibold text-[#0D0D10]">
                Why it stops the scroll
              </h4>
              <ul className="mt-4 space-y-3 text-sm text-[#3F3F46] leading-relaxed">
                {activeBucket.whyItStopsScroll.map((point) => (
                  <li key={point} className="flex items-start gap-2.5">
                    <span aria-hidden="true" className="text-[#DC0A20] font-bold shrink-0">
                      ·
                    </span>
                    <span>{point}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="bg-[#F7F7F9] border border-[#E4E4E8] rounded-xl p-5 sm:p-6">
              <h4 className="font-serif text-lg font-semibold text-[#0D0D10]">
                Episode ideas
              </h4>
              <ul className="mt-4 space-y-3 text-sm text-[#3F3F46] leading-relaxed">
                {activeBucket.episodeIdeas.map((idea) => (
                  <li key={idea} className="flex items-start gap-2.5">
                    <span aria-hidden="true" className="text-[#DC0A20] font-bold shrink-0">
                      ·
                    </span>
                    <span>{idea}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <p className="mt-5 text-xs text-[#52525B] leading-relaxed">
            {activeBucket.footerNote}
          </p>
        </div>

        {/* Slide 14: Sample Month — What 20 videos look like, built from 2026 news */}
        <div className="mt-12 sm:mt-14 bg-white border border-[#E4E4E8] rounded-xl p-5 sm:p-8">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4 pb-6 border-b border-[#E4E4E8]">
            <div>
              <p className="text-xs font-semibold uppercase tracking-widest text-[#B50819]">
                Sample Month
              </p>
              <h3 className="mt-1.5 font-serif text-2xl sm:text-3xl font-semibold text-[#0D0D10] tracking-tight">
                What 20 videos look like, built from 2026 news
              </h3>
            </div>

            {/* Mobile week tabs (< lg) */}
            <div
              role="tablist"
              aria-label="Select sample month week"
              className="lg:hidden grid grid-cols-4 gap-1 p-1 bg-[#F7F7F9] border border-[#E4E4E8] rounded-lg"
            >
              {SAMPLE_MONTH_WEEKS.map((w, idx) => {
                const selected = selectedWeekIndex === idx;
                return (
                  <button
                    key={w.week}
                    type="button"
                    role="tab"
                    aria-selected={selected}
                    onClick={() => setSelectedWeekIndex(idx)}
                    className={`min-h-[40px] px-2 text-xs font-semibold rounded-md transition-colors whitespace-nowrap ${
                      selected
                        ? 'bg-[#0D0D10] text-white'
                        : 'text-[#52525B] hover:text-[#0D0D10]'
                    }`}
                  >
                    {w.week}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Mobile single-week list (< lg) */}
          <div className="lg:hidden mt-5">
            <ul className="divide-y divide-[#E4E4E8] border-b border-[#E4E4E8]">
              {activeWeek.items.map((item) => (
                <li key={item.title} className="py-3.5 flex items-baseline gap-3 text-sm">
                  <span className="font-mono text-xs font-semibold text-[#DC0A20] w-6 shrink-0 tabular-nums">
                    {item.code}
                  </span>
                  <span className="text-[#0D0D10] leading-snug">{item.title}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Desktop 4-week grid (lg+) */}
          <div className="hidden lg:grid lg:grid-cols-4 gap-6 mt-6">
            {SAMPLE_MONTH_WEEKS.map((weekBlock) => (
              <div key={weekBlock.week}>
                <h4 className="text-xs font-semibold uppercase tracking-wider text-[#0D0D10] pb-2.5 border-b border-[#E4E4E8]">
                  {weekBlock.week}
                </h4>
                <ul className="divide-y divide-[#E4E4E8]">
                  {weekBlock.items.map((item) => (
                    <li key={item.title} className="py-3 flex items-baseline gap-2.5 text-sm">
                      <span className="font-mono text-xs font-semibold text-[#DC0A20] w-5 shrink-0 tabular-nums">
                        {item.code}
                      </span>
                      <span className="text-[#3F3F46] leading-snug">{item.title}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          <p className="mt-5 text-xs text-[#52525B] leading-relaxed">
            AI = AI in practice · RS = Research · DV = Devices · CF = Conferences · PO = Policy · CS = Case studies. Illustrative; topics are confirmed with the client’s medical team.
          </p>
        </div>

        {/* Slide 15: Sample Episode — “AI reads the echo”, in 45 seconds */}
        <div className="mt-10 sm:mt-14 bg-[#0D0D10] text-white rounded-xl border border-[#24242A] p-5 sm:p-8 lg:p-10">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 pb-6 border-b border-[#24242A]">
            <div>
              <p className="text-xs font-semibold uppercase tracking-widest text-[#FF4D5E]">
                Sample Episode · AI in practice
              </p>
              <h3 className="mt-2 font-serif text-2xl sm:text-3xl font-semibold text-white">
                “AI reads the echo”, in 45 seconds
              </h3>
            </div>
            <button
              type="button"
              onClick={() => setIsPlaying((prev) => !prev)}
              className="no-print inline-flex items-center justify-center gap-2 px-4 min-h-[44px] py-2 text-xs font-medium text-white bg-[#17171C] hover:bg-[#24242A] border border-[#2E2E36] rounded-lg transition-colors duration-150 whitespace-nowrap shrink-0 self-start sm:self-auto focus-visible:outline-2 focus-visible:outline-[#DC0A20]"
            >
              {isPlaying ? (
                <>
                  <Pause className="w-3.5 h-3.5 text-[#FF4D5E]" aria-hidden="true" />
                  <span>Pause Walkthrough</span>
                </>
              ) : (
                <>
                  <Play className="w-3.5 h-3.5 text-[#FF4D5E]" aria-hidden="true" />
                  <span>Preview Beat Sequence</span>
                </>
              )}
            </button>
          </div>

          <div className="mt-6 sm:mt-8 grid grid-cols-1 lg:grid-cols-12 gap-6 sm:gap-8 items-stretch">
            {/* Clickable 5-beat timeline */}
            <div className="lg:col-span-7 divide-y divide-[#24242A] border-t border-b border-[#24242A]">
              {SAMPLE_STORYBOARD.map((beat, idx) => {
                const isSelected = activeBeatIndex === idx;
                return (
                  <button
                    key={beat.timecode}
                    type="button"
                    onClick={() => {
                      setIsPlaying(false);
                      setActiveBeatIndex(idx);
                    }}
                    className={`w-full text-left py-4 px-3 min-h-[48px] rounded-lg transition-colors duration-150 grid grid-cols-1 sm:grid-cols-12 gap-1.5 sm:gap-4 items-baseline focus-visible:outline-2 focus-visible:outline-[#DC0A20] ${
                      isSelected ? 'bg-[#17171C]' : 'hover:bg-[#17171C]/60'
                    }`}
                  >
                    <div className="sm:col-span-2">
                      <span
                        className={`font-mono text-sm font-semibold tabular-nums ${
                          isSelected ? 'text-[#FF4D5E]' : 'text-[#A1A1AA]'
                        }`}
                      >
                        {beat.timecode}
                      </span>
                    </div>
                    <div className="sm:col-span-4">
                      <p className="text-sm font-medium text-white">{beat.visual}</p>
                    </div>
                    <div className="sm:col-span-6">
                      <p className="text-sm text-[#D4D4D8] leading-relaxed">{beat.audioAndCopy}</p>
                    </div>
                  </button>
                );
              })}
            </div>

            {/* Active beat card + editorial storyboard flatlay */}
            <div className="lg:col-span-5 flex flex-col justify-between gap-5">
              <div className="bg-[#17171C] border border-[#2E2E36] rounded-xl p-5">
                <div className="flex items-center justify-between text-xs text-[#A1A1AA]">
                  <span>Selected Storyboard Beat</span>
                  <span className="font-mono text-[#FF4D5E] tabular-nums">
                    {currentBeat.timecode}
                  </span>
                </div>
                <p className="mt-3 font-serif text-lg font-medium text-white">
                  {currentBeat.visual}
                </p>
                <p className="mt-2 text-sm text-[#D4D4D8] leading-relaxed">
                  {currentBeat.audioAndCopy}
                </p>
              </div>

              <figure className="relative flex-1 min-h-[190px] sm:min-h-[200px] rounded-xl overflow-hidden border border-[#24242A] bg-[#17171C]">
                {!storyboardImgErr ? (
                  <img
                    src={PROPOSAL_META.storyboardImageSrc}
                    alt="Clinical cardiology storyboard and ECG reference desk"
                    referrerPolicy="no-referrer"
                    onError={() => setStoryboardImgErr(true)}
                    className="w-full h-full object-cover"
                  />
                ) : (
                  <div className="w-full h-full flex items-center justify-center p-6 text-center text-xs text-[#A1A1AA]">
                    Referenced clinical storyboard · Citations placed on screen, caption &amp; end card
                  </div>
                )}
                <div
                  aria-hidden="true"
                  className="absolute inset-0 bg-gradient-to-t from-[#0D0D10]/85 via-transparent to-transparent pointer-events-none"
                />
                <figcaption className="absolute bottom-3 left-4 right-4 text-xs text-[#E4E4E7]">
                  Figures from the AHA 2026 release and trial coverage; the medical team confirms every number before posting.
                </figcaption>
              </figure>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
