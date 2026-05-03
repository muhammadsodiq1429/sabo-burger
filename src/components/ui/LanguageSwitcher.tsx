import { useTranslation } from 'react-i18next';
import { cn } from '@/lib/utils';

export const LanguageSwitcher = () => {
  const { i18n } = useTranslation();

  const locales = [
    { code: 'uz', label: 'UZ' },
    { code: 'ru', label: 'RU' },
    { code: 'en', label: 'EN' }
  ];

  return (
    <div className="flex bg-white rounded-full p-1 shadow-inner border border-brand-gray">
      {locales.map((locale) => (
        <button
          key={locale.code}
          onClick={() => i18n.changeLanguage(locale.code)}
          className={cn(
            'px-3 py-1 rounded-full text-xs font-bold transition-all',
            i18n.language === locale.code
              ? 'bg-primary text-white shadow-sm'
              : 'text-brand-black/40 hover:text-brand-black/60'
          )}
        >
          {locale.label}
        </button>
      ))}
    </div>
  );
};
