import React from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X, Heart, Eye, ShoppingCart, Trash2, Sparkles } from 'lucide-react';
import { Product } from '../types';

interface FavoritesModalProps {
  isOpen: boolean;
  onClose: () => void;
  likedProducts: Product[];
  onToggleLike: (product: Product) => void;
  onOpenDetails: (product: Product) => void;
  onQuickBuy: (product: Product) => void;
}

export default function FavoritesModal({
  isOpen,
  onClose,
  likedProducts,
  onToggleLike,
  onOpenDetails,
  onQuickBuy,
}: FavoritesModalProps) {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      {/* Backdrop */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        onClick={onClose}
        className="absolute inset-0 bg-black/85 backdrop-blur-md cursor-pointer"
        id="favorites-modal-backdrop"
      />

      {/* Main Container */}
      <motion.div
        initial={{ opacity: 0, scale: 0.95, y: 15 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.95, y: 15 }}
        transition={{ type: 'spring', damping: 25, stiffness: 350 }}
        className="relative w-full max-w-2xl bg-[#0d0d0d] rounded-3xl border border-[#222222] shadow-2xl flex flex-col max-h-[85vh] overflow-hidden z-10"
        id="favorites-modal-panel"
      >
        {/* Aesthetic background glow */}
        <div className="absolute top-0 right-1/4 w-72 h-72 bg-[#f27d26]/5 rounded-full filter blur-3xl pointer-events-none" />
        <div className="absolute bottom-0 left-1/4 w-72 h-72 bg-indigo-500/5 rounded-full filter blur-3xl pointer-events-none" />

        {/* Header */}
        <div className="p-6 border-b border-[#222222] flex items-center justify-between relative z-10">
          <div className="flex items-center gap-3">
            <div className="p-2.5 bg-[#f27d26]/10 rounded-xl text-[#f27d26] flex items-center justify-center relative">
              <Heart size={20} fill="#f27d26" className="animate-pulse" />
              <span className="absolute -top-1 -right-1 flex h-4 w-4 items-center justify-center rounded-full bg-indigo-600 text-[9px] font-black font-mono text-white shadow-sm ring-2 ring-[#0d0d0d]">
                {likedProducts.length}
              </span>
            </div>
            <div>
              <h3 className="text-xl font-black text-white tracking-tight flex items-center gap-1.5 uppercase font-sans">
                My Wishlist <Sparkles size={14} className="text-[#f27d26] animate-pulse" />
              </h3>
              <p className="text-xs text-zinc-500">Your curated high-end street apparel</p>
            </div>
          </div>

          <button
            onClick={onClose}
            className="p-2 text-zinc-400 hover:text-white bg-zinc-900 hover:bg-zinc-800 rounded-xl border border-zinc-800/80 transition-all cursor-pointer flex items-center justify-center"
            title="Close wishlist"
            id="fav-modal-close"
          >
            <X size={16} />
          </button>
        </div>

        {/* Content list */}
        <div className="flex-1 overflow-y-auto p-6 relative z-10 custom-scrollbar">
          <AnimatePresence mode="popLayout">
            {likedProducts.length === 0 ? (
              <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                className="flex flex-col items-center justify-center py-16 text-center"
                id="fav-empty-state"
              >
                <div className="w-16 h-16 rounded-full bg-[#161616] border border-zinc-800 flex items-center justify-center mb-4 text-zinc-600">
                  <Heart size={28} className="stroke-[1.5]" />
                </div>
                <h4 className="text-base font-bold text-white tracking-tight">Your Wishlist is Empty</h4>
                <p className="text-xs text-zinc-500 mt-2 max-w-sm leading-relaxed px-4">
                  Explore our modern collection of heavy hoodies, high-top sneakers, classic pants, and streetwear essential tees to curate your dream outfit.
                </p>
                <button
                  onClick={onClose}
                  className="mt-6 px-6 py-2.5 bg-gradient-to-r from-[#f27d26] to-[#ff944d] hover:brightness-105 text-white text-xs font-bold uppercase rounded-xl shadow-lg shadow-[#f27d26]/10 transition cursor-pointer"
                >
                  Start Exploring
                </button>
              </motion.div>
            ) : (
              <div className="divide-y divide-[#181818]/80 flex flex-col gap-4">
                {likedProducts.map((product) => (
                  <motion.div
                    layout
                    key={product.id}
                    initial={{ opacity: 0, x: -10 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -15, scale: 0.98 }}
                    transition={{ type: 'spring', damping: 25, stiffness: 400 }}
                    className="flex gap-4 p-3 bg-zinc-950/40 rounded-2xl border border-zinc-900 hover:border-zinc-800 hover:bg-zinc-950/80 transition-all group flex-col sm:flex-row items-center sm:items-stretch"
                  >
                    {/* Image Viewport */}
                    <div 
                      onClick={() => onOpenDetails(product)}
                      className="w-20 h-24 rounded-xl overflow-hidden bg-zinc-900 border border-zinc-800 flex-shrink-0 cursor-pointer relative"
                    >
                      <img 
                        src={product.image} 
                        alt={product.name} 
                        className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105" 
                        onError={(e) => {
                          e.currentTarget.onerror = null;
                          e.currentTarget.src = 'https://images.unsplash.com/photo-1578932750294-f5075e85f44a?q=80&w=200&auto=format&fit=crop';
                        }}
                      />
                      <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                        <Eye size={14} className="text-white" />
                      </div>
                    </div>

                    {/* Metadata */}
                    <div className="flex-1 min-w-0 flex flex-col justify-between text-center sm:text-left">
                      <div>
                        <span className="text-[9px] font-mono font-bold tracking-widest text-[#f27d26] uppercase">
                          {product.category}
                        </span>
                        <h4 
                          onClick={() => onOpenDetails(product)}
                          className="text-sm font-extrabold text-white truncate hover:text-[#f27d26] cursor-pointer"
                        >
                          {product.name}
                        </h4>
                        <p className="text-[11px] text-zinc-500 line-clamp-1 mt-1 px-4 sm:px-0">
                          {product.description}
                        </p>
                      </div>

                      <div className="flex items-center justify-center sm:justify-start gap-3 mt-1.5">
                        <span className="text-xs font-mono text-zinc-400">PRICE:</span>
                        <span className="text-sm font-black text-white">NPR {product.price.toLocaleString()}</span>
                      </div>
                    </div>

                    {/* Action Hub */}
                    <div className="flex sm:flex-col justify-end gap-2.5 flex-shrink-0 w-full sm:w-auto pt-3 sm:pt-0 border-t border-zinc-900/60 sm:border-0">
                      <button
                        onClick={() => onQuickBuy(product)}
                        className="flex-1 sm:flex-initial py-2 px-3 bg-white text-black hover:bg-[#f27d26] hover:text-white transition-all duration-200 rounded-xl text-xs font-bold flex items-center justify-center gap-1.5 cursor-pointer active:scale-95"
                        title="Instant Buy"
                      >
                        <ShoppingCart size={12} />
                        Buy Now
                      </button>

                      <div className="flex gap-2">
                        <button
                          onClick={() => onOpenDetails(product)}
                          className="flex-1 sm:flex-initial p-2 text-zinc-400 hover:text-white bg-zinc-900 hover:bg-zinc-800 rounded-xl border border-zinc-800 transition cursor-pointer flex items-center justify-center"
                          title="View product details"
                        >
                          <Eye size={13} />
                        </button>
                        <button
                          onClick={() => onToggleLike(product)}
                          className="flex-1 sm:flex-initial p-2 text-zinc-400 hover:text-red-500 bg-zinc-900 hover:bg-zinc-800 rounded-xl border border-zinc-800 transition cursor-pointer flex items-center justify-center"
                          title="Remove from wishlist"
                        >
                          <Trash2 size={13} />
                        </button>
                      </div>
                    </div>
                  </motion.div>
                ))}
              </div>
            )}
          </AnimatePresence>
        </div>

        {/* Footer info banner */}
        {likedProducts.length > 0 && (
          <div className="p-4 bg-zinc-950 border-t border-[#222222] text-center text-[10px] text-zinc-500 font-mono tracking-wide">
            ♥ HANDPICKED DESIGNS DELIVERED SECURELY WORLDWIDE BY DRAZZ EXPORT ♥
          </div>
        )}
      </motion.div>
    </div>
  );
}
