import { BUSINESS_INFO } from '../data/siteData';
import { BrandMark } from './BrandMark';

const FOOTER_LINKS = [
  { href: '#home', label: 'Home' },
  { href: '#services', label: 'Services' },
  { href: '#about', label: 'About Us' },
  { href: '#gallery', label: 'Gallery' },
  { href: '#contact', label: 'Contact' },
] as const;

export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="border-t border-[#E5E0D5] bg-[#FAF8F4]">
      <div className="mx-auto max-w-[1240px] px-5 py-14 sm:px-8 lg:px-10">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-12 md:gap-8">
          {/* Brand Summary */}
          <div className="md:col-span-5">
            <a href="#home" aria-label={`${BUSINESS_INFO.name} home`} className="inline-flex">
              <BrandMark variant="footer" />
            </a>
            <p className="mt-4 max-w-[38ch] text-[14px] leading-[1.65] text-[#4A514D]">
              {BUSINESS_INFO.tagline} Proudly serving homes and businesses across{' '}
              {BUSINESS_INFO.location}.
            </p>
          </div>

          {/* Navigation Links */}
          <div className="md:col-span-3">
            <h2 className="text-[13px] font-semibold text-[#1F2421]">Navigation</h2>
            <ul className="mt-4 space-y-2.5">
              {FOOTER_LINKS.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="text-[14px] text-[#4A514D] transition-colors hover:text-[#0D7F7C]"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div className="md:col-span-4">
            <h2 className="text-[13px] font-semibold text-[#1F2421]">Contact</h2>
            <div className="mt-4 space-y-2.5 text-[14px] text-[#4A514D]">
              <p>
                <a
                  href={`mailto:${BUSINESS_INFO.email}`}
                  className="underline decoration-[#B8DDD9] underline-offset-4 transition-colors hover:text-[#0D7F7C]"
                >
                  {BUSINESS_INFO.email}
                </a>
              </p>
              <p>
                {BUSINESS_INFO.location} ({BUSINESS_INFO.postalCode})
              </p>
            </div>
          </div>
        </div>

        <div className="mt-12 flex flex-col gap-2 border-t border-[#E5E0D5] pt-6 text-[13px] text-[#666E6A] sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {currentYear} {BUSINESS_INFO.name}. All rights reserved.
          </p>
          <p>{BUSINESS_INFO.location} · Non-Toxic Cleaning Care</p>
        </div>
      </div>
    </footer>
  );
}
