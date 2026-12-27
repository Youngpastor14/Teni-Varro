import { useEffect } from 'react';
import { ArrowLeft, ArrowRight, X } from 'lucide-react';
import type { GalleryPlate } from '../data/siteData';
import { SafeImage } from './SafeImage';

interface LightboxProps {
  plates: GalleryPlate[];
  currentIndex: number;
  projectTitle: string;
  onClose: () => void;
  onChangeIndex: (index: number) => void;
}

export function Lightbox({
  plates,
  currentIndex,
  projectTitle,
  onClose,
  onChangeIndex,
}: LightboxProps) {
  const plate = plates[currentIndex];

  useEffect(() => {
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowRight') {
        onChangeIndex((currentIndex + 1) % plates.length);
      }
      if (e.key === 'ArrowLeft') {
        onChangeIndex(currentIndex === 0 ? plates.length - 1 : currentIndex - 1);
      }
    };

    window.addEventListener('keydown', handleKey);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', handleKey);
    };
  }, [currentIndex, onChangeIndex, onClose, plates.length]);

  if (!plate) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={`${projectTitle} gallery view`}
      className="fixed inset-0 z-50 bg-[#222220]/96 text-[#F4EFE8] flex flex-col justify-between p-4 sm:p-8"
      onClick={onClose}
    >
      <div
        className="flex items-center justify-between gap-4 max-w-[1400px] w-full mx-auto"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="text-sm tracking-[0.02em] text-[#EAE2D7]">
          <span>{projectTitle}</span>
          <span className="mx-2 text-[#D6CCBE]/60" aria-hidden="true">
            ·
          </span>
          <span className="tabular-nums">
            0{currentIndex + 1} / 0{plates.length}
          </span>
        </div>

        <button
          type="button"
          onClick={onClose}
          aria-label="Close gallery viewer"
          className="inline-flex h-11 w-11 items-center justify-center border border-[#F4EFE8]/25 text-[#F4EFE8] hover:border-[#F4EFE8] transition-colors cursor-pointer"
        >
          <X className="w-5 h-5" aria-hidden="true" />
        </button>
      </div>

      <div
        className="relative flex-1 flex items-center justify-center my-4 min-h-0 max-w-[1280px] w-full mx-auto"
        onClick={(e) => e.stopPropagation()}
      >
        <div
          className={`overflow-hidden flex items-center justify-center ${
            plate.zoom ? 'w-full max-w-3xl aspect-[4/3]' : 'w-full h-full max-h-[72vh]'
          }`}
        >
          <SafeImage
            src={plate.src}
            alt={plate.alt}
            objectPosition={plate.objectPosition}
            zoom={plate.zoom}
            className={
              plate.zoom
                ? 'w-full h-full object-cover'
                : 'max-h-[72vh] w-auto max-w-full object-contain'
            }
            containerClassName="w-full h-64"
            loading="eager"
          />
        </div>
      </div>

      <div
        className="max-w-[1400px] w-full mx-auto flex flex-col sm:flex-row sm:items-center justify-between gap-4 pt-4 border-t border-[#F4EFE8]/15"
        onClick={(e) => e.stopPropagation()}
      >
        <p className="text-sm text-[#EAE2D7]/90 max-w-2xl leading-relaxed">{plate.caption}</p>

        {plates.length > 1 && (
          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={() =>
                onChangeIndex(currentIndex === 0 ? plates.length - 1 : currentIndex - 1)
              }
              aria-label="Previous photograph"
              className="inline-flex h-11 items-center gap-2 px-4 border border-[#F4EFE8]/25 text-xs tracking-[0.04em] hover:border-[#F4EFE8] transition-colors cursor-pointer"
            >
              <ArrowLeft className="w-4 h-4" aria-hidden="true" />
              <span>Previous</span>
            </button>
            <button
              type="button"
              onClick={() => onChangeIndex((currentIndex + 1) % plates.length)}
              aria-label="Next photograph"
              className="inline-flex h-11 items-center gap-2 px-4 border border-[#F4EFE8]/25 text-xs tracking-[0.04em] hover:border-[#F4EFE8] transition-colors cursor-pointer"
            >
              <span>Next</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
