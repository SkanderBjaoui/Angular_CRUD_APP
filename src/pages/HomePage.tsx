import React, { useContext } from 'react';
import { Button } from "../components/ui/button";
import { Badge } from "../components/ui/badge";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "../components/ui/card";
import { ImageWithFallback } from '../components/figma/ImageWithFallback';
import { CartContext, CurrencyContext, useLanguage } from '../context/contexts';
import { mockBots } from '../data/bots';
import { Star } from 'lucide-react';

export function HomePage({ setCurrentPage }: { setCurrentPage: (page: string) => void }) {
  const { t } = useLanguage();
  
  return (
    <div>
      <section className="bg-gradient-to-r from-[#2C3E50] to-[#3498DB] text-white py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-5xl mb-6">{t('home.title')}</h1>
          <p className="text-xl mb-8 max-w-3xl mx-auto">{t('home.subtitle')}</p>
          <Button 
            onClick={() => setCurrentPage('browse')}
            size="lg"
            className="bg-[#2ECC71] hover:bg-[#27AE60] text-lg px-8 py-3"
          >
            {t('home.browse_btn')}
          </Button>
          <div className="mt-16 grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="text-center">
              <div className="text-3xl mb-2">50+</div>
              <div className="text-lg">Robotics Solutions</div>
            </div>
            <div className="text-center">
              <div className="text-3xl mb-2">200+</div>
              <div className="text-lg">Deployments in MENA</div>
            </div>
            <div className="text-center">
              <div className="text-3xl mb-2">24/7</div>
              <div className="text-lg">Support</div>
            </div>
          </div>
        </div>
      </section>

      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl text-center mb-12 text-[#2C3E50]">{t('home.featured_products')}</h2>
          <FeaturedBots setCurrentPage={setCurrentPage} />
        </div>
      </section>

      <section className="py-16 bg-[#ECF0F1]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl text-center mb-12 text-[#2C3E50]">{t('home.how_it_works')}</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="text-center">
              <div className="w-16 h-16 bg-[#3498DB] rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-white text-xl">1</span>
              </div>
              <h3 className="text-xl mb-3">{t('home.step1_title')}</h3>
              <p className="text-gray-600">{t('home.step1_desc')}</p>
            </div>
            <div className="text-center">
              <div className="w-16 h-16 bg-[#3498DB] rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-white text-xl">2</span>
              </div>
              <h3 className="text-xl mb-3">{t('home.step2_title')}</h3>
              <p className="text-gray-600">{t('home.step2_desc')}</p>
            </div>
            <div className="text-center">
              <div className="w-16 h-16 bg-[#3498DB] rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-white text-xl">3</span>
              </div>
              <h3 className="text-xl mb-3">{t('home.step3_title')}</h3>
              <p className="text-gray-600">{t('home.step3_desc')}</p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

function FeaturedBots({ setCurrentPage }: { setCurrentPage: (page: string) => void }) {
  const cart = useContext(CartContext);
  const currencyCtx = useContext(CurrencyContext);
  if (!cart || !currencyCtx) return null;
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
      {mockBots.slice(0, 4).map((bot) => (
        <Card key={bot.id} className="hover:shadow-lg transition-shadow">
          <CardHeader className="p-0">
            <ImageWithFallback src={bot.imageUrl} alt={bot.name} className="w-full h-48 object-cover rounded-t-lg" />
          </CardHeader>
          <CardContent className="p-4">
            <div className="flex items-center justify-between mb-2">
              <Badge variant="secondary">{bot.category}</Badge>
              <div className="flex items-center space-x-1">
                <Star className="h-4 w-4 fill-yellow-400 text-yellow-400" />
                <span className="text-sm">{bot.rating}</span>
              </div>
            </div>
            <CardTitle className="text-lg mb-2">{bot.name}</CardTitle>
            <CardDescription className="text-sm">{bot.description}</CardDescription>
          </CardContent>
          <CardFooter className="flex justify-between items-center p-4">
            <span className="text-xl text-[#2ECC71]">{currencyCtx.formatPrice(bot.price)}</span>
            <Button onClick={() => cart.addToCart(bot)} className="bg-[#3498DB] hover:bg-[#2980B9]">Add to Cart</Button>
          </CardFooter>
        </Card>
      ))}
    </div>
  );
}


