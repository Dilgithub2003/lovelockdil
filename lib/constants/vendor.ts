export const BUSINESS_CATEGORIES = [
  "Dating Experiences",
  "Jewelry & Accessories",
  "Flowers & Gifts",
  "Restaurants & Dining",
  "Travel & Getaways",
  "Wellness & Spa",
  "Event Planning",
  "Other",
] as const;

export type BusinessCategory = (typeof BUSINESS_CATEGORIES)[number];
