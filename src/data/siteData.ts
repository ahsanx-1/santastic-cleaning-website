export const BUSINESS_INFO = {
  name: 'SANTASTIC CLEANING',
  shortName: 'SANTASTIC CLEANING',
  email: 'info@santasticcleaning.com',
  location: 'Fort Worth, Texas',
  postalCode: '76131',
  tagline: 'Family-owned cleaning service specializing in non-toxic regular and deep cleaning.',
} as const;

export const IMAGES = {
  heroHome: '/src/assets/images/hero_luxury_home_1798645202220.jpg',
  regularLiving: '/src/assets/images/service_regular_living_1798645202471.jpg',
  deepKitchen: '/src/assets/images/service_deep_kitchen_1798645202714.jpg',
  kitchenBefore: '/src/assets/images/gallery_kitchen_before_1798645202797.jpg',
  commercialOffice: '/src/assets/images/service_commercial_office_1798645202846.jpg',
  organizationPantry: '/src/assets/images/service_organization_pantry_1798645204127.jpg',
} as const;

export type ServiceCategory = 'all' | 'home' | 'specialty' | 'moving' | 'commercial';

export type SpecialtyVisualKind =
  | 'carpet'
  | 'construction'
  | 'window'
  | 'packing'
  | 'junk'
  | 'garage';

export interface ServiceItem {
  id: string;
  index: string;
  title: string;
  category: Exclude<ServiceCategory, 'all'>;
  categoryLabel: string;
  shortDescription: string;
  highlights: string[];
  image?: string;
  imageAlt?: string;
  imagePosition?: string;
  visualKind?: SpecialtyVisualKind;
  featured: boolean;
}

export const SERVICE_CATEGORIES: { id: ServiceCategory; label: string }[] = [
  { id: 'all', label: 'All Services' },
  { id: 'home', label: 'Home Cleaning' },
  { id: 'specialty', label: 'Specialty Care' },
  { id: 'moving', label: 'Moving & Organizing' },
  { id: 'commercial', label: 'Commercial' },
];

