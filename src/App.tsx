import React, { useState, useContext, useEffect } from 'react';
import { Star } from 'lucide-react';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "./components/ui/card";
import { Button } from "./components/ui/button";
import { Badge } from "./components/ui/badge";
import { Avatar, AvatarFallback, AvatarImage } from "./components/ui/avatar";
import { Input } from "./components/ui/input";
import { Label } from "./components/ui/label";
import { Textarea } from "./components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "./components/ui/select";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from "./components/ui/dialog";
import { toast } from "sonner";
import { ImageWithFallback } from './components/figma/ImageWithFallback';
import { Toaster } from './components/toaster';
import { BotType, UserType, CartItem, AuthContextType, CartContextType, CurrencyContextType, CurrencyCode } from './types';
import { mockBots } from './data/bots';
import { AuthContext, CartContext, CurrencyContext, LanguageProvider } from './context/contexts';
import Header from './components/app/Header';
import { HomePage } from './pages/HomePage';
import { BrowsePage } from './pages/BrowsePage';
import { BotDetailPage } from './pages/BotDetailPage';
import { CheckoutPage } from './pages/CheckoutPage';
import { AboutPage } from './pages/AboutPage';
import { ContactPage } from './pages/ContactPage';
import { DashboardPage } from './pages/DashboardPage';
import { AdminPage } from './pages/AdminPage';


const mockUsers: UserType[] = [
  { id: '1', email: 'admin@botmarket.com', name: 'Admin User', role: 'admin' },
  { id: '2', email: 'user@example.com', name: 'John Doe', role: 'user' }
];

// Contexts

export default function App() {
  const [currentPage, setCurrentPage] = useState('home');
  const [user, setUser] = useState<UserType | null>(null);
  const [cartItems, setCartItems] = useState<CartItem[]>([]);
  const [bots, setBots] = useState<BotType[]>(mockBots);
  const [selectedBot, setSelectedBot] = useState<BotType | null>(null);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [currency, setCurrency] = useState<CurrencyCode>('USD');

  useEffect(() => {
    (window as any).__setCurrentPage = (p: string) => setCurrentPage(p);
    return () => {
      if ((window as any).__setCurrentPage) delete (window as any).__setCurrentPage;
    };
  }, []);

  // Static conversion rates relative to USD. In production, fetch live rates.
  const conversionRateByCurrency: Record<CurrencyCode, number> = {
    USD: 1,
    EUR: 0.93,
    TND: 3.12,
  };

  const formatPrice = (usdAmount: number) => {
    const rate = conversionRateByCurrency[currency] ?? 1;
    const amount = usdAmount * rate;
    return new Intl.NumberFormat('en-US', { style: 'currency', currency }).format(amount);
  };

  const convertAmount = (usdAmount: number) => {
    const rate = conversionRateByCurrency[currency] ?? 1;
    return Math.round((usdAmount * rate) * 100) / 100;
  };

  // Auth functions
  const login = (email: string, password: string) => {
    const foundUser = mockUsers.find(u => u.email === email);
    if (foundUser) {
      setUser(foundUser);
      toast.success(`Welcome back, ${foundUser.name}!`);
      setCurrentPage('home');
    } else {
      toast.error('Invalid credentials');
    }
  };

  const logout = () => {
    setUser(null);
    setCartItems([]);
    toast.success('Logged out successfully');
    setCurrentPage('home');
  };

  const signup = (email: string, password: string, name: string) => {
    const newUser: UserType = {
      id: Date.now().toString(),
      email,
      name,
      role: 'user'
    };
    setUser(newUser);
    toast.success(`Welcome to BotMarket, ${name}!`);
    setCurrentPage('home');
  };

  // Cart functions
  const addToCart = (bot: BotType) => {
    const existingItem = cartItems.find(item => item.bot.id === bot.id);
    if (existingItem) {
      setCartItems(cartItems.map(item =>
        item.bot.id === bot.id
          ? { ...item, quantity: item.quantity + 1 }
          : item
      ));
    } else {
      setCartItems([...cartItems, { bot, quantity: 1 }]);
    }
    toast.success(`${bot.name} added to cart!`);
  };

  const removeFromCart = (botId: string) => {
    setCartItems(cartItems.filter(item => item.bot.id !== botId));
    toast.success('Item removed from cart');
  };

  const clearCart = () => {
    setCartItems([]);
    toast.success('Cart cleared');
  };

  const total = cartItems.reduce((sum, item) => sum + (item.bot.price * item.quantity), 0);

  const authValue: AuthContextType = { user, login, logout, signup };
  const cartValue: CartContextType = { items: cartItems, addToCart, removeFromCart, clearCart, total };
  const currencyValue: CurrencyContextType = { currency, setCurrency, formatPrice, convertAmount };

  return (
    <LanguageProvider>
      <AuthContext.Provider value={authValue}>
        <CartContext.Provider value={cartValue}>
          <CurrencyContext.Provider value={currencyValue}>
            <div className="min-h-screen bg-gray-50">
              <Header currentPage={currentPage} setCurrentPage={setCurrentPage} isMenuOpen={isMenuOpen} setIsMenuOpen={setIsMenuOpen} />
              
              <main>
                {currentPage === 'home' && <HomePage setCurrentPage={setCurrentPage} />}
                {currentPage === 'browse' && <BrowsePage setSelectedBot={setSelectedBot} setCurrentPage={setCurrentPage} bots={bots} />}
                {currentPage === 'bot-detail' && selectedBot && <BotDetailPage bot={selectedBot} setCurrentPage={setCurrentPage} />}
                {currentPage === 'about' && <AboutPage />}
                {currentPage === 'contact' && <ContactPage />}
                {currentPage === 'dashboard' && <DashboardPage />}
                {currentPage === 'admin' && user?.role === 'admin' && <AdminPage bots={bots} setBots={setBots} />}
                {currentPage === 'checkout' && <CheckoutPage setCurrentPage={setCurrentPage} />}
              </main>
              <Toaster />
            </div>
          </CurrencyContext.Provider>
        </CartContext.Provider>
      </AuthContext.Provider>
    </LanguageProvider>
  );
}

// Header and dialogs moved to components/app/Header


// FeaturedBots moved into HomePage




