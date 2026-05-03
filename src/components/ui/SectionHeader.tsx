import { cn } from '@/lib/utils';

interface SectionHeaderProps {
  tag?: string;
  title: string;
  description?: string;
  align?: 'left' | 'center';
  className?: string;
}

export const SectionHeader = ({ tag, title, description, align = 'left', className }: SectionHeaderProps) => {
  return (
    <div className={cn('mb-12', align === 'center' ? 'text-center' : 'text-left', className)}>
      {tag && (
        <div className="inline-flex items-center gap-2 bg-accent/10 text-accent px-4 py-1.5 rounded-full mb-6 w-fit shadow-sm border border-accent/5">
          <span className="text-[10px] font-black uppercase tracking-widest whitespace-nowrap">{tag}</span>
        </div>
      )}
      <h2 className="text-5xl md:text-7xl font-heading font-black uppercase leading-[0.9] tracking-tight mb-6 text-brand-black">
        {title}
      </h2>
      {description && (
        <p className="text-lg text-brand-black/60 max-w-2xl leading-relaxed">
          {description}
        </p>
      )}
    </div>
  );
};
