import { useState } from 'react';
import { ArrowRight, Minus, Plus } from 'lucide-react';
import { FAQS, IMAGES, PROCESS_STEPS, SERVICES } from '../data/siteData';
import { SafeImage } from './SafeImage';
import { Reveal } from './Reveal';

interface ServicesPageProps {
  onBookService: (serviceName: string) => void;
}

export function ServicesPage({ onBookService }: ServicesPageProps) {
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  return (
    <div className="page-transition pt-28 sm:pt-36">
      {/* Intro split */}
      <section className="mx-auto max-w-[1380px] px-5 sm:px-8 lg:px-12 pb-16 sm:pb-24">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-end">
          <div className="lg:col-span-7">
            <p className="text-xs font-medium tracking-[0.08em] text-[#8D4527] mb-3">
              Services
            </p>
            <h1 className="font-serif text-[clamp(2.5rem,5.2vw,4.35rem)] leading-[1.02] font-normal text-[#222220]">
              Clear guidance for compact homes and studios
            </h1>
            <p className="mt-6 text-[1rem] leading-[1.72] text-[#3A3935] max-w-xl">
              Whether you need one sharp afternoon to untangle a floor plan or complete creative direction from plaster to placement, each engagement is structured around practical clarity.
            </p>
          </div>

          <div className="lg:col-span-5">
            <div className="aspect-[4/3] bg-[#EAE2D7] overflow-hidden">
              <SafeImage
                src={IMAGES.studioMain}
                alt="Built-in pale oak desk positioned directly under a tall daylight window with ceramic lamp and open oak shelving"
                className="w-full h-full object-cover"
                containerClassName="w-full h-full"
                loading="eager"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Three service offerings */}
      <section className="bg-[#EAE2D7]/65 py-16 sm:py-24">
        <div className="mx-auto max-w-[1380px] px-5 sm:px-8 lg:px-12">
          <div className="divide-y divide-[#D6CCBE] border-y border-[#D6CCBE]">
            {SERVICES.map((service, idx) => (
              <Reveal key={service.index} delay={idx * 60}>
                <article className="py-12 sm:py-16 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
                  <div className="lg:col-span-4">
                    <span className="text-xs font-medium tabular-nums text-[#8D4527]">
                      {service.index}.
                    </span>
                    <h2 className="mt-2 font-serif text-[2.2rem] sm:text-[2.5rem] leading-[1.06] font-normal text-[#222220]">
                      {service.title}
                    </h2>
                    <p className="mt-2 text-xs font-medium text-[#4C5036]">
                      {service.idealFor}
                    </p>
                  </div>

                  <div className="lg:col-span-5">
                    <p className="text-[0.98rem] leading-[1.72] text-[#3A3935]">
                      {service.description}
                    </p>
                    <ul className="mt-6 space-y-2.5 text-[0.9rem] text-[#3A3935]">
                      {service.includes.map((line) => (
                        <li key={line} className="flex items-start gap-3">
                          <span
                            aria-hidden="true"
                            className="mt-2.5 h-px w-3 bg-[#B5603C] shrink-0"
                          />
                          <span>{line}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="lg:col-span-3 lg:flex lg:justify-end">
                    <button
                      type="button"
                      onClick={() => onBookService(service.formValue)}
                      className="inline-flex items-center justify-center gap-2 px-6 py-3.5 bg-[#222220] text-[#F4EFE8] text-sm font-medium hover:bg-[#8D4527] transition-colors whitespace-nowrap cursor-pointer"
                    >
                      <span>Inquire</span>
                      <ArrowRight className="w-4 h-4" aria-hidden="true" />
                    </button>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Working process */}
      <section className="bg-[#F4EFE8] py-20 sm:py-24 lg:py-28">
        <div className="mx-auto max-w-[1380px] px-5 sm:px-8 lg:px-12">
          <Reveal>
            <div className="max-w-xl mb-12 sm:mb-16">
              <p className="text-xs font-medium tracking-[0.08em] text-[#4C5036] mb-3">
                Process
              </p>
              <h2 className="font-serif text-[clamp(2rem,4vw,3.25rem)] leading-[1.06] font-normal text-[#222220]">
                How a project unfolds
              </h2>
            </div>
          </Reveal>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-10">
            {PROCESS_STEPS.map((step, idx) => (
              <Reveal key={step.index} delay={idx * 60}>
                <div className="pt-5 border-t border-[#D6CCBE]">
                  <span className="text-xs font-medium tabular-nums text-[#8D4527]">
                    {step.index}.
                  </span>
                  <h3 className="mt-3 font-serif text-[1.6rem] leading-[1.16] font-normal text-[#222220]">
                    {step.title}
                  </h3>
                  <p className="mt-3 text-[0.9rem] leading-[1.7] text-[#3A3935]">
                    {step.body}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Accessible FAQ accordion */}
      <section className="bg-[#EAE2D7]/45 py-20 sm:py-24 border-t border-[#D6CCBE]">
        <div className="mx-auto max-w-[1380px] px-5 sm:px-8 lg:px-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14">
            <div className="lg:col-span-4">
              <p className="text-xs font-medium tracking-[0.08em] text-[#8D4527] mb-3">
                Common questions
              </p>
              <h2 className="font-serif text-[clamp(1.9rem,3.4vw,2.75rem)] leading-[1.1] font-normal text-[#222220]">
                Before we speak
              </h2>
            </div>

            <div className="lg:col-span-8 divide-y divide-[#D6CCBE] border-y border-[#D6CCBE]">
              {FAQS.map((faq, idx) => {
                const isOpen = openFaq === idx;
                return (
                  <div key={faq.question}>
                    <button
                      type="button"
                      aria-expanded={isOpen}
                      aria-controls={`faq-panel-${idx}`}
                      onClick={() => setOpenFaq(isOpen ? null : idx)}
                      className="w-full py-6 flex items-center justify-between gap-6 text-left cursor-pointer group"
                    >
                      <span className="font-serif text-[1.45rem] sm:text-[1.6rem] leading-[1.22] font-normal text-[#222220] group-hover:text-[#8D4527] transition-colors">
                        {faq.question}
                      </span>
                      <span className="shrink-0 text-[#5B5750]">
                        {isOpen ? (
                          <Minus className="w-5 h-5" aria-hidden="true" />
                        ) : (
                          <Plus className="w-5 h-5" aria-hidden="true" />
                        )}
                      </span>
                    </button>
                    {isOpen && (
                      <div
                        id={`faq-panel-${idx}`}
                        className="pb-6 pr-8 text-[0.9375rem] leading-[1.72] text-[#3A3935] max-w-2xl"
                      >
                        {faq.answer}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* Bottom CTA */}
      <section className="bg-[#222220] text-[#F4EFE8] py-16 sm:py-20">
        <div className="mx-auto max-w-[1380px] px-5 sm:px-8 lg:px-12 flex flex-col md:flex-row md:items-center justify-between gap-8">
          <div>
            <h2 className="font-serif text-[clamp(1.9rem,3.5vw,2.9rem)] leading-[1.08] font-normal">
              Unsure which format fits your space?
            </h2>
            <p className="mt-2 text-sm text-[#EAE2D7]/80">
              Share a short note about your room and we will begin with a consultation.
            </p>
          </div>
          <button
            type="button"
            onClick={() => onBookService('Spatial Consultation')}
            className="inline-flex items-center justify-center gap-2 self-start md:self-auto px-7 py-4 bg-[#B5603C] text-[#F4EFE8] text-sm font-medium hover:bg-[#8D4527] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            <span>Book a consultation</span>
            <ArrowRight className="w-4 h-4" aria-hidden="true" />
          </button>
        </div>
      </section>
    </div>
  );
}
