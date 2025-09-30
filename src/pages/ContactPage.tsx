import React, { useState } from 'react';
import { Button } from "../components/ui/button";
import { Input } from "../components/ui/input";
import { Label } from "../components/ui/label";
import { Textarea } from "../components/ui/textarea";
import { ChevronDown, ChevronUp } from 'lucide-react';
import { toast } from 'sonner';
import { useLanguage } from '../context/contexts';

export function ContactPage() {
  const { t } = useLanguage();
  const [formData, setFormData] = useState({ name: '', email: '', subject: '', message: '' });
  const [openFAQ, setOpenFAQ] = useState<number | null>(null);
  
  const faqData = [
    {
      question: 'How do I deploy a sea robot?',
      answer: 'We provide commissioning, training (AR/FR), and integration with existing port or research systems. Our team will guide you through the entire deployment process, from initial setup to operator training.'
    },
    {
      question: 'What payment methods do you accept?',
      answer: 'Bank transfer in TND/EUR/USD. Local invoices and pro-forma available. We also accept cash on delivery for local orders and can arrange financing options for larger purchases.'
    },
    {
      question: 'Do you offer refunds?',
      answer: 'Hardware returns per contract; warranty and service plans available. We provide comprehensive warranty coverage and maintenance services to ensure your investment is protected.'
    },
    {
      question: 'What training do you provide?',
      answer: 'We offer comprehensive training programs including basic operation, maintenance procedures, and advanced troubleshooting. Training is available in Arabic, French, and English with certified instructors.'
    },
    {
      question: 'How long is the warranty?',
      answer: 'Standard warranty is 2 years for hardware and 1 year for software. Extended warranty options are available. We also provide 24/7 technical support and maintenance services.'
    },
    {
      question: 'Can you customize robots for specific needs?',
      answer: 'Yes, we offer custom modifications and specialized configurations for specific applications. Our engineering team can adapt existing models or develop custom solutions for unique requirements.'
    }
  ];

  const handleSubmit = (e: React.FormEvent) => { e.preventDefault(); toast.success('Message sent successfully! We\'ll get back to you soon.'); setFormData({ name: '', email: '', subject: '', message: '' }); };
  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => { setFormData({ ...formData, [e.target.name]: e.target.value }); };
  const toggleFAQ = (index: number) => { setOpenFAQ(openFAQ === index ? null : index); };
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div className="text-center mb-12">
        <h1 className="text-4xl text-[#2C3E50] mb-6">Contact Us</h1>
        <p className="text-xl text-gray-600">Buying sea robots in Tunisia? We provide quotes in TND/EUR/USD and local support.</p>
      </div>
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
        <div>
          <h2 className="text-2xl text-[#2C3E50] mb-6">{t('contact.send_message')}</h2>
          <form onSubmit={handleSubmit} className="space-y-6">
            <div><Label htmlFor="name">{t('contact.full_name')}</Label><Input id="name" name="name" type="text" value={formData.name} onChange={handleChange} required /></div>
            <div><Label htmlFor="email">{t('contact.email')}</Label><Input id="email" name="email" type="email" value={formData.email} onChange={handleChange} required /></div>
            <div><Label htmlFor="subject">{t('contact.subject')}</Label><Input id="subject" name="subject" type="text" value={formData.subject} onChange={handleChange} required /></div>
            <div><Label htmlFor="message">{t('contact.message')}</Label><Textarea id="message" name="message" rows={5} value={formData.message} onChange={handleChange} required /></div>
            <Button type="submit" className="w-full bg-[#3498DB] hover:bg-[#2980B9]">{t('contact.send')}</Button>
          </form>
        </div>
        <div>
          <h2 className="text-2xl text-[#2C3E50] mb-6">{t('contact.get_in_touch')}</h2>
          <div className="space-y-6">
            <div>
              <h3 className="text-lg mb-2">{t('contact.company_info')}</h3>
              <div className="space-y-2 text-gray-600">
                <p>📍 Tunis, Tunisia</p>
                <p>📞 +216 21 000 000</p>
                <p>✉️ hello@searobots.tn</p>
              </div>
            </div>
            <div>
              <h3 className="text-lg mb-2">{t('contact.business_hours')}</h3>
              <div className="space-y-1 text-gray-600">
                <p>{t('contact.monday_friday')}</p>
                <p>{t('contact.saturday')}</p>
                <p>{t('contact.sunday')}</p>
              </div>
            </div>
            <div>
              <h3 className="text-lg mb-4">{t('contact.faq')}</h3>
              <div className="space-y-3">
                {faqData.map((faq, index) => (
                  <div key={index} className="border border-gray-200 rounded-lg bg-gray-50 overflow-hidden">
                    <button
                      onClick={() => toggleFAQ(index)}
                      className="w-full px-4 py-3 text-left flex items-center justify-between hover:bg-gray-100 transition-colors"
                    >
                      <h4 className="text-md font-medium text-[#2C3E50]">{faq.question}</h4>
                      {openFAQ === index ? (
                        <ChevronUp className="h-5 w-5 text-gray-500" />
                      ) : (
                        <ChevronDown className="h-5 w-5 text-gray-500" />
                      )}
                    </button>
                    {openFAQ === index && (
                      <div className="px-4 pb-3">
                        <p className="text-sm text-gray-600 leading-relaxed">{faq.answer}</p>
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}


