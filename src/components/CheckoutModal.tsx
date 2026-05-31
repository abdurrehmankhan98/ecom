import React, { useState, useEffect, FormEvent } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X, CreditCard, ShoppingBag, ShieldCheck, CheckCircle2, QrCode, Smartphone } from 'lucide-react';
import { CartItem, Product, UserProfile, Order } from '../types';

interface CheckoutModalProps {
  onClose: () => void;
  checkoutItems: { product: Product; quantity: number; size: string; color: string }[];
  userProfile: UserProfile | null;
  onOrderConfirmed: (newOrder: Order) => void;
  couponDiscountPercent: number;
  appliedCoupon: string;
  deliveryCost: number;
}

export default function CheckoutModal({
  onClose,
  checkoutItems,
  userProfile,
  onOrderConfirmed,
  couponDiscountPercent,
  appliedCoupon,
  deliveryCost,
}: CheckoutModalProps) {
  // Shipping Form States pre-filled from logged-in user profile
  const [fullName, setFullName] = useState('');
  const [phone, setPhone] = useState('');
  const [address, setAddress] = useState('');
  const [city, setCity] = useState('Kathmandu');
  const [paymentMethod, setPaymentMethod] = useState<'Cash on Delivery' | 'eSewa' | 'Khalti'>('Cash on Delivery');

  // Multi-step Payment Simulation States
  const [activeStep, setActiveStep] = useState<'shipping' | 'wallet_login' | 'wallet_otp' | 'success'>('shipping');
  const [walletPhone, setWalletPhone] = useState('');
  const [walletPin, setWalletPin] = useState('');
  const [walletOtp, setWalletOtp] = useState('');
  const [otpError, setOtpError] = useState('');
  const [smsNotification, setSmsNotification] = useState<string | null>(null);

  // Set initial fields from profile
  useEffect(() => {
    if (userProfile) {
      setFullName(userProfile.fullName || '');
      setPhone(userProfile.phone || '');
      setAddress(userProfile.address || '');
      setCity(userProfile.city || 'Kathmandu');
    }
  }, [userProfile]);

  // Pricing calculations
  const subtotal = checkoutItems.reduce((sum, item) => sum + item.product.price * item.quantity, 0);
  const discountAmount = Math.round((subtotal * couponDiscountPercent) / 100);
  const grandTotal = subtotal - discountAmount + deliveryCost;

  const handleBeginConfirm = (e: FormEvent) => {
    e.preventDefault();
    if (!fullName || !phone || !address) return;

    if (paymentMethod === 'Cash on Delivery') {
      finalizeOrder();
    } else {
      // Direct eSewa/Khalti digital gateway simulation!
      setWalletPhone(phone);
      setActiveStep('wallet_login');
    }
  };

  const handleWalletLogin = (e: FormEvent) => {
    e.preventDefault();
    if (!walletPhone || !walletPin) return;

    // Trigger local simulated SMS bubble
    setActiveStep('wallet_otp');
    setTimeout(() => {
      setSmsNotification(
        `[SMS] FROM : ${paymentMethod === 'eSewa' ? 'eSewa' : 'Khalti'}-SMS\nVerification code: 582490. Do not share.`
      );
    }, 1000);
  };

  const handleVerifyOtp = (e: FormEvent) => {
    e.preventDefault();
    if (walletOtp === '582490' || walletOtp === '1234' || walletOtp.length === 6) {
      finalizeOrder();
    } else {
      setOtpError('Try entering the 6-digit OTP code received in the notification box!');
    }
  };

  const finalizeOrder = () => {
    const orderItems = checkoutItems.map((item) => ({
      productId: item.product.id,
      name: item.product.name,
      image: item.product.image,
      price: item.product.price,
      quantity: item.quantity,
      size: item.size,
      color: item.color,
    }));

    const newOrder: Order = {
      id: `DRZ-${Math.floor(100000 + Math.random() * 900000)}`,
      date: new Date().toLocaleString('en-US', {
        month: 'short',
        day: 'numeric',
        year: 'numeric',
        hour: 'numeric',
        minute: 'numeric',
        hour12: true,
      }),
      timestamp: Date.now(),
      items: orderItems,
      shippingDetails: {
        fullName,
        phone,
        address,
        city,
      },
      paymentMethod,
      deliveryCost,
      discount: discountAmount,
      total: grandTotal,
      status: 'Pending',
    };

    onOrderConfirmed(newOrder);
    setActiveStep('success');
  };

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 bg-black/85 backdrop-blur-md flex justify-center items-center z-50 p-4 overflow-y-auto cursor-pointer"
      onClick={onClose}
    >
      <motion.div
        initial={{ scale: 0.95, y: 25 }}
        animate={{ scale: 1, y: 0 }}
        exit={{ scale: 0.95, y: 25 }}
        className="bg-[#111111] border border-zinc-800 text-white rounded-3xl w-full max-w-4xl overflow-hidden relative cursor-default shadow-2xl flex flex-col md:flex-row max-h-[92vh]"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Floating Simulated SMS alert banner standard inside sandbox */}
        <AnimatePresence>
          {smsNotification && (
            <motion.div
              initial={{ y: -80, opacity: 0 }}
              animate={{ y: 20, opacity: 1 }}
              exit={{ y: -80, opacity: 0 }}
              className="absolute top-0 inset-x-0 mx-auto max-w-xs bg-zinc-900 border border-thin border-zinc-800 text-white p-3.5 rounded-2xl shadow-xl z-50 flex flex-col pointer-events-auto"
            >
              <div className="flex justify-between items-center pb-1.5 border-b border-white/10 mb-1">
                <span className="text-[10px] font-bold text-[#f27d26] font-mono tracking-widest">✉️ NEW MSG RECEIVED</span>
                <button
                  onClick={() => setSmsNotification(null)}
                  className="text-zinc-400 hover:text-white text-[10px] font-bold uppercase cursor-pointer"
                >
                  Dismiss
                </button>
              </div>
              <p className="text-[11px] font-mono whitespace-pre-line text-emerald-300 leading-snug">
                {smsNotification}
              </p>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Cancel corner button */}
        {activeStep !== 'success' && (
          <button
            onClick={onClose}
            className="absolute right-4 top-4 z-20 p-2 bg-zinc-900 border border-zinc-800 hover:bg-zinc-800 rounded-full text-zinc-400 hover:text-white transition cursor-pointer"
          >
            <X size={16} />
          </button>
        )}

        {/* Mode 1: Shipping and Payment Configuration Panel */}
        {activeStep === 'shipping' && (
          <>
            {/* Left Box: Shipping and Payment details */}
            <div className="w-full md:w-1/2 p-6 md:p-8 overflow-y-auto">
              <div className="mb-6 flex gap-2 items-center">
                <span className="p-1.5 bg-[#f27d26]/10 text-[#f27d26] rounded-lg">
                  <CreditCard size={16} />
                </span>
                <div>
                  <h3 className="text-lg font-black text-white tracking-tight">Checkout Bag</h3>
                  <p className="text-xs text-zinc-500">Complete standard shipping across Nepal</p>
                </div>
              </div>

              <form onSubmit={handleBeginConfirm} className="space-y-4">
                <div>
                  <label className="block text-[10px] font-bold text-zinc-500 uppercase tracking-widest mb-1">
                    Receiver Full Name
                  </label>
                  <input
                    type="text"
                    required
                    placeholder="Sameer Khan"
                    className="w-full bg-[#161616] border border-zinc-800 text-white rounded-xl px-3.5 py-2.5 text-xs focus:bg-[#202020] focus:border-[#f27d26] outline-none transition"
                    value={fullName}
                    onChange={(e) => setFullName(e.target.value)}
                  />
                </div>

                <div>
                  <label className="block text-[10px] font-bold text-zinc-500 uppercase tracking-widest mb-1">
                    Contact Phone Number (Primary)
                  </label>
                  <input
                    type="tel"
                    required
                    placeholder="+977 9800000000"
                    className="w-full bg-[#161616] border border-zinc-800 text-white rounded-xl px-3.5 py-2.5 text-xs focus:bg-[#202020] focus:border-[#f27d26] outline-none transition"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                  />
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="block text-[10px] font-bold text-zinc-500 uppercase tracking-widest mb-1">
                      Town / City
                    </label>
                    <select
                      className="w-full bg-[#161616] border border-zinc-800 text-white rounded-xl px-3.5 py-2.5 text-xs focus:bg-[#202020] focus:border-[#f27d26] outline-none transition cursor-pointer"
                      value={city}
                      onChange={(e) => setCity(e.target.value)}
                    >
                      <option value="Kathmandu">Kathmandu</option>
                      <option value="Lalitpur">Lalitpur</option>
                      <option value="Bhaktapur">Bhaktapur</option>
                      <option value="Pokhara">Pokhara</option>
                      <option value="Chitwan">Chitwan</option>
                      <option value="Dharan">Dharan</option>
                      <option value="Butwal">Butwal</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-[10px] font-bold text-zinc-500 uppercase tracking-widest mb-1">
                      Province ZIP / Area
                    </label>
                    <input
                      type="text"
                      placeholder="e.g. 44600"
                      className="w-full bg-[#161616] border border-zinc-800 text-white rounded-xl px-3.5 py-2.5 text-xs focus:bg-[#202020] focus:border-[#f27d26] outline-none transition"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-[10px] font-bold text-zinc-500 uppercase tracking-widest mb-1">
                    Full Delivery Address
                  </label>
                  <textarea
                    required
                    rows={2}
                    placeholder="House No, Street, Ward, Landmarking"
                    className="w-full bg-[#161616] border border-zinc-800 text-white rounded-xl px-3.5 py-2 text-xs focus:bg-[#202020] focus:border-[#f27d26] outline-none transition resize-none"
                    value={address}
                    onChange={(e) => setAddress(e.target.value)}
                  />
                </div>

                {/* Gateway Methods Radio Selector */}
                <div className="space-y-2 pt-2 border-t border-zinc-800">
                  <label className="block text-[10px] font-bold text-zinc-500 uppercase tracking-widest">
                    Digital Payment Gateway / Method
                  </label>
                  <div className="grid grid-cols-3 gap-2">
                    {[
                      {
                        id: 'Cash on Delivery',
                        label: 'COD',
                        desc: 'Pay at Door',
                        class: 'hover:border-zinc-500 active:scale-95',
                        activeClass: 'border-white bg-white text-black',
                      },
                      {
                        id: 'eSewa',
                        label: 'eSewa',
                        desc: 'Inst. 10s',
                        class: 'hover:border-emerald-500 active:scale-95',
                        activeClass: 'border-emerald-500 bg-emerald-500/15 text-emerald-400',
                      },
                      {
                        id: 'Khalti',
                        label: 'Khalti',
                        desc: 'Inst. 12s',
                        class: 'hover:border-purple-500 active:scale-95',
                        activeClass: 'border-purple-500 bg-purple-500/15 text-purple-400',
                      },
                    ].map((method) => {
                      const isActive = paymentMethod === method.id;
                      return (
                        <button
                          key={method.id}
                          type="button"
                          onClick={() => setPaymentMethod(method.id as any)}
                          className={`p-3 rounded-2xl border text-center transition flex flex-col items-center justify-center cursor-pointer ${
                            isActive ? method.activeClass : 'border-zinc-800 bg-[#161616] text-zinc-400'
                          } ${method.class}`}
                        >
                          <span className="text-xs font-black font-display">{method.label}</span>
                          <span className={`text-[9px] mt-0.5 ${isActive ? 'opacity-90' : 'text-zinc-500'}`}>
                            {method.desc}
                          </span>
                        </button>
                      );
                    })}
                  </div>
                </div>

                <button
                  type="submit"
                  className="w-full bg-[#f27d26] hover:bg-white hover:text-black text-white font-bold text-xs uppercase tracking-widest py-3.5 rounded-2xl transition duration-300 transform shadow-lg cursor-pointer mt-4 animate-none"
                >
                  {paymentMethod === 'Cash on Delivery'
                    ? 'Confirm Order & Ship'
                    : `Pay with ${paymentMethod}`}
                </button>
              </form>
            </div>

            {/* Right Box: Order Summary Checkout */}
            <div className="w-full md:w-1/2 bg-[#0c0c0c] p-6 md:p-8 flex flex-col justify-between border-t md:border-t-0 md:border-l border-zinc-850 overflow-y-auto">
              <div>
                <h4 className="text-xs font-bold text-zinc-500 uppercase tracking-widest mb-4">
                  Bag Summary ({checkoutItems.length})
                </h4>

                <div className="space-y-3.5 max-h-[220px] overflow-y-auto pr-1">
                  {checkoutItems.map((item, idx) => (
                    <div key={idx} className="flex gap-3 bg-[#111111] p-2.5 rounded-xl border border-zinc-800 items-center">
                      <div className="w-10 h-12 rounded bg-zinc-900 overflow-hidden flex-shrink-0">
                        <img 
                          src={item.product.image} 
                          className="w-full h-full object-cover" 
                          onError={(e) => {
                            e.currentTarget.onerror = null;
                            e.currentTarget.src = 'https://images.unsplash.com/photo-1578932750294-f5075e85f44a?q=80&w=200&auto=format&fit=crop';
                          }}
                        />
                      </div>
                      <div className="flex-1 min-w-0">
                        <p className="text-xs font-bold text-white truncate">{item.product.name}</p>
                        <p className="text-[10px] text-zinc-500">
                          Qty: {item.quantity} • Size: {item.size} • Color: {item.color}
                        </p>
                      </div>
                      <span className="text-xs font-black text-[#f27d26]">
                        NPR {(item.product.price * item.quantity).toLocaleString()}
                      </span>
                    </div>
                  ))}
                </div>
              </div>

              {/* In-depth Prices Summary */}
              <div className="space-y-2 mt-6 pt-6 border-t border-zinc-800 text-xs">
                <div className="flex justify-between text-zinc-500">
                  <span>Checkout Items Subtotal</span>
                  <span className="font-bold text-white">NPR {subtotal.toLocaleString()}</span>
                </div>

                {discountAmount > 0 && (
                  <div className="flex justify-between text-[#f27d26] font-bold">
                    <span>Applied Coupon ({appliedCoupon})</span>
                    <span>- NPR {discountAmount.toLocaleString()}</span>
                  </div>
                )}

                <div className="flex justify-between text-zinc-500">
                  <span>Nepal Delivery Charge</span>
                  <span className="font-bold text-white">NPR {deliveryCost.toLocaleString()}</span>
                </div>

                <div className="border-t border-zinc-800 pt-3.5 flex justify-between text-lg font-black text-white font-sans">
                  <span>Amount Payable</span>
                  <span className="text-[#f27d26]">NPR {grandTotal.toLocaleString()}</span>
                </div>

                <div className="flex items-center gap-1.5 justify-center py-2 text-[10px] text-zinc-550 mt-2 bg-[#111111] rounded-xl border border-zinc-800">
                  <ShieldCheck size={12} className="text-emerald-500" />
                  <span>Verified Safe Checkout Portal</span>
                </div>
              </div>
            </div>
          </>
        )}

        {/* Mode 2: Simulated eSewa / Khalti Custom Login Portal */}
        {activeStep === 'wallet_login' && (
          <div className="w-full p-8 flex flex-col justify-center items-center min-h-[350px] bg-[#111111]">
            <div className="w-full max-w-sm space-y-5">
              <div className="text-center">
                <div className="flex justify-center mb-2">
                  {paymentMethod === 'eSewa' ? (
                    <span className="bg-emerald-600 text-white font-extrabold text-lg px-4 py-1 rounded-xl tracking-wider uppercase font-display select-none">
                      eSewa Pay
                    </span>
                  ) : (
                    <span className="bg-purple-700 text-white font-extrabold text-lg px-4 py-1 rounded-xl tracking-wider uppercase font-display select-none">
                      Khalti Pay
                    </span>
                  )}
                </div>
                <h3 className="text-base font-bold text-white">Sign in to Digital Wallet</h3>
                <p className="text-xs text-zinc-500 mt-1">
                  Secure instant online payment simulation for Nepal Customers
                </p>
              </div>

              <form onSubmit={handleWalletLogin} className="space-y-3">
                <div>
                  <label className="block text-[9px] font-bold text-zinc-500 uppercase tracking-widest mb-1">
                    eSewa/Khalti Id (Phone)
                  </label>
                  <div className="relative">
                    <Smartphone className="absolute left-3.5 top-1/2 -translate-y-1/2 text-zinc-500" size={14} />
                    <input
                      type="tel"
                      required
                      placeholder="98XXXXXXXX"
                      className="w-full bg-[#161616] border border-zinc-800 rounded-xl pl-9 pr-3 py-2.5 text-xs text-white font-mono outline-none focus:bg-[#202020] focus:ring-1 focus:ring-[#f27d26]"
                      value={walletPhone}
                      onChange={(e) => setWalletPhone(e.target.value)}
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-[9px] font-bold text-zinc-500 uppercase tracking-widest mb-1">
                    Security MPIN
                  </label>
                  <input
                    type="password"
                    required
                    placeholder="••••"
                    maxLength={4}
                    className="w-full bg-[#161616] border border-zinc-800 rounded-xl px-3.5 py-2.5 text-xs text-white text-center font-mono outline-none focus:bg-[#202020] focus:ring-1 focus:ring-[#f27d26]"
                    value={walletPin}
                    onChange={(e) => setWalletPin(e.target.value)}
                  />
                </div>

                <div className="bg-[#f27d26]/10 border border-[#f27d26]/20 p-2.5 rounded-xl text-[10px] text-[#f27d26] leading-normal">
                  🔐 **Demo Safe Simulation Mode**: Enter any phone and custom pin to continue. Absolutely no real money or credentials are required.
                </div>

                <button
                  type="submit"
                  className={`w-full py-3 rounded-xl font-bold text-xs uppercase tracking-wider text-white transition cursor-pointer ${
                    paymentMethod === 'eSewa'
                      ? 'bg-emerald-600 hover:bg-emerald-700'
                      : 'bg-purple-700 hover:bg-purple-850'
                  }`}
                >
                  Request Pay OTP Verification
                </button>
              </form>

              <button
                onClick={() => setActiveStep('shipping')}
                className="w-full text-center text-xs text-zinc-500 hover:text-white hover:underline cursor-pointer"
              >
                Go Back / Select Other Payment Method
              </button>
            </div>
          </div>
        )}

        {/* Mode 3: Simulated SMS OTP input verification */}
        {activeStep === 'wallet_otp' && (
          <div className="w-full p-8 flex flex-col justify-center items-center min-h-[350px] bg-[#111111]">
            <div className="w-full max-w-sm space-y-5">
              <div className="text-center">
                <div className="w-12 h-12 bg-[#f27d26]/10 rounded-full flex items-center justify-center text-[#f27d26] mx-auto mb-3 border border-[#f27d26]/20">
                  <QrCode size={20} />
                </div>
                <h3 className="text-base font-bold text-white font-sans">Enter OTP Code</h3>
                <p className="text-xs text-zinc-500 mt-1">
                  We sent a 6-digit confirmation PIN number to {walletPhone} via our sandbox gateway.
                </p>
              </div>

              <form onSubmit={handleVerifyOtp} className="space-y-3">
                <div>
                  <label className="block text-[9px] font-bold text-zinc-500 uppercase tracking-widest text-center mb-1">
                    SMS One-Time Password (OTP)
                  </label>
                  <input
                    type="text"
                    required
                    placeholder="Enter Code"
                    maxLength={6}
                    className="w-full bg-[#161616] border border-zinc-800 text-white rounded-xl px-3.5 py-3 text-sm text-center font-black tracking-[0.4em] font-mono outline-none focus:bg-[#202020] focus:ring-1 focus:ring-[#f27d26]"
                    value={walletOtp}
                    onChange={(e) => {
                      setWalletOtp(e.target.value);
                      setOtpError('');
                    }}
                  />
                  <p className="text-[10px] text-zinc-500 text-center mt-1">
                    Try typing the code shown in the top black box or <span className="font-extrabold text-[#f27d26]">582490</span>
                  </p>
                </div>

                {otpError && <p className="text-xs text-red-500 font-bold text-center">{otpError}</p>}

                <button
                  type="submit"
                  className={`w-full py-3 rounded-xl font-bold text-xs uppercase tracking-wider text-white transition cursor-pointer ${
                    paymentMethod === 'eSewa'
                      ? 'bg-emerald-600 hover:bg-emerald-700 font-extrabold'
                      : 'bg-purple-700 hover:bg-purple-850 font-extrabold'
                  }`}
                >
                  Verify Code & Authorize Pay
                </button>
              </form>

              <button
                onClick={() => setWalletOtp('582490')}
                className="w-full text-center text-[10px] text-[#f27d26] font-extrabold hover:underline cursor-pointer"
              >
                Auto-fill Sandbox Code (582490)
              </button>
            </div>
          </div>
        )}

        {/* Mode 4: Pristine Payment Completed / Receipt overview */}
        {activeStep === 'success' && (
          <div className="w-full p-8 md:p-12 flex flex-col items-center justify-center text-center bg-[#111111]">
            <motion.div
              initial={{ scale: 0.5, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ type: 'spring', damping: 15 }}
              className="w-16 h-16 bg-emerald-500/10 rounded-full flex items-center justify-center text-emerald-500 border border-emerald-500/20 mb-5 shadow-emerald-500/5 shadow-md"
            >
              <CheckCircle2 size={36} fill="currentColor" className="text-black fill-emerald-500 animate-pulse" />
            </motion.div>

            <h3 className="text-2xl font-black text-white tracking-tight">Order Confirmed!</h3>
            <p className="text-xs text-zinc-550 max-w-sm mt-1">
              Your fashion essentials are booked securely. We are currently preparing shipment with dispatch logistics in Nepal.
            </p>

            {/* Custom Aesthetic Bill invoice breakdown */}
            <div className="w-full max-w-xs bg-zinc-950 border border-[#222222] rounded-3xl p-5 my-6 text-left text-xs space-y-3 relative font-sans">
              {/* Receipt dashes details */}
              <div className="border-b border-dashed border-zinc-800 pb-2 flex justify-between font-mono text-[10px] text-zinc-500">
                <span>RECEIPT: DRZ-SUCCESS</span>
                <span>{new Date().toLocaleDateString()}</span>
              </div>

              <div className="space-y-1.5 text-zinc-400">
                <div className="flex justify-between">
                  <span>Contact FullName</span>
                  <span className="font-semibold text-white">{fullName}</span>
                </div>
                <div className="flex justify-between">
                  <span>Ship Location</span>
                  <span className="font-semibold text-white">{address}, {city}</span>
                </div>
                <div className="flex justify-between">
                  <span>Phone</span>
                  <span className="font-semibold text-white">{phone}</span>
                </div>
                <div className="flex justify-between animate-none">
                  <span>Payment Gateway</span>
                  <span className="font-semibold text-white bg-[#f27d26]/10 px-1.5 py-0.5 rounded font-mono text-[10px] uppercase border border-[#f27d26]/20">
                    {paymentMethod}
                  </span>
                </div>
              </div>

              <div className="border-t border-[#222222] pt-3 flex justify-between font-black text-sm text-white font-sans">
                <span>Amount Paid</span>
                <span className="text-[#f27d26] text-base">NPR {grandTotal.toLocaleString()}</span>
              </div>
            </div>

            <button
              onClick={onClose}
              className="px-6 py-3.5 bg-white hover:bg-[#f27d26] hover:text-white text-black font-black text-xs uppercase tracking-widest rounded-xl transition shadow-lg shrink-0 cursor-pointer"
            >
              Back to Collections
            </button>
          </div>
        )}
      </motion.div>
    </motion.div>
  );
}
