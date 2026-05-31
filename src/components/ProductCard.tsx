import React, { useState } from 'react';
import { motion } from 'motion/react';
import { Star, ShoppingBag, Eye, Heart } from 'lucide-react';
import { Product } from '../types';

interface ProductCardProps {
  key?: React.Key;
  product: Product;
  onOpenDetails: (product: Product) => void;
  onQuickBuy: (product: Product) => void;
  isLiked?: boolean;
  onToggleLike?: () => void;
}

export default function ProductCard({ 
  product, 
  onOpenDetails, 
  onQuickBuy,
  isLiked = false,
  onToggleLike
}: ProductCardProps) {

  return (
    <motion.div
      layout
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -20 }}
      transition={{ duration: 0.3 }}
      className="bg-[#111111] rounded-2xl overflow-hidden shadow-md hover:shadow-2xl transition-all duration-300 border border-[#222222] group relative flex flex-col h-full"
    >
      {/* Badges */}
      <div className="absolute top-3 left-3 z-10 flex flex-col gap-1.5">
        {product.isNew && (
          <span className="bg-[#f27d26] text-white text-[10px] font-bold uppercase tracking-wider px-2.5 py-1 rounded-full shadow-sm">
            New Arrival
          </span>
        )}
        {product.isPopular && (
          <span className="bg-white text-black text-[10px] font-bold uppercase tracking-wider px-2.5 py-1 rounded-full shadow-sm">
            Best Seller
          </span>
        )}
      </div>

      {/* Heart buttons */}
      <button
        onClick={(e) => {
          e.stopPropagation();
          if (onToggleLike) {
            onToggleLike();
          }
        }}
        className="absolute top-3 right-3 z-10 p-2 bg-black/60 backdrop-blur-md rounded-full shadow-sm hover:bg-black/90 text-zinc-300 hover:text-[#f27d26] transition-all duration-200 border border-zinc-800 cursor-pointer"
        title={isLiked ? "Remove from wishlist" : "Add to wishlist"}
      >
        <Heart size={16} fill={isLiked ? '#f27d26' : 'none'} className={isLiked ? 'text-[#f27d26] scale-110 transition-transform duration-200' : 'transition-transform duration-200'} />
      </button>

      {/* Image Container with Hover Overlay */}
      <div className="relative overflow-hidden aspect-[4/5] bg-zinc-950 cursor-pointer" onClick={() => onOpenDetails(product)}>
        <motion.img
          src={product.image}
          alt={product.name}
          className="w-full h-full object-cover"
          whileHover={{ scale: 1.08, filter: 'brightness(1.05)' }}
          transition={{ duration: 0.45, ease: 'easeOut' }}
          loading="lazy"
          onError={(e) => {
            e.currentTarget.onerror = null;
            e.currentTarget.src = 'https://images.unsplash.com/photo-1578932750294-f5075e85f44a?q=80&w=500&auto=format&fit=crop';
          }}
        />
        
        {/* Hover Quick Actions */}
        <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center gap-3">
          <motion.button
            whileHover={{ scale: 1.15, rotate: 2 }}
            whileTap={{ scale: 0.95 }}
            onClick={(e) => {
              e.stopPropagation();
              onOpenDetails(product);
            }}
            className="p-3 bg-white text-black rounded-full shadow-md hover:bg-[#f27d26] hover:text-white transition-colors duration-200 transform translate-y-4 group-hover:translate-y-0"
            title="Quick View"
          >
            <Eye size={18} />
          </motion.button>
          <motion.button
            whileHover={{ scale: 1.15, rotate: -2 }}
            whileTap={{ scale: 0.95 }}
            onClick={(e) => {
              e.stopPropagation();
              onQuickBuy(product);
            }}
            className="p-3 bg-[#f27d26] text-white rounded-full shadow-md hover:bg-white hover:text-black transition-colors duration-200 transform translate-y-4 group-hover:translate-y-0"
            title="Instant Buy"
          >
            <ShoppingBag size={18} />
          </motion.button>
        </div>
      </div>

      {/* Content Info */}
      <div className="p-4 flex flex-col flex-grow">
        <div className="flex items-center justify-between gap-1 text-[11px] font-mono tracking-wide text-zinc-500 font-bold uppercase">
          <span>{product.category}</span>
          <div className="flex items-center gap-0.5 text-amber-500">
            <Star size={10} fill="currentColor" />
            <span className="text-zinc-400 font-medium">{product.rating}</span>
          </div>
        </div>

        <h3
          onClick={() => onOpenDetails(product)}
          className="text-base font-bold mt-1 text-white line-clamp-1 group-hover:text-[#f27d26] transition-colors cursor-pointer"
        >
          {product.name}
        </h3>

        <div className="mt-auto pt-4 flex items-center justify-between border-t border-[#222222]">
          <div>
            <span className="text-[10px] text-zinc-500 block font-mono">PRICE</span>
            <span className="text-lg font-black text-[#f27d26]">NPR {product.price.toLocaleString()}</span>
          </div>

          <button
            onClick={() => onQuickBuy(product)}
            className="px-4 py-2 text-xs font-bold bg-white text-black rounded-xl hover:bg-[#f27d26] hover:text-white transition-all duration-300 flex items-center gap-1.5 active:scale-95 cursor-pointer"
          >
            Buy Now
          </button>
        </div>
      </div>
    </motion.div>
  );
}
