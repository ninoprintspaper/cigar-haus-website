export const siteConfig = {
  name: 'Cigar Haus',
  tagline: 'Premium Cigar Lounge Experience',
  description:
    'Escape to Cigar Haus, an exclusive cigar lounge designed for connoisseurs. Curated selection, sophisticated atmosphere, vibrant community.',
  url: 'https://cigarhaus.com',
  
  // Contact Information
  contact: {
    ownerName: 'Jesus Rodriguez',
    phone: '(949) 880-7067',
    email: 'reservations@cigarhaus.com',
    address: {
      street: '16560 Harbor Blvd # H',
      city: 'Fountain Valley',
      state: 'CA',
      zip: '92708',
      country: 'United States',
    },
  },
  
  // Business Hours - Tuesday to Saturday 2pm-9pm
  hours: {
    closed: 'Sunday - Monday',
    open: 'Tuesday - Saturday',
    openTime: '2:00 PM - 9:00 PM',
  },
  
  // Social Links (placeholders)
  social: {
    instagram: 'https://instagram.com/cigarhaus',
    facebook: 'https://facebook.com/cigarhaus',
    twitter: 'https://twitter.com/cigarhaus',
  },
  
  // Navigation Links
  navigation: [
    { label: 'Home', href: '#hero' },
    { label: 'Experience', href: '#experience' },
    { label: 'Testimonials', href: '#testimonials' },
    { label: 'FAQ', href: '#faq' },
    { label: 'Contact', href: '/contact' },
  ],
  
  // Stats/Credibility
  stats: {
    yearsInBusiness: 12,
    premiumCigars: '500+',
    satisfiedMembers: '2,500+',
    monthlyEvents: 8,
  },
} as const

export type SiteConfig = typeof siteConfig
