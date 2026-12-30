import { useState } from 'react';
import { Home } from 'lucide-react';
import { IMAGES, VALUES } from '../data/siteData';

export function WhyChooseSection() {
  const [imageError, setImageError] = useState(false);

  return (
    <section className="bg-[#FAF8F4] py-20 sm:py-24 lg:py-28">
      <div className="mx-auto max-w-[1240px] px-5 sm:px-8 lg:px-10">
        <div className="grid grid-cols-1 items-stretch gap-12 lg:grid-cols-12 lg:gap-14">
          {/* Left Column: Editorial Headline + Hairline-Divided Value Rows */}
          <div className="flex flex-col justify-center lg:col-span-7">
            <p className="text-[13px] font-medium text-[#0D7F7C]">Why Choose SANTASTIC CLEANING</p>
            <h2 className="mt-2.5 max-w-[560px] font-serif text-[clamp(1.9rem,3.3vw,2.75rem)] font-medium leading-[1.15] tracking-[-0.02em] text-[#1F2421]">
              Personal care grounded in honest, non-toxic cleaning.
            </h2>

            <div className="mt-10 divide-y divide-[#E5E0D5] border-y border-[#E5E0D5]">
              {VALUES.map((item) => (
                <div
                  key={item.index}
                  className="grid grid-cols-1 gap-2 py-6 sm:grid-cols-[56px_1fr] sm:gap-4"
                >
                  <span className="font-serif text-[17px] font-medium text-[#0D7F7C] tabular-nums">
                    {item.index}.
                  </span>
                  <div>
                    <h3 className="font-serif text-[20px] font-medium leading-[1.3] text-[#1F2421]">
                      {item.title}
                    </h3>
                    <p className="mt-1.5 max-w-[56ch] text-[15px] leading-[1.65] text-[#4A514D]">
                      {item.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Right Column: Tall Balanced Editorial Photo */}
          <div className="lg:col-span-5">
            <div className="relative h-full min-h-[380px] overflow-hidden rounded-[20px] bg-[#EAE5DC] shadow-[0_20px_50px_-30px_rgba(31,36,33,0.28)]">
              {!imageError ? (
                <img
                  src={IMAGES.organizationPantry}
                  alt="Neatly organized walk-in pantry with woven baskets, clear glass jars, and stacked ivory and muted turquoise cotton towels"
                  referrerPolicy="no-referrer"
                  loading="lazy"
                  onError={() => setImageError(true)}
                  className="h-full w-full object-cover object-center lg:absolute lg:inset-0"
                />
              ) : (
                <div
                  className="flex h-full min-h-[380px] w-full items-center justify-center bg-gradient-to-br from-[#F3EFE7] to-[#E8F4F3]"
                  aria-hidden="true"
                >
                  <Home className="h-12 w-12 text-[#0D7F7C]/45" />
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
