export const testimonials = [
  {
    id: 1,
    name: 'Richard Montgomery',
    title: 'CEO, Montgomery Ventures',
    quote:
      'Cigar Haus has become my sanctuary. The curated selection rivals the best lounges I have visited worldwide, and the atmosphere is unmatched. This is where deals are made and friendships are forged.',
    rating: 5,
    image: '/images/testimonial-1.jpg',
  },
  {
    id: 2,
    name: 'Dr. Samuel Chen',
    title: 'Cardiologist',
    quote:
      'After long shifts, there is no better place to unwind than Cigar Haus. The staff knows my preferences, and the private seating areas offer the perfect escape. Truly a premium experience.',
    rating: 5,
    image: '/images/testimonial-2.jpg',
  },
  {
    id: 3,
    name: 'James Blackwell',
    title: 'Attorney at Law',
    quote:
      'The attention to detail here is extraordinary. From the humidor collection to the leather seating, every element has been thoughtfully designed. Jesus and his team have created something special.',
    rating: 5,
    image: '/images/testimonial-3.jpg',
  },
  {
    id: 4,
    name: 'Anthony Russo',
    title: 'Real Estate Developer',
    quote:
      'I have been a member for three years, and Cigar Haus has become my second office. The networking opportunities alone are worth the membership. Plus, their aged selection is outstanding.',
    rating: 5,
    image: '/images/testimonial-4.jpg',
  },
  {
    id: 5,
    name: 'William Foster III',
    title: 'Investment Banker',
    quote:
      'When I entertain clients, Cigar Haus is my first choice. The private rooms, exceptional service, and world-class cigar selection make every visit memorable. Simply the best in the city.',
    rating: 5,
    image: '/images/testimonial-5.jpg',
  },
] as const

export type Testimonial = (typeof testimonials)[number]
