import { useEffect, useRef } from 'react';
import { ArrowUpRight } from 'lucide-react';
import {
  IMAGES,
  PROJECTS,
  type PageRoute,
  type ProjectSlug,
} from '../data/siteData';
import { SafeImage } from './SafeImage';
import { RoomExplorer } from './RoomExplorer';
import { Reveal } from './Reveal';

interface HomePageProps {
  onNavigate: (page: PageRoute) => void;
  onOpenProject: (slug: ProjectSlug) => void;
}

export function HomePage({ onNavigate, onOpenProject }: HomePageProps) {
  const heroMediaRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    let rafId = 0;
    const updateParallax = () => {
      rafId = 0;
      const el = heroMediaRef.current;
      if (!el) return;
      const y = window.scrollY;
      if (y > window.innerHeight * 1.4) return;
      const offset = Math.min(y * 0.14, 96);
      el.style.transform = `translate3d(0, ${offset}px, 0) scale(1.06)`;
    };

    const handleScroll = () => {
      if (!rafId) rafId = window.requestAnimationFrame(updateParallax);
    };

    updateParallax();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', handleScroll);
      if (rafId) window.cancelAnimationFrame(rafId);
    };
  }, []);

  const [living, bedroom, studio] = PROJECTS;

  return (
    <div className="page-transition">
      {/* Full-width editorial hero */}
      <section
        aria-label="Introduction"
        className="relative w-full min-h-[84svh] sm:min-h-[88svh] lg:min-h-[92svh] overflow-hidden bg-[#222220] flex items-end"
      >
        <div
          ref={heroMediaRef}
          className="absolute inset-0 will-change-transform scale-[1.06]"
        >
          <SafeImage
            src={IMAGES.heroLiving}
            alt="Sunlit warm minimal Nigerian living room designed by Teni Varro with limewash walls, low linen sofa, terracotta accents, and pale oak"
            className="w-full h-full object-cover object-center"
            containerClassName="w-full h-full"
            loading="eager"
            fetchPriority="high"
          />
        </div>

        {/* Measured scrim for crisp WCAG AA contrast */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#222220]/84 via-[#222220]/30 to-[#222220]/16"
        />

        <div className="relative z-10 w-full mx-auto max-w-[1380px] px-5 sm:px-8 lg:px-12 pb-12 sm:pb-16 lg:pb-20 pt-32">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end">
            <div className="lg:col-span-8">
              <p className="text-xs sm:text-[0.8125rem] font-medium tracking-[0.09em] text-[#EAE2D7] mb-4">
                Interior design for small homes and studios
              </p>
              <h1 className="font-serif text-[clamp(2.85rem,7.2vw,5.75rem)] leading-[0.98] font-normal tracking-[-0.015em] text-[#F4EFE8] max-w-[14ch]">
                Rooms that earn their space.
              </h1>
            </div>

            <div className="lg:col-span-4 lg:pb-2 flex flex-col items-start lg:items-end gap-5">
              <p className="text-[0.9375rem] leading-[1.6] text-[#EAE2D7] lg:text-right max-w-sm">
                Warm minimal interiors grounded in daylight, tactile plaster, pale oak, and purposeful storage.
              </p>
              <div className="flex flex-wrap items-center gap-4">
                <button
                  type="button"
                  onClick={() => onNavigate('contact')}
                  className="inline-flex items-center justify-center px-6 py-3.5 bg-[#B5603C] text-[#F4EFE8] text-sm font-medium tracking-[0.015em] hover:bg-[#8D4527] transition-colors whitespace-nowrap cursor-pointer"
                >
                  Book a consultation
                </button>
                <button
                  type="button"
                  onClick={() => {
                    const target = document.getElementById('explore-room');
                    if (target) {
                      const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
                      target.scrollIntoView({ behavior: reduce ? 'auto' : 'smooth' });
                    }
                  }}
                  className="inline-flex items-center py-2 text-sm font-medium text-[#F4EFE8] border-b border-[#F4EFE8]/55 hover:border-[#F4EFE8] transition-colors whitespace-nowrap cursor-pointer"
                >
                  Explore the room
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Signature interactive hotspot room section */}
      <RoomExplorer onOpenProject={onOpenProject} />

      {/* Asymmetric Selected Work editorial spread */}
      <section
        aria-labelledby="selected-work-heading"
        className="bg-[#EAE2D7] py-20 sm:py-24 lg:py-32"
      >
        <div className="mx-auto max-w-[1380px] px-5 sm:px-8 lg:px-12">
          <Reveal>
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6 pb-10 border-b border-[#D6CCBE]">
              <div>
                <p className="text-xs font-medium tracking-[0.08em] text-[#8D4527] mb-3">
                  Selected work
                </p>
                <h2
                  id="selected-work-heading"
                  className="font-serif text-[clamp(2rem,4vw,3.35rem)] leading-[1.06] font-normal text-[#222220]"
                >
                  Three compact rooms
                </h2>
              </div>

              <button
                type="button"
                onClick={() => onNavigate('work')}
                className="inline-flex items-center gap-2 self-start sm:self-auto text-sm font-medium text-[#222220] border-b border-[#222220] pb-1 hover:text-[#8D4527] hover:border-[#8D4527] transition-colors whitespace-nowrap cursor-pointer"
              >
                <span>View all work</span>
                <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
              </button>
            </div>
          </Reveal>

          {/* Asymmetric spread 1: Wide feature */}
          <Reveal className="mt-12 sm:mt-16">
            <article className="group grid grid-cols-1 lg:grid-cols-12 gap-7 lg:gap-10 items-end">
              <div className="lg:col-span-8">
                <button
                  type="button"
                  onClick={() => onOpenProject(living.slug)}
                  className="block w-full aspect-[16/10] bg-[#D6CCBE] overflow-hidden text-left cursor-pointer"
                  aria-label={`Open ${living.title} project`}
                >
                  <SafeImage
                    src={living.heroImage}
                    alt={living.heroAlt}
                    className="editorial-image w-full h-full object-cover"
                    containerClassName="w-full h-full"
                  />
                </button>
              </div>
              <div className="lg:col-span-4 pb-1">
                <p className="text-xs text-[#5B5750] tabular-nums mb-3">
                  {living.number} · {living.setting}
                </p>
                <h3 className="font-serif text-[2.25rem] leading-[1.08] font-normal text-[#222220]">
                  <button
                    type="button"
                    onClick={() => onOpenProject(living.slug)}
                    className="text-left hover:text-[#8D4527] transition-colors cursor-pointer"
                  >
                    {living.title}
                  </button>
                </h3>
                <p className="mt-3 text-[0.9375rem] leading-[1.65] text-[#3A3935]">
                  {living.summary}
                </p>
                <button
                  type="button"
                  onClick={() => onOpenProject(living.slug)}
                  className="mt-5 inline-flex items-center gap-1.5 text-sm font-medium text-[#222220] border-b border-[#D6CCBE] hover:border-[#B5603C] hover:text-[#8D4527] transition-colors cursor-pointer"
                >
                  <span>Read case study</span>
                  <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
                </button>
              </div>
            </article>
          </Reveal>

          {/* Asymmetric spread 2: Offset bedroom + studio pair */}
          <div className="mt-16 sm:mt-24 grid grid-cols-1 md:grid-cols-12 gap-12 md:gap-8 lg:gap-12 items-start">
            <Reveal className="md:col-span-6 md:mt-16">
              <article className="group">
                <button
                  type="button"
                  onClick={() => onOpenProject(bedroom.slug)}
                  className="block w-full aspect-[4/3] bg-[#D6CCBE] overflow-hidden text-left cursor-pointer"
                  aria-label={`Open ${bedroom.title} project`}
                >
                  <SafeImage
                    src={bedroom.heroImage}
                    alt={bedroom.heroAlt}
                    className="editorial-image w-full h-full object-cover"
                    containerClassName="w-full h-full"
                  />
                </button>
                <div className="mt-5">
                  <p className="text-xs text-[#5B5750] tabular-nums mb-2">
                    {bedroom.number} · {bedroom.setting}
                  </p>
                  <h3 className="font-serif text-[2rem] leading-[1.1] font-normal text-[#222220]">
                    <button
                      type="button"
                      onClick={() => onOpenProject(bedroom.slug)}
                      className="text-left hover:text-[#8D4527] transition-colors cursor-pointer"
                    >
                      {bedroom.title}
                    </button>
                  </h3>
                  <p className="mt-2.5 text-[0.9375rem] leading-[1.65] text-[#3A3935] max-w-md">
                    {bedroom.summary}
                  </p>
                  <button
                    type="button"
                    onClick={() => onOpenProject(bedroom.slug)}
                    className="mt-4 inline-flex items-center gap-1.5 text-sm font-medium text-[#222220] border-b border-[#D6CCBE] hover:border-[#B5603C] hover:text-[#8D4527] transition-colors cursor-pointer"
                  >
                    <span>Read case study</span>
                    <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
                  </button>
                </div>
              </article>
            </Reveal>

            <Reveal className="md:col-span-6" delay={90}>
              <article className="group">
                <button
                  type="button"
                  onClick={() => onOpenProject(studio.slug)}
                  className="block w-full aspect-[4/3] bg-[#D6CCBE] overflow-hidden text-left cursor-pointer"
                  aria-label={`Open ${studio.title} project`}
                >
                  <SafeImage
                    src={studio.heroImage}
                    alt={studio.heroAlt}
                    className="editorial-image w-full h-full object-cover"
                    containerClassName="w-full h-full"
                  />
                </button>
                <div className="mt-5">
                  <p className="text-xs text-[#5B5750] tabular-nums mb-2">
                    {studio.number} · {studio.setting}
                  </p>
                  <h3 className="font-serif text-[2rem] leading-[1.1] font-normal text-[#222220]">
                    <button
                      type="button"
                      onClick={() => onOpenProject(studio.slug)}
                      className="text-left hover:text-[#8D4527] transition-colors cursor-pointer"
                    >
                      {studio.title}
                    </button>
                  </h3>
                  <p className="mt-2.5 text-[0.9375rem] leading-[1.65] text-[#3A3935] max-w-md">
                    {studio.summary}
                  </p>
                  <button
                    type="button"
                    onClick={() => onOpenProject(studio.slug)}
                    className="mt-4 inline-flex items-center gap-1.5 text-sm font-medium text-[#222220] border-b border-[#D6CCBE] hover:border-[#B5603C] hover:text-[#8D4527] transition-colors cursor-pointer"
                  >
                    <span>Read case study</span>
                    <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
                  </button>
                </div>
              </article>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Studio ethos & portrait preview */}
      <section
        aria-labelledby="studio-note-heading"
        className="bg-[#F4EFE8] py-20 sm:py-24 lg:py-32"
      >
        <div className="mx-auto max-w-[1380px] px-5 sm:px-8 lg:px-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-center">
            <Reveal className="lg:col-span-5">
              <div className="aspect-[3/4] bg-[#EAE2D7] overflow-hidden max-w-md mx-auto lg:max-w-none">
                <SafeImage
                  src={IMAGES.designerPortrait}
                  alt="Teni Varro reviewing terracotta tiles, oak timber samples, and woven linen swatches at a wooden studio table"
                  className="w-full h-full object-cover object-top"
                  containerClassName="w-full h-full"
                />
              </div>
            </Reveal>

            <Reveal className="lg:col-span-7" delay={80}>
              <p className="text-xs font-medium tracking-[0.08em] text-[#4C5036] mb-4">
                The studio
              </p>
              <h2
                id="studio-note-heading"
                className="font-serif text-[clamp(2rem,3.8vw,3.15rem)] leading-[1.1] font-normal text-[#222220] max-w-xl"
              >
                Quiet rooms built around how you actually live
              </h2>
              <p className="mt-6 text-[1rem] leading-[1.75] text-[#3A3935] max-w-xl">
                Small homes punish thoughtless furniture and forgive nothing visually. My work replaces clutter with flush joinery, softer daylight, and natural textures that feel cooler during warm days and gentler at night.
              </p>

              <div className="mt-9 flex flex-wrap items-center gap-x-8 gap-y-4">
                <button
                  type="button"
                  onClick={() => onNavigate('about')}
                  className="inline-flex items-center gap-1.5 text-sm font-medium text-[#222220] border-b border-[#222220] pb-1 hover:text-[#8D4527] hover:border-[#8D4527] transition-colors cursor-pointer"
                >
                  <span>About Teni Varro</span>
                  <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
                </button>
                <button
                  type="button"
                  onClick={() => onNavigate('services')}
                  className="inline-flex items-center gap-1.5 text-sm font-medium text-[#5B5750] border-b border-[#D6CCBE] pb-1 hover:text-[#222220] hover:border-[#222220] transition-colors cursor-pointer"
                >
                  <span>Explore services</span>
                  <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
                </button>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Consultation closing band */}
      <section className="bg-[#222220] text-[#F4EFE8] py-20 sm:py-24">
        <div className="mx-auto max-w-[1380px] px-5 sm:px-8 lg:px-12">
          <Reveal>
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end">
              <div className="lg:col-span-8">
                <p className="text-xs font-medium tracking-[0.08em] text-[#EAE2D7]/75 mb-4">
                  Begin a conversation
                </p>
                <h2 className="font-serif text-[clamp(2.25rem,4.8vw,3.85rem)] leading-[1.04] font-normal text-[#F4EFE8] max-w-2xl">
                  Ready to make a small room feel calm and generous?
                </h2>
              </div>
              <div className="lg:col-span-4 lg:flex lg:justify-end">
                <button
                  type="button"
                  onClick={() => onNavigate('contact')}
                  className="inline-flex items-center justify-center px-7 py-4 bg-[#B5603C] text-[#F4EFE8] text-sm font-medium tracking-[0.015em] hover:bg-[#8D4527] transition-colors whitespace-nowrap cursor-pointer"
                >
                  Book a consultation
                </button>
              </div>
            </div>
          </Reveal>
        </div>
      </section>
    </div>
  );
}
