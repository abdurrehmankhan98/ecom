import React, { useState, FormEvent } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X, Star, ShoppingCart, Check, Heart, HelpCircle, Award, RefreshCw, ShieldCheck, ChevronLeft, ChevronRight } from 'lucide-react';
import { Product } from '../types';

interface ProductDetailsModalProps {
  product: Product;
  onClose: () => void;
  onAddToCart: (product: Product, quantity: number, size: string, color: string) => void;
  onInstantBuy: (product: Product, size: string, color: string) => void;
}

export default function ProductDetailsModal({
  product,
  onClose,
  onAddToCart,
  onInstantBuy,
}: ProductDetailsModalProps) {
  const [selectedImageIdx, setSelectedImageIdx] = useState(0);
  const [selectedSize, setSelectedSize] = useState(product.sizes[0] || 'M');
  const [selectedColor, setSelectedColor] = useState(product.colors[0]?.name || '');
  const [quantity, setQuantity] = useState(1);
  const [activeTab, setActiveTab] = useState<'details' | 'guide' | 'reviews'>('details');

  const handlePrevImage = () => {
    if (product.images && product.images.length > 0) {
      setSelectedImageIdx((prev) => (prev === 0 ? product.images!.length - 1 : prev - 1));
    }
  };

  const handleNextImage = () => {
    if (product.images && product.images.length > 0) {
      setSelectedImageIdx((prev) => (prev === product.images!.length - 1 ? 0 : prev + 1));
    }
  };

  // Size Calculator State
  const [calcHeight, setCalcHeight] = useState('');
  const [calcWeight, setCalcWeight] = useState('');
  const [calcOutcome, setCalcOutcome] = useState<string | null>(null);

  const calculateSize = (e: FormEvent) => {
    e.preventDefault();
    const h = parseFloat(calcHeight);
    const w = parseFloat(calcWeight);

    if (isNaN(h) || isNaN(w) || h <= 0 || w <= 0) {
      setCalcOutcome('Invalid values');
      return;
    }

    // Interactive custom sizing recommending algorithm for shoes vs apparel
    let recommended = 'M';
    if (product.category === 'Shoes') {
      if (h < 165) {
        recommended = '39';
      } else if (h >= 165 && h <= 175) {
        recommended = w < 70 ? '41' : '42';
      } else {
        recommended = '43';
      }
    } else {
      if (h < 165) {
        recommended = w < 60 ? 'S' : 'M';
      } else if (h >= 165 && h <= 178) {
        recommended = w < 72 ? 'M' : 'L';
      } else {
        recommended = w < 85 ? 'L' : 'XL';
      }
    }

    setCalcOutcome(recommended);
    setSelectedSize(recommended); // Automatically select it
  };

  const handlesAddToCart = () => {
    onAddToCart(product, quantity, selectedSize, selectedColor);
  };

  const handleBuyNow = () => {
    onInstantBuy(product, selectedSize, selectedColor);
  };

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 bg-black/80 backdrop-blur-sm flex justify-center items-center z-50 p-4 md:p-6 cursor-pointer"
      onClick={onClose}
    >
      <motion.div
        initial={{ scale: 0.95, y: 20 }}
        animate={{ scale: 1, y: 0 }}
        exit={{ scale: 0.95, y: 20 }}
        transition={{ type: 'spring', damping: 25, stiffness: 300 }}
        className="bg-[#111111] border border-[#222222] rounded-3xl w-full max-w-5xl overflow-hidden relative cursor-default shadow-2xl flex flex-col md:flex-row max-h-[90vh] md:max-h-[85vh]"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute right-4 top-4 z-20 p-2.5 bg-[#111111]/90 backdrop-blur-md rounded-full shadow hover:bg-zinc-800 text-zinc-300 transition border border-zinc-850"
        >
          <X size={20} />
        </button>

        {/* Left Side: Images Viewport */}
        <div className="w-full md:w-1/2 p-6 flex flex-col gap-4 bg-zinc-950 overflow-y-auto">
          <div className="relative aspect-[4/5] w-full rounded-2xl overflow-hidden bg-[#111111] shadow-inner group/canvas">
            <AnimatePresence mode="wait">
              <motion.img
                key={selectedImageIdx}
                src={product.images ? product.images[selectedImageIdx] : product.image}
                alt={product.name}
                initial={{ opacity: 0, scale: 1.06, filter: 'blur(4px)' }}
                animate={{ opacity: 1, scale: 1, filter: 'blur(0px)' }}
                exit={{ opacity: 0, scale: 0.96 }}
                transition={{ duration: 0.35, ease: 'easeOut' }}
                className="w-full h-full object-cover absolute inset-0"
                onError={(e) => {
                  e.currentTarget.onerror = null;
                  e.currentTarget.src = 'https://images.unsplash.com/photo-1578932750294-f5075e85f44a?q=80&w=500&auto=format&fit=crop';
                }}
              />
            </AnimatePresence>

            {/* Floating Navigation Overlays for 10 Image Perspectives */}
            {product.images && product.images.length > 1 && (
              <>
                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    handlePrevImage();
                  }}
                  className="absolute left-3 top-1/2 -translate-y-1/2 p-2 rounded-full bg-black/60 hover:bg-black/80 hover:scale-105 text-white transition border border-white/10 z-10 opacity-0 group-hover/canvas:opacity-100 cursor-pointer flex items-center justify-center shadow-lg"
                  title="Previous Perspective"
                >
                  <ChevronLeft size={16} className="stroke-[2.5]" />
                </button>
                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    handleNextImage();
                  }}
                  className="absolute right-3 top-1/2 -translate-y-1/2 p-2 rounded-full bg-black/60 hover:bg-black/80 hover:scale-105 text-white transition border border-white/10 z-10 opacity-0 group-hover/canvas:opacity-100 cursor-pointer flex items-center justify-center shadow-lg"
                  title="Next Perspective"
                >
                  <ChevronRight size={16} className="stroke-[2.5]" />
                </button>

                {/* Perspective Counter Indicator */}
                <div className="absolute bottom-3 right-3 bg-black/75 backdrop-blur-md px-2.5 py-1 rounded-lg text-[9px] font-bold font-mono text-zinc-300 tracking-wider border border-white/10">
                  LOOK <span className="text-[#f27d26]">{selectedImageIdx + 1}</span> / {product.images.length}
                </div>
              </>
            )}
          </div>

          {/* Alternate Previews Carousel */}
          {product.images && product.images.length > 1 && (
            <div className="flex gap-2.5 overflow-x-auto pb-1 mt-1">
              {product.images.map((img, idx) => (
                <button
                  key={idx}
                  onClick={() => setSelectedImageIdx(idx)}
                  className={`relative w-20 h-20 rounded-xl overflow-hidden flex-shrink-0 border-2 transition cursor-pointer ${
                    idx === selectedImageIdx ? 'border-[#f27d26] ring-2 ring-[#f27d26]/10' : 'border-transparent opacity-85 hover:opacity-100 hover:scale-105'
                  }`}
                >
                  <img 
                    src={img} 
                    alt={`Preview ${idx}`} 
                    className="w-full h-full object-cover" 
                    onError={(e) => {
                      e.currentTarget.onerror = null;
                      e.currentTarget.src = 'https://images.unsplash.com/photo-1578932750294-f5075e85f44a?q=80&w=200&auto=format&fit=crop';
                    }}
                  />
                </button>
              ))}
            </div>
          )}

          {/* Core Values row */}
          <div className="grid grid-cols-3 gap-2 mt-2">
            <div className="bg-[#111111] p-3 rounded-xl border border-zinc-850 flex flex-col items-center text-center">
              <Award size={18} className="text-[#f27d26] mb-1" />
              <span className="text-[10px] font-bold uppercase text-white">
                {product.category === 'Shoes' ? 'Vibram Grip' : '100% Cotton'}
              </span>
              <span className="text-[9px] text-zinc-500 mt-0.5">
                {product.category === 'Shoes' ? 'Orthotic Fit' : 'Premium Combed'}
              </span>
            </div>
            <div className="bg-[#111111] p-3 rounded-xl border border-zinc-850 flex flex-col items-center text-center">
              <RefreshCw size={18} className="text-[#f27d26] mb-1" />
              <span className="text-[10px] font-bold uppercase text-white">Easy Returns</span>
              <span className="text-[9px] text-zinc-500 mt-0.5">7-Day Guarantee</span>
            </div>
            <div className="bg-[#111111] p-3 rounded-xl border border-zinc-850 flex flex-col items-center text-center">
              <ShieldCheck size={18} className="text-[#f27d26] mb-1" />
              <span className="text-[10px] font-bold uppercase text-white">Secure Order</span>
              <span className="text-[9px] text-zinc-500 mt-0.5">Cash on Delivery</span>
            </div>
          </div>
        </div>

        {/* Right Side: Configuration & Details */}
        <div className="w-full md:w-1/2 p-6 md:p-8 flex flex-col overflow-y-auto justify-between bg-[#111111] border-t md:border-t-0 md:border-l border-zinc-850">
          <div>
            <div className="flex items-center gap-2">
              <span className="px-3 py-1 bg-[#f27d26]/10 text-[#f27d26] rounded-full font-mono font-bold text-[11px] uppercase tracking-wider">
                {product.category}
              </span>
              <div className="flex items-center text-amber-500 gap-0.5 ml-auto">
                <Star size={14} fill="currentColor" />
                <span className="text-sm font-bold text-white">{product.rating}</span>
                <span className="text-xs text-zinc-500">({product.reviewsCount} reviews)</span>
              </div>
            </div>

            <h2 className="text-2xl md:text-3xl font-black mt-3 text-white tracking-tight leading-tight">
              {product.name}
            </h2>

            <div className="mt-3 flex items-baseline gap-2.5">
              <span className="text-3xl font-black text-[#f27d26]">NPR {product.price.toLocaleString()}</span>
              <span className="text-sm text-zinc-500 line-through">NPR {(product.price * 1.2).toFixed(0)}</span>
              <span className="text-xs font-bold text-[#f27d26] uppercase tracking-widest ml-2 bg-[#f27d26]/10 px-2 py-0.5 rounded-md">
                Save 20%
              </span>
            </div>

            {/* Custom Interactive Tabs */}
            <div className="flex border-b border-zinc-850 my-5 gap-4">
              {[
                { id: 'details', label: 'Item Detail' },
                { id: 'guide', label: 'Fit Recommendation' },
                { id: 'reviews', label: 'User Feedback' },
              ].map((tab) => (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id as any)}
                  className={`pb-2.5 text-xs font-bold tracking-wider uppercase border-b-2 transition-all cursor-pointer ${
                    activeTab === tab.id
                      ? 'border-[#f27d26] text-[#f27d26]'
                      : 'border-transparent text-zinc-500 hover:text-white'
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>

            {/* Tab Contents */}
            <div className="min-h-[110px] text-sm text-zinc-350 leading-relaxed max-h-[160px] overflow-y-auto pr-1">
              {activeTab === 'details' && (
                <div className="space-y-2">
                  <p>{product.description}</p>
                  <ul className="text-xs space-y-1 mt-2 text-zinc-500 list-disc list-inside">
                    {product.category === 'Shoes' ? (
                      <>
                        <li>Constructed with vulcanized natural rubber traction outer grip.</li>
                        <li>Twin-cushioned shock absorbing orthotic inner arch support.</li>
                        <li>Reinforced double-stitching along authentic leather/canvas joints.</li>
                      </>
                    ) : (
                      <>
                        <li>Constructed with bio-washed non-shrinkable cotton.</li>
                        <li>Designed & manufactured specifically in Nepal.</li>
                        <li>Twin needle stitching at sleeves and bottom hem for long life.</li>
                      </>
                    )}
                  </ul>
                </div>
              )}

              {activeTab === 'guide' && (
                <div>
                  <p className="mb-3 text-xs leading-normal text-zinc-400">
                    Enter physical metrics below and Online Shoppi smart sizing engine recommends you matching custom measurements!
                  </p>
                  <form onSubmit={calculateSize} className="grid grid-cols-2 gap-2 items-end bg-[#0a0a0a] p-3 rounded-2xl border border-zinc-850">
                    <div>
                      <label className="block text-[10px] font-bold text-zinc-500 uppercase mb-1">Height (cm)</label>
                      <input
                        type="number"
                        placeholder="e.g. 172"
                        className="w-full bg-[#111111] border border-zinc-800 rounded-xl px-2.5 py-1.5 text-xs text-white focus:ring-1 focus:ring-[#f27d26] outline-none"
                        value={calcHeight}
                        onChange={(e) => setCalcHeight(e.target.value)}
                        required
                      />
                    </div>
                    <div>
                      <label className="block text-[10px] font-bold text-zinc-500 uppercase mb-1">Weight (kg)</label>
                      <input
                        type="number"
                        placeholder="e.g. 68"
                        className="w-full bg-[#111111] border border-zinc-800 rounded-xl px-2.5 py-1.5 text-xs text-white focus:ring-1 focus:ring-[#f27d26] outline-none"
                        value={calcWeight}
                        onChange={(e) => setCalcWeight(e.target.value)}
                        required
                      />
                    </div>
                    <button
                      type="submit"
                      className="col-span-2 bg-white text-black hover:bg-[#f27d26] hover:text-white text-[11px] font-bold uppercase tracking-wider py-2 rounded-xl transition cursor-pointer"
                    >
                      Calculate Size & Auto-Select
                    </button>
                  </form>

                  {calcOutcome && (
                    <div className="mt-3 bg-[#f27d26]/10 border border-[#f27d26]/20 p-2.5 rounded-xl text-center">
                      <span className="text-[11px] text-[#f27d26] uppercase font-black tracking-wider block">Recommended Size</span>
                      <span className="text-xl font-black text-white block">{calcOutcome}</span>
                    </div>
                  )}
                </div>
              )}

              {activeTab === 'reviews' && (
                <div className="space-y-4">
                  {[
                    { name: 'Anish S.', text: 'Absolutely love the embroidery. Perfect streetwear aesthetic for Kathmandu evenings!', rating: 5 },
                    { name: 'Sujata K.', text: 'Feels extremely premium, not cheap like other standard Daraz sellers. Will buy more.', rating: 4 },
                  ].map((rev, index) => (
                    <div key={index} className="border-b border-zinc-800 pb-2 last:border-0">
                      <div className="flex items-center justify-between">
                        <span className="font-bold text-white text-xs">{rev.name}</span>
                        <div className="flex text-amber-500 gap-0.5">
                          {Array.from({ length: rev.rating }).map((_, i) => (
                            <Star key={i} size={10} fill="currentColor" />
                          ))}
                        </div>
                      </div>
                      <p className="text-xs text-zinc-500 mt-1">{rev.text}</p>
                    </div>
                  ))}
                </div>
              )}
            </div>

            {/* Custom Colors Select */}
            <div className="mt-6">
              <span className="text-xs font-bold text-zinc-500 uppercase tracking-widest block mb-1">
                Select Color: <span className="text-white">{selectedColor}</span>
              </span>
              <div className="flex gap-2">
                {product.colors.map((color) => (
                  <button
                    key={color.name}
                    onClick={() => setSelectedColor(color.name)}
                    className={`relative w-8 h-8 rounded-full flex items-center justify-center transition border border-zinc-800 ${
                      selectedColor === color.name ? 'ring-2 ring-[#f27d26] scale-105' : 'hover:scale-105'
                    } ${color.class}`}
                    title={color.name}
                  >
                    {selectedColor === color.name && (
                      <Check size={12} className={color.name === 'Pure White' ? 'text-black' : 'text-white'} />
                    )}
                  </button>
                ))}
              </div>
            </div>

            {/* Sizes Select */}
            <div className="mt-6">
              <span className="text-xs font-bold text-zinc-500 uppercase tracking-widest block mb-2">
                Select Size: <span className="text-white">{selectedSize}</span>
              </span>
              <div className="flex gap-2">
                {product.sizes.map((size) => (
                  <button
                    key={size}
                    onClick={() => setSelectedSize(size)}
                    className={`w-12 h-12 rounded-xl text-xs font-black transition cursor-pointer border ${
                      selectedSize === size
                        ? 'bg-white text-black border-white shadow-md'
                        : 'bg-zinc-900 text-zinc-400 border-zinc-800 hover:bg-zinc-800 hover:border-zinc-500 hover:text-white'
                    }`}
                  >
                    {size}
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Quantity and Checkout Group Buttons */}
          <div className="mt-8 border-t border-zinc-800 pt-6">
            <div className="flex items-center gap-4 mb-4">
              <span className="text-xs font-bold text-zinc-500 uppercase tracking-widest">Quantity</span>
              <div className="flex items-center border border-zinc-800 rounded-xl overflow-hidden bg-zinc-950">
                <button
                  onClick={() => setQuantity(Math.max(1, quantity - 1))}
                  className="px-3.5 py-2 font-bold hover:bg-zinc-800 text-zinc-400 transition cursor-pointer"
                >
                  -
                </button>
                <span className="px-4 font-black font-sans text-sm text-white min-w-[30px] text-center">
                  {quantity}
                </span>
                <button
                  onClick={() => setQuantity(quantity + 1)}
                  className="px-3.5 py-2 font-bold hover:bg-zinc-800 text-zinc-400 transition cursor-pointer"
                >
                  +
                </button>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-3.5">
              <button
                onClick={handlesAddToCart}
                className="w-full border border-zinc-800 text-white bg-transparent hover:border-[#f27d26] hover:bg-[#f27d26]/10 py-3.5 rounded-2xl font-bold tracking-wider text-xs uppercase flex items-center justify-center gap-2 transition duration-200 cursor-pointer"
              >
                <ShoppingCart size={15} />
                Add to Cart
              </button>
              <button
                onClick={handleBuyNow}
                className="w-full bg-[#f27d26] hover:bg-white hover:text-black text-white py-3.5 rounded-2xl font-bold tracking-wider text-xs uppercase flex items-center justify-center gap-2 transition duration-200 cursor-pointer shadow-lg"
              >
                Buy Now
              </button>
            </div>
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
}
