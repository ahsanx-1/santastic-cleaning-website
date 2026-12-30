import { useEffect, useState } from 'react';
import { ArrowRight, Check, X } from 'lucide-react';
import {
  SERVICE_CATEGORIES,
  SERVICES,
  type ServiceCategory,
  type ServiceItem,
} from '../data/siteData';
import { ServiceCardVisual } from './ServiceCardVisual';

interface ServicesSectionProps {
  onSelectServiceForQuote: (serviceTitle: string) => void;
}

export function ServicesSection({ onSelectServiceForQuote }: ServicesSectionProps) {
  const [activeCategory, setActiveCategory] = useState<ServiceCategory>('all');
  const [selectedService, setSelectedService] = useState<ServiceItem | null>(null);

  const visibleServices =
    activeCategory === 'all'
      ? SERVICES
      : SERVICES.filter((service) => service.category === activeCategory);

  const featuredServices = visibleServices.filter((s) => s.featured);
  const specialtyServices = visibleServices.filter((s) => !s.featured);

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setSelectedService(null);
      }
    };
    if (selectedService) {
      document.addEventListener('keydown', onKeyDown);
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.removeEventListener('keydown', onKeyDown);
      document.body.style.overflow = '';
    };
  }, [selectedService]);

  const handleInquire = (serviceTitle: string) => {
    setSelectedService(null);
    onSelectServiceForQuote(serviceTitle);
  };

  return (
    <section id="services" className="bg-[#F3EFE7]/70 py-20 sm:py-24 lg:py-28">
      <div className="mx-auto max-w-[1240px] px-5 sm:px-8 lg:px-10">
        {/* Section Heading & Filter Tabs */}
        <div className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-[620px]">
            <p className="text-[13px] font-medium text-[#0D7F7C]">Our Services</p>
            <h2 className="mt-2.5 font-serif text-[clamp(1.9rem,3.4vw,2.85rem)] font-medium leading-[1.15] tracking-[-0.02em] text-[#1F2421]">
              Thoughtful care for every room, move, and season.
            </h2>
            <p className="mt-4 text-[16px] leading-[1.65] text-[#4A514D]">
              From recurring non-toxic home upkeep to detailed deep cleanings, commercial spaces,
              and moving support across Fort Worth, choose the service that fits your home.
            </p>
          </div>

          {/* Interactive Filter Controls */}
          <div
            role="tablist"
            aria-label="Filter cleaning services by category"
            className="flex flex-wrap items-center gap-1 rounded-xl border border-[#E5E0D5] bg-[#FAF8F4] p-1"
          >
            {SERVICE_CATEGORIES.map((category) => {
              const isActive = activeCategory === category.id;
              return (
                <button
                  key={category.id}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setActiveCategory(category.id)}
                  className={`rounded-lg px-3.5 py-2 text-[13px] font-medium transition-all duration-150 whitespace-nowrap shrink-0 ${
                    isActive
                      ? 'bg-[#0D7F7C] text-white shadow-sm'
                      : 'text-[#4A514D] hover:bg-[#F3EFE7] hover:text-[#1F2421]'
                  }`}
                >
                  {category.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Core Featured Photo-Led Service Cards */}
        {featuredServices.length > 0 && (
          <div className="mt-12 grid grid-cols-1 gap-7 md:grid-cols-2 lg:grid-cols-3">
            {featuredServices.map((service) => (
              <article
                key={service.id}
                className="group flex flex-col overflow-hidden rounded-2xl border border-[#E5E0D5] bg-white shadow-[0_10px_30px_-24px_rgba(31,36,33,0.3)] transition-transform duration-200 hover:-translate-y-0.5"
              >
                <ServiceCardVisual service={service} />

                <div className="flex flex-1 flex-col p-6">
                  <div className="flex items-center gap-2 text-[12px] font-medium text-[#666E6A]">
                    <span className="tabular-nums">{service.index}</span>
                    <span aria-hidden="true">·</span>
                    <span>{service.categoryLabel}</span>
                  </div>

                  <h3 className="mt-2.5 font-serif text-[22px] font-medium leading-[1.25] tracking-[-0.015em] text-[#1F2421]">
                    {service.title}
                  </h3>

                  <p className="mt-2.5 text-[15px] leading-[1.6] text-[#4A514D]">
                    {service.shortDescription}
                  </p>

                  <div className="mt-auto pt-6">
                    <div className="flex flex-wrap items-center justify-between gap-3 border-t border-[#E5E0D5]/80 pt-4">
                      <button
                        type="button"
                        onClick={() => handleInquire(service.title)}
                        className="inline-flex items-center gap-1.5 text-[14px] font-medium text-[#0D7F7C] transition-colors hover:text-[#0A6664] whitespace-nowrap shrink-0"
                      >
                        <span>Request Quote</span>
                        <ArrowRight className="h-4 w-4 shrink-0" aria-hidden="true" />
                      </button>

                      <button
                        type="button"
                        onClick={() => setSelectedService(service)}
                        className="text-[13px] font-medium text-[#4A514D] underline decoration-[#C7C1B4] underline-offset-4 transition-colors hover:text-[#1F2421] hover:decoration-[#1F2421] whitespace-nowrap shrink-0"
                      >
                        View Scope
                      </button>
                    </div>
                  </div>
                </div>
              </article>
            ))}
          </div>
        )}

        {/* Specialty Services Grid */}
        {specialtyServices.length > 0 && (
          <div className={featuredServices.length > 0 ? 'mt-14' : 'mt-12'}>
            {activeCategory === 'all' && (
              <div className="mb-7 flex flex-col gap-2 border-t border-[#E5E0D5] pt-12 sm:flex-row sm:items-baseline sm:justify-between">
                <h3 className="font-serif text-[24px] font-medium tracking-[-0.015em] text-[#1F2421]">
                  Additional Specialty & Moving Services
                </h3>
                <p className="text-[14px] text-[#666E6A]">
                  Available standalone or paired with your home cleaning
                </p>
              </div>
            )}

            <div className="grid grid-cols-1 gap-7 md:grid-cols-2 lg:grid-cols-3">
              {specialtyServices.map((service) => (
                <article
                  key={service.id}
                  className="group flex flex-col overflow-hidden rounded-2xl border border-[#E5E0D5] bg-white shadow-[0_10px_30px_-24px_rgba(31,36,33,0.25)] transition-transform duration-200 hover:-translate-y-0.5"
                >
                  <ServiceCardVisual service={service} />

                  <div className="flex flex-1 flex-col p-6">
                    <div className="flex items-center gap-2 text-[12px] font-medium text-[#666E6A]">
                      <span className="tabular-nums">{service.index}</span>
                      <span aria-hidden="true">·</span>
                      <span>{service.categoryLabel}</span>
                    </div>

                    <h3 className="mt-2.5 font-serif text-[21px] font-medium leading-[1.25] tracking-[-0.015em] text-[#1F2421]">
                      {service.title}
                    </h3>

                    <p className="mt-2.5 text-[15px] leading-[1.6] text-[#4A514D]">
                      {service.shortDescription}
                    </p>

                    <div className="mt-auto pt-6">
                      <div className="flex flex-wrap items-center justify-between gap-3 border-t border-[#E5E0D5]/80 pt-4">
                        <button
                          type="button"
                          onClick={() => handleInquire(service.title)}
                          className="inline-flex items-center gap-1.5 text-[14px] font-medium text-[#0D7F7C] transition-colors hover:text-[#0A6664] whitespace-nowrap shrink-0"
                        >
                          <span>Inquire</span>
                          <ArrowRight className="h-4 w-4 shrink-0" aria-hidden="true" />
                        </button>

                        <button
                          type="button"
                          onClick={() => setSelectedService(service)}
                          className="text-[13px] font-medium text-[#4A514D] underline decoration-[#C7C1B4] underline-offset-4 transition-colors hover:text-[#1F2421] hover:decoration-[#1F2421] whitespace-nowrap shrink-0"
                        >
                          View Scope
                        </button>
                      </div>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </div>
        )}

        {/* Section-level Quote Callout */}
        <div className="mt-14 flex flex-col items-start justify-between gap-5 rounded-2xl border border-[#E5E0D5] bg-[#FAF8F4] p-7 sm:flex-row sm:items-center sm:p-8">
          <div className="max-w-[600px]">
            <h3 className="font-serif text-[21px] font-medium text-[#1F2421]">
              Ready to request a quote?
            </h3>
            <p className="mt-1.5 text-[15px] leading-[1.6] text-[#4A514D]">
              Tell us about your home or workspace and we will prepare a personalized quote
              for your cleaning needs.
            </p>
          </div>
          <a
            href="#contact"
            className="inline-flex h-11 items-center gap-1.5 rounded-lg bg-[#1F2421] px-5 text-[14px] font-medium text-white transition-colors hover:bg-[#0D7F7C] whitespace-nowrap shrink-0"
          >
            <span>Get a Free Quote</span>
            <ArrowRight className="h-4 w-4 shrink-0" aria-hidden="true" />
          </a>
        </div>
      </div>

      {/* Accessible Service Scope Modal */}
      {selectedService && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="service-modal-title"
          className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6"
        >
          <button
            type="button"
            aria-label="Close service details"
            onClick={() => setSelectedService(null)}
            className="absolute inset-0 bg-[#1F2421]/50 backdrop-blur-[2px]"
          />

          <div className="relative z-10 max-h-[90vh] w-full max-w-[560px] overflow-y-auto rounded-2xl border border-[#E5E0D5] bg-[#FAF8F4] shadow-2xl">
            <div className="flex items-start justify-between gap-4 border-b border-[#E5E0D5] p-6 sm:p-7">
              <div>
                <p className="text-[12px] font-medium text-[#0D7F7C]">
                  {selectedService.index} · {selectedService.categoryLabel}
                </p>
                <h3
                  id="service-modal-title"
                  className="mt-1 font-serif text-[26px] font-medium leading-[1.2] text-[#1F2421]"
                >
                  {selectedService.title}
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setSelectedService(null)}
                aria-label="Close modal"
                className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-[#E5E0D5] bg-white text-[#4A514D] transition-colors hover:bg-[#F3EFE7] hover:text-[#1F2421]"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="p-6 sm:p-7">
              <p className="text-[15px] leading-[1.65] text-[#4A514D]">
                {selectedService.shortDescription}
              </p>

              <h4 className="mt-6 text-[13px] font-semibold text-[#1F2421]">
                Typical areas of focus
              </h4>
              <ul className="mt-3.5 space-y-3">
                {selectedService.highlights.map((item) => (
                  <li key={item} className="flex items-start gap-3 text-[15px] leading-[1.55] text-[#4A514D]">
                    <span className="mt-1 inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[#E8F4F3] text-[#0D7F7C]">
                      <Check className="h-3.5 w-3.5" aria-hidden="true" />
                    </span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>

              <p className="mt-6 text-[13px] leading-[1.5] text-[#666E6A]">
                Final scope and scheduling are tailored to your space and confirmed directly with
                SANTASTIC CLEANING.
              </p>

              <div className="mt-7 flex flex-col gap-3 sm:flex-row">
                <button
                  type="button"
                  onClick={() => handleInquire(selectedService.title)}
                  className="inline-flex h-11 flex-1 items-center justify-center gap-2 rounded-lg bg-[#0D7F7C] px-5 text-[14px] font-medium text-white transition-colors hover:bg-[#0A6664]"
                >
                  <span>Request a Free Quote</span>
                  <ArrowRight className="h-4 w-4 shrink-0" aria-hidden="true" />
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
