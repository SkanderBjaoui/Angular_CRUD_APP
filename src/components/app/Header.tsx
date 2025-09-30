import React, { useContext, useState } from 'react';
import { Bot, ShoppingCart, Star, Menu, X, Globe } from 'lucide-react';
import { Button } from "../../components/ui/button";
import { Badge } from "../../components/ui/badge";
import { Avatar, AvatarFallback, AvatarImage } from "../../components/ui/avatar";
import { Input } from "../../components/ui/input";
import { Label } from "../../components/ui/label";
import { Textarea } from "../../components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "../../components/ui/select";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from "../../components/ui/dialog";
import { toast } from "sonner";
import { AuthContext, CartContext, CurrencyContext, useLanguage } from "../../context/contexts";

type HeaderProps = {
  currentPage: string;
  setCurrentPage: (page: string) => void;
  isMenuOpen: boolean;
  setIsMenuOpen: (open: boolean) => void;
};

export default function Header({ currentPage, setCurrentPage, isMenuOpen, setIsMenuOpen }: HeaderProps) {
  const auth = useContext(AuthContext);
  const cart = useContext(CartContext);
  const currencyCtx = useContext(CurrencyContext);
  const { language, setLanguage, t } = useLanguage();
  
  if (!auth || !cart || !currencyCtx) return null;

  return (
    <header className="bg-[#2C3E50] text-white shadow-lg">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          <div 
            className="flex items-center space-x-2 cursor-pointer"
            onClick={() => setCurrentPage('home')}
          >
            <Bot className="h-8 w-8 text-[#2ECC71]" />
            <span className="text-xl">Sea Robots TN</span>
          </div>

          <nav className="hidden md:flex space-x-8">
            <button 
              onClick={() => setCurrentPage('home')}
              className={`hover:text-[#3498DB] transition-colors ${currentPage === 'home' ? 'text-[#3498DB]' : ''}`}
            >
              {t('nav.home')}
            </button>
            <button 
              onClick={() => setCurrentPage('browse')}
              className={`hover:text-[#3498DB] transition-colors ${currentPage === 'browse' ? 'text-[#3498DB]' : ''}`}
            >
              {t('nav.browse')}
            </button>
            <button 
              onClick={() => setCurrentPage('about')}
              className={`hover:text-[#3498DB] transition-colors ${currentPage === 'about' ? 'text-[#3498DB]' : ''}`}
            >
              {t('nav.about')}
            </button>
            <button 
              onClick={() => setCurrentPage('contact')}
              className={`hover:text-[#3498DB] transition-colors ${currentPage === 'contact' ? 'text-[#3498DB]' : ''}`}
            >
              {t('nav.contact')}
            </button>
          </nav>

          <div className="flex items-center space-x-4">
            {/* Language Switcher */}
            <div className="hidden md:flex items-center space-x-2">
              <Globe className="h-4 w-4" />
              <button
                onClick={() => setLanguage(language === 'en' ? 'fr' : 'en')}
                className="text-sm hover:text-[#3498DB] transition-colors"
              >
                {language === 'en' ? 'FR' : 'EN'}
              </button>
            </div>
            
            <div className="hidden md:block w-28">
              <Select value={currencyCtx.currency} onValueChange={(v) => currencyCtx.setCurrency(v as any)}>
                <SelectTrigger>
                  <SelectValue placeholder={t('common.currency')} />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="TND">TND</SelectItem>
                  <SelectItem value="EUR">EUR</SelectItem>
                  <SelectItem value="USD">USD</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <CartDialog />
            <button
              className="md:hidden"
              onClick={() => setIsMenuOpen(!isMenuOpen)}
            >
              {isMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>
            <div className="hidden md:flex items-center space-x-4">
              {auth.user ? (
                <div className="flex items-center space-x-4">
                  <button
                    onClick={() => setCurrentPage('dashboard')}
                    className="hover:text-[#3498DB] transition-colors"
                  >
                    {t('nav.dashboard')}
                  </button>
                  {auth.user.role === 'admin' && (
                    <button
                      onClick={() => setCurrentPage('admin')}
                      className="hover:text-[#3498DB] transition-colors"
                    >
                      {t('nav.admin')}
                    </button>
                  )}
                  <span className="text-sm">{t('nav.hello')}, {auth.user.name}</span>
                  <Button onClick={auth.logout} variant="outline" size="sm">
                    {t('nav.logout')}
                  </Button>
                </div>
              ) : (
                <div className="flex items-center space-x-2">
                  <LoginDialog />
                  <SignupDialog />
                </div>
              )}
            </div>
          </div>
        </div>

        {isMenuOpen && (
          <div className="md:hidden py-4 border-t border-gray-600">
            <div className="flex flex-col space-y-2">
              <div className="px-4">
                <Select value={currencyCtx.currency} onValueChange={(v) => currencyCtx.setCurrency(v as any)}>
                  <SelectTrigger>
                    <SelectValue placeholder="Currency" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="TND">TND</SelectItem>
                    <SelectItem value="EUR">EUR</SelectItem>
                    <SelectItem value="USD">USD</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <button 
                onClick={() => { setCurrentPage('home'); setIsMenuOpen(false); }}
                className="text-left py-2 hover:text-[#3498DB] transition-colors"
              >
                Home
              </button>
              <button 
                onClick={() => { setCurrentPage('browse'); setIsMenuOpen(false); }}
                className="text-left py-2 hover:text-[#3498DB] transition-colors"
              >
                Browse Bots
              </button>
              <button 
                onClick={() => { setCurrentPage('about'); setIsMenuOpen(false); }}
                className="text-left py-2 hover:text-[#3498DB] transition-colors"
              >
                About Us
              </button>
              <button 
                onClick={() => { setCurrentPage('contact'); setIsMenuOpen(false); }}
                className="text-left py-2 hover:text-[#3498DB] transition-colors"
              >
                Contact
              </button>
              {auth.user ? (
                <>
                  <button
                    onClick={() => { setCurrentPage('dashboard'); setIsMenuOpen(false); }}
                    className="text-left py-2 hover:text-[#3498DB] transition-colors"
                  >
                    Dashboard
                  </button>
                  {auth.user.role === 'admin' && (
                    <button
                      onClick={() => { setCurrentPage('admin'); setIsMenuOpen(false); }}
                      className="text-left py-2 hover:text-[#3498DB] transition-colors"
                    >
                      Admin
                    </button>
                  )}
                  <button
                    onClick={() => { auth.logout(); setIsMenuOpen(false); }}
                    className="text-left py-2 hover:text-[#3498DB] transition-colors"
                  >
                    Logout
                  </button>
                </>
              ) : (
                <div className="flex flex-col space-y-2 pt-2">
                  <LoginDialog />
                  <SignupDialog />
                </div>
              )}
            </div>
          </div>
        )}
      </div>
    </header>
  );
}

function CartDialog() {
  const cart = useContext(CartContext);
  const auth = useContext(AuthContext);
  const currencyCtx = useContext(CurrencyContext);
  
  if (!cart || !auth || !currencyCtx) return null;

  const handleCheckout = () => {
    if (!auth.user) {
      toast.error('Please login to complete your purchase');
      return;
    }
    toast.success('Purchase completed successfully!');
    cart.clearCart();
  };

  return (
    <Dialog>
      <DialogTrigger asChild>
        <button className="relative p-2 hover:text-[#3498DB] transition-colors">
          <ShoppingCart className="h-6 w-6" />
          {cart.items.length > 0 && (
            <span className="absolute -top-1 -right-1 bg-[#2ECC71] text-white text-xs rounded-full h-5 w-5 flex items-center justify-center">
              {cart.items.length}
            </span>
          )}
        </button>
      </DialogTrigger>
      <DialogContent className="max-w-md">
        <DialogHeader>
          <DialogTitle>Shopping Cart</DialogTitle>
          <DialogDescription>
            {cart.items.length === 0 ? 'Your cart is empty' : `${cart.items.length} item(s) in cart`}
          </DialogDescription>
        </DialogHeader>
        
        <div className="space-y-4">
          {cart.items.map((item) => (
            <div key={item.bot.id} className="flex items-center justify-between p-3 border rounded">
              <div className="flex-1">
                <h4 className="text-sm">{item.bot.name}</h4>
                <p className="text-xs text-gray-600">Quantity: {item.quantity}</p>
              </div>
              <div className="flex items-center space-x-2">
                <span className="text-sm">{currencyCtx.formatPrice(item.bot.price * item.quantity)}</span>
                <Button
                  onClick={() => cart.removeFromCart(item.bot.id)}
                  variant="outline"
                  size="sm"
                >
                  Remove
                </Button>
              </div>
            </div>
          ))}
          
          {cart.items.length > 0 && (
            <div className="border-t pt-4">
              <div className="flex justify-between items-center mb-4">
                <span>Total: {currencyCtx.formatPrice(cart.total)}</span>
              </div>
              <div className="flex space-x-2">
                <Button onClick={cart.clearCart} variant="outline" className="flex-1">
                  Clear Cart
                </Button>
                <Button onClick={() => {
                  if (cart.items.length === 0) {
                    toast.error('Your cart is empty');
                    return;
                  }
                  if (!auth.user) {
                    toast.error('Please login to proceed to checkout');
                    return;
                  }
                  const close = document.activeElement as HTMLElement | null;
                  close?.blur();
                  toast.success('Proceeding to checkout...');
                  const setPage = (window as any).__setCurrentPage as (p: string) => void;
                  if (setPage) setPage('checkout');
                }} className="flex-1 bg-[#2ECC71] hover:bg-[#27AE60]">
                  Checkout
                </Button>
              </div>
            </div>
          )}
        </div>
      </DialogContent>
    </Dialog>
  );
}

function LoginDialog() {
  const auth = useContext(AuthContext);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [rememberMe, setRememberMe] = useState(false);
  const [error, setError] = useState('');
  
  if (!auth) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    const emailValid = /.+@.+\..+/.test(email);
    if (!emailValid) {
      setError('Please enter a valid email address.');
      return;
    }
    if (password.length < 6) {
      setError('Password must be at least 6 characters.');
      return;
    }
    auth.login(email, password);
    if (rememberMe) {
      try { localStorage.setItem('srtn_user_email', email); } catch {}
    } else {
      try { localStorage.removeItem('srtn_user_email'); } catch {}
    }
    setEmail('');
    setPassword('');
  };

  return (
    <Dialog>
      <DialogTrigger asChild>
        <Button variant="outline">Login</Button>
      </DialogTrigger>
      <DialogContent className="max-w-md rounded-2xl border-0 shadow-2xl bg-white">
        <DialogHeader>
          <div className="flex items-center space-x-3">
            <Bot className="h-6 w-6 text-[#2ECC71]" />
            <div>
              <DialogTitle className="text-[#2C3E50]">Login to Sea Robots TN</DialogTitle>
              <DialogDescription>Use admin@botmarket.com / password for admin access</DialogDescription>
            </div>
          </div>
        </DialogHeader>
        <form onSubmit={handleSubmit} className="space-y-4">
          {error && <div className="text-red-600 text-sm">{error}</div>}
          <div>
            <Label htmlFor="email">Email</Label>
            <Input
              id="email"
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />
          </div>
          <div>
            <Label htmlFor="password">Password</Label>
            <div className="flex items-center space-x-2">
              <Input
                id="password"
                type={showPassword ? 'text' : 'password'}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
              />
              <Button type="button" variant="outline" className="whitespace-nowrap" onClick={() => setShowPassword(!showPassword)}>
                {showPassword ? 'Hide' : 'Show'}
              </Button>
            </div>
          </div>
          <div className="flex items-center justify-between">
            <label className="flex items-center space-x-2 text-sm">
              <input type="checkbox" checked={rememberMe} onChange={(e) => setRememberMe(e.target.checked)} />
              <span>Remember me</span>
            </label>
            <button type="button" className="text-sm text-[#3498DB]" onClick={() => toast.info('Use admin@botmarket.com / password')}>Forgot password?</button>
          </div>
          <Button type="submit" className="w-full bg-gradient-to-r from-[#2ECC71] to-[#3498DB] hover:opacity-95">
            Login
          </Button>
        </form>
      </DialogContent>
    </Dialog>
  );
}

