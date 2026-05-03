import { useForm, Controller } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import { useTranslation } from 'react-i18next';
import { branches } from '@/data/branches';
import { Button } from '@/components/ui/Button';
import { Truck, Store, CreditCard, Banknote, Landmark } from 'lucide-react';
import { cn } from '@/lib/utils';
import { IMaskInput } from 'react-imask';

const orderSchema = z.object({
  name: z.string().min(2, { message: "Ismingiz kamida 2 ta harfdan iborat bo'lishi kerak" }),
  phone: z.string().regex(/^\+998 \d{2} \d{3} \d{2} \d{2}$/, { message: "Telefon raqamini to'g'ri kiriting" }),
  branchId: z.string().min(1, { message: "Filialni tanlang" }),
  deliveryMethod: z.enum(['pickup', 'delivery']),
  paymentMethod: z.enum(['cash', 'payme', 'click', 'uzum']),
  notes: z.string().optional()
});

type OrderFormValues = z.infer<typeof orderSchema>;

interface OrderFormProps {
  onSubmit: (data: OrderFormValues) => void;
  isLoading?: boolean;
}

export const OrderForm = ({ onSubmit, isLoading }: OrderFormProps) => {
  const { t, i18n } = useTranslation();
  const { register, handleSubmit, watch, setValue, control, formState: { errors } } = useForm<OrderFormValues>({
    resolver: zodResolver(orderSchema),
    defaultValues: {
      deliveryMethod: 'pickup',
      paymentMethod: 'cash',
      branchId: '1'
    }
  });

  const deliveryMethod = watch('deliveryMethod');
  const paymentMethod = watch('paymentMethod');

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
      {/* Name */}
      <div>
        <label className="block text-xs font-bold uppercase tracking-widest text-brand-black/60 mb-2">To'liq ismingiz</label>
        <input
          {...register('name')}
          autoFocus={false}
          className={cn(
            "w-full px-4 py-3 bg-brand-gray border rounded-lg outline-none transition-all",
            errors.name ? "border-primary" : "border-transparent focus:border-primary/20"
          )}
          placeholder="Ibrohimov Aziz"
        />
        {errors.name && <p className="mt-1 text-xs text-primary font-bold">{errors.name.message}</p>}
      </div>

      {/* Phone */}
      <div>
        <label className="block text-xs font-bold uppercase tracking-widest text-brand-black/60 mb-2">Telefon raqamingiz</label>
        <Controller
          name="phone"
          control={control}
          render={({ field: { onChange, value } }) => (
            <IMaskInput
              mask="+998 00 000 00 00"
              value={value || ''}
              unmask={false}
              onAccept={(val) => onChange(val)}
              className={cn(
                "w-full px-4 py-3 bg-brand-gray border rounded-lg outline-none transition-all",
                errors.phone ? "border-primary" : "border-transparent focus:border-primary/20"
              )}
              placeholder="+998 __ ___ __ __"
            />
          )}
        />
        {errors.phone && <p className="mt-1 text-xs text-primary font-bold">{errors.phone.message}</p>}
      </div>

      {/* Branch */}
      <div>
        <label className="block text-xs font-bold uppercase tracking-widest text-brand-black/60 mb-2">Filialni tanlang</label>
        <select
          {...register('branchId')}
          className="w-full px-4 py-3 bg-brand-gray border border-transparent focus:border-primary/20 rounded-lg outline-none transition-all appearance-none"
        >
          {branches.map(branch => (
            <option key={branch.id} value={branch.id}>
              {branch.name[i18n.language] || branch.name.uz}
            </option>
          ))}
        </select>
      </div>

      {/* Delivery Method */}
      <div className="grid grid-cols-2 gap-4">
        <button
          type="button"
          onClick={() => setValue('deliveryMethod', 'pickup')}
          className={cn(
            "flex flex-col items-center justify-center p-4 border-2 rounded-xl transition-all gap-2",
            deliveryMethod === 'pickup' ? "border-primary bg-primary/5 text-primary" : "border-brand-gray bg-white text-brand-black/40 hover:border-primary/20"
          )}
        >
          <Store size={24} />
          <span className="text-xs font-bold uppercase">Olib ketaman</span>
        </button>
        <button
          type="button"
          onClick={() => setValue('deliveryMethod', 'delivery')}
          className={cn(
            "flex flex-col items-center justify-center p-4 border-2 rounded-xl transition-all gap-2",
            deliveryMethod === 'delivery' ? "border-primary bg-primary/5 text-primary" : "border-brand-gray bg-white text-brand-black/40 hover:border-primary/20"
          )}
        >
          <Truck size={24} />
          <span className="text-xs font-bold uppercase">Taksi orqali</span>
        </button>
      </div>

      {/* Payment Method */}
      <div>
        <label className="block text-xs font-bold uppercase tracking-widest text-brand-black/60 mb-4">To'lov turi</label>
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
          {[
            { id: 'cash', label: 'Naqd', icon: Banknote },
            { id: 'payme', label: 'Payme', icon: CreditCard },
            { id: 'click', label: 'Click', icon: CreditCard },
            { id: 'uzum', label: 'Uzum', icon: Landmark },
          ].map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => setValue('paymentMethod', item.id as any)}
              className={cn(
                "flex flex-col items-center justify-center p-3 border-2 rounded-lg transition-all gap-1",
                paymentMethod === item.id ? "border-accent bg-accent/5 text-accent" : "border-brand-gray bg-white text-brand-black/40 hover:border-accent/20"
              )}
            >
              <item.icon size={20} />
              <span className="text-[10px] font-bold uppercase">{item.label}</span>
            </button>
          ))}
        </div>
      </div>

      {/* Notes */}
      <div>
        <label className="block text-xs font-bold uppercase tracking-widest text-brand-black/60 mb-2">Izoh (ixtiyoriy)</label>
        <textarea
          {...register('notes')}
          rows={3}
          className="w-full px-4 py-3 bg-brand-gray border border-transparent focus:border-primary/20 rounded-lg outline-none transition-all resize-none"
          placeholder="Qo'shimcha istaklaringiz..."
        />
      </div>

      <div className="bg-brand-gray p-4 rounded-lg">
        <p className="text-[10px] text-brand-black/50 font-medium leading-relaxed">
          * Sabo Burger ma'muriyati: Yetkazib berish xizmati faqat taksi orqali amalga oshiriladi. Taksi haqi masofaga qarab alohida to'lanadi.
        </p>
      </div>

      <Button type="submit" className="w-full" size="lg" disabled={isLoading}>
        {isLoading ? "Yuborilmoqda..." : "Tasdiqlash"}
      </Button>
    </form>
  );
};
