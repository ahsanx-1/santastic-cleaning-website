import { useState } from 'react';
import { ArrowRight, Home } from 'lucide-react';
import { BUSINESS_INFO, IMAGES } from '../data/siteData';

export function AboutSection() {
  const [imageError, setImageError] = useState(false);

  return (
    <section id="about" className="bg-[#F3EFE7]/70 py-20 sm:py-24 lg:py-28">
      <div className="mx-auto max-w-[1240px] px-5 sm:px-8 lg:px-10">
        <div className="grid grid-cols-1 items-stretch gap-12 lg:grid-cols-12 lg:gap-16">
          {/* Left Column: Warm Interior Photo */}
          <div className="order-2 lg:order-1 lg:col-span-6">
            <div className="relative h-full min-h-[340px] overflow-hidden rounded-[20px] bg-[#EAE5DC] shadow-[0_20px_50px_-30px_rgba(31,36,33,0.28)]">
              {!imageError ? (
                <img
                  src={IMAGES.regularLiving}
                  alt="Calm freshly cleaned Fort Worth living and dining room with soft natural light and gleaming hardwood floors"
                  referrerPolicy="no-referrer"
                  loading="lazy"
                  onError={() => setImageError(true)}
                  className="h-full w-full object-cover object-center lg:absolute lg:inset-0"
                />
              ) : (
                <div
                  className="flex h-full min-h-[340px] w-full items-center justify-center bg-gradient-to-br from-[#F3EFE7] to-[#E8F4F3]"
                  aria-hidden="true"
                >
                  <Home className="h-12 w-12 text-[#0D7F7C]/45" />
                </div>
              )}
            </div>
          </div>

          {/* Right Column: Warm Family-Owned Story */}
          <div className="order-1 flex flex-col justify-center lg:order-2 lg:col-span-6">
            <p className="text-[13px] font-medium text-[#0D7F7C]">About Us</p>
            <h2 className="mt-2.5 font-serif text-[clamp(1.9rem,3.2vw,2.65rem)] font-medium leading-[1.15] tracking-[-0.02em] text-[#1F2421]">
              A family-owned team serving Fort Worth homes with lasting care.
            </h2>

            <div className="mt-6 space-y-4 text-[16px] leading-[1.7] text-[#4A514D]">
              <p>
                {BUSINESS_INFO.name} is a family-owned cleaning business based right here in{' '}
                {BUSINESS_INFO.location}. We specialize in regular and deep cleanings designed to
                leave your living and working spaces calm, fresh, and thoughtfully cared for.
              </p>
              <p>
                Because we invite our work into the heart of your home, we prioritize non-toxic
                cleaning practices and take time to understand what matters most in each room—from
                recurring weekly or bi-weekly maintenance to full move-in resets, appliance care,
                and organization projects.
              </p>
              <p>
                From your first message to the final walkthrough, you can expect clear
                communication, personalized attention, and the consistency of a local business that
                takes personal pride in its name.
              </p>
            </div>

            <div className="mt-8 flex flex-wrap items-center gap-6 border-t border-[#E5E0D5] pt-6">
              <div>
                <p className="text-[12px] font-medium text-[#666E6A]">Based In</p>
                <p className="mt-0.5 text-[15px] font-medium text-[#1F2421]">
                  {BUSINESS_INFO.location} ({BUSINESS_INFO.postalCode})
                </p>
              </div>
              <div className="hidden h-8 w-px bg-[#E5E0D5] sm:block" aria-hidden="true" />
              <div>
                <p className="text-[12px] font-medium text-[#666E6A]">Recurring Options</p>
                <p className="mt-0.5 text-[15px] font-medium text-[#1F2421]">
                  Weekly, Bi-Weekly & One-Time
                </p>
              </div>
            </div>

            <div className="mt-8">
              <a
                href="#contact"
                className="inline-flex items-center gap-2 text-[15px] font-medium text-[#0D7F7C] underline decoration-[#B8DDD9] underline-offset-4 transition-colors hover:text-[#0A6664] hover:decoration-[#0A6664]"
              >
                <span>Get in touch with our team</span>
                <ArrowRight className="h-4 w-4 shrink-0" aria-hidden="true" />
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
