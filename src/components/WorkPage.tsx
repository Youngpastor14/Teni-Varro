import { useState } from 'react';
import { ArrowRight, Maximize2 } from 'lucide-react';
import {
  PROJECTS,
  type PageRoute,
  type Project,
  type ProjectSlug,
} from '../data/siteData';
import { SafeImage } from './SafeImage';
import { Lightbox } from './Lightbox';
import { Reveal } from './Reveal';

interface WorkPageProps {
  selectedSlug: ProjectSlug | 'all';
  onSelectSlug: (slug: ProjectSlug | 'all') => void;
  onNavigate: (page: PageRoute) => void;
}

interface ActiveLightbox {
  project: Project;
  index: number;
}

export function WorkPage({
  selectedSlug,
  onSelectSlug,
  onNavigate,
}: WorkPageProps) {
  const [lightbox, setLightbox] = useState<ActiveLightbox | null>(null);

  const visibleProjects =
    selectedSlug === 'all'
      ? PROJECTS
      : PROJECTS.filter((p) => p.slug === selectedSlug);

  return (
    <div className="page-transition pt-28 sm:pt-36">
      {/* Page Header */}
      <section className="mx-auto max-w-[1380px] px-5 sm:px-8 lg:px-12 pb-12 sm:pb-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end">
          <div className="lg:col-span-7">
            <p className="text-xs font-medium tracking-[0.08em] text-[#8D4527] mb-3">
              Work
            </p>
            <h1 className="font-serif text-[clamp(2.5rem,5.2vw,4.35rem)] leading-[1.02] font-normal text-[#222220]">
              Three rooms, three spatial questions
            </h1>
          </div>
          <div className="lg:col-span-5 lg:pb-1">
            <p className="text-[0.9375rem] leading-[1.7] text-[#5B5750] max-w-md lg:ml-auto">
              Each study records the brief, the physical constraint that shaped the plan, the decisions that freed up space, and a gallery of finished details.
            </p>
          </div>
        </div>

        {/* Clean underline project filter tabs */}
        <div
          role="tablist"
          aria-label="Filter projects by room"
          className="mt-10 sm:mt-14 flex items-center gap-6 sm:gap-9 border-b border-[#D6CCBE] overflow-x-auto"
        >
          {(
            [
              { slug: 'all', label: 'All projects' },
              { slug: 'living-room', label: 'Living Room' },
              { slug: 'bedroom', label: 'Bedroom' },
              { slug: 'studio', label: 'Studio' },
            ] as const
          ).map((tab) => {
            const active = selectedSlug === tab.slug;
            return (
              <button
                key={tab.slug}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => onSelectSlug(tab.slug)}
                className={`relative pb-4 text-sm font-medium whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
                  active
                    ? 'text-[#222220]'
                    : 'text-[#5B5750] hover:text-[#222220]'
                }`}
              >
                {tab.label}
                <span
                  aria-hidden="true"
                  className={`absolute inset-x-0 -bottom-px h-[2px] bg-[#B5603C] transition-transform duration-200 origin-left ${
                    active ? 'scale-x-100' : 'scale-x-0'
                  }`}
                />
              </button>
            );
          })}
        </div>
      </section>

      {/* Project monographs */}
      <div className="divide-y divide-[#D6CCBE]">
        {visibleProjects.map((project, pIdx) => (
          <section
            key={project.slug}
            id={`project-${project.slug}`}
            aria-labelledby={`heading-${project.slug}`}
            className={pIdx % 2 === 1 ? 'bg-[#EAE2D7]/55' : 'bg-[#F4EFE8]'}
          >
            <div className="mx-auto max-w-[1380px] px-5 sm:px-8 lg:px-12 py-16 sm:py-24">
              <Reveal>
                {/* Title & metadata row */}
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-end mb-10 sm:mb-12">
                  <div className="lg:col-span-7">
                    <div className="flex flex-wrap items-center gap-2 text-xs text-[#5B5750] mb-3">
                      <span className="tabular-nums font-medium text-[#8D4527]">
                        {project.number}
                      </span>
                      <span aria-hidden="true">·</span>
                      <span>{project.typology}</span>
                      <span aria-hidden="true">·</span>
                      <span>{project.setting}</span>
                    </div>
                    <h2
                      id={`heading-${project.slug}`}
                      className="font-serif text-[clamp(2.25rem,4.4vw,3.75rem)] leading-[1.04] font-normal text-[#222220]"
                    >
                      {project.title}
                    </h2>
                  </div>
                  <div className="lg:col-span-5">
                    <p className="text-[1rem] leading-[1.65] text-[#3A3935] max-w-md lg:ml-auto">
                      {project.summary}
                    </p>
                  </div>
                </div>

                {/* Large hero photograph */}
                <button
                  type="button"
                  onClick={() => setLightbox({ project, index: 0 })}
                  className="group relative block w-full aspect-[16/10] sm:aspect-[16/9] bg-[#EAE2D7] overflow-hidden text-left cursor-pointer"
                  aria-label={`Open full view of ${project.title}`}
                >
                  <SafeImage
                    src={project.heroImage}
                    alt={project.heroAlt}
                    className="editorial-image w-full h-full object-cover"
                    containerClassName="w-full h-full"
                    loading={pIdx === 0 ? 'eager' : 'lazy'}
                  />
                  <span className="absolute bottom-4 right-4 inline-flex items-center gap-2 px-3.5 py-2 bg-[#222220]/80 text-[#F4EFE8] text-xs tracking-[0.04em] opacity-100 sm:opacity-0 sm:group-hover:opacity-100 sm:group-focus-visible:opacity-100 transition-opacity">
                    <Maximize2 className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>View gallery</span>
                  </span>
                </button>
              </Reveal>

              {/* Brief & Constraint */}
              <Reveal delay={60}>
                <div className="mt-12 sm:mt-16 grid grid-cols-1 md:grid-cols-12 gap-8 md:gap-10 pb-12 border-b border-[#D6CCBE]">
                  <div className="md:col-span-6">
                    <h3 className="text-xs font-sans font-medium tracking-[0.08em] text-[#4C5036] mb-3">
                      The brief
                    </h3>
                    <p className="font-serif text-[1.45rem] sm:text-[1.65rem] leading-[1.35] text-[#222220] max-w-xl">
                      {project.brief}
                    </p>
                  </div>

                  <div className="md:col-span-6">
                    <h3 className="text-xs font-sans font-medium tracking-[0.08em] text-[#8D4527] mb-3">
                      The constraint
                    </h3>
                    <p className="text-[0.9375rem] sm:text-[1rem] leading-[1.75] text-[#3A3935] max-w-xl">
                      {project.constraint}
                    </p>
                  </div>
                </div>
              </Reveal>

              {/* Design decisions */}
              <Reveal delay={80}>
                <div className="mt-12 sm:mt-14 grid grid-cols-1 lg:grid-cols-12 gap-8">
                  <div className="lg:col-span-4">
                    <h3 className="font-serif text-[1.9rem] leading-[1.12] font-normal text-[#222220]">
                      Design decisions
                    </h3>
                    <div className="mt-6">
                      <p className="text-xs font-medium tracking-[0.06em] text-[#5B5750] mb-2">
                        Materials used
                      </p>
                      <p className="text-[0.875rem] leading-[1.7] text-[#3A3935]">
                        {project.materials.join(' · ')}
                      </p>
                    </div>
                  </div>

                  <div className="lg:col-span-8 grid grid-cols-1 sm:grid-cols-2 gap-x-10 gap-y-8">
                    {project.decisions.map((item) => (
                      <div key={item.index} className="pt-4 border-t border-[#D6CCBE]">
                        <span className="text-xs font-medium tabular-nums text-[#8D4527]">
                          {item.index}.
                        </span>
                        <h4 className="mt-2 font-serif text-[1.5rem] leading-[1.18] font-normal text-[#222220]">
                          {item.title}
                        </h4>
                        <p className="mt-2.5 text-[0.9rem] leading-[1.7] text-[#3A3935]">
                          {item.description}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>
              </Reveal>

              {/* Gallery grid */}
              <Reveal delay={100}>
                <div className="mt-14 sm:mt-16">
                  <div className="flex items-center justify-between mb-6">
                    <h3 className="text-xs font-sans font-medium tracking-[0.08em] text-[#5B5750]">
                      Gallery
                    </h3>
                    <span className="text-xs text-[#5B5750]">
                      Select any photograph to enlarge
                    </span>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-12 gap-5 sm:gap-6 items-stretch">
                    {project.gallery.map((plate, gIdx) => {
                      const colSpan =
                        gIdx === 0
                          ? 'sm:col-span-12 lg:col-span-6'
                          : 'sm:col-span-6 lg:col-span-3';
                      const ratio =
                        gIdx === 0
                          ? 'aspect-[4/3]'
                          : plate.aspect === 'portrait'
                            ? 'aspect-[4/3] lg:aspect-[3/4]'
                            : 'aspect-[4/3] lg:aspect-[3/4]';

                      return (
                        <figure key={`${project.slug}-${gIdx}`} className={`${colSpan} flex flex-col`}>
                          <button
                            type="button"
                            onClick={() => setLightbox({ project, index: gIdx })}
                            className={`group relative w-full ${ratio} bg-[#EAE2D7] overflow-hidden cursor-pointer flex-1`}
                            aria-label={`Enlarge image: ${plate.caption}`}
                          >
                            <SafeImage
                              src={plate.src}
                              alt={plate.alt}
                              objectPosition={plate.objectPosition}
                              zoom={plate.zoom}
                              className="editorial-image w-full h-full object-cover"
                              containerClassName="w-full h-full"
                            />
                          </button>
                          <figcaption className="mt-2.5 text-[0.8125rem] leading-[1.55] text-[#5B5750]">
                            <span className="tabular-nums text-[#8D4527] mr-2">
                              0{gIdx + 1}
                            </span>
                            {plate.caption}
                          </figcaption>
                        </figure>
                      );
                    })}
                  </div>
                </div>
              </Reveal>
            </div>
          </section>
        ))}
      </div>

      {/* Bottom consultation band */}
      <section className="bg-[#222220] text-[#F4EFE8] py-16 sm:py-20">
        <div className="mx-auto max-w-[1380px] px-5 sm:px-8 lg:px-12 flex flex-col md:flex-row md:items-center justify-between gap-8">
          <div>
            <p className="text-xs tracking-[0.08em] text-[#EAE2D7]/70 mb-2">
              Your space next
            </p>
            <h2 className="font-serif text-[clamp(1.9rem,3.5vw,2.9rem)] leading-[1.08] font-normal">
              Working with a tight room or awkward corner?
            </h2>
          </div>
          <button
            type="button"
            onClick={() => onNavigate('contact')}
            className="inline-flex items-center justify-center gap-2 self-start md:self-auto px-7 py-4 bg-[#B5603C] text-[#F4EFE8] text-sm font-medium hover:bg-[#8D4527] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            <span>Book a consultation</span>
            <ArrowRight className="w-4 h-4" aria-hidden="true" />
          </button>
        </div>
      </section>

      {lightbox && (
        <Lightbox
          plates={lightbox.project.gallery}
          currentIndex={lightbox.index}
          projectTitle={lightbox.project.title}
          onClose={() => setLightbox(null)}
          onChangeIndex={(index) => setLightbox({ ...lightbox, index })}
        />
      )}
    </div>
  );
}
