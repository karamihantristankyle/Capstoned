'use client';

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, CheckCircle2, Upload, CreditCard, Wallet, Landmark, ArrowRight, ArrowLeft } from 'lucide-react';
import { useCart } from '@/context/CartContext';
import { submitOrder } from '@/app/actions';
import { cn } from '@/lib/utils';
import Image from 'next/image';

const CheckoutModal = ({ isOpen, onClose }: { isOpen: boolean; onClose: () => void }) => {
  const { cart, totalPrice, totalItems } = useCart();
  const [step, setStep] = useState(1);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const [paymentMethod, setPaymentMethod] = useState('');
  const [receiptUploaded, setReceiptUploaded] = useState(false);

  const [formData, setFormData] = useState({
    name: '',
    email: '',
    address: '',
  });

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleFinalSubmit = async () => {
    if (!receiptUploaded) return;
    
    setIsSubmitting(true);
    const submissionData = new FormData();
    submissionData.append('name', formData.name);
    submissionData.append('email', formData.email);
    submissionData.append('address', formData.address);
    submissionData.append('paymentMethod', paymentMethod);
    submissionData.append('quantity', totalItems.toString());
    submissionData.append('items', JSON.stringify(cart));
    
    // We send a default cap style if multiple are selected
    submissionData.append('capStyle', cart[0]?.name || 'Multiple');

    const result = await submitOrder(submissionData);
    
    if (result.success) {
      setIsSuccess(true);
      // In a real app, we would clear the cart here
    }
    setIsSubmitting(false);
  };

  const paymentDetails = {
    GCash: { icon: Wallet, label: 'GCash', number: '09XX XXX XXXX', name: 'CAPstoned Collective' },
    PayMaya: { icon: CreditCard, label: 'PayMaya', number: '09XX XXX XXXX', name: 'CAPstoned Collective' },
    'Bank Transfer': { icon: Landmark, label: 'BDO Bank', number: 'XXXX XXXX XXXX', name: 'CAPstoned Collective' },
  };

  if (!isOpen) return null;

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 md:p-6">
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="absolute inset-0 bg-black/90 backdrop-blur-md"
        />

        <motion.div
          initial={{ opacity: 0, scale: 0.95, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95, y: 20 }}
          className="relative w-full max-w-2xl bg-background border border-white/10 rounded-[2.5rem] overflow-hidden shadow-2xl flex flex-col max-h-[90vh]"
        >
          {/* Header */}
          <div className="p-6 border-b border-white/5 flex items-center justify-between bg-accent/5">
            <div>
              <h2 className="text-2xl font-black italic tracking-tighter">CHECKOUT</h2>
              <p className="text-xs text-muted-foreground uppercase tracking-widest mt-1">
                Step {step} of 3: {step === 1 ? 'Shipping' : step === 2 ? 'Payment' : 'Confirmation'}
              </p>
            </div>
            <button onClick={onClose} className="p-2 rounded-full glass hover:bg-white/5 transition-colors">
              <X size={20} />
            </button>
          </div>

          <div className="flex-1 overflow-y-auto p-6 md:p-10">
            {isSuccess ? (
              <div className="text-center py-10 space-y-6">
                <div className="w-20 h-20 bg-primary/20 rounded-full flex items-center justify-center mx-auto text-primary">
                  <CheckCircle2 size={48} />
                </div>
                <div>
                  <h3 className="text-3xl font-black italic mb-2">ORDER VERIFIED!</h3>
                  <p className="text-muted-foreground max-w-sm mx-auto">
                    We have received your payment and order details. Your artisan caps are now being prepared for shipment.
                  </p>
                </div>
                <button
                  onClick={onClose}
                  className="px-10 py-4 bg-primary text-background font-black rounded-2xl hover:scale-105 transition-all"
                >
                  RETURN TO STORE
                </button>
              </div>
            ) : (
              <>
                {/* Step 1: Shipping Info */}
                {step === 1 && (
                  <div className="space-y-6">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      <div className="space-y-2">
                        <label className="text-xs font-bold uppercase tracking-widest text-muted-foreground">Full Name</label>
                        <input
                          name="name"
                          value={formData.name}
                          onChange={handleInputChange}
                          className="w-full bg-accent/30 border border-white/10 rounded-xl px-4 py-3 focus:border-primary outline-none transition-colors"
                          placeholder="John Doe"
                        />
                      </div>
                      <div className="space-y-2">
                        <label className="text-xs font-bold uppercase tracking-widest text-muted-foreground">Email Address</label>
                        <input
                          name="email"
                          value={formData.email}
                          onChange={handleInputChange}
                          className="w-full bg-accent/30 border border-white/10 rounded-xl px-4 py-3 focus:border-primary outline-none transition-colors"
                          placeholder="john@example.com"
                        />
                      </div>
                      <div className="md:col-span-2 space-y-2">
                        <label className="text-xs font-bold uppercase tracking-widest text-muted-foreground">Shipping Address</label>
                        <textarea
                          name="address"
                          value={formData.address}
                          onChange={handleInputChange}
                          rows={3}
                          className="w-full bg-accent/30 border border-white/10 rounded-xl px-4 py-3 focus:border-primary outline-none transition-colors"
                          placeholder="House No., Street, Brgy, City, Province, Zip Code"
                        />
                      </div>
                    </div>

                    <div className="pt-6">
                      <button
                        disabled={!formData.name || !formData.email || !formData.address}
                        onClick={() => setStep(2)}
                        className="w-full py-4 bg-primary text-background font-black rounded-2xl flex items-center justify-center gap-2 hover:scale-[1.02] active:scale-[0.98] transition-all disabled:opacity-50"
                      >
                        CONTINUE TO PAYMENT <ArrowRight size={20} />
                      </button>
                    </div>
                  </div>
                )}

                {/* Step 2: Payment Method */}
                {step === 2 && (
                  <div className="space-y-8">
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                      {Object.entries(paymentDetails).map(([key, value]) => (
                        <button
                          key={key}
                          onClick={() => setPaymentMethod(key)}
                          className={cn(
                            "flex flex-col items-center gap-4 p-6 rounded-3xl border transition-all",
                            paymentMethod === key 
                              ? "bg-primary/10 border-primary text-primary" 
                              : "glass border-white/5 text-muted-foreground hover:border-white/20"
                          )}
                        >
                          <value.icon size={32} />
                          <span className="font-bold text-sm uppercase tracking-wider">{value.label}</span>
                        </button>
                      ))}
                    </div>

                    {paymentMethod && (
                      <motion.div
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="p-8 glass border-primary/20 rounded-3xl text-center space-y-4"
                      >
                        <p className="text-xs font-bold uppercase tracking-[0.2em] text-primary">Transfer Details</p>
                        <div>
                          <p className="text-3xl font-black text-white tracking-widest">
                            {paymentDetails[paymentMethod as keyof typeof paymentDetails].number}
                          </p>
                          <p className="text-sm text-muted-foreground mt-1">
                            Account Name: {paymentDetails[paymentMethod as keyof typeof paymentDetails].name}
                          </p>
                        </div>
                        <div className="pt-4 border-t border-white/5">
                          <p className="text-sm text-white mb-4">Please transfer the total of <span className="text-primary font-black">${totalPrice.toFixed(2)}</span></p>
                          
                          <label className={cn(
                            "w-full py-4 rounded-2xl border-2 border-dashed flex items-center justify-center gap-3 cursor-pointer transition-all",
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
                                <CheckCircle2 size={20} />
                                RECEIPT ATTACHED
                              </>
                            ) : (
                              <>
                                <Upload size={20} />
                                UPLOAD PAYMENT RECEIPT
                              </>
                            )}
                          </label>
                          <p className="text-[10px] text-muted-foreground mt-3 uppercase tracking-tighter">
                            Payment is required before we can process your order.
                          </p>
                        </div>
                      </motion.div>
                    )}

                    <div className="flex gap-4 pt-6">
                      <button
                        onClick={() => setStep(1)}
                        className="flex-1 py-4 glass text-white font-black rounded-2xl flex items-center justify-center gap-2"
                      >
                        <ArrowLeft size={20} /> BACK
                      </button>
                      <button
                        disabled={!paymentMethod || !receiptUploaded || isSubmitting}
                        onClick={handleFinalSubmit}
                        className="flex-[2] py-4 bg-primary text-background font-black rounded-2xl flex items-center justify-center gap-2 hover:scale-[1.02] transition-all disabled:opacity-50"
                      >
                        {isSubmitting ? (
                          <div className="w-6 h-6 border-2 border-background border-t-transparent rounded-full animate-spin" />
                        ) : (
                          <>CONFIRM PAYMENT & ORDER <CheckCircle2 size={20} /></>
                        )}
                      </button>
                    </div>
                  </div>
                )}
              </>
            )}
          </div>

          {/* Cart Summary (Always visible except on success) */}
          {!isSuccess && (
            <div className="p-6 bg-accent/10 border-t border-white/5 flex items-center justify-between">
              <div className="flex items-center gap-4">
                <div className="flex -space-x-3">
                  {cart.slice(0, 3).map((item, i) => (
                    <div key={i} className="w-8 h-8 rounded-full border-2 border-background overflow-hidden relative glass">
                      <Image src={item.image} alt="" fill className="object-cover" />
                    </div>
                  ))}
                </div>
                <span className="text-sm font-bold text-muted-foreground">{totalItems} Items Selected</span>
              </div>
              <div className="text-right">
                <p className="text-xs text-muted-foreground uppercase tracking-widest">Total Amount</p>
                <p className="text-xl font-black text-white">${totalPrice.toFixed(2)}</p>
              </div>
            </div>
          )}
        </motion.div>
      </div>
    </AnimatePresence>
  );
};

export default CheckoutModal;
