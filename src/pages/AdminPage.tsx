import React, { useState } from 'react';
import { Button } from "../components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "../components/ui/card";
import { Input } from "../components/ui/input";
import { Label } from "../components/ui/label";
import { Textarea } from "../components/ui/textarea";
import { ImageWithFallback } from "../components/figma/ImageWithFallback";
import { BotType } from "../types";
import { Star } from 'lucide-react';
import { toast } from 'sonner';
import { useLanguage } from '../context/contexts';

export function AdminPage({ bots, setBots }: { bots: BotType[]; setBots: (bots: BotType[]) => void }) {
  const { t } = useLanguage();
  const [isAddingBot, setIsAddingBot] = useState(false);
  const [editingBot, setEditingBot] = useState<BotType | null>(null);
  const [formData, setFormData] = useState({ name: '', description: '', fullDescription: '', price: '', category: '', imageUrl: '', features: '' });
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const botData = {
      id: editingBot ? editingBot.id : Date.now().toString(),
      name: formData.name,
      description: formData.description,
      fullDescription: formData.fullDescription,
      price: parseFloat(formData.price),
      category: formData.category,
      imageUrl: formData.imageUrl || 'https://images.unsplash.com/photo-1756967385885-0f20d517f72f?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxyb2JvdCUyMGFpJTIwdGVjaG5vbG9neXxlbnwxfHx8fDE3NTkxNjM5ODB8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
      rating: editingBot ? editingBot.rating : 4.5,
      reviews: editingBot ? editingBot.reviews : 0,
      features: formData.features.split(',').map(f => f.trim()),
      createdBy: 'admin'
    } as BotType;
    if (editingBot) { setBots(bots.map(bot => bot.id === editingBot.id ? botData : bot)); toast.success('Bot updated successfully!'); }
    else { setBots([...bots, botData]); toast.success('Bot added successfully!'); }
    setFormData({ name: '', description: '', fullDescription: '', price: '', category: '', imageUrl: '', features: '' }); setIsAddingBot(false); setEditingBot(null);
  };
  const handleEdit = (bot: BotType) => { setEditingBot(bot); setFormData({ name: bot.name, description: bot.description, fullDescription: bot.fullDescription, price: bot.price.toString(), category: bot.category, imageUrl: bot.imageUrl, features: bot.features.join(', ') }); setIsAddingBot(true); };
  const handleDelete = (botId: string) => { setBots(bots.filter(bot => bot.id !== botId)); toast.success('Bot deleted successfully!'); };
  const categories = Array.from(new Set(bots.map(bot => bot.category)));
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div className="flex justify-between items-center mb-8"><h1 className="text-3xl text-[#2C3E50]">{t('admin.title')}</h1><Button onClick={() => setIsAddingBot(true)} className="bg-[#2ECC71] hover:bg-[#27AE60]">{t('admin.add_new_bot')}</Button></div>
      {isAddingBot && (
        <Card className="mb-8"><CardHeader><CardTitle>{editingBot ? t('admin.edit') + ' ' + t('admin.bot_name') : t('admin.add_new_bot')}</CardTitle></CardHeader><CardContent>
          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div><Label htmlFor="name">{t('admin.bot_name')}</Label><Input id="name" value={formData.name} onChange={(e) => setFormData({...formData, name: e.target.value})} required /></div>
              <div><Label htmlFor="price">{t('admin.price')}</Label><Input id="price" type="number" value={formData.price} onChange={(e) => setFormData({...formData, price: e.target.value})} required /></div>
            </div>
            <div><Label htmlFor="category">{t('admin.category')}</Label><Input id="category" value={formData.category} onChange={(e) => setFormData({...formData, category: e.target.value})} required /></div>
            <div><Label htmlFor="description">{t('admin.short_description')}</Label><Textarea id="description" value={formData.description} onChange={(e) => setFormData({...formData, description: e.target.value})} required /></div>
            <div><Label htmlFor="fullDescription">{t('admin.full_description')}</Label><Textarea id="fullDescription" rows={4} value={formData.fullDescription} onChange={(e) => setFormData({...formData, fullDescription: e.target.value})} required /></div>
            <div><Label htmlFor="features">{t('admin.features')}</Label><Input id="features" value={formData.features} onChange={(e) => setFormData({...formData, features: e.target.value})} placeholder="Feature 1, Feature 2, Feature 3" required /></div>
            <div><Label htmlFor="imageUrl">{t('admin.image_url')}</Label><Input id="imageUrl" type="url" value={formData.imageUrl} onChange={(e) => setFormData({...formData, imageUrl: e.target.value})} /></div>
            <div className="flex space-x-4"><Button type="submit" className="bg-[#3498DB] hover:bg-[#2980B9]">{editingBot ? t('admin.update_bot') : t('admin.add_bot')}</Button><Button type="button" variant="outline" onClick={() => { setIsAddingBot(false); setEditingBot(null); setFormData({ name: '', description: '', fullDescription: '', price: '', category: '', imageUrl: '', features: '' }); }}>{t('admin.cancel')}</Button></div>
          </form>
        </CardContent></Card>
      )}
      <Card><CardHeader><CardTitle>{t('admin.manage_bots')} ({bots.length} total)</CardTitle></CardHeader><CardContent>
        <div className="space-y-4">
          {bots.map((bot) => (
            <div key={bot.id} className="flex items-center justify-between p-4 border rounded">
              <div className="flex items-center space-x-4">
                <ImageWithFallback src={bot.imageUrl} alt={bot.name} className="w-16 h-16 object-cover rounded" />
                <div>
                  <h4>{bot.name}</h4>
                  <p className="text-sm text-gray-600">{bot.category} • ${bot.price}</p>
                  <div className="flex items-center space-x-1"><Star className="h-4 w-4 fill-yellow-400 text-yellow-400" /><span className="text-sm">{bot.rating} ({bot.reviews} reviews)</span></div>
                </div>
              </div>
              <div className="flex space-x-2">
                <Button onClick={() => handleEdit(bot)} variant="outline" size="sm">{t('admin.edit')}</Button>
                <Button onClick={() => handleDelete(bot.id)} variant="outline" size="sm" className="text-red-600 border-red-600 hover:bg-red-50">{t('admin.delete')}</Button>
              </div>
            </div>
          ))}
        </div>
      </CardContent></Card>
    </div>
  );
}


