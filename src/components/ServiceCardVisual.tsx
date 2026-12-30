import { useState } from 'react';
import { Home } from 'lucide-react';
import type { ServiceItem, SpecialtyVisualKind } from '../data/siteData';

function SpecialtyLineArt({ kind }: { kind: SpecialtyVisualKind }) {
  switch (kind) {
    case 'carpet':
      return (
        <svg
          viewBox="0 0 240 160"
          className="h-full w-full"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          aria-hidden="true"
        >
          <rect x="28" y="34" width="184" height="92" rx="6" stroke="#B8DDD9" strokeWidth="1.5" fill="#FAF8F4" />
          <path d="M28 54H212M28 74H212M28 94H212M28 114H212" stroke="#DCECEB" strokeWidth="1.2" />
          <path
            d="M44 106C62 84 82 84 100 106C118 128 138 128 156 106C174 84 186 84 196 96"
            stroke="#0D7F7C"
            strokeWidth="1.75"
            strokeLinecap="round"
          />
          <path
            d="M44 64C62 42 82 42 100 64C118 86 138 86 156 64C174 42 186 42 196 54"
            stroke="#0D7F7C"
            strokeOpacity="0.45"
            strokeWidth="1.5"
            strokeLinecap="round"
          />
          <path d="M20 44V116M220 44V116" stroke="#C7C1B4" strokeWidth="1.5" strokeDasharray="3 4" />
        </svg>
      );
    case 'construction':
      return (
        <svg
          viewBox="0 0 240 160"
          className="h-full w-full"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          aria-hidden="true"
        >
          <rect x="44" y="36" width="152" height="90" rx="4" stroke="#C7C1B4" strokeWidth="1.5" fill="#FAF8F4" />
          <path d="M44 90L120 42L196 90" stroke="#0D7F7C" strokeWidth="1.75" strokeLinejoin="round" />
          <rect x="96" y="88" width="48" height="38" stroke="#0D7F7C" strokeOpacity="0.55" strokeWidth="1.5" fill="#E8F4F3" />
          <path d="M62 126V66M178 126V66" stroke="#DCECEB" strokeWidth="1.5" />
          <circle cx="164" cy="48" r="3" fill="#0D7F7C" fillOpacity="0.4" />
          <circle cx="176" cy="40" r="2" fill="#0D7F7C" fillOpacity="0.25" />
          <circle cx="72" cy="48" r="2.5" fill="#0D7F7C" fillOpacity="0.3" />
        </svg>
      );
    case 'window':
      return (
        <svg
          viewBox="0 0 240 160"
          className="h-full w-full"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          aria-hidden="true"
        >
          <rect x="52" y="26" width="136" height="108" rx="4" stroke="#0D7F7C" strokeWidth="1.75" fill="#FAF8F4" />
          <path d="M120 26V134M52 80H188" stroke="#B8DDD9" strokeWidth="1.5" />
          <path d="M66 66L104 38M76 72L108 48" stroke="#0D7F7C" strokeOpacity="0.45" strokeWidth="1.5" strokeLinecap="round" />
          <path d="M136 120L172 92M146 126L176 102" stroke="#0D7F7C" strokeOpacity="0.45" strokeWidth="1.5" strokeLinecap="round" />
          <path d="M40 134H200" stroke="#C7C1B4" strokeWidth="2" strokeLinecap="round" />
        </svg>
      );
    case 'packing':
      return (
        <svg
          viewBox="0 0 240 160"
          className="h-full w-full"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          aria-hidden="true"
        >
          <rect x="50" y="66" width="76" height="62" rx="4" stroke="#0D7F7C" strokeWidth="1.6" fill="#FAF8F4" />
          <path d="M50 82H126M88 66V82" stroke="#B8DDD9" strokeWidth="1.5" />
          <rect x="116" y="42" width="74" height="86" rx="4" stroke="#C7C1B4" strokeWidth="1.5" fill="#F3EFE7" />
          <path d="M116 62H190M153 42V62" stroke="#0D7F7C" strokeOpacity="0.5" strokeWidth="1.5" />
          <path d="M134 90H172M134 102H158" stroke="#0D7F7C" strokeOpacity="0.4" strokeWidth="1.5" strokeLinecap="round" />
          <path d="M64 102H94" stroke="#0D7F7C" strokeWidth="1.5" strokeLinecap="round" />
        </svg>
      );
    case 'junk':
      return (
        <svg
          viewBox="0 0 240 160"
          className="h-full w-full"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          aria-hidden="true"
        >
          <rect x="44" y="34" width="152" height="92" rx="8" stroke="#C7C1B4" strokeWidth="1.5" strokeDasharray="5 5" fill="#FAF8F4" />
          <path d="M74 86H166" stroke="#B8DDD9" strokeWidth="1.5" strokeLinecap="round" />
          <path d="M90 104H150" stroke="#DCECEB" strokeWidth="1.5" strokeLinecap="round" />
          <path d="M120 56V78M120 56L110 66M120 56L130 66" stroke="#0D7F7C" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M56 126H184" stroke="#C7C1B4" strokeWidth="1.5" strokeLinecap="round" />
        </svg>
      );
    case 'garage':
      return (
        <svg
          viewBox="0 0 240 160"
          className="h-full w-full"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          aria-hidden="true"
        >
          <path d="M36 62L120 26L204 62V132H36V62Z" stroke="#C7C1B4" strokeWidth="1.5" fill="#FAF8F4" />
          <rect x="64" y="72" width="112" height="60" rx="2" stroke="#0D7F7C" strokeWidth="1.6" fill="#E8F4F3" />
          <path d="M64 87H176M64 102H176M64 117H176" stroke="#B8DDD9" strokeWidth="1.4" />
          <circle cx="120" cy="52" r="4" stroke="#0D7F7C" strokeOpacity="0.6" strokeWidth="1.5" />
        </svg>
      );
  }
}

interface ServiceCardVisualProps {
  service: ServiceItem;
}

export function ServiceCardVisual({ service }: ServiceCardVisualProps) {
  const [imageError, setImageError] = useState(false);

  if (service.image && !imageError) {
    return (
      <div className="relative aspect-[4/3] w-full overflow-hidden bg-[#EAE5DC]">
        <img
          src={service.image}
          alt={service.imageAlt || service.title}
          referrerPolicy="no-referrer"
          loading="lazy"
          onError={() => setImageError(true)}
          className={`h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.035] ${
            service.imagePosition || 'object-center'
          }`}
        />
      </div>
    );
  }

  if (service.visualKind && !imageError) {
    return (
      <div className="relative aspect-[4/3] w-full overflow-hidden border-b border-[#E5E0D5]/70 bg-[#F3EFE7] p-6 transition-colors duration-200 group-hover:bg-[#EEF4F3]">
        <div className="h-full w-full transition-transform duration-300 ease-out group-hover:scale-[1.03]">
          <SpecialtyLineArt kind={service.visualKind} />
        </div>
      </div>
    );
  }

  return (
    <div className="flex aspect-[4/3] w-full items-center justify-center bg-gradient-to-br from-[#F3EFE7] to-[#E8F4F3]">
      <Home className="h-10 w-10 text-[#0D7F7C]/45" aria-hidden="true" />
    </div>
  );
}
