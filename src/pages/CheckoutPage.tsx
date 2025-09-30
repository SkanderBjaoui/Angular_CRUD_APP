import React, { useContext, useState } from 'react';
import { Button } from "../components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "../components/ui/card";
import { Input } from "../components/ui/input";
import { Label } from "../components/ui/label";
import { Textarea } from "../components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "../components/ui/select";
import { AuthContext, CartContext, CurrencyContext, useLanguage } from '../context/contexts';
import { CurrencyCode } from '../types';
import { toast } from 'sonner';

export function CheckoutPage({ setCurrentPage }: { setCurrentPage: (page: string) => void }) {
  const auth = useContext(AuthContext);
  const cart = useContext(CartContext);
  const currencyCtx = useContext(CurrencyContext);
  const { t } = useLanguage();
  const [formData, setFormData] = useState({
    fullName: '', email: '', phone: '', company: '', address: '', city: '', country: 'Tunisia', notes: '', currency: '' as CurrencyCode | '', paymentMethod: 'bank-transfer',
    cardNumber: '', expiryDate: '', cardholderName: '', cvv: ''
  });
  if (!auth || !cart || !currencyCtx) return null;
  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target; setFormData(prev => ({ ...prev, [name]: value }));
  };
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (cart.items.length === 0) return toast.error('Your cart is empty');
    if (!auth.user) return toast.error('Please login to place your order');
    toast.success('Order received! We will contact you for invoicing.');
    cart.clearCart(); setCurrentPage('dashboard');
  };
  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <Button onClick={() => setCurrentPage('browse')} variant="outline" className="mb-6">← {t('common.continue_shopping')}</Button>
        <h1 className="text-3xl text-[#2C3E50] mb-6 text-center">{t('checkout.title')}</h1>
        <div className="flex justify-center">
          <div className="w-full max-w-5xl">
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <Card className="lg:col-span-2">
            <CardHeader><CardTitle>{t('checkout.billing')}</CardTitle><CardDescription>Provide your information to finalize your order</CardDescription></CardHeader>
            <CardContent>
              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div><Label htmlFor="fullName">Full Name</Label><Input id="fullName" name="fullName" value={formData.fullName} onChange={handleChange} required /></div>
                  <div><Label htmlFor="email">Email</Label><Input id="email" name="email" type="email" value={formData.email} onChange={handleChange} required /></div>
                  <div><Label htmlFor="phone">Phone</Label><Input id="phone" name="phone" value={formData.phone} onChange={handleChange} required /></div>
                  <div><Label htmlFor="company">Company (optional)</Label><Input id="company" name="company" value={formData.company} onChange={handleChange} /></div>
                </div>
                <div><Label htmlFor="address">Address</Label><Input id="address" name="address" value={formData.address} onChange={handleChange} required /></div>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <div><Label htmlFor="city">City</Label><Input id="city" name="city" value={formData.city} onChange={handleChange} required /></div>
                  <div><Label htmlFor="country">Country</Label><Input id="country" name="country" value={formData.country} onChange={handleChange} required /></div>
                  <div>
                    <Label>{t('common.currency')}</Label>
                    <Select value={formData.currency || currencyCtx.currency} onValueChange={(v) => { setFormData(prev => ({ ...prev, currency: v as CurrencyCode })); currencyCtx.setCurrency(v as CurrencyCode); }}>
                      <SelectTrigger><SelectValue placeholder={t('common.currency')} /></SelectTrigger>
                      <SelectContent>
                        <SelectItem value="TND">TND</SelectItem>
                        <SelectItem value="EUR">EUR</SelectItem>
                        <SelectItem value="USD">USD</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </div>
                <div><Label htmlFor="notes">Notes</Label><Textarea id="notes" name="notes" rows={4} value={formData.notes} onChange={handleChange} placeholder="Delivery instructions, tax details, or questions" /></div>
                
                <div>
                  <Label>{t('checkout.payment')}</Label>
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-3 mt-2">
                    <Button type="button" variant={formData.paymentMethod === 'bank-transfer' ? 'default' : 'outline'} onClick={() => setFormData(prev => ({ ...prev, paymentMethod: 'bank-transfer' }))} className="h-12">
                      {t('checkout.bank_transfer')}
                    </Button>
                    <Button type="button" variant={formData.paymentMethod === 'card' ? 'default' : 'outline'} onClick={() => setFormData(prev => ({ ...prev, paymentMethod: 'card' }))} className="h-12">
                      {t('checkout.card')}
                    </Button>
                    <Button type="button" variant={formData.paymentMethod === 'cash' ? 'default' : 'outline'} onClick={() => setFormData(prev => ({ ...prev, paymentMethod: 'cash' }))} className="h-12">
                      {t('checkout.cash_on_delivery')}
                    </Button>
                  </div>
                </div>

                {/* Card Payment Form */}
                {formData.paymentMethod === 'card' && (
                  <div className="border rounded-lg p-4 bg-gray-50">
                    <h3 className="text-lg font-medium mb-4">{t('checkout.card')} Details</h3>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div className="md:col-span-2">
                        <Label htmlFor="cardNumber">{t('checkout.card_number')}</Label>
                        <Input 
                          id="cardNumber" 
                          name="cardNumber" 
                          value={formData.cardNumber} 
                          onChange={handleChange} 
                          placeholder="1234 5678 9012 3456"
                          required 
                        />
                      </div>
                      <div>
                        <Label htmlFor="expiryDate">{t('checkout.expiry_date')}</Label>
                        <Input 
                          id="expiryDate" 
                          name="expiryDate" 
                          value={formData.expiryDate} 
                          onChange={handleChange} 
                          placeholder="MM/YY"
                          required 
                        />
                      </div>
                      <div>
                        <Label htmlFor="cvv">CVV</Label>
                        <Input 
                          id="cvv" 
                          name="cvv" 
                          value={formData.cvv} 
                          onChange={handleChange} 
                          placeholder="123"
                          required 
                        />
                      </div>
                      <div className="md:col-span-2">
                        <Label htmlFor="cardholderName">{t('checkout.cardholder_name')}</Label>
                        <Input 
                          id="cardholderName" 
                          name="cardholderName" 
                          value={formData.cardholderName} 
                          onChange={handleChange} 
                          placeholder="John Doe"
                          required 
                        />
                      </div>
                    </div>
                  </div>
                )}

                <Button type="submit" className="w-full bg-[#2ECC71] hover:bg-[#27AE60] h-12 text-lg">
                  {t('checkout.place_order')}
                </Button>
              </form>
            </CardContent>
          </Card>
          <Card>
            <CardHeader><CardTitle>{t('checkout.order_summary')}</CardTitle><CardDescription>{cart.items.length} item(s)</CardDescription></CardHeader>
            <CardContent>
              <div className="space-y-4">
                {cart.items.map((item) => (
                  <div key={item.bot.id} className="flex items-center justify-between">
                    <div className="flex-1"><p className="text-sm">{item.bot.name}</p><p className="text-xs text-gray-600">Qty: {item.quantity}</p></div>
                    <div className="text-sm">{currencyCtx.formatPrice(item.bot.price * item.quantity)}</div>
                  </div>
                ))}
                <div className="border-t pt-4 space-y-2">
                  <div className="flex justify-between text-sm"><span>{t('common.subtotal')}</span><span>{currencyCtx.formatPrice(cart.total)}</span></div>
                  <div className="flex justify-between text-sm"><span>Estimated VAT</span><span>{currencyCtx.formatPrice(cart.total * 0.19)}</span></div>
                  <div className="flex justify-between font-medium"><span>{t('common.total')}</span><span>{currencyCtx.formatPrice(cart.total * 1.19)}</span></div>
                </div>
              </div>
            </CardContent>
          </Card>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}


