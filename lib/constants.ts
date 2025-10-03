export const CATEGORIES = [
  { value: 'phone', label: 'Phone', icon: '📱' },
  { value: 'wallet', label: 'Wallet', icon: '👛' },
  { value: 'keys', label: 'Keys', icon: '🔑' },
  { value: 'jewelry', label: 'Jewelry', icon: '💍' },
  { value: 'pet', label: 'Pet', icon: '🐾' },
  { value: 'other', label: 'Other', icon: '📦' },
] as const;

export const LISTING_FEES = {
  phone: 10,
  wallet: 8,
  keys: 5,
  jewelry: 10,
  pet: 10,
  other: 5,
} as const;

export const DEFAULT_GEOFENCE_RADIUS = 2; // miles
export const ITEM_EXPIRY_DAYS = 30;
export const PLATFORM_FEE_PERCENT = 15;

export const BADGES = [
  {
    id: 'good-samaritan',
    name: 'Good Samaritan',
    description: 'Returned your first item',
    iconUrl: '🌟',
    requirement: '1 item returned',
  },
  {
    id: 'campus-guardian',
    name: 'Campus Guardian',
    description: 'Returned 10 items on campus',
    iconUrl: '🎓',
    requirement: '10 items on campus',
  },
  {
    id: 'speed-finder',
    name: 'Speed Finder',
    description: 'Returned item in under 1 hour',
    iconUrl: '⚡',
    requirement: 'Return in <1 hour',
  },
  {
    id: 'downtown-hero',
    name: 'Downtown Hero',
    description: 'Top finder in downtown area',
    iconUrl: '🏙️',
    requirement: 'Top downtown finder',
  },
];
