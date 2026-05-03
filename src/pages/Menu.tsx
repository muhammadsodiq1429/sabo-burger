import { useState, useMemo } from 'react';
import { useTranslation } from 'react-i18next';
import { SectionHeader } from '@/components/ui/SectionHeader';
import { categories, menuItems } from '@/data/menu';
import { ProductCard } from '@/components/menu/ProductCard';
import { Search, Filter, UtensilsCrossed } from 'lucide-react';
import { cn } from '@/lib/utils';

export const MenuPage = () => {
  const [activeCategory, setActiveCategory] = useState('all');
  const [searchQuery, setSearchQuery] = useState('');
  const { t, i18n } = useTranslation();

  const filteredItems = useMemo(() => {
    return menuItems.filter(item => {
      const matchesCategory = activeCategory === 'all' || item.category === activeCategory;
      const itemName = (item.name[i18n.language] || item.name.uz).toLowerCase();
      const matchesSearch = itemName.includes(searchQuery.toLowerCase());
      return matchesCategory && matchesSearch;
    });
  }, [activeCategory, searchQuery, i18n.language]);

  return (
    <div className="pt-32 pb-24 min-h-screen bg-brand-gray">
      <div className="max-w-6xl mx-auto px-6">
        <SectionHeader
          tag={t('nav.menu')}
          title={t('menu.title')}
          description={t('menu.desc')}
        />

        {/* Filters & Search */}
        <div className="flex flex-col lg:flex-row gap-6 mb-12 items-start lg:items-center justify-between">
           {/* Category Nav */}
           <div className="flex gap-2 overflow-x-auto pb-2 w-full lg:w-auto snap-x">
              <button
                onClick={() => setActiveCategory('all')}
                className={cn(
                  "px-6 py-3 rounded-xl text-xs font-black uppercase tracking-widest transition-all snap-start",
                  activeCategory === 'all' ? "bg-primary text-white shadow-lg shadow-primary/20" : "bg-white text-brand-black/40 hover:bg-white hover:text-primary border border-brand-gray"
                )}
              >
                {t('menu.all')}
              </button>
              {categories.map((cat) => (
                <button
                  key={cat.id}
                  onClick={() => setActiveCategory(cat.id)}
                  className={cn(
                    "px-6 py-3 rounded-xl text-xs font-black uppercase tracking-widest transition-all whitespace-nowrap snap-start",
                    activeCategory === cat.id ? "bg-primary text-white shadow-lg shadow-primary/20" : "bg-white text-brand-black/40 hover:bg-white hover:text-primary border border-brand-gray"
                  )}
                >
                  {cat[i18n.language as keyof typeof cat] || cat.uz}
                </button>
              ))}
           </div>

           {/* Search Box */}
           <div className="relative w-full lg:w-80 group">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-brand-black/20 group-focus-within:text-primary transition-colors" size={20} />
              <input
                type="text"
                placeholder={t('menu.search_placeholder')}
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-12 pr-4 py-4 bg-white rounded-2xl border border-brand-gray outline-none focus:border-primary/20 transition-all font-medium text-sm"
              />
           </div>
        </div>

        {/* Results */}
        {filteredItems.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {filteredItems.map((item) => (
              <ProductCard key={item.id} product={item} />
            ))}
          </div>
        ) : (
          <div className="py-24 text-center">
            <div className="w-20 h-20 bg-white rounded-[2rem] flex items-center justify-center mx-auto mb-6 text-brand-black/10">
               <UtensilsCrossed size={40} />
            </div>
            <h3 className="text-2xl font-black uppercase tracking-tight text-brand-black mb-2">{t('menu.not_found')}</h3>
            <p className="text-brand-black/40 font-medium">{t('menu.not_found_desc')}</p>
          </div>
        )}
      </div>
    </div>
  );
};
