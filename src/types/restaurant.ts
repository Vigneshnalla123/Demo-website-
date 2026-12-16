export type MenuCategory =
  | 'Starters'
  | 'Main Course'
  | 'Indian Specialities'
  | 'Chinese'
  | 'Italian'
  | 'Desserts'
  | 'Beverages';

export type DietaryType = 'veg' | 'non-veg';

export interface MenuItem {
  id: string;
  name: string;
  category: MenuCategory;
  description: string;
  priceInr: number;
  dietary: DietaryType;
  isSignature?: boolean;
  isBestseller?: boolean;
  isChefSpecial?: boolean;
  courseNote?: string;
  image: string;
  imageAlt: string;
}

export interface SpecialOffer {
  id: string;
  kicker: string;
  title: string;
  subtitle: string;
  description: string;
  availability: string;
  priceLabel: string;
  image: string;
  imageAlt: string;
  inquiryNote: string;
}

export interface GalleryItem {
  id: string;
  title: string;
  category: 'Food' | 'Interiors' | 'Dining Room' | 'Kitchen' | 'Drinks & Desserts';
  caption: string;
  image: string;
  imageAlt: string;
  spanClass: string;
}

export interface TestimonialItem {
  id: string;
  guestName: string;
  visitContext: string;
  rating: number;
  quote: string;
}

export interface OpeningHourEntry {
  days: string;
  hours: string;
}

export interface NavLinkItem {
  label: string;
  href: string;
}

export interface RestaurantConfig {
  brand: {
    name: string;
    shortWordmark: string;
    monogram: string;
    established: string;
    demoBannerText: string;
    footerIntro: string;
    copyrightText: string;
  };
  theme: {
    colors: {
      charcoal: string;
      ivory: string;
      gold: string;
      goldAccessible: string;
      beige: string;
      white: string;
    };
    typography: {
      serifFont: string;
      sansFont: string;
    };
  };
  navigation: {
    links: NavLinkItem[];
    primaryCtaLabel: string;
    primaryCtaHref: string;
  };
  hero: {
    headline: string;
    subtitle: string;
    locationLabel: string;
    openingHoursSummary: string;
    primaryCtaLabel: string;
    primaryCtaHref: string;
    secondaryCtaLabel: string;
    secondaryCtaHref: string;
    image: string;
    imageAlt: string;
  };
  about: {
    eyebrow: string;
    heading: string;
    paragraphs: string[];
    pillars: {
      index: string;
      title: string;
      detail: string;
    }[];
    image: string;
    imageAlt: string;
    caption: string;
  };
  signatureDishes: {
    eyebrow: string;
    heading: string;
    intro: string;
  };
  menu: {
    eyebrow: string;
    heading: string;
    intro: string;
    demoNotice: string;
    currencySymbol: string;
    categories: ('All' | MenuCategory)[];
    items: MenuItem[];
  };
  offers: {
    eyebrow: string;
    heading: string;
    intro: string;
    demoNotice: string;
    items: SpecialOffer[];
  };
  gallery: {
    eyebrow: string;
    heading: string;
    intro: string;
    items: GalleryItem[];
  };
  testimonials: {
    eyebrow: string;
    heading: string;
    demoNotice: string;
    items: TestimonialItem[];
  };
  reservation: {
    eyebrow: string;
    heading: string;
    intro: string;
    maxPartySize: number;
    advanceBookingDays: number;
    timeSlots: string[];
    confirmationNotice: string;
    seatingPolicy: string[];
  };
  ordering: {
    heading: string;
    taxRatePercent: number;
    taxLabel: string;
    enquiryNotice: string;
  };
  contact: {
    eyebrow: string;
    heading: string;
    intro: string;
    addressLines: string[];
    cityCountry: string;
    googleMapsDirectionsUrl: string;
    phoneDisplay: string;
    phoneRaw: string;
    whatsappNumber: string;
    email: string;
    openingHours: OpeningHourEntry[];
    social: {
      instagramUrl: string;
      instagramHandle: string;
      facebookUrl: string;
      facebookHandle: string;
    };
    formNotice: string;
  };
}
