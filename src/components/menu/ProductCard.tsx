import { useTranslation } from 'react-i18next';
import { Badge } from '@/components/ui/Badge';
import { Button } from '@/components/ui/Button';
import { ShoppingCart } from 'lucide-react';
import { MenuItem } from '@/data/menu';
import { cn } from '@/lib/utils';

interface ProductCardProps {
  product: MenuItem;
}

export const ProductCard = ({ product }: ProductCardProps) => {
  const { i18n } = useTranslation();

  return (
    <div className="group bg-white rounded-3xl p-5 shadow-sm hover:shadow-xl transition-all duration-300 border border-brand-gray hover:-translate-y-1 flex flex-col h-full">
      {/* Image Placeholder */}
      <div className={cn("relative aspect-square rounded-2xl mb-6 overflow-hidden flex items-center justify-center shrink-0", product.color)}>
        <span className="text-6xl font-black text-white/20 uppercase select-none group-hover:scale-110 transition-transform duration-500">
          {product.initials}
        </span>
        <div className="absolute top-3 right-3">
          <Badge variant="gray" className="bg-white/90 backdrop-blur-sm border-none shadow-sm">
            {product.price.toLocaleString()} {i18n.t('common.currency')}
          </Badge>
        </div>
      </div>

      {/* Info */}
      <div className="space-y-2 mb-6 flex-grow">
        <h3 className="text-xl font-black uppercase tracking-tight text-brand-black">
          {product.name[i18n.language] || product.name.uz}
        </h3>
        <p className="text-sm text-brand-black/50 line-clamp-2 leading-relaxed">
          {product.description[i18n.language] || product.description.uz}
        </p>
      </div>

      {/* Action */}
      <Button 
        className="w-full justify-between pr-4 group/btn mt-auto" 
        size="sm"
        onClick={() => window.dispatchEvent(new CustomEvent('open-order-modal'))}
      >
        <span>{i18n.t('common.add_to_cart')}</span>
        <div className="w-8 h-8 rounded-lg bg-white/20 flex items-center justify-center group-hover/btn:bg-white/30 transition-colors">
          <ShoppingCart size={16} />
        </div>
      </Button>
    </div>
  );
};