export const SERVICES: ServiceItem[] = [
  {
    id: 'regular-cleaning',
    index: '01',
    title: 'Regular Cleaning',
    category: 'home',
    categoryLabel: 'Home Cleaning',
    shortDescription:
      'Consistent weekly or bi-weekly upkeep using non-toxic products to keep kitchens, baths, bedrooms, and living areas calm and fresh.',
    highlights: [
      'Dusting of accessible surfaces, shelves, and fixtures',
      'Kitchen counters, sink basin, stovetop, and exterior appliance wipe-down',
      'Bathroom sanitizing for vanities, mirrors, showers, and floors',
      'Vacuuming and mopping across hard floors and area rugs',
    ],
    image: IMAGES.regularLiving,
    imageAlt: 'Bright, freshly cleaned open-concept living and dining area with gleaming white oak floors',
    imagePosition: 'object-center',
    featured: true,
  },
  {
    id: 'deep-cleaning',
    index: '02',
    title: 'Deep Cleaning',
    category: 'home',
    categoryLabel: 'Home Cleaning',
    shortDescription:
      'A detailed top-to-bottom reset targeting buildup, baseboards, corners, fixtures, and high-touch areas throughout your home.',
    highlights: [
      'Thorough attention to baseboards, door frames, trim, and vents',
      'Detailed scrubbing of grout lines, tile edges, and soap scum buildup',
      'Cabinet exteriors, light switches, and ceiling fan blades wiped clean',
      'Ideal as a first visit or seasonal refresh for lived-in homes',
    ],
    image: IMAGES.deepKitchen,
    imageAlt: 'Spotless modern kitchen with gleaming honed quartz island and polished stainless steel range',
    imagePosition: 'object-center',
    featured: true,
  },
  {
    id: 'move-in-out',
    index: '03',
    title: 'Move-In & Move-Out Cleaning',
    category: 'moving',
    categoryLabel: 'Moving & Organizing',
    shortDescription:
      'Detailed empty-home cleaning to prepare properties for new residents, final walkthroughs, or a spotless fresh start.',
    highlights: [
      'Interior and exterior wipe-down of empty cabinets, closets, and drawers',
      'Full kitchen and bathroom surface cleaning and floor detailing',
      'Baseboards, window sills, tracks, and reachable glass refreshed',
      'Careful finish suited for homeowners, tenants, and property transitions',
    ],
    image: IMAGES.heroHome,
    imageAlt: 'Immaculate sunlit living room with spotless floors and freshly cleared surfaces ready for move-in',
    imagePosition: 'object-center',
    featured: true,
  },
  {
    id: 'commercial-cleaning',
    index: '04',
    title: 'Commercial Cleaning',
    category: 'commercial',
    categoryLabel: 'Commercial',
    shortDescription:
      'Dependable, discreet care for offices, studios, and shared workspaces so your team and visitors step into a clean environment.',
    highlights: [
      'Desks, conference tables, reception areas, and common surfaces',
      'Restroom and breakroom sanitizing with low-odor, non-toxic products',
      'Interior glass partitions, doors, and high-touch hardware wiped down',
      'Floor care tailored to tile, hardwood, terrazzo, and carpeted zones',
    ],
    image: IMAGES.commercialOffice,
    imageAlt: 'Spotless sunlit boutique commercial office and crystal clear glass conference room',
    imagePosition: 'object-center',
    featured: true,
  },
  {
    id: 'organization-services',
    index: '05',
    title: 'Organization Services',
    category: 'moving',
    categoryLabel: 'Moving & Organizing',
    shortDescription:
      'Thoughtful sorting and arrangement for pantries, closets, kitchens, and linen spaces so everyday routines feel lighter.',
    highlights: [
      'Collaborative sorting of pantries, closets, nurseries, and storage zones',
      'Practical grouping of everyday essentials for easy access',
      'Tidy shelf styling using your existing bins, baskets, and containers',
      'Optional pairing with a deep clean for a complete room reset',
    ],
    image: IMAGES.organizationPantry,
    imageAlt: 'Organized warm white walk-in pantry with woven seagrass baskets and neatly folded linens',
    imagePosition: 'object-center',
    featured: true,
  },
  {
    id: 'kitchen-oven-fridge',
    index: '06',
    title: 'Kitchen, Oven & Fridge Cleaning',
    category: 'home',
    categoryLabel: 'Home Cleaning',
    shortDescription:
      'Focused restoration for the hardest-working appliances in your home—clearing grease, crumbs, and odors inside and out.',
    highlights: [
      'Interior oven racks, walls, and glass door scrubbed using non-toxic care',
      'Refrigerator shelves, crisper drawers, seals, and exteriors cleaned',
      'Range hood, backsplash, sink basin, and stainless surfaces polished',
      'Available standalone or bundled into a deep or move-out clean',
    ],
    image: IMAGES.deepKitchen,
    imageAlt: 'Close focus on a gleaming brushed stainless steel oven range and spotless kitchen island',
    imagePosition: 'object-right',
    featured: true,
  },
  {
    id: 'carpet-cleaning',
    index: '07',
    title: 'Carpet Cleaning',
    category: 'specialty',
    categoryLabel: 'Specialty Care',
    shortDescription:
      'Refreshes high-traffic walkways, bedrooms, and rugs by lifting embedded dust, spots, and everyday wear gently.',
    highlights: [
      'Pre-treatment for common household spots and traffic lanes',
      'Deep fiber lift suited for bedrooms, stairs, hallways, and living rooms',
      'Thoughtful, family-conscious product selection',
      'Can be requested alongside move-out or deep home cleanings',
    ],
    visualKind: 'carpet',
    featured: false,
  },
  {
    id: 'post-construction',
    index: '08',
    title: 'Post-Construction Cleaning',
    category: 'specialty',
    categoryLabel: 'Specialty Care',
    shortDescription:
      'Removes fine drywall dust, sticker residue, and contractor debris after remodels so finished spaces are ready to enjoy.',
    highlights: [
      'Detailed removal of settled dust across walls, trim, and fixtures',
      'Careful cleaning inside newly installed cabinets, drawers, and closets',
      'Floor, tile, and hardware wiping to reveal finished surfaces',
      'Interior window glass and sills cleared of light paint specks or dust',
    ],
    visualKind: 'construction',
    featured: false,
  },
  {
    id: 'window-cleaning',
    index: '09',
    title: 'Window Cleaning',
    category: 'specialty',
    categoryLabel: 'Specialty Care',
    shortDescription:
      'Streak-free care for interior glass, panes, frames, and accessible sills that lets natural Fort Worth light back in.',
    highlights: [
      'Crystal-clear, streak-free interior glass and sliding doors',
      'Window sills, ledges, and reachable tracks wiped free of buildup',
      'Gentle glass-safe cleaning formulas with clean microfiber finish',
      'Available for residential homes and commercial glass partitions',
    ],
    visualKind: 'window',
    featured: false,
  },
  {
    id: 'packing-unpacking',
    index: '10',
    title: 'Packing & Unpacking',
    category: 'moving',
    categoryLabel: 'Moving & Organizing',
    shortDescription:
      'Calm, methodical help boxing household items before a move or placing essentials thoughtfully into your new home.',
    highlights: [
      'Structured room-by-room packing to keep moves orderly',
      'Clear grouping so kitchens, bedrooms, and closets unpack smoothly',
      'Assistance unpacking boxes and arranging shelves upon arrival',
      'Pairs seamlessly with move-in and move-out cleaning visits',
    ],
    visualKind: 'packing',
    featured: false,
  },
  {
    id: 'junk-removal',
    index: '11',
    title: 'Junk Removal',
    category: 'specialty',
    categoryLabel: 'Specialty Care',
    shortDescription:
      'Practical clearing of unwanted household clutter, boxes, and bulky leftovers to reclaim calm, usable living space.',
    highlights: [
      'Clear-out support for garages, attics, storage rooms, and estates',
      'Helpful before downsizing, renovating, or preparing a home for sale',
      'Upfront scope discussion based on volume and access',
      'Leave behind an open area ready to sweep and refresh',
    ],
    visualKind: 'junk',
    featured: false,
  },
  {
    id: 'garage-cleaning',
    index: '12',
    title: 'Garage Cleaning',
    category: 'specialty',
    categoryLabel: 'Specialty Care',
    shortDescription:
      'Sweeping, dusting, cobweb clearing, and tidy shelf resetting to turn overworked garages into orderly extensions of home.',
    highlights: [
      'Cobweb removal, dust clearing, and thorough floor sweeping',
      'Wipe-down of reachable shelving, cabinets, and work surfaces',
      'Optional grouping and tidying of tools, bins, and seasonal gear',
      'Ideal paired with junk removal or seasonal home maintenance',
    ],
    visualKind: 'garage',
    featured: false,
  },
];

