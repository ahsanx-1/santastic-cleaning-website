import { useEffect, useState } from 'react';
import { Menu, X } from 'lucide-react';
import { BUSINESS_INFO } from '../data/siteData';
import { BrandMark } from './BrandMark';

const NAV_LINKS = [
  { href: '#home', label: 'Home' },
  { href: '#services', label: 'Services' },
  { href: '#about', label: 'About Us' },
  { href: '#contact', label: 'Contact' },
] as const;

export function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 18);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setMenuOpen(false);
      }
    };
    if (menuOpen) {
      document.addEventListener('keydown', onKeyDown);
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.removeEventListener('keydown', onKeyDown);
      document.body.style.overflow = '';
    };
  }, [menuOpen]);

  return (
    <header
      className={`sticky top-0 z-50 w-full transition-colors duration-200 ${
        scrolled
          ? 'bg-[#FAF8F4]/95 backdrop-blur-md border-b border-[#E5E0D5]'
          : 'bg-[#FAF8F4]/90 backdrop-blur-sm border-b border-transparent'
      }`}
    >
      <div className="mx-auto flex h-[68px] max-w-[1240px] items-center justify-between gap-8 px-5 sm:px-8 lg:px-10">
        {/* Zone 1: Single-line Brand Wordmark */}
        <a
          href="#home"
          aria-label={`${BUSINESS_INFO.name} home`}
          className="inline-flex items-center whitespace-nowrap shrink-0 rounded-md focus-visible:outline-[#0D7F7C]"
        >
          <BrandMark variant="header" />
        </a>

        {/* Zone 2: Clean Typography Nav Links */}
        <nav aria-label="Primary" className="hidden md:flex items-center gap-8">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="group relative py-1 text-[14px] font-medium text-[#4A514D] transition-colors duration-150 hover:text-[#1F2421] whitespace-nowrap shrink-0"
            >
              {link.label}
              <span
                aria-hidden="true"
                className="absolute inset-x-0 -bottom-0.5 h-[1.5px] origin-left scale-x-0 bg-[#0D7F7C] transition-transform duration-200 ease-out group-hover:scale-x-100"
              />
            </a>
          ))}
        </nav>

        {/* Zone 3: Single Primary Action (+ Mobile Menu Button) */}
        <div className="flex items-center gap-3 shrink-0">
          <a
            href="#contact"
            className="hidden sm:inline-flex items-center justify-center rounded-lg bg-[#0D7F7C] px-5 py-2.5 text-[14px] font-medium text-white transition-colors duration-150 hover:bg-[#0A6664] whitespace-nowrap shrink-0"
          >
            Free Quote
          </a>

          <button
            type="button"
            onClick={() => setMenuOpen((prev) => !prev)}
            aria-expanded={menuOpen}
            aria-controls="mobile-navigation"
            aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className="inline-flex md:hidden h-11 w-11 items-center justify-center rounded-lg border border-[#E5E0D5] bg-white text-[#1F2421] transition-colors hover:bg-[#F3EFE7]"
          >
            {menuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      {menuOpen && (
        <div
          id="mobile-navigation"
          className="fixed inset-x-0 top-[68px] bottom-0 z-40 md:hidden"
        >
          <button
            type="button"
            aria-label="Close navigation overlay"
            onClick={() => setMenuOpen(false)}
            className="absolute inset-0 bg-[#1F2421]/30 backdrop-blur-[2px]"
          />
          <nav
            aria-label="Mobile"
            className="relative flex flex-col gap-1 border-b border-[#E5E0D5] bg-[#FAF8F4] px-6 py-6 shadow-xl"
          >
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMenuOpen(false)}
                className="flex h-12 items-center border-b border-[#E5E0D5]/70 text-[16px] font-medium text-[#1F2421] transition-colors hover:text-[#0D7F7C] last-of-type:border-b-0"
              >
                {link.label}
              </a>
            ))}
            <div className="pt-5">
              <a
                href="#contact"
                onClick={() => setMenuOpen(false)}
                className="inline-flex h-12 w-full items-center justify-center rounded-lg bg-[#0D7F7C] px-6 text-[15px] font-medium text-white transition-colors hover:bg-[#0A6664]"
              >
                Free Quote
              </a>
            </div>
            <p className="pt-4 text-center text-[13px] text-[#666E6A]">
              {BUSINESS_INFO.location} · {BUSINESS_INFO.email}
            </p>
          </nav>
        </div>
      )}
    </header>
  );
}
