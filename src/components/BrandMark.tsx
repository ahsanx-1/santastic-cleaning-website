import { BUSINESS_INFO } from '../data/siteData';

interface BrandMarkProps {
  variant?: 'header' | 'footer';
  className?: string;
}

export function BrandMark({ variant = 'header', className = '' }: BrandMarkProps) {
  const sizeClass =
    variant === 'footer'
      ? 'h-20 sm:h-24 w-auto'
      : 'h-[50px] sm:h-[54px] w-auto';

  return (
    <img
      src="/assets/aistudio/image_b2834320.png"
      alt={BUSINESS_INFO.name}
      width={387}
      height={250}
      className={`${sizeClass} object-contain shrink-0 select-none ${className}`}
    />
  );
}
