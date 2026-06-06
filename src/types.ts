export interface Amenity {
  id: string;
  name: string;
  description: string;
  category: 'water' | 'indoor' | 'outdoor' | 'accommodation' | 'security';
  iconName: string; // Lucide icon name
  highlights: string[];
}

export interface Package {
  id: string;
  name: string;
  duration: string;
  timeSlot: string;
  weekdayPrice: number;
  weekendPrice: number;
  maxGuestsIncluded: number;
  pricePerExtraGuest: number;
  description: string;
  features: string[];
}

export interface BookingInquiry {
  id: string;
  customerName: string;
  email: string;
  phone: string;
  date: string;
  packageId: string;
  packageName: string;
  guestCount: number;
  additionalRequests: string;
  cateringRequested: boolean;
  estimatedTotal: number;
  status: 'Pending' | 'Confirmed' | 'Declined';
  createdAt: string;
}

export interface Testimonial {
  id: string;
  name: string;
  rating: number;
  comment: string;
  date: string;
  eventType: string; // e.g. "Family Picnic", "Corporate Event"
}
