import React, { useContext } from 'react';
import { Button } from "../components/ui/button";
import { Badge } from "../components/ui/badge";
import { ImageWithFallback } from '../components/figma/ImageWithFallback';
import { CartContext, CurrencyContext } from '../context/contexts';
import { BotType } from '../types';
import { Star } from 'lucide-react';
import { toast } from 'sonner';

export function BotDetailPage({ bot, setCurrentPage }: { bot: BotType; setCurrentPage: (page: string) => void }) {
  const cart = useContext(CartContext);
  const currencyCtx = useContext(CurrencyContext);
  if (!cart || !currencyCtx) return null;
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <Button onClick={() => setCurrentPage('browse')} variant="outline" className="mb-6">← Back to Browse</Button>
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <div>
          <ImageWithFallback src={bot.imageUrl} alt={bot.name} className="w-full h-96 object-cover rounded-lg" />
        </div>
        <div className="space-y-6">
          <div>
            <div className="flex items-center justify-between mb-2">
              <Badge variant="secondary" className="text-sm">{bot.category}</Badge>
              <div className="flex items-center space-x-1">
                <Star className="h-5 w-5 fill-yellow-400 text-yellow-400" />
                <span>{bot.rating} ({bot.reviews} reviews)</span>
              </div>
            </div>
            <h1 className="text-3xl text-[#2C3E50] mb-4">{bot.name}</h1>
            <p className="text-gray-600 text-lg">{bot.fullDescription}</p>
          </div>
          <div>
            <h3 className="text-xl mb-3">Key Features</h3>
            <ul className="space-y-2">
              {bot.features.map((feature, index) => (
                <li key={index} className="flex items-center space-x-2">
                  <div className="w-2 h-2 bg-[#2ECC71] rounded-full"></div>
                  <span>{feature}</span>
                </li>
              ))}
            </ul>
          </div>
          <div className="border-t pt-6">
            <div className="flex items-center justify-between mb-4">
              <div>
                <span className="text-3xl text-[#2ECC71]">{currencyCtx.formatPrice(bot.price)}</span>
                <span className="text-gray-600 ml-2">one-time purchase</span>
              </div>
            </div>
            <div className="flex space-x-4">
              <Button onClick={() => cart.addToCart(bot)} className="flex-1 bg-[#3498DB] hover:bg-[#2980B9]" size="lg">Add to Cart</Button>
              <Button onClick={() => { cart.addToCart(bot); toast.success('Redirecting to checkout...'); const setPage = (window as any).__setCurrentPage as (p: string) => void; if (setPage) setPage('checkout'); }} className="flex-1 bg-[#2ECC71] hover:bg-[#27AE60]" size="lg">Buy Now</Button>
            </div>
          </div>
        </div>
      </div>
      <div className="mt-12">
        <h3 className="text-2xl text-[#2C3E50] mb-6">Customer Reviews</h3>
        <div className="space-y-4">
          <div className="border rounded-lg p-4">
            <div className="flex items-center space-x-2 mb-2">
              <div className="flex">{[1,2,3,4,5].map(star => (<Star key={star} className="h-4 w-4 fill-yellow-400 text-yellow-400" />))}</div>
              <span className="text-sm text-gray-600">by John D.</span>
            </div>
            <p>"Excellent bot! Has transformed our customer service operations. Highly recommended."</p>
          </div>
          <div className="border rounded-lg p-4">
            <div className="flex items-center space-x-2 mb-2">
              <div className="flex">{[1,2,3,4].map(star => (<Star key={star} className="h-4 w-4 fill-yellow-400 text-yellow-400" />))}<Star className="h-4 w-4 text-gray-300" /></div>
              <span className="text-sm text-gray-600">by Sarah M.</span>
            </div>
            <p>"Great features and easy to integrate. Support team was very helpful during setup."</p>
          </div>
        </div>
      </div>
    </div>
  );
}


