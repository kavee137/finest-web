import type { DealershipConfig } from '../types/vehicle';

/**
 * Configurable dealership configuration for FINEST MOTOR TRADING (PVT) LTD.
 * Publicly verified showroom address & Facebook URL are included;
 * editable placeholder contact/editorial copy can be updated anytime.
 */
export const dealershipConfig: DealershipConfig = {
  brandName: 'FINEST MOTOR TRADING (PVT) LTD',
  brandShort: 'FINEST',
  tagline: 'Luxury & Rare Automobiles — Sri Lanka',
  country: 'Sri Lanka',
  contact: {
    // Configurable placeholder contact channels
    phoneDisplay: '+94 77 000 0000 (Configurable)',
    phoneHref: 'tel:+94770000000',
    whatsappNumber: '94770000000',
    email: 'concierge@finestmotors.example',
    isPlaceholderNotice:
      'Phone, email, and vehicle showcase listings are configurable demo placeholders.',
  },
  showroom: {
    label: 'Colombo Flagship Showroom',
    addressLine1: '184 Dutugemunu Street, Kohuwala',
    addressLine2: 'Colombo 10250, Sri Lanka',
    hours: 'By Private Appointment · Monday – Saturday, 09:30 – 18:30',
    mapEmbedUrl:
      'https://www.google.com/maps?q=184+Dutugemunu+Street,+Kohuwala,+Colombo,+Sri+Lanka&output=embed',
    mapDirectUrl:
      'https://www.google.com/maps/search/?api=1&query=184+Dutugemunu+Street,+Kohuwala,+Colombo,+Sri+Lanka',
  },
  socials: [
    { label: 'Facebook', href: 'https://www.facebook.com/finestmotortrading/' },
    { label: 'Instagram', href: '#contact' },
    { label: 'YouTube', href: '#contact' },
  ],
  aboutContent: {
    eyebrow: 'THE PHILOSOPHY',
    headline: 'DRIVEN BY EXCELLENCE.',
    leadParagraph:
      'Finest Motor Trading (Pvt) Ltd presents an intimate, gallery-inspired approach to acquiring flagship European and Japanese automobiles in Sri Lanka. Every detail of the showroom experience is shaped around clarity, discretion, and automotive craftsmanship.',
    secondaryParagraph:
      'This editorial section serves as an editable brand narrative placeholder. Once verified dealership background, leadership details, and official service credentials are supplied, they replace this copy seamlessly.',
    pillars: [
      {
        title: 'Curated Provenance',
        description:
          'Thoughtfully selected luxury SUVs, grand tourers, executive sedans, and track-bred icons presented with transparent specification dossiers.',
      },
      {
        title: 'Private Consultation',
        description:
          'One-on-one viewing appointments tailored to individual collector preferences, bespoke finishes, and acquisition timelines.',
      },
      {
        title: 'Showroom Precision',
        description:
          'Studio-grade presentation and meticulous preparation designed to honour the engineering of Porsche, Mercedes-AMG, Lamborghini, BMW, and Range Rover.',
      },
    ],
    placeholderDisclaimer:
      'Editable brand copy — ready for verified dealership history and credentials.',
  },
  experienceContent: {
    eyebrow: 'ARCHITECTURAL MOTION',
    headline: 'CRAFTED FOR THOSE WHO DEMAND MORE THAN DISTANCE.',
    subheadline:
      'From sculptural bodywork to bespoke cabin acoustics, every automobile is a study in poise, restraint, and visceral engineering.',
    verifiedMetrics: [],
  },
};
