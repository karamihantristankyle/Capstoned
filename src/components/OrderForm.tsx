'use client';

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Send, CheckCircle2, Wallet, CreditCard, Landmark, Upload } from 'lucide-react';
import { submitOrder } from '@/app/actions';
import { cn } from '@/lib/utils';

const OrderForm = () => {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const [paymentMethod, setPaymentMethod] = useState('');
  const [receiptUploaded, setReceiptUploaded] = useState(false);

  const paymentDetails = {
    GCash: { icon: Wallet, label: 'GCash', number: '09XX XXX XXXX', name: 'CAPstoned Collective' },
    PayMaya: { icon: CreditCard, label: 'PayMaya', number: '09XX XXX XXXX', name: 'CAPstoned Collective' },
    'Bank Transfer': { icon: Landmark, label: 'BDO Bank', number: 'XXXX XXXX XXXX', name: 'CAPstoned Collective' },
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!paymentMethod || !receiptUploaded) return;
    
    setIsSubmitting(true);
    
    const formData = new FormData(e.currentTarget);
    formData.append('paymentMethod', paymentMethod);
    const result = await submitOrder(formData);
    
    if (result.success) {
      setIsSuccess(true);
      (e.target as HTMLFormElement).reset();
      setPaymentMethod('');
      setReceiptUploaded(false);
      setTimeout(() => setIsSuccess(false), 5000);
    }
    
    setIsSubmitting(false);
  };

  return (
    <section id="contact" className="py-24 px-6">
      <div className="max-w-4xl mx-auto glass p-8 md:p-12 rounded-[2rem] border-primary/20">
        <div className="text-center mb-12">
          <motion.h2 
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            className="text-4xl md:text-5xl font-black mb-4 italic"
          >
            ORDER <span className="text-primary">YOURS</span>
          </motion.h2>
          <p className="text-muted-foreground">Fill out the form below and we&apos;ll sync your order directly to our fulfillment spreadsheet.</p>
        </div>

        <form onSubmit={handleSubmit} className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="space-y-2">
            <label className="text-xs font-bold uppercase tracking-widest text-muted-foreground">Full Name</label>
            <input 
              required
              name="name"
              type="text" 
              className="w-full bg-accent/30 border border-white/10 rounded-xl px-4 py-3 focus:border-primary outline-none transition-colors"
              placeholder="John Doe"
            />
          </div>
          <div className="space-y-2">
            <label className="text-xs font-bold uppercase tracking-widest text-muted-foreground">Email Address</label>
            <input 
              required
              name="email"
              type="email" 
              className="w-full bg-accent/30 border border-white/10 rounded-xl px-4 py-3 focus:border-primary outline-none transition-colors"
              placeholder="john@example.com"
            />
          </div>
          <div className="space-y-2">
            <label className="text-xs font-bold uppercase tracking-widest text-muted-foreground">Cap Style</label>
            <select 
              name="capStyle"
              className="w-full bg-accent/30 border border-white/10 rounded-xl px-4 py-3 focus:border-primary outline-none transition-colors appearance-none"
            >
              <option>Stealth Snapback</option>
              <option>Gold Edition Trucker</option>
              <option>Midnight Beanie</option>
              <option>Urban Explorer</option>
              <option>Custom Design</option>
            </select>
          </div>
          <div className="space-y-2">
            <label className="text-xs font-bold uppercase tracking-widest text-muted-foreground">Quantity</label>
            <input 
              required
              name="quantity"
              type="number" 
              min="1"
              defaultValue="1"
              className="w-full bg-accent/30 border border-white/10 rounded-xl px-4 py-3 focus:border-primary outline-none transition-colors"
            />
          </div>
          <div className="md:col-span-2 space-y-2">
            <label className="text-xs font-bold uppercase tracking-widest text-muted-foreground">Shipping Address</label>
            <textarea 
              required
              name="address"
              rows={3}
              className="w-full bg-accent/30 border border-white/10 rounded-xl px-4 py-3 focus:border-primary outline-none transition-colors"
              placeholder="Enter your full shipping details..."
            />
          </div>
          
          <div className="md:col-span-2 space-y-4">
            <label className="text-xs font-bold uppercase tracking-widest text-muted-foreground">Select Payment Method</label>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              {Object.entries(paymentDetails).map(([key, value]) => (
                <button
                  key={key}
                  type="button"
                  onClick={() => setPaymentMethod(key)}
                  className={cn(
                    "flex items-center gap-3 p-4 rounded-xl border transition-all",
                    paymentMethod === key 
                      ? "bg-primary/10 border-primary text-primary" 
                      : "bg-accent/30 border-white/10 text-muted-foreground hover:border-white/20"
                  )}
                >
                  <value.icon size={20} />
                  <span className="font-bold text-xs uppercase tracking-wider">{value.label}</span>
                </button>
              ))}
            </div>

            <AnimatePresence>
              {paymentMethod && (
                <motion.div
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: 'auto' }}
                  exit={{ opacity: 0, height: 0 }}
                  className="overflow-hidden"
                >
                  <div className="p-6 glass border-primary/20 rounded-2xl text-center space-y-3 my-2">
                    <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-primary">Transfer Details</p>
                    <div>
                      <p className="text-xl font-black text-white tracking-widest">
                        {paymentDetails[paymentMethod as keyof typeof paymentDetails].number}
                      </p>
                      <p className="text-[10px] text-muted-foreground uppercase tracking-widest">
                        Account Name: {paymentDetails[paymentMethod as keyof typeof paymentDetails].name}
                      </p>
                    </div>
                    
                    <div className="pt-4 flex flex-col items-center gap-3">
                      <label className={cn(
                        "w-full max-w-xs py-3 rounded-xl border-2 border-dashed flex items-center justify-center gap-3 cursor-pointer transition-all",
                        receiptUploaded 
                          ? "bg-green-500/10 border-green-500 text-green-500" 
                          : "border-white/10 hover:border-primary/50 text-muted-foreground"
                      )}>
                        <input 
                          type="file" 
                          className="hidden" 
                          onChange={() => setReceiptUploaded(true)}
                          accept="image/*"
                        />
                        {receiptUploaded ? (
                          <>
                            <CheckCircle2 size={16} />
                            <span className="text-xs font-bold uppercase">Receipt Attached</span>
                          </>
                        ) : (
                          <>
                            <Upload size={16} />
                            <span className="text-xs font-bold uppercase">Upload Receipt</span>
                          </>
                        )}
                      </label>
                      <p className="text-[9px] text-muted-foreground uppercase tracking-tighter">
                        Payment must be verified before the order is added to our sheet.
                      </p>
                    </div>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
          
          <div className="md:col-span-2 mt-4">
            <button
              disabled={isSubmitting || !paymentMethod || !receiptUploaded}
              type="submit"
              className="w-full py-4 bg-primary text-background font-black rounded-xl hover:scale-[1.02] active:scale-[0.98] transition-all flex items-center justify-center gap-3 disabled:opacity-50"
            >
              {isSubmitting ? (
                <div className="w-6 h-6 border-2 border-background border-t-transparent rounded-full animate-spin" />
              ) : isSuccess ? (
                <>
                  <CheckCircle2 />
                  ORDER PLACED SUCCESSFULLY
                </>
              ) : (
                <>
                  <Send size={20} />
                  CONFIRM ORDER
                </>
              )}
            </button>
            <p className="text-[10px] text-center text-muted-foreground mt-4 uppercase tracking-widest">
              By ordering, you agree to our terms of service and shipping policy.
            </p>
          </div>
        </form>
      </div>
    </section>
  );
};

export default OrderForm;