function SignupDialog() {
  const auth = useContext(AuthContext);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [name, setName] = useState('');
  const [showPasswords, setShowPasswords] = useState(false);
  const [acceptTerms, setAcceptTerms] = useState(false);
  const [error, setError] = useState('');
  
  if (!auth) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    const emailValid = /.+@.+\..+/.test(email);
    if (!emailValid) {
      setError('Please enter a valid email address.');
      return;
    }
    if (password.length < 6) {
      setError('Password must be at least 6 characters.');
      return;
    }
    if (password !== confirmPassword) {
      setError('Passwords do not match.');
      return;
    }
    if (!acceptTerms) {
      setError('You must accept the Terms and Privacy Policy.');
      return;
    }
    auth.signup(email, password, name);
    setEmail('');
    setPassword('');
    setConfirmPassword('');
    setName('');
    setAcceptTerms(false);
  };

  return (
    <Dialog>
      <DialogTrigger asChild>
        <Button className="bg-gradient-to-r from-[#2ECC71] to-[#3498DB] hover:opacity-95">Sign Up</Button>
      </DialogTrigger>
      <DialogContent className="max-w-md rounded-2xl border-0 shadow-2xl bg-white">
        <DialogHeader>
          <div className="flex items-center space-x-3">
            <Bot className="h-6 w-6 text-[#2ECC71]" />
            <div>
              <DialogTitle className="text-[#2C3E50]">Create your Sea Robots TN account</DialogTitle>
              <DialogDescription>Get quotes, manage orders, and access support</DialogDescription>
            </div>
          </div>
        </DialogHeader>
        <form onSubmit={handleSubmit} className="space-y-4">
          {error && <div className="text-red-600 text-sm">{error}</div>}
          <div>
            <Label htmlFor="name">Full Name</Label>
            <Input
              id="name"
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              required
            />
          </div>
          <div>
            <Label htmlFor="email">Email</Label>
            <Input
              id="email"
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />
          </div>
          <div>
            <Label htmlFor="password">Password</Label>
            <div className="flex items-center space-x-2">
              <Input
                id="password"
                type={showPasswords ? 'text' : 'password'}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
              />
              <Button type="button" variant="outline" className="whitespace-nowrap" onClick={() => setShowPasswords(!showPasswords)}>
                {showPasswords ? 'Hide' : 'Show'}
              </Button>
            </div>
          </div>
          <div>
            <Label htmlFor="confirmPassword">Confirm Password</Label>
            <div className="flex items-center space-x-2">
              <Input
                id="confirmPassword"
                type={showPasswords ? 'text' : 'password'}
                value={confirmPassword}
                onChange={(e) => setConfirmPassword(e.target.value)}
                required
              />
              <Button type="button" variant="outline" className="whitespace-nowrap" onClick={() => setShowPasswords(!showPasswords)}>
                {showPasswords ? 'Hide' : 'Show'}
              </Button>
            </div>
          </div>
          <label className="flex items-center space-x-2 text-sm">
            <input type="checkbox" checked={acceptTerms} onChange={(e) => setAcceptTerms(e.target.checked)} />
            <span>I agree to the <a className="text-[#3498DB]" href="#">Terms</a> and <a className="text-[#3498DB]" href="#">Privacy Policy</a></span>
          </label>
          <Button type="submit" className="w-full bg-gradient-to-r from-[#2ECC71] to-[#3498DB] hover:opacity-95">
            Sign Up
          </Button>
        </form>
      </DialogContent>
    </Dialog>
  );
}


