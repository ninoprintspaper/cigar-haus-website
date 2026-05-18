export const faqItems = [
  {
    id: 1,
    question: 'Do I need to be a member to visit Cigar Haus?',
    answer:
      'No, we welcome both members and guests. While membership offers exclusive benefits like private locker storage, priority reservations, and special event access, anyone can make a reservation and enjoy our lounge. We encourage first-time visitors to experience our atmosphere before considering membership.',
  },
  {
    id: 2,
    question: 'What is included with a reservation?',
    answer:
      'Your reservation includes access to our main lounge area, comfortable seating, complimentary Wi-Fi, and use of our cutting and lighting amenities. Cigars, beverages, and private room upgrades are available for additional purchase. We also offer cigar pairing recommendations from our knowledgeable staff.',
  },
  {
    id: 3,
    question: 'Can I bring my own cigars?',
    answer:
      'Absolutely. We welcome guests to bring their personal collection. However, we do offer a modest corkage-style fee for outside cigars to help maintain our premium environment. Our on-site selection features over 500 premium cigars if you prefer to explore something new.',
  },
  {
    id: 4,
    question: 'Is there a dress code?',
    answer:
      'We maintain a smart casual dress code to preserve our sophisticated atmosphere. Collared shirts, dress shoes, and neat attire are appreciated. We ask that guests avoid athletic wear, flip-flops, or excessively casual clothing. When in doubt, lean toward more formal attire.',
  },
  {
    id: 5,
    question: 'Do you offer private event spaces?',
    answer:
      'Yes, we have private areas that can accommodate groups for business meetings, celebrations, or exclusive gatherings. Private events include dedicated service, customized cigar selections, and optional catering packages. Contact Jesus directly for availability and pricing.',
  },
  {
    id: 6,
    question: 'What beverages do you offer?',
    answer:
      'Our bar features an extensive selection of premium spirits including aged whiskeys, rare bourbons, fine cognacs, and craft cocktails designed to complement your cigar. We also offer quality wines, craft beers, and non-alcoholic options including specialty coffees and teas.',
  },
  {
    id: 7,
    question: 'Is parking available?',
    answer:
      'We offer complimentary valet parking for all guests during evening hours. Additionally, there is a secure parking garage adjacent to our building with validated parking available for Cigar Haus visitors. Street parking is also available in the surrounding area.',
  },
  {
    id: 8,
    question: 'What are your operating hours?',
    answer:
      'We are open Tuesday through Saturday from 2:00 PM to 9:00 PM. We are closed on Sunday and Monday. Private events may be arranged outside of regular hours with advance notice.',
  },
] as const

export type FAQItem = (typeof faqItems)[number]
