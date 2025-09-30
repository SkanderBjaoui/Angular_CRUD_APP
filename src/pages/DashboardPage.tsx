import React, { useContext, useState } from 'react';
import { Button } from "../components/ui/button";
import { Badge } from "../components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "../components/ui/card";
import { Label } from "../components/ui/label";
import { Input } from "../components/ui/input";
import { AuthContext, CartContext, CurrencyContext, useLanguage } from '../context/contexts';
import { toast } from 'sonner';

export function DashboardPage() {
  const auth = useContext(AuthContext);
  const cart = useContext(CartContext);
  const currencyCtx = useContext(CurrencyContext);
  const { t } = useLanguage();
  const [isEditingProfile, setIsEditingProfile] = useState(false);
  const [editForm, setEditForm] = useState({
    name: auth?.user?.name || '',
    email: auth?.user?.email || ''
  });

  if (!auth || !cart || !currencyCtx) return null;

  const handleEditProfile = () => {
    setIsEditingProfile(true);
    setEditForm({
      name: auth.user?.name || '',
      email: auth.user?.email || ''
    });
  };

  const handleSaveProfile = () => {
    if (!editForm.name.trim() || !editForm.email.trim()) {
      toast.error('Please fill in all fields');
      return;
    }
    
    // Update user data (temporary - will be replaced with database integration)
    if (auth.user) {
      auth.user.name = editForm.name;
      auth.user.email = editForm.email;
    }
    
    toast.success('Profile updated successfully!');
    setIsEditingProfile(false);
  };

  const handleCancelEdit = () => {
    setIsEditingProfile(false);
    setEditForm({
      name: auth.user?.name || '',
      email: auth.user?.email || ''
    });
  };
  const purchaseHistory = [
    { id: '1', botName: 'CustomerCare Pro', price: 299, date: '2024-01-15', status: 'Active' },
    { id: '2', botName: 'DataMiner Elite', price: 599, date: '2024-01-10', status: 'Active' },
  ];
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <h1 className="text-3xl text-[#2C3E50] mb-8">{t('dashboard.title')}</h1>
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <Card>
          <CardHeader>
            <div className="flex justify-between items-center">
              <CardTitle>{t('dashboard.profile')}</CardTitle>
              {!isEditingProfile && (
                <Button onClick={handleEditProfile} variant="outline" size="sm">
                  {t('dashboard.edit_profile')}
                </Button>
              )}
            </div>
          </CardHeader>
          <CardContent>
            {isEditingProfile ? (
              <div className="space-y-4">
                <div>
                  <Label htmlFor="editName">Name</Label>
                  <Input
                    id="editName"
                    value={editForm.name}
                    onChange={(e) => setEditForm({...editForm, name: e.target.value})}
                    required
                  />
                </div>
                <div>
                  <Label htmlFor="editEmail">Email</Label>
                  <Input
                    id="editEmail"
                    type="email"
                    value={editForm.email}
                    onChange={(e) => setEditForm({...editForm, email: e.target.value})}
                    required
                  />
                </div>
                <div className="flex space-x-2">
                  <Button onClick={handleSaveProfile} size="sm" className="bg-[#2ECC71] hover:bg-[#27AE60]">
                    {t('dashboard.save_changes')}
                  </Button>
                  <Button onClick={handleCancelEdit} variant="outline" size="sm">
                    {t('dashboard.cancel')}
                  </Button>
                </div>
              </div>
            ) : (
              <div className="space-y-4">
                <div><Label>Name</Label><p className="text-gray-600">{auth.user?.name}</p></div>
                <div><Label>Email</Label><p className="text-gray-600">{auth.user?.email}</p></div>
                <div><Label>Account Type</Label><Badge variant={auth.user?.role === 'admin' ? 'default' : 'secondary'}>{auth.user?.role}</Badge></div>
              </div>
            )}
          </CardContent>
        </Card>
        <Card>
          <CardHeader><CardTitle>{t('dashboard.stats')}</CardTitle></CardHeader>
          <CardContent>
            <div className="space-y-4">
              <div className="flex justify-between"><span>{t('dashboard.total_purchases')}</span><span>{purchaseHistory.length}</span></div>
              <div className="flex justify-between"><span>{t('dashboard.total_spent')}</span><span>{currencyCtx.formatPrice(purchaseHistory.reduce((sum, item) => sum + item.price, 0))}</span></div>
              <div className="flex justify-between"><span>{t('dashboard.active_bots')}</span><span>{purchaseHistory.filter(item => item.status === 'Active').length}</span></div>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardHeader><CardTitle>{t('dashboard.cart')}</CardTitle></CardHeader>
          <CardContent>
            {cart.items.length > 0 ? (
              <div className="space-y-4">
                <div className="flex justify-between"><span>{t('dashboard.items_in_cart')}</span><span>{cart.items.length}</span></div>
                <div className="flex justify-between"><span>{t('dashboard.total_value')}</span><span>{currencyCtx.formatPrice(cart.total)}</span></div>
                <Button className="w-full bg-[#2ECC71] hover:bg-[#27AE60]" onClick={() => { const setPage = (window as any).__setCurrentPage as (p: string) => void; if (setPage) setPage('checkout'); }}>{t('common.checkout')}</Button>
              </div>
            ) : (<p className="text-gray-600">{t('common.cart_empty')}</p>)}
          </CardContent>
        </Card>
      </div>
      <Card className="mt-8">
        <CardHeader><CardTitle>{t('dashboard.purchase_history')}</CardTitle></CardHeader>
        <CardContent>
          {purchaseHistory.length > 0 ? (
            <div className="space-y-4">
              {purchaseHistory.map((purchase) => (
                <div key={purchase.id} className="flex justify-between items-center p-4 border rounded">
                  <div><h4>{purchase.botName}</h4><p className="text-sm text-gray-600">{t('dashboard.purchased_on')} {purchase.date}</p></div>
                  <div className="text-right"><p>{currencyCtx.formatPrice(purchase.price)}</p><Badge variant={purchase.status === 'Active' ? 'default' : 'secondary'}>{purchase.status}</Badge></div>
                </div>
              ))}
            </div>
          ) : (<p className="text-gray-600">{t('dashboard.no_purchases')}</p>)}
        </CardContent>
      </Card>
    </div>
  );
}


