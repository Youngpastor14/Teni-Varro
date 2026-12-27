import { useState } from 'react';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import { IMAGES, ROOM_HOTSPOTS, type ProjectSlug } from '../data/siteData';
import { SafeImage } from './SafeImage';
import { Reveal } from './Reveal';

interface RoomExplorerProps {
  onOpenProject: (slug: ProjectSlug) => void;
}

export function RoomExplorer({ onOpenProject }: RoomExplorerProps) {
  const [activeIndex, setActiveIndex] = useState(0);
  const active = ROOM_HOTSPOTS[activeIndex];

  const handlePrev = () => {
    setActiveIndex((prev) => (prev === 0 ? ROOM_HOTSPOTS.length - 1 : prev - 1));
  };

  const handleNext = () => {
    setActiveIndex((prev) => (prev === ROOM_HOTSPOTS.length - 1 ? 0 : prev + 1));
  };

  const handleHotspotKeyDown = (e: React.KeyboardEvent, idx: number) => {
    if (e.key === 'ArrowRight' || e.key === 'ArrowDown') {
      e.preventDefault();
      setActiveIndex((idx + 1) % ROOM_HOTSPOTS.length);
    } else if (e.key === 'ArrowLeft' || e.key === 'ArrowUp') {
      e.preventDefault();
      setActiveIndex(idx === 0 ? ROOM_HOTSPOTS.length - 1 : idx - 1);
    }
  };

  return (
    <section
      id="explore-room"
      aria-labelledby="explore-room-heading"
      className="bg-[#F4EFE8] py-20 sm:py-24 lg:py-32"
    >
      <div className="mx-auto max-w-[1380px] px-5 sm:px-8 lg:px-12">
        <Reveal>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-end mb-10 sm:mb-14">
            <div className="lg:col-span-7">
              <p className="text-xs font-medium tracking-[0.08em] text-[#8D4527] mb-3">
                Inside the living room
              </p>
              <h2
                id="explore-room-heading"
                className="font-serif text-[clamp(2rem,4vw,3.35rem)] leading-[1.06] font-normal text-[#222220]"
              >
                Every decision holds a reason
              </h2>
            </div>
            <div className="lg:col-span-5 lg:pb-1">
              <p className="text-[0.9375rem] leading-[1.65] text-[#5B5750] max-w-md lg:ml-auto">
                Tap any numbered marker on the photograph to inspect how daylight, built-in joinery, and quiet proportions work together inside a modest footprint.
              </p>
            </div>
          </div>
        </Reveal>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-stretch">
          {/* Interactive photographic canvas */}
          <div className="lg:col-span-8 flex flex-col">
            <div className="relative w-full aspect-[16/10] sm:aspect-[16/9] bg-[#EAE2D7] overflow-hidden">
              <SafeImage
                src={IMAGES.heroLiving}
                alt="Interactive living room photograph showing six design decisions across drapery, recessed oak niche, sofa, coffee table, foliage, and cane chair"
                className="w-full h-full object-cover"
                containerClassName="w-full h-full"
                loading="eager"
              />

              {/* Subtle edge vignette to ensure marker clarity */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 bg-[#222220]/[0.06]"
              />

              {/* Tappable hotspot markers */}
              {ROOM_HOTSPOTS.map((spot, idx) => {
                const isActive = idx === activeIndex;
                return (
                  <button
                    key={spot.id}
                    type="button"
                    aria-label={`${spot.index}. ${spot.title}`}
                    aria-pressed={isActive}
                    onClick={() => setActiveIndex(idx)}
                    onKeyDown={(e) => handleHotspotKeyDown(e, idx)}
                    style={{ left: `${spot.x}%`, top: `${spot.y}%` }}
                    className="group absolute -translate-x-1/2 -translate-y-1/2 flex h-11 w-11 items-center justify-center rounded-full cursor-pointer focus-visible:outline-2 focus-visible:outline-[#222220] focus-visible:outline-offset-2 z-10"
                  >
                    {isActive && (
                      <span
                        aria-hidden="true"
                        className="hotspot-ring absolute h-9 w-9 rounded-full border border-[#B5603C] bg-[#B5603C]/20"
                      />
                    )}
                    <span
                      className={`relative flex h-8 w-8 sm:h-9 sm:w-9 items-center justify-center rounded-full text-[0.75rem] font-medium tabular-nums transition-all duration-200 border ${
                        isActive
                          ? 'bg-[#B5603C] text-[#F4EFE8] border-[#F4EFE8] scale-110'
                          : 'bg-[#F4EFE8]/95 text-[#222220] border-[#222220]/25 group-hover:bg-[#222220] group-hover:text-[#F4EFE8]'
                      }`}
                    >
                      {spot.index}
                    </span>
                  </button>
                );
              })}
            </div>

            <div className="mt-3.5 flex flex-wrap items-center justify-between gap-2 text-xs text-[#5B5750]">
              <span>Ikoyi, Lagos · Compact apartment living room</span>
              <button
                type="button"
                onClick={() => onOpenProject('living-room')}
                className="text-[#222220] border-b border-[#D6CCBE] hover:border-[#B5603C] hover:text-[#8D4527] transition-colors cursor-pointer"
              >
                Read the full living room study
              </button>
            </div>
          </div>

          {/* Annotation & Index panel */}
          <div className="lg:col-span-4 flex flex-col justify-between border-t border-[#D6CCBE] lg:border-t-0 lg:border-l lg:pl-10 pt-7 lg:pt-0">
            <div aria-live="polite" key={active.id} className="page-transition">
              <div className="flex items-center justify-between gap-4 pb-5 border-b border-[#D6CCBE]">
                <div className="flex items-center gap-2.5 text-xs tracking-[0.06em] text-[#5B5750]">
                  <span className="font-medium text-[#8D4527] tabular-nums">
                    {active.index} / 0{ROOM_HOTSPOTS.length}
                  </span>
                  <span aria-hidden="true">·</span>
                  <span>{active.area}</span>
                </div>

                <div className="flex items-center gap-1">
                  <button
                    type="button"
                    onClick={handlePrev}
                    aria-label="Previous design decision"
                    className="inline-flex h-9 w-9 items-center justify-center border border-[#D6CCBE] text-[#222220] hover:border-[#222220] transition-colors cursor-pointer"
                  >
                    <ArrowLeft className="w-4 h-4" aria-hidden="true" />
                  </button>
                  <button
                    type="button"
                    onClick={handleNext}
                    aria-label="Next design decision"
                    className="inline-flex h-9 w-9 items-center justify-center border border-[#D6CCBE] text-[#222220] hover:border-[#222220] transition-colors cursor-pointer"
                  >
                    <ArrowRight className="w-4 h-4" aria-hidden="true" />
                  </button>
                </div>
              </div>

              <h3 className="mt-6 font-serif text-[2rem] leading-[1.12] font-normal text-[#222220]">
                {active.title}
              </h3>

              <p className="mt-4 text-[0.9375rem] leading-[1.7] text-[#3A3935]">
                {active.decision}
              </p>

              <div className="mt-6 pt-5 border-t border-[#D6CCBE]/80">
                <p className="text-xs font-medium tracking-[0.06em] text-[#4C5036] mb-1">
                  Material note
                </p>
                <p className="text-[0.875rem] text-[#5B5750]">{active.materialNote}</p>
              </div>
            </div>

            {/* Direct index selector */}
            <div className="mt-8 pt-6 border-t border-[#D6CCBE]">
              <p className="text-xs text-[#5B5750] mb-3">Jump to a detail</p>
              <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-2 gap-x-4 gap-y-2">
                {ROOM_HOTSPOTS.map((spot, idx) => {
                  const isActive = idx === activeIndex;
                  return (
                    <button
                      key={spot.id}
                      type="button"
                      onClick={() => setActiveIndex(idx)}
                      aria-current={isActive ? 'true' : undefined}
                      className={`flex items-baseline gap-2 py-1.5 text-left text-[0.8125rem] transition-colors cursor-pointer ${
                        isActive
                          ? 'text-[#8D4527] font-medium'
                          : 'text-[#5B5750] hover:text-[#222220]'
                      }`}
                    >
                      <span className="tabular-nums text-[0.75rem]">{spot.index}.</span>
                      <span className="truncate">{spot.title}</span>
                    </button>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
