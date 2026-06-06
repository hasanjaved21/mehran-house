import { Amenity, Package, Testimonial } from './types';

export const HERO_IMAGE = '/src/assets/images/hero_farmhouse_1780732423804.png';
export const LOUNGE_IMAGE = '/src/assets/images/lounge_indoor_1780732440410.png';
export const POOL_IMAGE = '/src/assets/images/swimming_pool_aerial_1780732457699.png';

export const AMENITIES: Amenity[] = [
  {
    id: 'pool',
    name: 'Crystal Clear Swimming Pools',
    description: 'A masterfully crafted 50x25 feet tile pool featuring filtered fresh water, water slides for kids, an attached baby pool, and an surrounding tanning deck.',
    category: 'water',
    iconName: 'Droplet',
    highlights: ['Multi-stage filtration system', 'Thrilling spiral water slides', 'Underwater led lighting', 'Dedicated baby pool for toddler safety']
  },
  {
    id: 'lounge',
    name: 'Luxury Air-Conditioned Lounge',
    description: 'A spacious, elegantly structured indoor sitting lounge with premium sofas, split air conditioners, a large smart UHD television, and premium lighting.',
    category: 'accommodation',
    iconName: 'Home',
    highlights: ['Two luxury air-conditioned bedrooms', 'En-suite modern bathrooms', 'High-speed Wi-Fi connectivity', '24/7 heavy standby generator backup']
  },
  {
    id: 'games',
    name: 'Indoor Games Salon',
    description: 'Stay entertained with our curated gaming lounge. Fully stocked with high-grade recreational setups for physical and board gaming.',
    category: 'indoor',
    iconName: 'Gamepad2',
    highlights: ['Championship pool table', 'Professional foosball deck', 'Durable table tennis setup', 'Carrom and board games corner']
  },
  {
    id: 'sports',
    name: 'Floodlit Mini Cricket Arena',
    description: 'Host classic late-night windball cricket matches or football shootouts on our sprawling grassy enclosure equipped with heavy duty sports floodlights.',
    category: 'outdoor',
    iconName: 'Award',
    highlights: ['Manicured green outfield', 'High-intensity LED floodlights', 'Cricket pitch & football goalposts', 'Spectator seating gazebos']
  },
  {
    id: 'bbq',
    name: 'Traditional BBQ & Gazebo Yard',
    description: 'Celebrate outdoor culinary traditions. Our dedicated barbeque installation comes complete with skewers, coal grates, and open-air gazebo seating.',
    category: 'outdoor',
    iconName: 'Flame',
    highlights: ['Built-in stone charcoal grill pits', 'Spacious dining tables & seating', 'Shaded traditional style wooden gazebos', 'Atmospheric night string lighting']
  },
  {
    id: 'security',
    name: 'Secure Gated Boundary',
    description: 'Your safety is our absolute priority. The resort is shielded by high boundary walls, round-the-clock professional security guard staffing, and gated checkpoints.',
    category: 'security',
    iconName: 'ShieldAlert',
    highlights: ['High secure compound walls', 'Armed security guard presence 24/7', 'Private safe parking for up to 15 vehicles', 'Located in peaceful, accessible Memon Goth area']
  }
];

export const PACKAGES: Package[] = [
  {
    id: 'day-picnic',
    name: 'Day Picnic Delight',
    duration: '12 Hours',
    timeSlot: '10:00 AM - 10:00 PM',
    weekdayPrice: 35000,
    weekendPrice: 45000,
    maxGuestsIncluded: 25,
    pricePerExtraGuest: 500,
    description: 'The golden package perfect for high-spirited family picnics, schools reunions, or casual corporate getaways under the bright sun.',
    features: [
      'Access to swimming pool and water slides',
      'Fully functional AC bedrooms and main lounge',
      'Complete use of indoor games and cricket ground',
      'Standalone stone BBQ grill equipment (coal excluded)',
      'High-speed Wi-Fi and 24/7 generator backup'
    ]
  },
  {
    id: 'night-stay',
    name: 'Nocturnal Escape Stay',
    duration: '10 Hours',
    timeSlot: '11:00 PM - 09:00 AM',
    weekdayPrice: 40000,
    weekendPrice: 52000,
    maxGuestsIncluded: 20,
    pricePerExtraGuest: 600,
    description: 'Experience twilight in serene isolation. Host starry barbecues, floodlit night cricket matches, and relax in fully cooled luxury rooms.',
    features: [
      'Fully lit night-swimming with pool lighting',
      'Floodlights active for mini-cricket ground',
      'Air-conditioned overnight bedroom quarters',
      'Complete safety with 24/7 security team',
      'Unlimited fuel backup generator coverage'
    ]
  },
  {
    id: 'full-day',
    name: 'Complete 24-Hour Solace',
    duration: '24 Hours',
    timeSlot: 'Flexible Entry (e.g. 10:00 AM - 10:00 AM)',
    weekdayPrice: 70000,
    weekendPrice: 90000,
    maxGuestsIncluded: 30,
    pricePerExtraGuest: 800,
    description: 'The full experiential package. Perfect for grand extended family celebrations, wedding homecomings, or deep corporate retreats.',
    features: [
      'Daytime sunshine picnic followed by quiet night retreat',
      'Unlimited access to swimming pools & sliding deck',
      'Overnight comfortable sleeping arrangements with premium linen',
      'Full catering option available with customize menu packages',
      'Enhanced custom lawn decoration options for private functions'
    ]
  }
];

export const TESTIMONIALS: Testimonial[] = [
  {
    id: 't1',
    name: 'Dr. Faisal Ahmed',
    rating: 5,
    comment: 'Mehran Farmhouse is hands-down the cleanest farmhouse in Memon Goth! The pool is perfectly filtered in comparison with other resorts, and the security was highly professional. Our family of 30 had the absolute best day picnic here.',
    date: '2026-05-12',
    eventType: 'Family Picnic'
  },
  {
    id: 't2',
    name: 'Sumbul Raza',
    rating: 5,
    comment: 'Booked the night package for my birthday barbeque. The string lights, stone barbecue grills, and floodlit cricket match under the stars was incredibly therapeutic. Highly recommend the AC lounge which stayed ice-cold all night!',
    date: '2026-05-28',
    eventType: 'Birthday Party'
  },
  {
    id: 't3',
    name: 'Zaryab Khan (Inovatech CEO)',
    rating: 5,
    comment: 'We choose Mehran for our semi-annual corporate retreat. The sports area, pool, and high-speed Wi-Fi allowed us to mingle and play seamlessly. The standby generator handled a short load-shedding break instantly without interrupting our presentation.',
    date: '25th Aug, 2025',
    eventType: 'Corporate Event'
  }
];

export const GOOGLE_MAPS_LINK = 'https://maps.app.goo.gl/uX739C246d8hR9458'; // Standard Karachi search redirection fallback
export const MAP_LOCATION_DETAILS = {
  plusCode: 'W7H4+HPW',
  street: 'Memon Goth Grave Yard Rd, Murad Memon Goth, Gadap Town',
  city: 'Karachi, Pakistan',
  description: 'Mehran Farmhouse is situated in the peaceful, highly accessible sector of Murad Memon Goth, Karachi. It is accessible via the main Malir-cantt roads and Superhighway routes.'
};
