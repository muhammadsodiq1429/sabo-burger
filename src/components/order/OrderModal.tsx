import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X, CheckCircle2 } from 'lucide-react';
import { OrderForm } from './OrderForm';
import { Button } from '@/components/ui/Button';

export const OrderModal = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [step, setStep] = useState<'form' | 'success'>('form');
  const [isLoading, setIsLoading] = useState(false);
  const [orderId, setOrderId] = useState('');

  useEffect(() => {
    const handleOpen = () => {
      setIsOpen(true);
      setStep('form');
    };
    window.addEventListener('open-order-modal', handleOpen);
    return () => window.removeEventListener('open-order-modal', handleOpen);
  }, []);

  const handleSubmit = async (data: any) => {
    setIsLoading(true);
    try {
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 1500));
      console.log('Order submitted:', data);
      
      const randomId = Math.random().toString(36).substring(2, 8).toUpperCase();
      setOrderId(`SB-${randomId}`);
      setStep('success');
    } catch (error) {
      console.error('Order failed:', error);
    } finally {
      setIsLoading(false);
    }
  };

  const close = () => {
    setIsOpen(false);
    // Reset state after animation
    setTimeout(() => {
      setStep('form');
    }, 300);
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={close}
            className="absolute inset-0 bg-brand-black/60 backdrop-blur-sm"
          />

          {/* Modal Content */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 20 }}
            className="relative bg-white rounded-3xl shadow-2xl w-full max-w-lg overflow-hidden flex flex-col max-h-[90vh]"
          >
            {/* Header */}
            <div className="p-6 border-b border-brand-gray flex items-center justify-between">
              <h2 className="text-2xl font-heading font-black uppercase text-tight">
                {step === 'form' ? 'Buyurtma berish' : 'Muvaffaqiyatli'}
              </h2>
              <button onClick={close} className="p-2 hover:bg-brand-gray rounded-full transition-colors">
                <X size={24} className="text-brand-black/40" />
              </button>
            </div>

            {/* Body */}
            <div className="p-6 overflow-y-auto">
              {step === 'form' ? (
                <OrderForm onSubmit={handleSubmit} isLoading={isLoading} />
              ) : (
                <div className="py-12 flex flex-col items-center text-center">
                  <motion.div
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    transition={{ type: 'spring', damping: 12 }}
                  >
                    <CheckCircle2 size={80} className="text-accent mb-6" />
                  </motion.div>
                  <h3 className="text-2xl font-black uppercase tracking-tight mb-2">Buyurtmangiz qabul qilindi!</h3>
                  <p className="text-brand-black/60 mb-8 max-w-xs mx-auto">
                    Tez orada operatorlarimiz siz bilan bog'lanib, buyurtmani tasdiqlashadi.
                  </p>
                  <div className="bg-brand-gray px-6 py-4 rounded-2xl mb-10">
                    <span className="block text-[10px] font-bold uppercase tracking-widest text-brand-black/40 mb-1">Buyurtma raqami</span>
                    <span className="text-2xl font-black font-heading text-primary tracking-widest">{orderId}</span>
                  </div>
                  <Button onClick={close} className="w-full">Yopish</Button>
                </div>
              )}
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
};
