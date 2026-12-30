import { useState } from 'react';
import { ArrowDown, ArrowRight, Home } from 'lucide-react';
import { BUSINESS_INFO, IMAGES } from '../data/siteData';

const HERO_FACTS = [
  { label: 'Ownership', value: 'Family-Owned Business' },
  { label: 'Approach', value: 'Non-Toxic Cleaning' },
  { label: 'Service Area', value: 'Fort Worth, Texas' },
  { label: 'Coverage', value: '12 Cleaning Specialties' },
] as const;

export function Hero() {
  const [imageError, setImageError] = useState(false);

  return (
    <section id="home" className="relative bg-[#FAF8F4] pt-4 pb-16 sm:pt-6 sm:pb-20 lg:pb-24">
      <div className="mx-auto max-w-[1240px] px-5 sm:px-8 lg:px-10">
        {/* Dominant Editorial Media Frame */}
        <div className="relative overflow-hidden rounded-[20px] bg-[#E8E2D7] shadow-[0_24px_60px_-28px_rgba(31,36,33,0.28)]">
          <div className="relative min-h-[520px] sm:min-h-[560px] lg:min-h-[620px] w-full">
            {!imageError ? (
              <img
                src={IMAGES.heroHome}
                alt="Spotless sunlit luxury living room in a Fort Worth home featuring warm white walls, ivory linen seating, gleaming oak floors, and subtle turquoise ceramic accent"
                referrerPolicy="no-referrer"
                loading="eager"
                fetchPriority="high"
                onError={() => setImageError(true)}
                className="absolute inset-0 h-full w-full object-cover object-center"
              />
            ) : (
              <div
                className="absolute inset-0 flex items-center justify-center bg-gradient-to-br from-[#F3EFE7] via-[#E8F4F3] to-[#DFD8CC]"
                aria-hidden="true"
              >
                <Home className="h-16 w-16 text-[#0D7F7C]/40" />
              </div>
            )}

            {/* Measured contrast scrim ensuring WCAG AA/AAA readability across the hero */}
            <div
              aria-hidden="true"
              className="absolute inset-0 bg-gradient-to-t from-[#161B18]/85 via-[#161B18]/45 to-[#161B18]/15"
            />
            <div
              aria-hidden="true"
              className="absolute inset-0 bg-gradient-to-r from-[#161B18]/70 via-[#161B18]/30 to-transparent"
            />

            {/* Foreground Copy & Actions */}
            <div className="relative z-10 flex min-h-[520px] sm:min-h-[560px] lg:min-h-[620px] flex-col justify-end p-7 sm:p-12 lg:p-16">
              <div className="max-w-[660px]">
                <p className="animate-fade-up text-[13px] font-medium tracking-[0.04em] text-[#D7ECEA]">
                  {BUSINESS_INFO.location} · Family-Owned Cleaning Care
                </p>

                <h1 className="animate-fade-up-delay mt-4 font-serif text-[clamp(2.35rem,4.8vw,4.15rem)] font-medium leading-[1.08] tracking-[-0.025em] text-white">
                  A Cleaner Home.
                  <br />
                  A Better Feeling.
                </h1>

                <p className="animate-fade-up-delay-2 mt-5 max-w-[54ch] text-[16px] leading-[1.65] text-[#ECEAE3] sm:text-[17px]">
                  Thoughtful residential, move-in/move-out, commercial, and organizing care
                  across Fort Worth—guided by non-toxic cleaning products and genuine
                  family-owned attention to detail.
                </p>

                <div className="animate-fade-up-delay-2 mt-8 flex flex-wrap items-center gap-3.5 sm:gap-4">
                  <a
                    href="#contact"
                    className="inline-flex h-12 items-center justify-center gap-2 rounded-lg bg-[#0D7F7C] px-7 text-[15px] font-medium text-white transition-all duration-150 hover:bg-[#0A6664] whitespace-nowrap shrink-0"
                  >
                    <span>Get a Free Quote</span>
                    <ArrowRight className="h-4 w-4 shrink-0" aria-hidden="true" />
                  </a>

                  <a
                    href="#services"
                    className="inline-flex h-12 items-center justify-center gap-2 rounded-lg border border-white/35 bg-white/10 px-6 text-[15px] font-medium text-white backdrop-blur-sm transition-colors duration-150 hover:bg-white/20 whitespace-nowrap shrink-0"
                  >
                    <span>Explore Our Services</span>
                    <ArrowDown className="h-4 w-4 shrink-0" aria-hidden="true" />
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Clean Unboxed Summary Strip directly beneath the hero */}
        <dl className="mt-10 grid grid-cols-2 gap-x-6 gap-y-6 border-t border-[#E5E0D5] pt-8 md:grid-cols-4 lg:gap-x-10">
          {HERO_FACTS.map((item) => (
            <div key={item.label} className="space-y-1">
              <dt className="text-[12px] font-medium text-[#666E6A]">{item.label}</dt>
              <dd className="font-serif text-[18px] font-medium tracking-[-0.01em] text-[#1F2421] sm:text-[19px]">
                {item.value}
              </dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
