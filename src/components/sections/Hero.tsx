import { motion } from 'motion/react';
import { useTranslation } from 'react-i18next';
import { Button } from '@/components/ui/Button';
import { ArrowRight, Phone, Truck } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

export const Hero = () => {
  const { t, i18n } = useTranslation();
  const navigate = useNavigate();

  return (
    <section className="relative min-h-screen flex flex-col lg:flex-row bg-[#F5F5F5] overflow-hidden">
      {/* Left Content */}
      <div className="w-full lg:w-1/2 flex flex-col justify-center px-6 lg:px-16 py-32 lg:py-12 bg-white lg:bg-transparent">
        <motion.div
          initial={{ opacity: 0, x: -50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6, ease: "easeOut" }}
          className="max-w-xl mx-auto lg:mx-0"
        >
          <div className="inline-flex items-center gap-2 bg-accent/10 text-accent px-4 py-1.5 rounded-full mb-8 w-fit shadow-sm border border-accent/5">
            <span className="text-[10px] font-black uppercase tracking-widest whitespace-nowrap">{t('hero.since')}</span>
          </div>
          
          <h1 className="text-6xl md:text-[112px] leading-none lg:leading-extreme font-heading font-black uppercase tracking-tight mb-10 text-brand-black">
            {t('hero.title_top')}<br/>
            <span className="text-primary">{t('hero.title_red')}</span><br/>
            {t('hero.title_bottom')}
          </h1>
          
          <p className="text-lg md:text-xl text-brand-black/60 max-w-md leading-relaxed mb-12 font-medium">
            {t('hero.sub')}
          </p>

          <div className="flex flex-col sm:flex-row items-center gap-6">
            <Button 
              size="lg" 
              className="w-full sm:w-auto flex items-center gap-3 bg-brand-black text-white px-10 py-6 rounded-2xl font-black uppercase tracking-tight hover:bg-black transition-all group shadow-xl shadow-black/10"
              onClick={() => navigate('/menu')}
            >
              <span>{t('hero.cta_menu')}</span>
              <ArrowRight className="w-5 h-5 transition-transform group-hover:translate-x-1" />
            </Button>
            
            <div className="flex items-center gap-4 px-6 border-l border-brand-black/10">
              <div className="p-3 bg-white rounded-2xl shadow-md text-primary border border-brand-gray">
                 <Phone size={24} />
              </div>
              <div className="hidden sm:block">
                <p className="text-[9px] uppercase font-black text-brand-black/30 tracking-[0.2em]">Aloqa uchun</p>
                <p className="text-lg font-black text-brand-black leading-tight">+998 71 500 11 11</p>
              </div>
            </div>
          </div>
        </motion.div>
      </div>

      {/* Right Visual */}
      <div className="w-full lg:w-1/2 relative bg-primary overflow-hidden flex items-center justify-center p-12 lg:p-0 min-h-[400px] lg:min-h-0">
        {/* Abstract background pattern */}
        <div className="absolute inset-0 opacity-10 pointer-events-none">
          <div className="grid grid-cols-8 h-full">
            {[...Array(8)].map((_, i) => (
              <div key={i} className="border-r border-white/30 h-full" />
            ))}
          </div>
        </div>
        
        {/* Main Product Placeholder */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9, rotate: 6 }}
          animate={{ opacity: 1, scale: 1, rotate: 3 }}
          transition={{ duration: 0.8, delay: 0.2, type: 'spring' }}
          className="relative z-10 w-full max-w-sm aspect-square bg-white rounded-[3rem] shadow-2xl flex items-center justify-center border-8 border-white/5"
        >
          <div className="text-center p-8">
            <div className="w-32 h-32 md:w-48 md:h-48 bg-primary rounded-3xl mx-auto mb-8 flex items-center justify-center shadow-lg group">
              <span className="text-white text-6xl md:text-8xl font-heading font-black tracking-tighter transition-transform group-hover:scale-110 duration-500">SB</span>
            </div>
            <h3 className="text-3xl md:text-4xl font-heading font-black uppercase tracking-tight text-brand-black leading-none mb-2">Classic Burger</h3>
            <p className="text-accent font-black text-2xl md:text-3xl mt-2 tracking-tight">25 000 {t('common.currency')}</p>
          </div>
          
          {/* Badge decoration */}
          <motion.div
            animate={{ rotate: [-12, -8, -12] }}
            transition={{ duration: 4, repeat: Infinity }}
            className="absolute -top-6 -right-6 bg-yellow-400 w-24 h-24 rounded-full flex flex-col items-center justify-center border-4 border-white shadow-xl"
          >
            <span className="text-[10px] uppercase font-black tracking-widest text-brand-black/40 leading-none">{t('hero.badge_top')}</span>
            <span className="text-lg font-black text-brand-black leading-none">{t('hero.badge_main')}</span>
          </motion.div>
        </motion.div>
        
        {/* Floating delivery badge */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1 }}
          className="absolute bottom-12 left-1/2 lg:left-12 -translate-x-1/2 lg:translate-x-0 bg-white/20 backdrop-blur-xl p-5 rounded-2xl border border-white/30 text-white shadow-xl whitespace-nowrap"
        >
          <div className="flex items-center gap-4">
             <div className="w-10 h-10 rounded-xl bg-white/20 flex items-center justify-center">
                <Truck size={20} />
             </div>
             <div>
                <span className="block text-[8px] font-black uppercase tracking-[0.2em] opacity-60">Xizmatlar</span>
                <span className="text-sm font-black uppercase tracking-tight">Taksi orqali yuboramiz</span>
             </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};
