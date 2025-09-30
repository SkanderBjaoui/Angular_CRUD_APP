import React, { useContext, useState } from 'react';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "../components/ui/card";
import { Button } from "../components/ui/button";
import { Badge } from "../components/ui/badge";
import { Input } from "../components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "../components/ui/select";
import { ImageWithFallback } from '../components/figma/ImageWithFallback';
import { AuthContext, CartContext, CurrencyContext, useLanguage } from '../context/contexts';
import { BotType } from '../types';
import { Star } from 'lucide-react';

export function BrowsePage({ 
  setSelectedBot, 
  setCurrentPage, 
  bots 
}: { 
  setSelectedBot: (bot: BotType) => void;
  setCurrentPage: (page: string) => void;
  bots: BotType[];
}) {
  const { t } = useLanguage();
  const [searchTerm, setSearchTerm] = useState('');
  const [categoryFilter, setCategoryFilter] = useState('all');
  const [priceFilter, setPriceFilter] = useState('all');
  const cart = useContext(CartContext);
  const auth = useContext(AuthContext);
  const currencyCtx = useContext(CurrencyContext);
  
  if (!cart || !auth || !currencyCtx) return null;

  const filteredBots = bots.filter(bot => {
    const matchesSearch = bot.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         bot.description.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory = categoryFilter === 'all' || bot.category === categoryFilter;
    const matchesPrice = priceFilter === 'all' || 
                        (priceFilter === 'low' && bot.price < 300) ||
                        (priceFilter === 'medium' && bot.price >= 300 && bot.price < 500) ||
                        (priceFilter === 'high' && bot.price >= 500);
    return matchesSearch && matchesCategory && matchesPrice;
  });

  const handleViewDetails = (bot: BotType) => {
    setSelectedBot(bot);
    setCurrentPage('bot-detail');
  };

  const categories = Array.from(new Set(bots.map(bot => bot.category)));

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div className="flex justify-between items-center mb-8">
        <h1 className="text-3xl text-[#2C3E50]">{t('browse.title')}</h1>
        {auth.user?.role === 'admin' && (
          <Button 
            onClick={() => setCurrentPage('admin')}
            className="bg-[#2ECC71] hover:bg-[#27AE60]"
          >
            {t('admin.add_new_bot')}
          </Button>
        )}
      </div>

      <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-8">
        <Input placeholder={t('browse.search_placeholder')} value={searchTerm} onChange={(e) => setSearchTerm(e.target.value)} />
        <Select value={categoryFilter} onValueChange={setCategoryFilter}>
          <SelectTrigger>
            <SelectValue placeholder={t('browse.filter_by_category')} />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">{t('browse.all_categories')}</SelectItem>
            {categories.map(category => (
              <SelectItem key={category} value={category}>{category}</SelectItem>
            ))}
          </SelectContent>
        </Select>
        <Select value={priceFilter} onValueChange={setPriceFilter}>
          <SelectTrigger>
            <SelectValue placeholder={t('browse.price_range')} />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">{t('browse.all_prices')}</SelectItem>
            <SelectItem value="low">{t('browse.under')} {currencyCtx.formatPrice(300)}</SelectItem>
            <SelectItem value="medium">{currencyCtx.formatPrice(300)} - {currencyCtx.formatPrice(499)}</SelectItem>
            <SelectItem value="high">{currencyCtx.formatPrice(500)}+</SelectItem>
          </SelectContent>
        </Select>
        <div className="text-sm text-gray-600 flex items-center">{filteredBots.length} {t('browse.results')}</div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredBots.map((bot) => (
          <Card key={bot.id} className="hover:shadow-lg transition-shadow">
            <CardHeader className="p-0">
              <ImageWithFallback src={bot.imageUrl} alt={bot.name} className="w-full h-48 object-cover rounded-t-lg" />
            </CardHeader>
            <CardContent className="p-4">
              <div className="flex items-center justify-between mb-2">
                <Badge variant="secondary">{bot.category}</Badge>
                <div className="flex items-center space-x-1">
                  <Star className="h-4 w-4 fill-yellow-400 text-yellow-400" />
                  <span className="text-sm">{bot.rating} ({bot.reviews})</span>
                </div>
              </div>
              <CardTitle className="text-lg mb-2">{bot.name}</CardTitle>
              <CardDescription className="text-sm line-clamp-2">{bot.description}</CardDescription>
            </CardContent>
            <CardFooter className="flex justify-between items-center p-4">
              <span className="text-xl text-[#2ECC71]">{currencyCtx.formatPrice(bot.price)}</span>
              <div className="flex space-x-2">
                <Button onClick={() => handleViewDetails(bot)} variant="outline" size="sm">{t('common.view_details')}</Button>
                <Button onClick={() => cart.addToCart(bot)} size="sm" className="bg-[#3498DB] hover:bg-[#2980B9]">{t('common.add_to_cart')}</Button>
              </div>
            </CardFooter>
          </Card>
        ))}
      </div>
    </div>
  );
}


