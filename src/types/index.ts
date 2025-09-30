export interface BotType {
  id: string;
  name: string;
  description: string;
  fullDescription: string;
  price: number;
  category: string;
  imageUrl: string;
  rating: number;
  reviews: number;
  features: string[];
  createdBy: string;
}

export interface UserType {
  id: string;
  email: string;
  name: string;
  role: 'user' | 'admin';
}

export interface CartItem {
  bot: BotType;
  quantity: number;
}

export interface AuthContextType {
  user: UserType | null;
  login: (email: string, password: string) => void;
  logout: () => void;
  signup: (email: string, password: string, name: string) => void;
}

export interface CartContextType {
  items: CartItem[];
  addToCart: (bot: BotType) => void;
  removeFromCart: (botId: string) => void;
  clearCart: () => void;
  total: number;
}

export type CurrencyCode = 'USD' | 'EUR' | 'TND';
export interface CurrencyContextType {
  currency: CurrencyCode;
  setCurrency: (c: CurrencyCode) => void;
  formatPrice: (usdAmount: number) => string;
  convertAmount: (usdAmount: number) => number;
}


