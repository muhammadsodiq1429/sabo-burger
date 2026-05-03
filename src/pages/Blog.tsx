import { useTranslation } from 'react-i18next';
import { SectionHeader } from '@/components/ui/SectionHeader';
import { Button } from '@/components/ui/Button';
import { Calendar, User, ArrowRight, MessageSquare } from 'lucide-react';

export const BlogPage = () => {
  const { t } = useTranslation();

  const articles = [
    {
      id: 1,
      title: "Haqiqiy burger siri nimada?",
      date: "May 01, 2024",
      author: "Sabo Team",
      excerpt: "Burger tayyorlashda eng muhim narsa - bu go'sht sifati va uning to'g'ri pishirilishi. Biz o'z sirimizni ochamiz...",
      color: "bg-red-500/20"
    },
    {
      id: 2,
      title: "Yangi filialimiz ochilishi",
      date: "Aprel 15, 2024",
      author: "Admin",
      excerpt: "Namangan shahri markazida yana bir shinam va mazali manzil paydo bo'ldi. Barchangizni kutamiz!",
      color: "bg-accent/20"
    },
    {
      id: 3,
      title: "Bolalar uchun maxsus menyu",
      date: "Aprel 10, 2024",
      author: "Nutritonist",
      excerpt: "Kids Meal to'plamlarimiz nafaqat mazali, balki sog'lom ham. Biz bolajonlar uchun eng yaxshisini tanlaymiz.",
      color: "bg-yellow-500/20"
    }
  ];

  return (
    <div className="pt-32 pb-24 bg-white min-h-screen">
      <div className="max-w-6xl mx-auto px-6">
        <SectionHeader
          tag="Yangiliklar"
          title="Sabo Blog"
          description="Brendimizdagi yangiliklar, foydali maqolalar va mazali retseptlar bilan tanishing."
        />

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {articles.map((article) => (
            <article key={article.id} className="group flex flex-col bg-brand-gray rounded-[2.5rem] overflow-hidden hover:-translate-y-2 transition-transform duration-300">
              <div className={`aspect-[16/10] ${article.color} flex items-center justify-center`}>
                 <span className="text-4xl font-heading font-black text-brand-black/20 uppercase">Sabo Blog</span>
              </div>
              <div className="p-8 flex-grow flex flex-col">
                <div className="flex items-center gap-4 mb-4">
                   <div className="flex items-center gap-1.5 text-primary">
                      <Calendar size={14} />
                      <span className="text-[10px] font-black uppercase tracking-widest">{article.date}</span>
                   </div>
                   <div className="w-1 h-3 bg-brand-black/10 rounded-full" />
                   <div className="flex items-center gap-1.5 text-brand-black/40">
                      <User size={14} />
                      <span className="text-[10px] font-black uppercase tracking-widest">{article.author}</span>
                   </div>
                </div>
                <h3 className="text-2xl font-black uppercase tracking-tight text-brand-black mb-4 leading-tight group-hover:text-primary transition-colors">
                  {article.title}
                </h3>
                <p className="text-sm text-brand-black/50 leading-relaxed font-medium mb-8">
                  {article.excerpt}
                </p>
                <div className="mt-auto pt-6 border-t border-brand-black/5 flex items-center justify-between">
                   <Button variant="ghost" className="px-0 py-0 h-auto text-primary font-black flex gap-2 group/link">
                      O'qish
                      <ArrowRight size={18} className="transition-transform group-hover/link:translate-x-1" />
                   </Button>
                   <div className="flex items-center gap-1 text-brand-black/20">
                      <MessageSquare size={14} />
                      <span className="text-[10px] font-black">0</span>
                   </div>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </div>
  );
};
