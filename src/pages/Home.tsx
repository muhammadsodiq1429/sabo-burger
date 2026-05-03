import { useTranslation } from 'react-i18next';
import { Hero } from '@/components/sections/Hero';
import { MenuPreview } from '@/components/sections/MenuPreview';
import { SectionHeader } from '@/components/ui/SectionHeader';
import { reviews } from '@/data/reviews';
import { branches } from '@/data/branches';
import { Star, MapPin, Phone, Clock, Instagram, Send } from 'lucide-react';
import { Button } from '@/components/ui/Button';
import { Badge } from '@/components/ui/Badge';

export const Home = () => {
  const { t, i18n } = useTranslation();

  return (
    <>
      <Hero />
      
      {/* Stats Bar */}
      <div className="bg-brand-black py-10 border-y border-white/5 relative z-10">
        <div className="max-w-6xl mx-auto px-6 flex flex-col md:flex-row items-center justify-between gap-12">
          <div className="flex flex-wrap items-center justify-center md:justify-start gap-12">
            <div className="flex items-center gap-4">
              <span className="text-accent text-3xl font-black font-heading tracking-tighter transition-transform hover:scale-110">02</span>
              <span className="text-[10px] uppercase font-black tracking-[0.2em] text-white/40 leading-tight">Filiallar<br />soni</span>
            </div>
            <div className="hidden md:block w-px h-10 bg-white/10" />
            <div className="flex items-center gap-4">
              <span className="text-accent text-3xl font-black font-heading tracking-tighter transition-transform hover:scale-110">2015</span>
              <span className="text-[10px] uppercase font-black tracking-[0.2em] text-white/40 leading-tight whitespace-nowrap">{t('hero.since')}</span>
            </div>
            <div className="hidden md:block w-px h-10 bg-white/10" />
            <div className="flex items-center gap-4">
              <span className="text-accent text-3xl font-black font-heading tracking-tighter transition-transform hover:scale-110">09:00</span>
              <span className="text-[10px] uppercase font-black tracking-[0.2em] text-white/40 leading-tight">Ish boshlash<br />vaqti</span>
            </div>
          </div>
          
          <div className="flex items-center gap-6 opacity-40 hover:opacity-100 transition-opacity">
             <div className="flex gap-4">
                <a href="#" className="w-10 h-10 rounded-full bg-white/5 border border-white/10 flex items-center justify-center hover:bg-primary transition-colors">
                   <Instagram size={18} className="text-white" />
                </a>
                <a href="#" className="w-10 h-10 rounded-full bg-white/5 border border-white/10 flex items-center justify-center hover:bg-primary transition-colors">
                   <Send size={18} className="text-white" />
                </a>
             </div>
             <p className="hidden lg:block text-[11px] font-black text-white/20 uppercase tracking-[0.2em]">
               © 2024 Sabo Burger. Namangan
             </p>
          </div>
        </div>
      </div>

      <MenuPreview />

      {/* Promotions Banner */}
      <section className="py-24 bg-brand-gray overflow-hidden">
        <div className="max-w-6xl mx-auto px-6">
           <div className="relative bg-primary rounded-[3rem] p-12 md:p-20 overflow-hidden group">
              {/* Pattern */}
              <div className="absolute inset-0 opacity-10 pointer-events-none">
                <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-white via-transparent to-transparent scale-150" />
                <div className="grid grid-cols-6 gap-4 h-full">
                  {[...Array(6)].map((_, i) => <div key={i} className="h-full border-r border-white/20 transform -skew-x-12" />)}
                </div>
              </div>

              <div className="relative z-10 text-center flex flex-col items-center">
                <Badge variant="success" className="bg-white text-accent mb-8 shadow-lg scale-125 px-6 py-2">Yaqinda</Badge>
                <h2 className="text-5xl md:text-7xl font-heading font-black text-white uppercase text-tight mb-6 leading-none">
                  Yangi aksiyalar <br /> tez kunda!
                </h2>
                <p className="text-xl text-white/70 max-w-lg mb-12">
                  Biz doim sizni xursand qilishga tayyormiz. Keyingi haftadan yangi katta aksiyamizni kutib qoling.
                </p>
                <Button size="lg" variant="secondary" className="bg-white text-primary border-none hover:bg-white/90">
                  Xabardor bo'lish
                </Button>
              </div>

              {/* Decorative item */}
              <div className="absolute -bottom-10 -right-10 w-48 h-48 bg-accent rounded-full opacity-20 blur-3xl group-hover:scale-150 transition-transform duration-1000" />
           </div>
        </div>
      </section>

      {/* Locations */}
      <section className="py-24 bg-white">
        <div className="max-w-6xl mx-auto px-6">
          <SectionHeader
            tag={t('home.locations_tag')}
            title={t('home.locations_title')}
            align="center"
          />
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {branches.map(branch => (
              <div key={branch.id} className="bg-brand-gray rounded-[2.5rem] p-8 md:p-12 border border-transparent hover:border-primary/10 transition-all group">
                <div className="mb-8 flex justify-between items-start">
                  <div>
                    <h3 className="text-3xl font-heading font-black uppercase text-tight mb-2 group-hover:text-primary transition-colors">
                      {branch.name[i18n.language] || branch.name.uz}
                    </h3>
                    <div className="flex items-center gap-2 text-brand-black/40 font-bold uppercase text-[10px] tracking-widest">
                       <Clock size={12} className="text-primary" />
                       {branch.hours[i18n.language] || branch.hours.uz}
                    </div>
                  </div>
                  <div className="w-14 h-14 bg-white rounded-2xl flex items-center justify-center shadow-sm">
                    <MapPin size={24} className="text-primary" />
                  </div>
                </div>
                
                <p className="text-brand-black/60 font-medium mb-10 leading-relaxed">
                  {branch.address[i18n.language] || branch.address.uz}
                </p>

                <div className="flex flex-col sm:flex-row gap-4">
                  <a href={branch.map_url} target="_blank" rel="noreferrer" className="flex-1">
                    <Button variant="primary" className="w-full">Yo'l olish</Button>
                  </a>
                  <a href={`tel:${branch.phone}`} className="flex-1">
                    <Button variant="outline" className="w-full">
                       <Phone size={18} className="mr-2" />
                       Aloqa
                    </Button>
                  </a>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Reviews */}
      <section className="py-24 bg-brand-black overflow-hidden relative">
        <div className="absolute top-0 right-0 w-64 h-64 bg-primary/20 rounded-full blur-[120px]" />
        <div className="absolute bottom-0 left-0 w-64 h-64 bg-accent/10 rounded-full blur-[120px]" />
        
        <div className="max-w-6xl mx-auto px-6 relative z-10">
          <SectionHeader
            tag={t('home.reviews_tag')}
            title={t('home.reviews_title')}
            className="text-white mb-20"
          />
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 overflow-x-auto pb-8 snap-x">
            {reviews.map(review => (
              <div key={review.id} className="bg-white/5 backdrop-blur-md border border-white/10 p-10 rounded-[2rem] snap-center min-w-[300px]">
                <div className="flex gap-1 mb-6">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} size={16} className={i < review.rating ? "text-yellow-400 fill-yellow-400" : "text-white/20"} />
                  ))}
                </div>
                <p className="text-white/70 italic mb-8 leading-relaxed font-medium">
                  "{review.text}"
                </p>
                <div className="flex items-center gap-4 border-t border-white/10 pt-6">
                   <div className="w-12 h-12 bg-primary/20 rounded-full flex items-center justify-center font-black text-primary">
                      {review.name[0]}
                   </div>
                   <div>
                      <h4 className="text-sm font-bold uppercase tracking-widest text-white">{review.name}</h4>
                      <span className="text-[10px] text-white/30 uppercase font-black">{review.date}</span>
                   </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Instagram */}
      <section className="py-24 bg-white">
         <div className="max-w-6xl mx-auto px-6">
            <div className="flex flex-col items-center text-center mb-16">
               <div className="w-20 h-20 bg-primary/5 rounded-[2rem] flex items-center justify-center mb-8">
                  <Instagram size={40} className="text-primary" />
               </div>
               <h2 className="text-5xl font-heading font-black uppercase text-tight mb-4 tracking-tighter">
                  {t('home.instagram_title')}
               </h2>
               <a href="https://instagram.com/sabo_burger_" target="_blank" rel="noreferrer" className="text-xl font-bold text-primary hover:underline">
                  @sabo_burger_
               </a>
            </div>

            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-16">
               {[...Array(4)].map((_, i) => (
                  <div key={i} className="aspect-square bg-brand-gray rounded-[2rem] overflow-hidden group relative">
                     <div className="absolute inset-0 bg-primary/20 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                        <Instagram size={32} className="text-white" />
                     </div>
                     <div className="w-full h-full flex items-center justify-center text-brand-black/10 font-heading font-black text-4xl uppercase select-none">Sabo</div>
                  </div>
               ))}
            </div>

            <div className="flex justify-center">
               <Button size="lg" variant="outline" className="px-12" onClick={() => window.open('https://t.me/SABO_UZBEKISTAN', '_blank')}>
                  <Send size={18} className="mr-2" />
                  {t('home.telegram_button')}
               </Button>
            </div>
         </div>
      </section>

      {/* Order CTA */}
      <section className="pb-24">
         <div className="max-w-6xl mx-auto px-6">
            <div className="bg-primary rounded-[3.5rem] p-12 md:p-24 text-center relative overflow-hidden">
               <div className="relative z-10">
                  <h2 className="text-6xl md:text-8xl font-heading font-black text-white uppercase text-tight mb-8 leading-none">
                     {t('home.cta_title')}
                  </h2>
                  <div className="flex flex-col md:flex-row items-center justify-center gap-8 mb-12">
                     <a href="tel:+998715001111" className="text-3xl md:text-5xl font-black text-white hover:text-accent transition-colors flex items-center gap-4">
                        <Phone size={40} className="hidden md:block" />
                        +998 71 500 11 11
                     </a>
                  </div>
                  <Button size="lg" variant="secondary" className="px-16 h-20 text-xl" onClick={() => window.dispatchEvent(new CustomEvent('open-order-modal'))}>
                     {t('home.cta_button')}
                  </Button>
               </div>
               
               {/* Pattern overlay */}
               <div className="absolute inset-0 bg-[linear-gradient(45deg,_transparent_25%,_rgba(0,0,0,0.05)_50%,_transparent_75%)] bg-[length:100px_100px] pointer-events-none" />
            </div>
         </div>
      </section>
    </>
  );
};
