import { useTranslation } from 'react-i18next';
import { SectionHeader } from '@/components/ui/SectionHeader';
import { branches } from '@/data/branches';
import { MapPin, Phone, Clock, Navigation, CheckCircle2 } from 'lucide-react';
import { Button } from '@/components/ui/Button';

export const LocationsPage = () => {
  const { i18n } = useTranslation();

  return (
    <div className="pt-32 pb-24 bg-white min-h-screen">
      <div className="max-w-6xl mx-auto px-6">
        <SectionHeader
          tag="Filiallar"
          title="Bizning manzillarimiz"
          description="Sizga qulay bo'lgan filialga tashrif buyuring yoki buyurtma bering."
        />

        <div className="space-y-12">
          {branches.map((branch) => (
            <div key={branch.id} className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
              {/* Info Card */}
              <div className="lg:col-span-5 bg-brand-gray rounded-[3rem] p-8 md:p-12 flex flex-col">
                <div className="mb-10">
                  <h3 className="text-4xl font-heading font-black uppercase tracking-tight text-primary mb-4 leading-none">
                    {branch.name[i18n.language] || branch.name.uz}
                  </h3>
                  <div className="flex flex-col gap-4">
                    <div className="flex items-start gap-4">
                      <div className="w-10 h-10 rounded-xl bg-white flex items-center justify-center shrink-0">
                        <MapPin size={20} className="text-primary" />
                      </div>
                      <p className="text-brand-black/70 font-medium leading-relaxed">
                        {branch.address[i18n.language] || branch.address.uz}
                      </p>
                    </div>
                    <div className="flex items-center gap-4">
                      <div className="w-10 h-10 rounded-xl bg-white flex items-center justify-center shrink-0">
                        <Phone size={20} className="text-primary" />
                      </div>
                      <a href={`tel:${branch.phone}`} className="text-xl font-bold text-brand-black hover:text-primary transition-colors">
                        {branch.phone}
                      </a>
                    </div>
                    <div className="flex items-center gap-4">
                      <div className="w-10 h-10 rounded-xl bg-white flex items-center justify-center shrink-0">
                        <Clock size={20} className="text-primary" />
                      </div>
                      <span className="font-bold text-brand-black/60 uppercase text-xs tracking-widest">
                        {branch.hours[i18n.language] || branch.hours.uz}
                      </span>
                    </div>
                  </div>
                </div>

                <div className="mb-10">
                  <h4 className="text-[10px] font-black uppercase tracking-[0.2em] text-brand-black/30 mb-4 px-2">To'lov usullari</h4>
                  <div className="flex flex-wrap gap-2">
                    {['Naqd', 'Payme', 'Click', 'Uzum'].map(pay => (
                      <div key={pay} className="flex items-center gap-2 px-4 py-2 bg-white rounded-full border border-brand-gray shadow-sm">
                        <CheckCircle2 size={14} className="text-accent" />
                        <span className="text-xs font-bold uppercase tracking-widest text-brand-black/60">{pay}</span>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="mt-auto">
                  <a href={branch.map_url} target="_blank" rel="noreferrer">
                    <Button size="lg" className="w-full group">
                      <Navigation size={20} className="mr-3 transition-transform group-hover:-translate-y-1 group-hover:translate-x-1" />
                      Yo'l olish
                    </Button>
                  </a>
                </div>
              </div>

              {/* Map Embed */}
              <div className="lg:col-span-7 bg-brand-gray rounded-[3rem] overflow-hidden min-h-[400px] border border-brand-gray shadow-inner relative">
                 {/* 
                   In a real app, use the iframe here. 
                   Since we can't embed real maps easily in some environments, 
                   I will add a placeholder styled div that looks like a map.
                 */}
                 <iframe 
                   src={branch.map_embed} 
                   className="absolute inset-0 w-full h-full grayscale-[0.5] contrast-[1.1] brightness-[0.95]"
                   frameBorder="0"
                   allowFullScreen={true}
                 />
                 <div className="absolute inset-0 pointer-events-none border-[20px] border-white/5 rounded-[3rem]" />
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
