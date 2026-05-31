import React, { useState, FormEvent } from 'react';
import { motion } from 'motion/react';
import { X, ShoppingBag, Trash2, ArrowRight, ShieldCheck, Ticket } from 'lucide-react';
import { CartItem } from '../types';

interface CartSidebarProps {
  isOpen: boolean;
  onClose: () => void;
  cart: CartItem[];
  onUpdateQty: (index: number, quantity: number) => void;
  onRemoveItem: (index: number) => void;
  onCheckout: (couponDiscountPercent: number, appliedCoupon: string) => void;
  deliveryCost: number;
}

export default function CartSidebar({
  isOpen,
  onClose,
  cart,
  onUpdateQty,
  onRemoveItem,
  onCheckout,
  deliveryCost,
}: CartSidebarProps) {
  const [coupon, setCoupon] = useState('');
  const [discountPercent, setDiscountPercent] = useState(0);
  const [couponError, setCouponError] = useState('');
  const [appliedCoupon, setAppliedCoupon] = useState('');

  const handleApplyCoupon = (e: FormEvent) => {
    e.preventDefault();
    const cleanCoupon = coupon.trim().toUpperCase();

    if (cleanCoupon === 'NEPAL10') {
      setDiscountPercent(10);
      setAppliedCoupon('NEPAL10');
      setCouponError('');
    } else if (cleanCoupon === 'DRAZZFEST') {
      setDiscountPercent(15);
      setAppliedCoupon('DRAZZFEST');
      setCouponError('');
    } else {
      setCouponError('Invalid coupon. Try “NEPAL10” or “DRAZZFEST”');
      setDiscountPercent(0);
      setAppliedCoupon('');
    }
  };

  const handleRemoveCoupon = () => {
    setCoupon('');
    setDiscountPercent(0);
    setAppliedCoupon('');
    setCouponError('');
  };

  const subtotal = cart.reduce((sum, item) => sum + item.product.price * item.quantity, 0);
  const discountAmount = Math.round((subtotal * discountPercent) / 100);
  const grandTotal = subtotal - discountAmount + (subtotal > 0 ? deliveryCost : 0);

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 overflow-hidden">
      {/* Backdrop */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        onClick={onClose}
        className="absolute inset-0 bg-black/85 backdrop-blur-xs cursor-pointer"
      />

      <div className="absolute inset-y-0 right-0 max-w-full flex">
        <motion.div
          initial={{ x: '100%' }}
          animate={{ x: 0 }}
          exit={{ x: '100%' }}
          transition={{ type: 'spring', damping: 25, stiffness: 220 }}
          className="w-screen max-w-md bg-[#111111] border-l border-[#222222] shadow-2xl flex flex-col h-full relative"
        >
          {/* Header */}
          <div className="p-5 border-b border-[#222222] flex items-center justify-between">
            <div className="flex items-center gap-2.5">
              <div className="p-2 bg-[#f27d26]/10 rounded-xl text-[#f27d26]">
                <ShoppingBag size={18} />
              </div>
              <div>
                <h3 className="text-lg font-black text-white tracking-tight">Your Cart</h3>
                <p className="text-xs text-zinc-500">
                  {cart.length === 0 ? 'Empty cart' : `${cart.length} item${cart.length > 1 ? 's' : ''} added`}
                </p>
              </div>
            </div>

            <button
              onClick={onClose}
              className="p-1 px-2.5 text-xs font-bold text-zinc-400 hover:text-[#f27d26] uppercase border border-zinc-800 bg-[#161616] rounded-lg transition cursor-pointer"
            >
              Close
            </button>
          </div>

          {/* Cart Contents */}
          <div className="flex-1 overflow-y-auto p-5 space-y-4">
            {cart.length === 0 ? (
              <div className="flex flex-col items-center justify-center h-full text-center py-10">
                <div className="w-16 h-16 bg-[#161616] rounded-full flex items-center justify-center text-zinc-700 mb-4 border border-dashed border-zinc-800">
                  <ShoppingBag size={24} />
                </div>
                <h4 className="text-white font-bold text-base">Your cart is dry</h4>
                <p className="text-xs text-zinc-500 max-w-xs mt-1.5 px-4 leading-relaxed">
                  Start physical exploration across Nepal Premium streetwear, casual wear & custom designs to stock items.
                </p>
                <button
                  onClick={onClose}
                  className="mt-6 px-5 py-2.5 bg-white hover:bg-[#f27d26] hover:text-white text-black text-xs font-bold uppercase rounded-xl transition cursor-pointer"
                >
                  Start Shopping
                </button>
              </div>
            ) : (
              cart.map((item, idx) => (
                <div key={idx} className="flex gap-4 p-3 bg-zinc-950 rounded-2xl relative border border-[#222222] group">
                  <div className="w-16 h-20 rounded-xl overflow-hidden bg-zinc-900 flex-shrink-0 relative">
                    <img 
                      src={item.product.image} 
                      alt={item.product.name} 
                      className="w-full h-full object-cover" 
                      onError={(e) => {
                        e.currentTarget.onerror = null;
                        e.currentTarget.src = 'https://images.unsplash.com/photo-1578932750294-f5075e85f44a?q=80&w=200&auto=format&fit=crop';
                      }}
                    />
                  </div>

                  <div className="flex-1 min-w-0">
                    <h4 className="text-sm font-bold text-white truncate leading-tight pr-5">{item.product.name}</h4>
                    <div className="flex gap-2.5 mt-1">
                      <span className="text-[10px] bg-[#111111] border border-zinc-800 rounded px-1.5 font-bold uppercase text-zinc-400">
                        {item.size}
                      </span>
                      <span className="text-[10px] bg-[#111111] border border-zinc-800 rounded px-1.5 font-bold uppercase text-zinc-400 truncate max-w-[80px]">
                        {item.color}
                      </span>
                    </div>

                    <div className="flex items-center justify-between mt-3">
                      <div className="flex items-center border border-zinc-800 rounded-lg overflow-hidden bg-zinc-900 scale-90 origin-left">
                        <button
                          onClick={() => onUpdateQty(idx, Math.max(1, item.quantity - 1))}
                          className="px-2 py-0.5 hover:bg-zinc-800 text-zinc-400 font-semibold text-xs cursor-pointer"
                        >
                          -
                        </button>
                        <span className="px-2 font-black text-xs text-white min-w-[20px] text-center">
                          {item.quantity}
                        </span>
                        <button
                          onClick={() => onUpdateQty(idx, item.quantity + 1)}
                          className="px-2 py-0.5 hover:bg-zinc-800 text-zinc-400 font-semibold text-xs cursor-pointer"
                        >
                          +
                        </button>
                      </div>

                      <span className="text-sm font-black text-[#f27d26] font-sans">
                        NPR {(item.product.price * item.quantity).toLocaleString()}
                      </span>
                    </div>
                  </div>

                  <button
                    onClick={() => onRemoveItem(idx)}
                    className="absolute top-2 right-2 text-zinc-500 hover:text-[#f27d26] p-1.5 rounded-lg opacity-0 group-hover:opacity-100 transition-opacity cursor-pointer"
                    title="Remove from cart"
                  >
                    <Trash2 size={14} />
                  </button>
                </div>
              ))
            )}
          </div>

          {/* Checkout pricing and Promos */}
          {cart.length > 0 && (
            <div className="p-5 border-t border-[#222222] bg-[#0c0c0c] space-y-4">
              {/* Promo Coupon Module */}
              {!appliedCoupon ? (
                <form onSubmit={handleApplyCoupon} className="flex gap-2">
                  <div className="relative flex-1">
                    <Ticket className="absolute left-3.5 top-1/2 -translate-y-1/2 text-zinc-500" size={14} />
                    <input
                      type="text"
                      placeholder="Coupon (NEPAL10 / DRAZZFEST)"
                      className="w-full bg-[#111111] border border-zinc-800 rounded-xl pl-9 pr-3 py-2 text-xs uppercase font-bold text-white outline-none focus:ring-1 focus:ring-[#f27d26]"
                      value={coupon}
                      onChange={(e) => setCoupon(e.target.value)}
                    />
                  </div>
                  <button
                    type="submit"
                    className="bg-white hover:bg-[#f27d26] hover:text-white text-black text-xs font-bold uppercase rounded-xl px-4 py-2 transition cursor-pointer"
                  >
                    Apply
                  </button>
                </form>
              ) : (
                <div className="bg-[#f27d26]/10 border border-thin border-[#f27d26]/20 px-3.5 py-2.5 rounded-xl flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <Ticket className="text-[#f27d26]" size={15} />
                    <div>
                      <span className="text-[10px] text-[#f27d26] uppercase font-black tracking-wide block">
                        COUPON APPLIED
                      </span>
                      <span className="text-xs font-bold text-white">{appliedCoupon} ({discountPercent}% Off)</span>
                    </div>
                  </div>
                  <button onClick={handleRemoveCoupon} className="text-xs text-[#f27d26] hover:underline hover:text-white cursor-pointer">
                    Remove
                  </button>
                </div>
              )}

              {couponError && <p className="text-[11px] text-red-500 font-semibold pl-1">{couponError}</p>}

              {/* Cost breakups */}
              <div className="space-y-2 border-t border-zinc-800/50 pt-2.5 text-xs text-zinc-400">
                <div className="flex justify-between">
                  <span>Bag Subtotal</span>
                  <span className="font-bold text-white">NPR {subtotal.toLocaleString()}</span>
                </div>

                {discountAmount > 0 && (
                  <div className="flex justify-between text-[#f27d26] font-semibold">
                    <span>Discount Coupon ({discountPercent}%)</span>
                    <span>- NPR {discountAmount.toLocaleString()}</span>
                  </div>
                )}

                <div className="flex justify-between">
                  <span>Country Delivery Charge</span>
                  <span className="font-bold text-white">NPR {deliveryCost.toLocaleString()}</span>
                </div>

                <div className="border-t border-zinc-800 pt-3 flex justify-between text-base font-black text-white font-sans">
                  <span>Grand Total</span>
                  <span>NPR {grandTotal.toLocaleString()}</span>
                </div>
              </div>

              {/* Proceed buttons */}
              <button
                onClick={() => onCheckout(discountPercent, appliedCoupon)}
                className="w-full bg-[#f27d26] hover:bg-white hover:text-black py-4 rounded-2xl font-black text-xs uppercase tracking-widest flex items-center justify-center gap-2 transition duration-300 shadow-md transform hover:-translate-y-0.5 cursor-pointer"
              >
                Proceed to Checkout
                <ArrowRight size={14} />
              </button>

              <div className="flex items-center justify-center gap-1.5 text-[10px] text-zinc-550 pt-1">
                <ShieldCheck size={12} className="text-emerald-500" />
                <span>Eligible for Secure Cash on Delivery (COD) in Nepal</span>
              </div>
            </div>
          )}
        </motion.div>
      </div>
    </div>
  );
}
