import { useState } from 'react';
import { Home } from 'lucide-react';
import { GALLERY_HIGHLIGHTS, IMAGES } from '../data/siteData';

type ComparisonView = 'side-by-side' | 'before' | 'after';

function SafeGalleryImage({
  src,
  alt,
  className = '',
}: {
  src: string;
  alt: string;
  className?: string;
}) {
  const [failed, setFailed] = useState(false);

  if (failed) {
    return (
      <div
        className={`flex items-center justify-center bg-gradient-to-br from-[#F3EFE7] to-[#E8F4F3] ${className}`}
        aria-hidden="true"
      >
        <Home className="h-10 w-10 text-[#0D7F7C]/40" />
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      referrerPolicy="no-referrer"
      loading="lazy"
      onError={() => setFailed(true)}
      className={className}
    />
  );
}

export function GallerySection() {
  const [viewMode, setViewMode] = useState<ComparisonView>('side-by-side');

  return (
    <section id="gallery" className="bg-[#FAF8F4] py-20 sm:py-24 lg:py-28">
      <div className="mx-auto max-w-[1240px] px-5 sm:px-8 lg:px-10">
        {/* Heading & View Toggle */}
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-[620px]">
            <p className="text-[13px] font-medium text-[#0D7F7C]">Cleaning Standard Gallery</p>
            <h2 className="mt-2.5 font-serif text-[clamp(1.9rem,3.3vw,2.75rem)] font-medium leading-[1.15] tracking-[-0.02em] text-[#1F2421]">
              From everyday lived-in to calm and freshly restored.
            </h2>
            <p className="mt-4 text-[16px] leading-[1.65] text-[#4A514D]">
              Explore how a detailed, non-toxic reset transforms busy kitchens, open living areas,
              pantries, and workspaces.
            </p>
          </div>

          <div
            role="tablist"
            aria-label="Gallery comparison view"
            className="inline-flex self-start rounded-xl border border-[#E5E0D5] bg-[#F3EFE7] p-1 lg:self-auto"
          >
            {(
              [
                { id: 'side-by-side', label: 'Side by Side' },
                { id: 'before', label: 'Starting Point' },
                { id: 'after', label: 'Freshly Cleaned' },
              ] as const
            ).map((option) => {
              const active = viewMode === option.id;
              return (
                <button
                  key={option.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setViewMode(option.id)}
                  className={`rounded-lg px-3.5 py-2 text-[13px] font-medium transition-all duration-150 whitespace-nowrap shrink-0 ${
                    active
                      ? 'bg-white text-[#1F2421] shadow-sm'
                      : 'text-[#4A514D] hover:text-[#1F2421]'
                  }`}
                >
                  {option.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Before & After Style Diptych */}
        <div
          className={`mt-10 grid gap-6 ${
            viewMode === 'side-by-side' ? 'grid-cols-1 md:grid-cols-2' : 'grid-cols-1'
          }`}
        >
          {(viewMode === 'side-by-side' || viewMode === 'before') && (
            <figure className="overflow-hidden rounded-2xl border border-[#E5E0D5] bg-white shadow-[0_12px_32px_-24px_rgba(31,36,33,0.28)]">
              <div
                className={`relative w-full overflow-hidden bg-[#EAE5DC] ${
                  viewMode === 'before' ? 'aspect-[16/9]' : 'aspect-[4/3]'
                }`}
              >
                <SafeGalleryImage
                  src={IMAGES.kitchenBefore}
                  alt="Illustrative example of an everyday lived-in kitchen counter before deep cleaning, showing dishes, crumbs on a cutting board, and kitchen clutter"
                  className="h-full w-full object-cover object-center"
                />
              </div>
              <figcaption className="flex flex-col gap-1 p-5 sm:flex-row sm:items-baseline sm:justify-between">
                <div>
                  <span className="text-[12px] font-medium text-[#666E6A]">Before · Starting Point</span>
                  <h3 className="mt-0.5 font-serif text-[20px] font-medium text-[#1F2421]">
                    Everyday Kitchen Reset
                  </h3>
                </div>
                <p className="text-[14px] text-[#4A514D]">
                  Crumbs, sink dishes, coffee mugs & lived-in surfaces
                </p>
              </figcaption>
            </figure>
          )}

          {(viewMode === 'side-by-side' || viewMode === 'after') && (
            <figure className="overflow-hidden rounded-2xl border border-[#B8DDD9] bg-white shadow-[0_12px_32px_-24px_rgba(13,127,124,0.22)]">
              <div
                className={`relative w-full overflow-hidden bg-[#EAE5DC] ${
                  viewMode === 'after' ? 'aspect-[16/9]' : 'aspect-[4/3]'
                }`}
              >
                <SafeGalleryImage
                  src={IMAGES.deepKitchen}
                  alt="Illustrative example of a spotless, deeply cleaned kitchen with gleaming quartz island, clear sink, and polished stainless range"
                  className="h-full w-full object-cover object-center"
                />
              </div>
              <figcaption className="flex flex-col gap-1 p-5 sm:flex-row sm:items-baseline sm:justify-between">
                <div>
                  <span className="text-[12px] font-medium text-[#0D7F7C]">After · Restored</span>
                  <h3 className="mt-0.5 font-serif text-[20px] font-medium text-[#1F2421]">
                    Deep-Cleaned Kitchen Finish
                  </h3>
                </div>
                <p className="text-[14px] text-[#4A514D]">
                  Clear counters, polished range & gleaming sink
                </p>
              </figcaption>
            </figure>
          )}
        </div>

        {/* Representative Spaces Strip */}
        <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-3">
          {GALLERY_HIGHLIGHTS.map((item) => (
            <figure
              key={item.id}
              className="group overflow-hidden rounded-2xl border border-[#E5E0D5] bg-white"
            >
              <div className="relative aspect-[4/3] w-full overflow-hidden bg-[#EAE5DC]">
                <SafeGalleryImage
                  src={item.image}
                  alt={item.alt}
                  className="h-full w-full object-cover object-center transition-transform duration-500 ease-out group-hover:scale-[1.03]"
                />
              </div>
              <figcaption className="p-5">
                <p className="text-[12px] font-medium text-[#666E6A]">{item.category}</p>
                <h3 className="mt-1 font-serif text-[19px] font-medium text-[#1F2421]">
                  {item.title}
                </h3>
                <p className="mt-1.5 text-[14px] leading-[1.55] text-[#4A514D]">{item.caption}</p>
              </figcaption>
            </figure>
          ))}
        </div>

        {/* Transparent Attribution Notice */}
        <p className="mt-8 text-center text-[13px] leading-[1.6] text-[#666E6A]">
          Illustrative imagery: Interior photographs shown above represent typical residential and
          commercial cleaning standards, not actual photographed client homes.
        </p>
      </div>
    </section>
  );
}
