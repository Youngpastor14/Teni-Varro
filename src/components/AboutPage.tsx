import { ArrowRight } from 'lucide-react';
import {
  IMAGES,
  MATERIAL_PALETTE,
  PRINCIPLES,
  type PageRoute,
} from '../data/siteData';
import { SafeImage } from './SafeImage';
import { Reveal } from './Reveal';

interface AboutPageProps {
  onNavigate: (page: PageRoute) => void;
}

export function AboutPage({ onNavigate }: AboutPageProps) {
  return (
    <div className="page-transition pt-28 sm:pt-36">
      {/* Editorial portrait introduction */}
      <section className="mx-auto max-w-[1380px] px-5 sm:px-8 lg:px-12 pb-20 sm:pb-28">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
          <div className="lg:col-span-6 lg:pt-4">
            <p className="text-xs font-medium tracking-[0.08em] text-[#8D4527] mb-3">
              About
            </p>
            <h1 className="font-serif text-[clamp(2.5rem,5.2vw,4.35rem)] leading-[1.02] font-normal text-[#222220]">
              Teni Varro
            </h1>
            <p className="mt-4 font-serif text-[1.5rem] sm:text-[1.75rem] italic leading-[1.3] text-[#4C5036]">
              Rooms that earn their space.
            </p>

            <div className="mt-8 space-y-5 text-[0.98rem] leading-[1.78] text-[#3A3935] max-w-xl">
              <p>
                I design small homes, compact apartments, and quiet live-work studios. My practice focuses on the everyday architecture of modest footprints: how doors swing, where morning light rests, and how storage disappears into the wall plane instead of eating into living area.
              </p>
              <p>
                Influenced by warm West African craft and restrained architectural planning, each interior leans on natural surfaces that feel calm in bright daylight and grounded after dusk. Hand-troweled limewash, quarter-sawn oak, washed linen, and unglazed clay bring depth without visual clutter.
              </p>
              <p>
                I take on a small number of projects at a time so every layout, joinery elevation, and lighting decision receives careful personal attention from initial sketch through final placement.
              </p>
            </div>

            <div className="mt-10 flex flex-wrap items-center gap-6">
              <button
                type="button"
                onClick={() => onNavigate('contact')}
                className="inline-flex items-center justify-center gap-2 px-6 py-3.5 bg-[#222220] text-[#F4EFE8] text-sm font-medium hover:bg-[#8D4527] transition-colors whitespace-nowrap cursor-pointer"
              >
                <span>Book a consultation</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </button>
              <button
                type="button"
                onClick={() => onNavigate('work')}
                className="inline-flex items-center py-2 text-sm font-medium text-[#222220] border-b border-[#D6CCBE] hover:border-[#B5603C] hover:text-[#8D4527] transition-colors whitespace-nowrap cursor-pointer"
              >
                View the work
              </button>
            </div>
          </div>

          <div className="lg:col-span-6">
            <div className="aspect-[3/4] max-w-lg lg:max-w-none lg:ml-auto bg-[#EAE2D7] overflow-hidden">
              <SafeImage
                src={IMAGES.designerPortrait}
                alt="Portrait of Teni Varro at her oak work table examining terracotta clay tiles and linen textile swatches"
                className="w-full h-full object-cover object-top"
                containerClassName="w-full h-full"
                loading="eager"
              />
            </div>
            <p className="mt-3 text-xs text-[#5B5750] lg:text-right">
              Material study session in natural window light · Lagos
            </p>
          </div>
        </div>
      </section>

      {/* Core design principles */}
      <section className="bg-[#EAE2D7] py-20 sm:py-24 lg:py-28">
        <div className="mx-auto max-w-[1380px] px-5 sm:px-8 lg:px-12">
          <Reveal>
            <div className="max-w-xl mb-12 sm:mb-16">
              <p className="text-xs font-medium tracking-[0.08em] text-[#4C5036] mb-3">
                Design approach
              </p>
              <h2 className="font-serif text-[clamp(2rem,4vw,3.25rem)] leading-[1.06] font-normal text-[#222220]">
                Three quiet rules for small spaces
              </h2>
            </div>
          </Reveal>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-10 lg:gap-12">
            {PRINCIPLES.map((item, idx) => (
              <Reveal key={item.index} delay={idx * 70}>
                <div className="pt-6 border-t border-[#222220]/20">
                  <span className="text-xs font-medium tabular-nums text-[#8D4527]">
                    {item.index}.
                  </span>
                  <h3 className="mt-3 font-serif text-[1.85rem] leading-[1.15] font-normal text-[#222220]">
                    {item.title}
                  </h3>
                  <p className="mt-3 text-[0.9375rem] leading-[1.72] text-[#3A3935]">
                    {item.body}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Material palette study */}
      <section className="bg-[#F4EFE8] py-20 sm:py-24 lg:py-28">
        <div className="mx-auto max-w-[1380px] px-5 sm:px-8 lg:px-12">
          <Reveal>
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-end mb-12">
              <div className="lg:col-span-7">
                <p className="text-xs font-medium tracking-[0.08em] text-[#8D4527] mb-3">
                  Material library
                </p>
                <h2 className="font-serif text-[clamp(2rem,4vw,3.25rem)] leading-[1.06] font-normal text-[#222220]">
                  A disciplined palette that ages warmly
                </h2>
              </div>
              <div className="lg:col-span-5">
                <p className="text-[0.9375rem] leading-[1.68] text-[#5B5750] max-w-md lg:ml-auto">
                  Every surface is chosen to feel honest under bare feet and soft under shifting daylight.
                </p>
              </div>
            </div>
          </Reveal>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {MATERIAL_PALETTE.map((swatch, idx) => (
              <Reveal key={swatch.name} delay={idx * 60}>
                <div className="flex flex-col">
                  <div
                    className="aspect-[4/3] w-full border border-[#D6CCBE] flex items-end p-5"
                    style={{ backgroundColor: swatch.hex }}
                  >
                    <span
                      className={`text-xs font-medium tracking-[0.04em] tabular-nums ${
                        swatch.textDark ? 'text-[#222220]/75' : 'text-[#F4EFE8]/90'
                      }`}
                    >
                      {swatch.hex}
                    </span>
                  </div>
                  <h3 className="mt-4 font-serif text-[1.5rem] leading-[1.15] font-normal text-[#222220]">
                    {swatch.name}
                  </h3>
                  <p className="mt-1 text-xs font-medium text-[#5B5750]">
                    {swatch.role}
                  </p>
                  <p className="mt-2.5 text-[0.875rem] leading-[1.65] text-[#3A3935]">
                    {swatch.note}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Studio vignette closing image + CTA */}
      <section className="bg-[#222220] text-[#F4EFE8] py-20 sm:py-24">
        <div className="mx-auto max-w-[1380px] px-5 sm:px-8 lg:px-12 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-5 aspect-[4/3] overflow-hidden bg-[#3A3935]">
            <SafeImage
              src={IMAGES.livingDetail}
              alt="Detail of flush oak shelving holding matte terracotta vessels next to an oatmeal linen sofa"
              className="w-full h-full object-cover"
              containerClassName="w-full h-full"
            />
          </div>
          <div className="lg:col-span-7 lg:pl-8">
            <p className="text-xs tracking-[0.08em] text-[#EAE2D7]/70 mb-3">
              Work together
            </p>
            <h2 className="font-serif text-[clamp(2.1rem,4.2vw,3.45rem)] leading-[1.06] font-normal max-w-xl">
              Let us shape a home around what matters most to you.
            </h2>
            <button
              type="button"
              onClick={() => onNavigate('contact')}
              className="mt-8 inline-flex items-center justify-center gap-2 px-7 py-4 bg-[#B5603C] text-[#F4EFE8] text-sm font-medium hover:bg-[#8D4527] transition-colors cursor-pointer"
            >
              <span>Book a consultation</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </button>
          </div>
        </div>
      </section>
    </div>
  );
}
