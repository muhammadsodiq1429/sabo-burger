import { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { Menu, X, Phone } from 'lucide-react';
import { Button } from '@/components/ui/Button';
import { LanguageSwitcher } from '@/components/ui/LanguageSwitcher';
import { cn } from '@/lib/utils';

export const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const { t } = useTranslation();
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: t('nav.menu'), path: '/menu' },
    { name: t('nav.promotions'), path: '/promotions' },
    { name: t('nav.locations'), path: '/locations' },
    { name: t('nav.blog'), path: '/blog' },
  ];

  return (
    <nav
      className={cn(
        'fixed top-0 left-0 right-0 z-50 transition-all duration-300',
        scrolled || isOpen ? 'bg-white shadow-md py-4' : 'bg-transparent py-6'
      )}
    >
      <div className="max-w-6xl mx-auto px-6 flex items-center justify-between">
        {/* Logo */}
        <Link to="/" className="flex items-center gap-2" onClick={() => setIsOpen(false)}>
          <span className="text-3xl font-black tracking-tighter text-primary leading-none">
            SABO
          </span>
          <span className="text-lg font-black tracking-tighter text-accent leading-none mt-1">
            BURGER
          </span>
        </Link>

        {/* Desktop Nav */}
        <div className="hidden md:flex items-center gap-8">
          {navLinks.map((link) => (
            <Link
              key={link.path}
              to={link.path}
              className={cn(
                'text-sm font-bold uppercase tracking-widest transition-colors relative group',
                scrolled || isOpen ? 'text-brand-black/60 hover:text-primary' : 'text-brand-black/80 hover:text-primary',
                location.pathname === link.path && 'text-primary'
              )}
            >
              {link.name}
              <span className={cn(
                'absolute -bottom-1 left-0 w-0 h-0.5 bg-primary transition-all group-hover:w-full',
                location.pathname === link.path && 'w-full'
              )} />
            </Link>
          ))}
        </div>

        {/* Desktop Actions */}
        <div className="hidden md:flex items-center gap-6">
          <LanguageSwitcher />
          <Button size="sm" onClick={() => window.dispatchEvent(new CustomEvent('open-order-modal'))}>
            {t('nav.order')}
          </Button>
        </div>

        {/* Mobile Toggle */}
        <button
          className={cn('md:hidden p-2', scrolled || isOpen ? 'text-brand-black' : 'text-brand-black')}
          onClick={() => setIsOpen(!isOpen)}
        >
          {isOpen ? <X size={28} /> : <Menu size={28} />}
        </button>
      </div>

      {/* Mobile Menu */}
      <div
        className={cn(
          'md:hidden absolute top-full left-0 right-0 bg-white border-t border-brand-gray transition-all overflow-hidden',
          isOpen ? 'max-h-[80vh] py-8 opacity-100' : 'max-h-0 opacity-0'
        )}
      >
        <div className="px-6 flex flex-col gap-6">
          {navLinks.map((link) => (
            <Link
              key={link.path}
              to={link.path}
              onClick={() => setIsOpen(false)}
              className="text-2xl font-black uppercase tracking-tight text-brand-black hover:text-primary"
            >
              {link.name}
            </Link>
          ))}
          <div className="h-px bg-brand-gray w-full my-2" />
          <div className="flex items-center justify-between">
            <LanguageSwitcher />
            <a href="tel:+998715001111" className="flex items-center gap-2 text-primary font-bold">
              <Phone size={18} />
              +998 71 500 11 11
            </a>
          </div>
          <Button size="lg" className="w-full" onClick={() => {
            setIsOpen(false);
            window.dispatchEvent(new CustomEvent('open-order-modal'));
          }}>
            {t('nav.order')}
          </Button>
        </div>
      </div>
    </nav>
  );
};
