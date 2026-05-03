import { useTranslation } from 'react-i18next';
import { SectionHeader } from '@/components/ui/SectionHeader';
import { ProductCard } from '@/components/menu/ProductCard';
import { menuItems } from '@/data/menu';
import { Button } from '@/components/ui/Button';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';

export const MenuPreview = () => {
  const { t } = useTranslation();
  const featuredItems = menuItems.slice(0, 4);

  return (
    <section className="py-24 bg-white">
      <div className="max-w-6xl mx-auto px-6">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <SectionHeader
            tag={t('home.popular_tag')}
            title={t('home.popular_title')}
            description="Eng ko'p buyurtma beriladigan va mijozlarimizga manzur bo'lgan mazali taomlar to'plami."
            className="mb-0"
          />
          <Link to="/menu">
            <Button variant="ghost" className="text-primary font-black group">
              {t('hero.cta_menu')}
              <ArrowRight size={20} className="ml-2 transition-transform group-hover:translate-x-1" />
            </Button>
          </Link>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {featuredItems.map((item) => (
            <ProductCard key={item.id} product={item} />
          ))}
        </div>
      </div>
    </section>
  );
};
