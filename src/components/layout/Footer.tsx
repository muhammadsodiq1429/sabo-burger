import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { Instagram, Send, Phone, MapPin, Mail, CreditCard } from 'lucide-react';

export const Footer = () => {
  const { t } = useTranslation();

  return (
    <footer className="bg-brand-black text-white pt-20 pb-10">
      <div className="max-w-6xl mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-16">
          {/* Brand */}
          <div className="col-span-1 md:col-span-1">
            <Link to="/" className="flex flex-col leading-none mb-6">
              <span className="text-3xl font-black uppercase tracking-tighter text-white">
                SABO
              </span>
              <span className="text-[12px] font-bold tracking-[0.3em] uppercase text-accent">
                BURGER
              </span>
            </Link>
            <p className="text-white/50 leading-relaxed mb-6">
              Haqiqiy ta'm, 2015-yildan buyon Namangan xalqi xizmatidamiz.
            </p>
            <div className="flex gap-4">
              <a href="https://instagram.com/sabo_burger_" target="_blank" rel="noreferrer" className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center hover:bg-primary transition-colors">
                <Instagram size={20} />
              </a>
              <a href="https://t.me/SABO_UZBEKISTAN" target="_blank" rel="noreferrer" className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center hover:bg-primary transition-colors">
                <Send size={20} />
              </a>
            </div>
          </div>

          {/* Links */}
          <div>
            <h4 className="text-sm font-bold uppercase tracking-widest mb-6">Sahifalar</h4>
            <ul className="flex flex-col gap-4 text-white/50 font-medium">
              <li><Link to="/menu" className="hover:text-white transition-colors">Menyu</Link></li>
              <li><Link to="/promotions" className="hover:text-white transition-colors">Aksiyalar</Link></li>
              <li><Link to="/locations" className="hover:text-white transition-colors">Filiallar</Link></li>
              <li><Link to="/blog" className="hover:text-white transition-colors">Blog</Link></li>
            </ul>
          </div>

          {/* Locations */}
          <div>
            <h4 className="text-sm font-bold uppercase tracking-widest mb-6">Aloqa</h4>
            <ul className="flex flex-col gap-4 text-white/50 font-medium">
              <li className="flex items-start gap-3">
                <Phone size={18} className="text-primary mt-1" />
                <a href="tel:+998715001111" className="hover:text-white transition-colors font-bold text-white">+998 71 500 11 11</a>
              </li>
              <li className="flex items-start gap-3">
                <Mail size={18} className="text-primary mt-1" />
                <span>info@saboburger.uz</span>
              </li>
              <li className="flex items-start gap-3">
                <MapPin size={18} className="text-primary mt-1" />
                <span>Namangan, O'zbekiston</span>
              </li>
            </ul>
          </div>

          {/* Payments */}
          <div>
            <h4 className="text-sm font-bold uppercase tracking-widest mb-6">To'lovlar</h4>
            <div className="flex flex-wrap gap-2">
              <span className="px-3 py-1 bg-white/5 rounded text-[10px] font-bold uppercase tracking-wider">Payme</span>
              <span className="px-3 py-1 bg-white/5 rounded text-[10px] font-bold uppercase tracking-wider">Click</span>
              <span className="px-3 py-1 bg-white/5 rounded text-[10px] font-bold uppercase tracking-wider">Uzum</span>
              <span className="px-3 py-1 bg-white/5 rounded text-[10px] font-bold uppercase tracking-wider">Naqd</span>
            </div>
            <div className="mt-8 pt-8 border-t border-white/10">
              <div className="flex items-center gap-2 text-white/30">
                <CreditCard size={14} />
                <span className="text-[10px] uppercase font-bold tracking-widest">Xavfsiz to'lovlar</span>
              </div>
            </div>
          </div>
        </div>

        <div className="pt-8 border-t border-white/10 flex flex-col md:flex-row justify-between items-center gap-4 text-white/30 text-xs font-medium uppercase tracking-widest">
          <p>© 2024 SABO BURGER. {t('common.all_rights_reserved')}.</p>
          <div className="flex gap-6">
            <a href="#" className="hover:text-white transition-colors">Ommaviy oferta</a>
            <a href="#" className="hover:text-white transition-colors">Maxfiylik siyosati</a>
          </div>
        </div>
      </div>
    </footer>
  );
};
