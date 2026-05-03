import { useTranslation } from 'react-i18next';
import { SectionHeader } from '@/components/ui/SectionHeader';
import { Button } from '@/components/ui/Button';
import { Megaphone, Calendar, ArrowRight } from 'lucide-react';

export const PromotionsPage = () => {
  const { t } = useTranslation();

  const pastPromos = [
    { title: 'Ramazon aksiyasi', date: 'Mart 2024', image: 'bg-red-900/40' },
    { title: 'Yangi yil sovg\'alari', date: 'Dekabr 2023', image: 'bg-green-900/40' }
  ];

  return (
    <div className="pt-32 pb-24 bg-brand-gray min-h-screen">
      <div className="max-w-6xl mx-auto px-6">
        <SectionHeader
          tag="Aksiyalar"
          title="Hozirda faol aksiyalar yo'q"
          description="Lekin tushkunlikka tushmang! Biz tez orada juda katta va mazali aksiyalarni e'lon qilamiz."
        />

        <div className="bg-white rounded-[4rem] p-12 md:p-24 text-center border-4 border-dashed border-primary/20 flex flex-col items-center mb-24">
           <div className="w-32 h-32 bg-primary/5 rounded-[3rem] flex items-center justify-center mb-10 text-primary">
              <Megaphone size={60} />
           </div>
           <h3 className="text-4xl font-heading font-black uppercase text-tight mb-4">Tez kunda yangi aksiyalar bo'ladi!</h3>
           <p className="text-xl text-brand-black/40 font-medium mb-12 max-w-md">
              Aksiyalarimizdan birinchilardan bo'lib xabardor bo'lishni xohlaysizmi?
           </p>
           
           <div className="flex flex-col sm:flex-row gap-4 w-full max-w-lg">
              <input 
                type="text" 
                placeholder="+998 __ ___ __ __" 
                className="flex-1 px-8 py-4 bg-brand-gray rounded-2xl outline-none border border-transparent focus:border-primary/20 transition-all font-bold"
              />
              <Button size="lg" className="px-10">Xabar berish</Button>
           </div>
        </div>

        {/* Past Promos */}
        <div>
           <h4 className="text-sm font-black uppercase tracking-[0.3em] text-brand-black/30 mb-10">O'tgan aksiyalar</h4>
           <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {pastPromos.map((promo, i) => (
                <div key={i} className="group bg-white rounded-3xl p-4 flex gap-6 items-center opacity-40 hover:opacity-100 transition-opacity grayscale grayscale-0">
                   <div className={`w-24 h-24 rounded-2xl shrink-0 ${promo.image} flex items-center justify-center font-black text-white/20 text-4xl`}>
                      S
                   </div>
                   <div>
                      <span className="flex items-center gap-2 text-primary font-bold uppercase text-[10px] tracking-widest mb-1">
                        <Calendar size={12} />
                        {promo.date}
                      </span>
                      <h5 className="text-xl font-black uppercase tracking-tight text-brand-black">{promo.title}</h5>
                      <span className="mt-2 inline-block px-3 py-1 bg-brand-gray rounded-full text-[10px] font-black uppercase tracking-widest">Tugagan</span>
                   </div>
                </div>
              ))}
           </div>
        </div>
      </div>
    </div>
  );
};
