export type VehicleCategory =
  | 'All Vehicles'
  | 'SUVs'
  | 'Sedans'
  | 'Sports Cars'
  | 'Luxury Vehicles';

export interface VehicleSpecifications {
  engine: string;
  horsepower: string;
  acceleration: string;
  topSpeed: string;
  drivetrain: string;
  exteriorColor: string;
  interiorTrim: string;
}

export interface Vehicle {
  id: string;
  brand: string;
  model: string;
  variant?: string;
  category: Exclude<VehicleCategory, 'All Vehicles'>;
  secondaryCategories?: Exclude<VehicleCategory, 'All Vehicles'>[];
  year: number;
  mileageKm: number;
  transmission: string;
  fuelType: 'Petrol' | 'Hybrid' | 'Electric' | 'Diesel';
  priceLkr: number;
  images: string[];
  badge?: string;
  description: string;
  features: string[];
  specifications: VehicleSpecifications;
  isDemoShowcase: true;
}

export interface DealershipConfig {
  brandName: string;
  brandShort: string;
  tagline: string;
  country: string;
  contact: {
    phoneDisplay: string;
    phoneHref: string;
    whatsappNumber: string; // Digits only with country code when configured
    email: string;
    isPlaceholderNotice: string;
  };
  showroom: {
    label: string;
    addressLine1: string;
    addressLine2: string;
    hours: string;
    /** Verified public Colombo city district coordinates for the map embed */
    mapEmbedUrl: string;
    mapDirectUrl: string;
  };
  socials: {
    label: string;
    href: string;
  }[];
  aboutContent: {
    eyebrow: string;
    headline: string;
    leadParagraph: string;
    secondaryParagraph: string;
    /** Editable placeholder pillars — no fabricated company history, awards, or stats */
    pillars: {
      title: string;
      description: string;
    }[];
    placeholderDisclaimer: string;
  };
  experienceContent: {
    eyebrow: string;
    headline: string;
    subheadline: string;
    /** Optional verified metrics — left empty until actual dealership figures are supplied */
    verifiedMetrics: {
      label: string;
      value: string;
    }[];
  };
}

export interface ContactFormData {
  name: string;
  email: string;
  phone: string;
  vehicleOfInterest: string;
  message: string;
}
