import React, { useEffect, useRef, useState } from 'react';
import { Avatar, AvatarFallback, AvatarImage } from "../components/ui/avatar";
import { ImageWithFallback } from "../components/figma/ImageWithFallback";
import { useLanguage } from '../context/contexts';

export function AboutPage() {
  const { t } = useLanguage();
  const [visibleItems, setVisibleItems] = useState<number[]>([]);
  const timelineRef = useRef<HTMLDivElement>(null);

  const timelineData = [
    {
      year: '2022',
      title: 'Company Founded',
      description: 'Started with a vision to democratize marine robotics access for Tunisian businesses and research institutions.',
      details: 'Founded by a team of marine engineers and robotics experts who recognized the need for accessible underwater technology in Tunisia. Initial focus on ROV development for port inspection and fisheries research.',
      color: 'bg-[#3498DB]'
    },
    {
      year: '2023',
      title: 'Platform Launch',
      launched: 'Launched Sea Robots TN with 15+ specialized marine robots for various applications.',
      details: 'Successfully deployed our first commercial ROVs for port authorities in Sfax and Bizerte. Established partnerships with local universities and research institutes. Developed custom training programs for marine robotics operation.',
      color: 'bg-[#2ECC71]'
    },
    {
      year: '2024',
      title: 'Rapid Growth',
      description: 'Expanded operations across North Africa with 50+ active deployments and 200+ trained operators.',
      details: 'Launched our flagship USV (Unmanned Surface Vehicle) for coastal monitoring. Secured major contracts with environmental agencies for marine pollution detection. Established regional service centers in Morocco and Algeria.',
      color: 'bg-[#3498DB]'
    },
    {
      year: '2025',
      title: 'Future Vision',
      description: 'Planned expansion into autonomous underwater vehicles (AUVs) and AI-powered marine data analytics.',
      details: 'Developing next-generation AUVs for deep-sea exploration and mapping. Investing in AI algorithms for real-time marine data analysis. Planning to establish a regional marine robotics research center in Tunisia.',
      color: 'bg-[#E74C3C]'
    }
  ];

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const index = parseInt(entry.target.getAttribute('data-index') || '0');
            setVisibleItems(prev => [...prev, index]);
          }
        });
      },
      { threshold: 0.3 }
    );

    const timelineItems = timelineRef.current?.querySelectorAll('[data-index]');
    timelineItems?.forEach(item => observer.observe(item));

    return () => observer.disconnect();
  }, []);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div className="text-center mb-12">
        <h1 className="text-4xl text-[#2C3E50] mb-6">{t('about.title')}</h1>
        <p className="text-xl text-gray-600 max-w-3xl mx-auto">
          We help Tunisian organizations acquire and deploy sea robotics: underwater ROVs and surface USVs for inspection, research, fisheries, and environmental protection.
        </p>
      </div>
      <section className="mb-16">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-center">
          <div>
            <h2 className="text-3xl text-[#2C3E50] mb-4">{t('about.mission')}</h2>
            <p className="text-gray-600 mb-4">{t('about.mission_desc')}</p>
            <p className="text-gray-600">{t('about.mission_belief')}</p>
          </div>
          <div>
            <ImageWithFallback src="https://images.unsplash.com/photo-1601509876296-aba16d4c10a4?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxidXNpbmVzcyUyMHRlYW0lMjBjb2xsYWJvcmF0aW9ufGVufDF8fHx8MTc1OTE0NjgyNHww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral" alt="Team collaboration" className="w-full h-64 object-cover rounded-lg" />
          </div>
        </div>
      </section>
      <section className="mb-16">
        <h2 className="text-3xl text-center text-[#2C3E50] mb-12">Meet Our Team</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="text-center">
            <Avatar className="w-24 h-24 mx-auto mb-4"><AvatarImage src="/placeholder-avatar.jpg" /><AvatarFallback>JS</AvatarFallback></Avatar>
            <h3 className="text-xl text-[#2C3E50] mb-2">Jane Smith</h3>
            <p className="text-gray-600 mb-2">{t('about.team_ceo')}</p>
            <p className="text-sm text-gray-500">{t('about.team_ceo_desc')}</p>
          </div>
          <div className="text-center">
            <Avatar className="w-24 h-24 mx-auto mb-4"><AvatarImage src="/placeholder-avatar.jpg" /><AvatarFallback>MJ</AvatarFallback></Avatar>
            <h3 className="text-xl text-[#2C3E50] mb-2">Mike Johnson</h3>
            <p className="text-gray-600 mb-2">{t('about.team_cto')}</p>
            <p className="text-sm text-gray-500">{t('about.team_cto_desc')}</p>
          </div>
          <div className="text-center">
            <Avatar className="w-24 h-24 mx-auto mb-4"><AvatarImage src="/placeholder-avatar.jpg" /><AvatarFallback>SC</AvatarFallback></Avatar>
            <h3 className="text-xl text-[#2C3E50] mb-2">Sarah Chen</h3>
            <p className="text-gray-600 mb-2">{t('about.team_product')}</p>
            <p className="text-sm text-gray-500">{t('about.team_product_desc')}</p>
          </div>
        </div>
      </section>
      <section ref={timelineRef}>
        <h2 className="text-3xl text-center text-[#2C3E50] mb-12">{t('about.journey')}</h2>
        <div className="relative max-w-4xl mx-auto">
          {/* Timeline line */}
          <div className="absolute left-8 w-1 bg-gray-300 h-full"></div>
          
          {timelineData.map((item, index) => (
            <div
              key={index}
              data-index={index}
              className={`relative mb-16 transition-all duration-1000 ${
                visibleItems.includes(index) 
                  ? 'opacity-100 translate-y-0' 
                  : 'opacity-0 translate-y-8'
              }`}
            >
              <div className="flex items-start">
                {/* Timeline dot and year */}
                <div className="flex-shrink-0 w-16 flex justify-center">
                  <div className="relative">
                    <div className={`w-20 h-20 ${item.color} rounded-full flex items-center justify-center text-white font-bold text-lg shadow-lg z-10 relative`}>
                      {item.year}
                    </div>
                    {/* Connecting line to next item */}
                    {index < timelineData.length - 1 && (
                      <div className="absolute top-20 left-1/2 transform -translate-x-1/2 w-1 bg-gray-300 h-16"></div>
                    )}
                  </div>
                </div>
                
                {/* Content */}
                <div className="ml-8 flex-1">
                  <div className="bg-white p-6 rounded-lg shadow-lg border">
                    <h3 className="text-xl font-bold text-[#2C3E50] mb-2">{item.title}</h3>
                    <p className="text-gray-600 mb-3">{item.description}</p>
                    <p className="text-sm text-gray-500">{item.details}</p>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}


