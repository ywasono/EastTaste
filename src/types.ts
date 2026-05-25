export interface MenuItem {
  id: string;
  name: string;
  englishTranslation?: string;
  description: string;
  price: number;
  category: 'Starters' | "Chef's Specials" | 'Seafood' | 'Wok & Noodles' | 'Desserts' | 'Drinks';
  spicyLevel?: number; // 0 to 3 rating
  isChefSpecial?: boolean;
  isVegetarian?: boolean;
  isGlutenFree?: boolean;
  isPopular?: boolean;
}

export interface Booking {
  id: string;
  name: string;
  email: string;
  phone: string;
  date: string;
  time: string;
  guests: number;
  specialRequests?: string;
  status: 'Confirmed' | 'Pending';
  createdAt: string;
}

export interface Review {
  id: string;
  author: string;
  rating: number; // e.g. 5
  comment: string;
  date: string;
  popularDishHover?: string;
  avatarUrl?: string;
}

export interface AdelaideTimeState {
  currentTimeFormatted: string;
  isOpen: boolean;
  statusMessage: string;
  subMessage: string;
  timeUntilNotice: string;
}