export const VALUES = [
  {
    index: '01',
    title: 'Family-Owned Service',
    description:
      'Built as a family-owned Fort Worth business, every appointment carries personal pride, direct accountability, and lasting neighborly trust.',
  },
  {
    index: '02',
    title: 'Attention to Detail',
    description:
      'From baseboards and cabinet fronts to streak-free glass and appliance edges, we focus on the finishing touches that make a room feel truly settled.',
  },
  {
    index: '03',
    title: 'Non-Toxic Cleaning Approach',
    description:
      'We prioritize non-toxic cleaning solutions that leave kitchens, living areas, and workplaces fresh without harsh chemical residue.',
  },
  {
    index: '04',
    title: 'Personalized Attention',
    description:
      'Every home and workspace has its own rhythm. From scheduling weekly or bi-weekly visits to tailoring priorities, you receive attentive care from inquiry to walkthrough.',
  },
] as const;

export const GALLERY_HIGHLIGHTS = [
  {
    id: 'living-care',
    title: 'Living & Dining Spaces',
    caption: 'Calm, dust-free everyday living areas maintained on recurring schedules.',
    category: 'Regular Cleaning',
    image: IMAGES.regularLiving,
    alt: 'Representative freshly cleaned open living and dining room with soft natural light',
  },
  {
    id: 'pantry-reset',
    title: 'Pantry & Linen Organization',
    caption: 'Orderly, accessible shelving arranged to bring quiet clarity to busy homes.',
    category: 'Organization',
    image: IMAGES.organizationPantry,
    alt: 'Representative newly organized walk-in pantry with baskets, jars, and folded towels',
  },
  {
    id: 'commercial-glass',
    title: 'Workspaces & Interior Glass',
    caption: 'Clear partitions, polished surfaces, and welcoming shared conference rooms.',
    category: 'Commercial Cleaning',
    image: IMAGES.commercialOffice,
    alt: 'Representative spotless modern office suite with clear glass partitions',
  },
] as const;
