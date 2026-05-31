import { useState, useEffect, FormEvent } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  Search,
  User,
  ShoppingBag,
  History,
  Phone,
  Mail,
  MapPin,
  ArrowRight,
  TrendingUp,
  Package,
  Clock,
  Menu,
  X,
  Sparkles,
  Percent,
  Instagram,
  Facebook,
  Send,
  CheckCircle,
  Globe,
  Heart,
  MessageCircle,
} from 'lucide-react';

import { PRODUCTS } from './data';
import { Product, CartItem, Order, UserProfile, Toast } from './types';
import ProductCard from './components/ProductCard';
import ProductDetailsModal from './components/ProductDetailsModal';
import CartSidebar from './components/CartSidebar';
import LoginModal from './components/LoginModal';
import CheckoutModal from './components/CheckoutModal';
import OrderHistoryModal from './components/OrderHistoryModal';
import ToastNotification from './components/ToastNotification';
import FavoritesModal from './components/FavoritesModal';

export default function App() {
  // Consts
  const DELIVERY_COST = 180;

  // Toast System states
  const [toasts, setToasts] = useState<Toast[]>([]);

  const showToast = (message: string, type: 'success' | 'info' | 'warning' | 'error' = 'success', title?: string) => {
    const id = Math.random().toString(36).substring(2, 9);
    setToasts((prev) => [...prev, { id, message, type, title }]);
  };

  const handleDismissToast = (id: string) => {
    setToasts((prev) => prev.filter((t) => t.id !== id));
  };

  // Search & Filtering States
  const [search, setSearch] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');

  // Interactive Active Products & Cart States
  const [products, setProducts] = useState<Product[]>(PRODUCTS);
  const [cart, setCart] = useState<CartItem[]>([]);
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);

  // Authentication Shipping Profile states
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [userProfile, setUserProfile] = useState<UserProfile | null>(null);

  // checkout items container (supports direct checkout or full cart checkout)
  const [checkoutItems, setCheckoutItems] = useState<{ product: Product; quantity: number; size: string; color: string }[]>([]);

  // Persistent tracking historic orders in localstorage
  const [orders, setOrders] = useState<Order[]>([]);

  // Modal Toggle states
  const [showLogin, setShowLogin] = useState(false);
  const [showCart, setShowCart] = useState(false);
  const [showCheckout, setShowCheckout] = useState(false);
  const [showOrdersTab, setShowOrdersTab] = useState(false);
  const [showFavorites, setShowFavorites] = useState(false);
  const [likedIds, setLikedIds] = useState<number[]>([]);

  // Checkout coupon inheritance states
  const [checkoutCouponDiscountPercent, setCheckoutCouponDiscountPercent] = useState(0);
  const [checkoutAppliedCoupon, setCheckoutAppliedCoupon] = useState('');

  // Mobile menu responsive state
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  // Contact Form States
  const [contactForm, setContactForm] = useState({ name: '', email: '', subject: 'General Inquiry', message: '' });
  const [isContactSubmitting, setIsContactSubmitting] = useState(false);
  const [contactSubmitted, setContactSubmitted] = useState(false);

  const handleContactSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!contactForm.name || !contactForm.email || !contactForm.message) {
      return;
    }
    setIsContactSubmitting(true);
    // Simulate premium high-end secure network response
    setTimeout(() => {
      setIsContactSubmitting(false);
      setContactSubmitted(true);
      // Reset form after a few moments
      setTimeout(() => {
        setContactForm({ name: '', email: '', subject: 'General Inquiry', message: '' });
        setContactSubmitted(false);
      }, 5000);
    }, 1200);
  };

  // Animated background lookbook slider state for Nepal fashion
  const [heroImageIdx, setHeroImageIdx] = useState(0);
  const heroImages = [
    'https://images.unsplash.com/photo-1496747611176-843222e1e57c?q=80&w=1600&auto=format&fit=crop',
    'https://images.unsplash.com/photo-1511556532299-8f662fc26c06?q=80&w=1600&auto=format&fit=crop',
    'https://images.unsplash.com/photo-1509631179647-0177331693ae?q=80&w=1600&auto=format&fit=crop'
  ];

  useEffect(() => {
    const timer = setInterval(() => {
      setHeroImageIdx((prev) => (prev + 1) % 3);
    }, 4500);
    return () => clearInterval(timer);
  }, []);

  // Load starting session from local storage on mount
  useEffect(() => {
    try {
      const storedUser = localStorage.getItem('onlineshoppi_user') || localStorage.getItem('drazz_user');
      if (storedUser) {
        const profile = JSON.parse(storedUser);
        setUserProfile(profile);
        setIsLoggedIn(true);
      }

      const storedOrders = localStorage.getItem('onlineshoppi_orders') || localStorage.getItem('drazz_orders');
      if (storedOrders) {
        setOrders(JSON.parse(storedOrders));
      }

      const storedCart = localStorage.getItem('onlineshoppi_cart') || localStorage.getItem('drazz_cart');
      if (storedCart) {
        setCart(JSON.parse(storedCart));
      }

      const storedLiked = localStorage.getItem('onlineshoppi_liked');
      if (storedLiked) {
        setLikedIds(JSON.parse(storedLiked));
      }
    } catch (e) {
      console.error('LocalStorage load indices failed', e);
    }
  }, []);

  // Real-time Order fulfillment demo simulator: auto transition Pending orders to Shipped after 1 minute
  useEffect(() => {
    const checkInterval = setInterval(() => {
      const now = Date.now();
      let updatedAny = false;

      setOrders((currentOrders) => {
        const nextOrders = currentOrders.map((order) => {
          if (order.status === 'Pending' && order.timestamp && now - order.timestamp >= 60000) {
            updatedAny = true;
            showToast(
              `Demo Fulfillment: Order #${order.id.split('-')[1]} has automatically been processed and shipped!`,
              'success',
              'Real-time Dispatch'
            );
            return { ...order, status: 'Shipped' as const };
          }
          return order;
        });

        if (updatedAny) {
          try {
            localStorage.setItem('onlineshoppi_orders', JSON.stringify(nextOrders));
          } catch (e) {
            console.warn(e);
          }
          return nextOrders;
        }
        return currentOrders;
      });
    }, 2500); // Check every 2.5 seconds

    return () => clearInterval(checkInterval);
  }, []);

  // Save Cart updates
  const saveCart = (newCart: CartItem[]) => {
    setCart(newCart);
    try {
      localStorage.setItem('onlineshoppi_cart', JSON.stringify(newCart));
    } catch (e) {
      console.error(e);
    }
  };

  // Add Item to E-commerce Cart
  const handleAddToCart = (product: Product, quantity: number, size: string, color: string) => {
    const existingIdx = cart.findIndex(
      (item) => item.product.id === product.id && item.size === size && item.color === color
    );

    let updatedCart = [...cart];
    if (existingIdx > -1) {
      updatedCart[existingIdx].quantity += quantity;
    } else {
      updatedCart.push({ product, quantity, size, color });
    }

    saveCart(updatedCart);
    setSelectedProduct(null); // Close detail modal
    setShowCart(true); // Pop-up cart immediately to display addition feedback
    showToast(
      `"${product.name}" (${size} / ${color}) successfully added to your shopping bag.`,
      'success',
      'Added To Bag'
    );
  };

  // Update Cart Quantity
  const handleUpdateCartQty = (idx: number, quantity: number) => {
    let updatedCart = [...cart];
    updatedCart[idx].quantity = quantity;
    saveCart(updatedCart);
  };

  // Remove Cart Item
  const handleRemoveCartItem = (idx: number) => {
    const updatedCart = cart.filter((_, i) => i !== idx);
    saveCart(updatedCart);
  };

  // Toggle product like inside state & storage
  const handleToggleLike = (product: Product) => {
    setLikedIds((prev) => {
      const isLiked = prev.includes(product.id);
      let next: number[];
      if (isLiked) {
        next = prev.filter((id) => id !== product.id);
        showToast(
          `"${product.name}" removed from your wishlist.`,
          'info',
          'Wishlist Update'
        );
      } else {
        next = [...prev, product.id];
        showToast(
          `"${product.name}" added to your wishlist!`,
          'success',
          'Wishlist Update'
        );
      }
      try {
        localStorage.setItem('onlineshoppi_liked', JSON.stringify(next));
      } catch (e) {
        console.warn(e);
      }
      return next;
    });
  };

  // Instant direct "Buy Now" flow on Product Detail or Card View
  const handleInstantBuy = (product: Product, size: string = 'S', color: string = '') => {
    const selectedColor = color || product.colors[0]?.name || 'Standard';
    const selectedSize = size || product.sizes[0] || 'M';

    // Prepare direct single checkout items list bypassing cart
    setCheckoutItems([{ product, quantity: 1, size: selectedSize, color: selectedColor }]);
    
    // Reset coupons for direct buy
    setCheckoutCouponDiscountPercent(0);
    setCheckoutAppliedCoupon('');

    setSelectedProduct(null); // Dismiss details modal

    if (!isLoggedIn) {
      setShowLogin(true);
    } else {
      setShowCheckout(true);
    }
  };

  // Cart transition to checkout
  const handleCartToCheckout = (couponDiscountPercent: number, appliedCoupon: string) => {
    if (cart.length === 0) return;

    // Map checkout items from current full cart list
    setCheckoutItems(
      cart.map((item) => ({
        product: item.product,
        quantity: item.quantity,
        size: item.size,
        color: item.color,
      }))
    );

    setCheckoutCouponDiscountPercent(couponDiscountPercent);
    setCheckoutAppliedCoupon(appliedCoupon);
    setShowCart(false);

    if (!isLoggedIn) {
      setShowLogin(true);
    } else {
      setShowCheckout(true);
    }
  };

  // Standard login actions callback
  const handleLoginSuccess = (profile: UserProfile) => {
    setUserProfile(profile);
    setIsLoggedIn(true);
    setShowLogin(false);

    try {
      localStorage.setItem('onlineshoppi_user', JSON.stringify(profile));
    } catch (e) {
      console.warn(e);
    }

    // If checkoutItems list was queued, transition instantly to delivery forms
    if (checkoutItems.length > 0) {
      setShowCheckout(true);
    }
  };

  // Clear current authenticated session
  const handleLogout = () => {
    setIsLoggedIn(false);
    setUserProfile(null);
    try {
      localStorage.removeItem('onlineshoppi_user');
    } catch (e) {
      console.warn(e);
    }
    setIsMobileMenuOpen(false);
  };

  // Finishes Order submission and adds back to logs
  const handleOrderConfirmed = (newOrder: Order) => {
    const updatedOrders = [newOrder, ...orders];
    setOrders(updatedOrders);
    try {
      localStorage.setItem('onlineshoppi_orders', JSON.stringify(updatedOrders));
    } catch (err) {
      console.warn(err);
    }

    // Clear cart if the items checked out match the entire existing cart contents (standard clean sweep)
    const isFullCartCheckout =
      checkoutItems.length === cart.length &&
      checkoutItems.every((item) =>
        cart.some(
          (c) =>
            c.product.id === item.product.id &&
            c.size === item.size &&
            c.color === item.color &&
            c.quantity === item.quantity
        )
      );

    if (isFullCartCheckout) {
      saveCart([]);
    }

    showToast(
      `Order #${newOrder.id.substring(0, 8).toUpperCase()} successfully recorded. Sourcing premium packaging...`,
      'success',
      'Checkout Success'
    );
  };

  // Mock order cancellation
  const handleCancelOrder = (orderId: string) => {
    const updatedOrders = orders.map((order) => {
      if (order.id === orderId) {
        return { ...order, status: 'Cancelled' as const };
      }
      return order;
    });

    setOrders(updatedOrders);
    try {
      localStorage.setItem('onlineshoppi_orders', JSON.stringify(updatedOrders));
    } catch (e) {
      console.warn(e);
    }
    showToast(
      `Order #${orderId.substring(0, 8).toUpperCase()} has been successfully cancelled.`,
      'warning',
      'Order Cancelled'
    );
  };

  // Mock order status update
  const handleUpdateOrderStatus = (orderId: string, status: Order['status']) => {
    const updatedOrders = orders.map((order) => {
      if (order.id === orderId) {
        return { ...order, status };
      }
      return order;
    });

    setOrders(updatedOrders);
    try {
      localStorage.setItem('onlineshoppi_orders', JSON.stringify(updatedOrders));
    } catch (e) {
      console.warn(e);
    }
    showToast(
      `Order #${orderId.substring(0, 8).toUpperCase()} status successfully shifted to "${status}".`,
      'success',
      'Status Updated'
    );
  };

  // Final category tags and filter list query
  const categories = ['All', 'Hoodies', 'T-Shirts', 'Pants', 'Jackets', 'Shoes'];

  const filteredProducts = products.filter((product) => {
    const matchesSearch = product.name.toLowerCase().includes(search.toLowerCase());
    const matchesCategory = selectedCategory === 'All' || product.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  return (
    <div className="min-h-screen bg-[#050505] text-[#ffffff] font-sans flex flex-col selection:bg-[#f27d26]/40 selection:text-white">
      
      {/* Dynamic Promotion Banner */}
      <div className="bg-[#f27d26] text-white text-center py-2 px-6 text-xs font-bold tracking-widest uppercase flex items-center justify-center gap-2 overflow-hidden relative">
        <Sparkles size={14} className="animate-spin text-yellow-300" />
        <span>DARAZ STYLE SELLING • GET 15% OFF USE PROMO CODE: <span className="underline text-yellow-300">DRAZZFEST</span></span>
        <Sparkles size={14} className="animate-bounce text-yellow-300" />
      </div>

      {/* Navigation Header bar */}
      <nav className="sticky top-0 z-40 bg-[#111111]/90 backdrop-blur-md border-b border-[#222222] px-6 py-4 flex justify-between items-center transition-all duration-300">
        <div className="flex items-center gap-10">
          <div>
            <div className="flex items-center gap-2">
              <span className="text-2xl font-black bg-white text-black px-4 py-1 rounded-xl tracking-tight font-display">
                Online Shoppi
              </span>
              <span className="text-[10px] bg-[#f27d26]/10 text-[#f27d26] border border-thin border-[#f27d26]/20 font-bold uppercase tracking-wider px-2 py-0.5 rounded-full font-mono">
                Store
              </span>
            </div>
            <p className="text-[10px] text-zinc-500 mt-1 uppercase font-bold tracking-widest font-mono">
              Nepal Streetwear Hub
            </p>
          </div>

          {/* Desktop Filtering Categories directly embedded in Header */}
          <div className="hidden lg:flex items-center gap-1.5 bg-zinc-950/60 border border-[#222222] p-1 rounded-xl">
            {categories.map((c) => (
              <button
                key={c}
                onClick={() => setSelectedCategory(c)}
                className={`px-4.5 py-1.5 text-xs font-bold tracking-wider rounded-lg uppercase transition-all whitespace-nowrap cursor-pointer ${
                  selectedCategory === c
                    ? 'bg-white text-black shadow-xs'
                    : 'text-zinc-500 hover:text-white hover:bg-zinc-900'
                }`}
              >
                {c}
              </button>
            ))}
          </div>
        </div>

        {/* Search, Cart, Authentication logs */}
        <div className="flex items-center gap-4">
          <div className="relative hidden md:block w-64">
            <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 text-zinc-500" size={15} />
            <input
              type="text"
              placeholder="Search local catalog..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-full bg-[#111111] border border-zinc-800 rounded-xl pl-9 pr-4 py-2 text-xs text-white focus:bg-zinc-950 focus:border-[#f27d26] outline-none transition"
            />
            {search && (
              <button
                onClick={() => setSearch('')}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-[10px] font-black text-zinc-500 hover:text-white uppercase"
              >
                Clear
              </button>
            )}
          </div>

          {/* Cart Bag Counter Toggle Button */}
          <button
            onClick={() => setShowCart(true)}
            className="p-3 border border-zinc-800 bg-[#111111] hover:bg-zinc-800 text-white rounded-xl relative transition group cursor-pointer"
            title="Open Bag"
          >
            <ShoppingBag size={16} className="group-hover:scale-105 transition" />
            {cart.length > 0 && (
              <span className="absolute -top-1.5 -right-1.5 bg-[#f27d26] text-white font-extrabold text-[9px] rounded-full w-5 h-5 flex items-center justify-center border-2 border-[#111111] font-sans animate-bounce">
                {cart.reduce((sum, item) => sum + item.quantity, 0)}
              </span>
            )}
          </button>

          {/* Wishlist / Favorites Toggle button */}
          <button
            onClick={() => setShowFavorites(true)}
            className="p-3 border border-zinc-800 bg-[#111111] hover:bg-zinc-800 text-white rounded-xl relative transition group cursor-pointer flex items-center justify-center"
            title="Wishlist"
            id="wishlist-header-btn"
          >
            <Heart size={16} fill={likedIds.length > 0 ? '#f27d26' : 'none'} className={`group-hover:scale-110 transition duration-200 ${likedIds.length > 0 ? 'text-[#f27d26]' : 'text-zinc-300'}`} />
            {likedIds.length > 0 && (
              <span className="absolute -top-1.5 -right-1.5 bg-indigo-600 text-white font-extrabold text-[9px] rounded-full w-5 h-5 flex items-center justify-center border-2 border-[#111111] font-sans">
                {likedIds.length}
              </span>
            )}
          </button>

          {/* User orders tab logs button */}
          <button
            onClick={() => setShowOrdersTab(true)}
            className="p-3 border border-zinc-800 bg-[#111111] hover:bg-zinc-800 text-white rounded-xl relative transition group hidden sm:flex items-center gap-1.5 text-xs font-bold cursor-pointer"
            title="Track Orders"
          >
            <History size={16} className="group-hover:rotate-12 transition-transform text-[#f27d26]" />
            <span>Track ({orders.length})</span>
          </button>

          <div className="h-8 w-px bg-zinc-850 hidden sm:block" />

          {/* Authentication session */}
          {isLoggedIn && userProfile ? (
            <div className="hidden sm:flex items-center gap-3">
              <div className="text-right">
                <span className="text-[10px] font-mono text-zinc-500 block uppercase font-bold tracking-widest">
                  SHIPPING ACCOUNT
                </span>
                <span className="text-xs font-black text-white truncate block max-w-[120px]">
                  {userProfile.fullName}
                </span>
              </div>
              <button
                onClick={handleLogout}
                className="px-3.5 py-1.5 text-[10px] font-bold text-red-500 hover:text-red-400 border border-red-500/20 hover:bg-red-500/10 rounded-xl transition cursor-pointer"
              >
                Logout
              </button>
            </div>
          ) : (
            <button
              onClick={() => {
                setCheckoutItems([]); // Reset checkout target if just standard login
                setShowLogin(true);
              }}
              className="bg-white hover:bg-[#f27d26] hover:text-white text-black font-bold text-xs uppercase tracking-wider px-5 py-2.5 rounded-xl transition transform hover:scale-102 flex items-center gap-2 shadow-xs cursor-pointer"
            >
              <User size={13} />
              Login
            </button>
          )}

          {/* Mobile hamburger menu toggle */}
          <button
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            className="lg:hidden p-2.5 border border-zinc-800 bg-[#111111] rounded-xl text-zinc-300 hover:bg-zinc-800 transition cursor-pointer"
          >
            {isMobileMenuOpen ? <X size={18} /> : <Menu size={18} />}
          </button>
        </div>
      </nav>

      {/* Mobile Responsive Header Drawer panel overlay */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            className="lg:hidden border-b border-[#222222] bg-[#111111] px-6 py-4 space-y-4 shadow-md overflow-hidden z-30"
          >
            {/* Search Input */}
            <div className="relative">
              <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 text-zinc-500" size={14} />
              <input
                type="text"
                placeholder="Search products..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className="w-full bg-zinc-900 border border-zinc-800 rounded-xl pl-9 pr-4 py-2 text-xs text-white focus:bg-black focus:border-[#f27d26] outline-none"
              />
            </div>

            {/* Categories scroll row */}
            <div className="space-y-1.5">
              <p className="text-[10px] font-bold text-zinc-500 uppercase tracking-widest">Select Category</p>
              <div className="flex gap-1.5 overflow-x-auto pb-1 scrollbar-none">
                {categories.map((c) => (
                  <button
                    key={c}
                    onClick={() => {
                      setSelectedCategory(c);
                      setIsMobileMenuOpen(false);
                    }}
                    className={`px-4 py-1.5 text-xs font-bold tracking-wider rounded-lg uppercase transition-all whitespace-nowrap cursor-pointer ${
                      selectedCategory === c ? 'bg-white text-black' : 'bg-zinc-900 text-zinc-500 border border-zinc-800'
                    }`}
                  >
                    {c}
                  </button>
                ))}
              </div>
            </div>

            {/* Direct Orders Logs & Logout links */}
            <div className="pt-3 border-t border-[#222222] flex flex-col sm:flex-row justify-between sm:items-center gap-3 text-xs">
              <div className="flex flex-col sm:flex-row gap-3 sm:gap-6">
                <button
                  onClick={() => {
                    setShowOrdersTab(true);
                    setIsMobileMenuOpen(false);
                  }}
                  className="flex items-center gap-2 font-bold text-zinc-300 cursor-pointer"
                >
                  <History size={16} className="text-[#f27d26] hover:rotate-12" />
                  <span>Track Custom Orders ({orders.length})</span>
                </button>

                <button
                  onClick={() => {
                    setShowFavorites(true);
                    setIsMobileMenuOpen(false);
                  }}
                  className="flex items-center gap-2 font-bold text-zinc-300 cursor-pointer"
                >
                  <Heart size={16} fill={likedIds.length > 0 ? '#f27d26' : 'none'} className={likedIds.length > 0 ? 'text-[#f27d26]' : 'text-zinc-500'} />
                  <span>My Wishlist ({likedIds.length})</span>
                </button>
              </div>

              {isLoggedIn && userProfile ? (
                <div className="flex items-center gap-2.5">
                  <span className="font-semibold text-white text-[11px] truncate max-w-[100px]">
                    {userProfile.fullName}
                  </span>
                  <button onClick={handleLogout} className="text-red-500 font-bold hover:underline cursor-pointer">
                    Logout
                  </button>
                </div>
              ) : null}
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Hero Section */}
      <section className="relative overflow-hidden bg-black text-white min-h-[500px] flex items-center md:rounded-3xl md:mx-6 md:mt-6">
        <div className="absolute inset-0 opacity-40 overflow-hidden">
          <AnimatePresence mode="wait">
            <motion.img
              key={heroImageIdx}
              src={heroImages[heroImageIdx]}
              initial={{ opacity: 0, scale: 1.15 }}
              animate={{ opacity: 0.45, scale: 1.05 }}
              exit={{ opacity: 0, scale: 1 }}
              transition={{ duration: 0.9, ease: 'easeOut' }}
              className="w-full h-full object-cover select-none absolute inset-0"
              alt="Online Shoppi Streetwear Showcase"
            />
          </AnimatePresence>
          <div className="absolute inset-0 bg-gradient-to-r from-black via-black/90 to-transparent" />
        </div>

        <div className="relative z-10 max-w-7xl mx-auto px-6 py-20 md:py-24 grid md:grid-cols-2 gap-10 items-center">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
          >
            <p className="uppercase tracking-[0.4em] text-[#f27d26] font-extrabold text-[11px] mb-3 font-mono">
              ★ Premium Streetwear Collectibles ★
            </p>

            <h2 className="text-4xl sm:text-5xl md:text-6xl font-black leading-tight tracking-tight font-display">
              Wear Confidence.<br />Rule the Streets.
            </h2>

            <p className="mt-5 text-sm md:text-base text-gray-300 max-w-xl leading-relaxed">
              Explore premium apparel meticulously designed for urban citizens in Nepal. Standardized, comfortable cotton hoodies, combed basic essential tees, durable cargo designs, and timeless denim layers fit for any season.
            </p>

            <div className="flex flex-wrap gap-3.5 mt-8">
              <button
                onClick={() => {
                  const el = document.getElementById('collection-grid');
                  if (el) el.scrollIntoView({ behavior: 'smooth' });
                }}
                className="bg-white text-black hover:bg-[#f27d26] hover:text-white px-7 py-3.5 rounded-2xl font-bold tracking-wider text-xs uppercase flex items-center gap-2 transition duration-300 shadow-md transform hover:-translate-y-0.5 cursor-pointer animate-pulse"
              >
                Shop Collection
                <ArrowRight size={14} />
              </button>

              <button
                onClick={() => {
                  const el = document.getElementById('logistics-section');
                  if (el) el.scrollIntoView({ behavior: 'smooth' });
                }}
                className="border border-white/40 hover:border-white px-6 py-3.5 rounded-2xl font-bold tracking-wider text-xs uppercase hover:bg-white/10 transition cursor-pointer"
              >
                Track Logistics
              </button>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.7 }}
            className="grid grid-cols-2 gap-4"
          >
            <motion.img
              animate={{ y: [0, -12, 0] }}
              transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
              src="https://images.unsplash.com/photo-1483985988355-763728e1935b?q=80&w=620&auto=format&fit=crop"
              className="rounded-3xl h-64 md:h-72 w-full object-cover shadow-2xl transform border border-white/10 -rotate-2 hover:rotate-0 transition-transform duration-300"
              alt="Model look 1"
            />

            <motion.img
              animate={{ y: [0, 12, 0] }}
              transition={{ duration: 6, repeat: Infinity, ease: "easeInOut", delay: 1.5 }}
              src="https://images.unsplash.com/photo-1512436991641-6745cdb1723f?q=80&w=620&auto=format&fit=crop"
              className="rounded-3xl h-72 md:h-80 w-full object-cover shadow-2xl mt-8 rotate-3 hover:rotate-0 transition-transform duration-300 border border-white/10"
              alt="Model look 2"
            />
          </motion.div>
        </div>
      </section>

      {/* Selling Value Propositions row */}
      <section className="max-w-7xl mx-auto px-6 py-12 md:py-16 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 w-full">
        {[
          {
            title: 'Express Delivery',
            desc: 'Fitted courier dispatches across all 7 Provinces in Nepal.',
            icon: Package,
            iconClass: 'text-[#f27d26] bg-zinc-900',
          },
          {
            title: 'Flat Delivery Rate',
            desc: 'Fixed delivery charge only NPR 180 of any bag volumes.',
            icon: Percent,
            iconClass: 'text-[#f27d26] bg-zinc-900',
          },
          {
            title: 'Secure Ordering',
            desc: 'Construct profile addresses for instant orders checking.',
            icon: User,
            iconClass: 'text-[#f27d26] bg-zinc-900',
          },
          {
            title: 'Premium Quality',
            desc: 'Trending premium-grade organic heavyweight fabrics.',
            icon: TrendingUp,
            iconClass: 'text-[#f27d26] bg-zinc-900',
          },
        ].map((item, index) => (
          <div
            key={index}
            className="bg-[#111111] rounded-3xl p-5 border border-[#222222] hover:shadow-2xl hover:-translate-y-1 transition duration-300 flex items-start gap-4"
          >
            <div className={`p-3 rounded-2xl ${item.iconClass}`}>
              <item.icon size={18} />
            </div>
            <div>
              <h3 className="text-sm font-black text-white uppercase tracking-wide leading-none mb-1.5">{item.title}</h3>
              <p className="text-xs text-zinc-400 leading-normal">{item.desc}</p>
            </div>
          </div>
        ))}
      </section>

      {/* Main product catalogue list */}
      <section id="collection-grid" className="max-w-7xl mx-auto px-6 py-8 w-full flex-grow">
        <div className="flex flex-col sm:flex-row sm:justify-between sm:items-end mb-10 gap-4">
          <div>
            <div className="flex items-center gap-2 mb-1">
              <span className="p-1.5 bg-zinc-900 text-[#f27d26] rounded-lg border border-zinc-800">
                <Sparkles size={14} />
              </span>
              <span className="text-xs font-bold text-zinc-500 uppercase font-mono tracking-widest block">
                Trending Wear Collections
              </span>
            </div>
            <h2 className="text-3xl font-black font-display text-white tracking-tight">Trending Collection</h2>
            <p className="text-xs text-zinc-500 mt-1 max-w-sm leading-relaxed">
              Explore meticulously designed apparel and enjoy flat NPR {DELIVERY_COST} delivery charges across Nepal.
            </p>
          </div>

          {/* Interactive display helper of details */}
          <div className="bg-[#111111] border border-[#222222] text-zinc-300 px-4.5 py-3 rounded-2xl text-xs font-bold flex items-center gap-2 shadow-xs self-start sm:self-auto select-none">
            <Clock size={14} className="text-[#f27d26]" />
            <span>Estimated Country Delivery Charge: NPR {DELIVERY_COST}</span>
          </div>
        </div>

        {/* Categories scroll row inside filter for mobile quickly */}
        <div className="flex lg:hidden overflow-x-auto gap-2.5 pb-4 mb-6">
          {categories.map((c) => (
            <button
              key={c}
              onClick={() => setSelectedCategory(c)}
              className={`px-4 py-1.5 text-xs font-black rounded-xl uppercase transition-all whitespace-nowrap cursor-pointer ${
                selectedCategory === c ? 'bg-[#f27d26] text-white' : 'bg-[#111111] text-zinc-500 border border-[#222222]'
              }`}
            >
              {c}
            </button>
          ))}
        </div>

        {filteredProducts.length === 0 ? (
          <div className="flex flex-col items-center justify-center py-20 text-center bg-[#111111] rounded-3xl border border-[#222222] max-w-md mx-auto">
            <span className="text-3xl">🔍</span>
            <h4 className="text-base font-bold text-white mt-3">No matching apparel found</h4>
            <p className="text-xs text-zinc-500 mt-1.5 max-w-xs px-6">
              There are no streetwear products currently matching “{search}”. Try exploring standard categories instead!
            </p>
            <button
              onClick={() => {
                setSearch('');
                setSelectedCategory('All');
              }}
              className="mt-5 px-5 py-2.5 bg-white text-black text-xs font-bold uppercase rounded-xl hover:bg-[#f27d26] hover:text-white cursor-pointer transition-colors"
            >
              Reset Search Parameters
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 md:gap-8">
            {filteredProducts.map((product) => (
              <ProductCard
                key={product.id}
                product={product}
                onOpenDetails={(p) => setSelectedProduct(p)}
                onQuickBuy={(p) => handleInstantBuy(p)}
                isLiked={likedIds.includes(product.id)}
                onToggleLike={() => handleToggleLike(product)}
              />
            ))}
          </div>
        )}
      </section>

      {/* Logistics Delivery Banner section */}
      <section id="logistics-section" className="bg-[#111111] border border-[#222222] text-white py-16 md:py-20 mt-12 md:rounded-extra md:mx-6 md:mb-6 rounded-3xl mx-0 select-none relative overflow-hidden flex items-center">
        {/* Absolute visual patterns in background */}
        <div className="absolute inset-0 opacity-15">
          <motion.img
            src="https://images.unsplash.com/photo-1524504388940-b1c1722653e1?q=80&w=1200&auto=format&fit=crop"
            className="w-full h-full object-cover"
            alt="Fast Delivery Background"
            animate={{ scale: [1, 1.08, 1] }}
            transition={{ duration: 15, repeat: Infinity, ease: 'easeInOut' }}
          />
        </div>
        
        <div className="relative z-10 max-w-7xl mx-auto px-6 grid md:grid-cols-2 gap-10 items-center">
          <div>
            <span className="text-[10px] bg-[#f27d26] text-white font-extrabold uppercase px-3 py-1 rounded-full tracking-widest font-mono">
              ★ Logistics & Shipping ★
            </span>

            <h2 className="text-3xl md:text-5xl font-black mt-5 tracking-tight font-display leading-tight">
              Fast Delivery Across Nepal
            </h2>

            <p className="mt-5 text-sm text-gray-300 leading-relaxed max-w-xl">
              We dispatch products directly from our warehouse processing facilities securely to your destination. Track your orders easily, manage shipments with modern notifications, and pay comfortably with Cash on Delivery (COD), eSewa, or Khalti digital services.
            </p>

            <div className="mt-8 grid grid-cols-2 gap-3.5 max-w-md">
              <div className="bg-black/45 border border-zinc-900 p-4.5 rounded-2xl flex flex-col">
                <span className="text-2xl font-black text-[#f27d26] font-display">24/7</span>
                <span className="text-xs font-bold text-gray-300 mt-0.5">Order Support</span>
              </div>

              <div className="bg-black/45 border border-zinc-900 p-4.5 rounded-2xl flex flex-col">
                <span className="text-2xl font-black text-[#f27d26] font-display">NPR 180</span>
                <span className="text-xs font-bold text-gray-300 mt-0.5">Flat Delivery</span>
              </div>
            </div>
          </div>

          <div className="relative aspect-video rounded-3xl overflow-hidden shadow-2xl border border-white/10">
            <motion.img
              src="https://images.unsplash.com/photo-1524504388940-b1c1722653e1?q=80&w=800&auto=format&fit=crop"
              className="w-full h-full object-cover"
              alt="Dispatch and logistics"
              animate={{ y: [0, -6, 0] }}
              transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut' }}
            />
          </div>
        </div>
      </section>

      {/* Brand Identity, Social Grid, & Interactive Inquiry Hub */}
      <section className="max-w-7xl mx-auto px-6 py-16 md:py-24 grid grid-cols-1 lg:grid-cols-12 gap-12 items-start relative z-10">
        
        {/* Left Column: Story & Community Lookbook (About & Socials) */}
        <div className="lg:col-span-7 space-y-12">
          
          {/* About Us Sub-Card */}
          <div className="space-y-6">
            <div className="inline-flex items-center gap-2 px-3 py-1 bg-white/5 border border-zinc-800 rounded-full text-zinc-400">
              <Globe size={12} className="text-[#f27d26] animate-pulse" />
              <span className="text-[10px] uppercase tracking-wider font-extrabold font-mono">Our Streetwear Labs</span>
            </div>
            
            <h2 className="text-3xl md:text-5xl font-black tracking-tight font-display text-white">
              About <span className="text-transparent bg-clip-text bg-gradient-to-r from-white to-zinc-400">Online Shoppi</span>
            </h2>
            
            <p className="text-sm text-zinc-400 leading-relaxed max-w-xl">
              Born out of the vibrant youth culture in Kathmandu, <span className="text-white font-semibold">Online Shoppi</span> represents Nepal's premier streetwear hub. We focus on premium heavyweight textiles, bespoke fits, custom-engineered rubber outsoles, and high-fidelity streetwear essentials.
            </p>
            
            <p className="text-xs text-zinc-500 leading-relaxed max-w-xl">
              We operate end-to-end, from our design laboratory directly to our 7-province prompt delivery networks. Every purchase is protected, checked manually, and shipped with premium customized detailing as standard.
            </p>

            {/* Core Statistics Highlights */}
            <div className="grid grid-cols-3 gap-4 pt-4 max-w-lg">
              <div className="bg-[#111111] border border-zinc-850 p-4 rounded-2xl text-center">
                <span className="block text-xl md:text-2xl font-black text-[#f27d26] font-mono">15k+</span>
                <span className="text-[9px] uppercase tracking-wider text-zinc-500 font-extrabold block mt-1">Nepal Wearers</span>
              </div>
              <div className="bg-[#111111] border border-zinc-850 p-4 rounded-2xl text-center">
                <span className="block text-xl md:text-2xl font-black text-[#f27d26] font-mono">100%</span>
                <span className="text-[9px] uppercase tracking-wider text-zinc-500 font-extrabold block mt-1">Hand-Selected</span>
              </div>
              <div className="bg-[#111111] border border-zinc-850 p-4 rounded-2xl text-center">
                <span className="block text-xl md:text-2xl font-black text-[#f27d26] font-mono">7 Prov</span>
                <span className="text-[9px] uppercase tracking-wider text-zinc-500 font-extrabold block mt-1">Prompt Dispatch</span>
              </div>
            </div>
          </div>

          {/* Social Media Integration Feed */}
          <div className="space-y-6 pt-4 border-t border-zinc-900">
            <div className="flex justify-between items-end">
              <div>
                <span className="text-[10px] text-[#f27d26] font-extrabold uppercase tracking-widest font-mono">#OnlineShoppiNepal</span>
                <h3 className="text-xl md:text-2xl font-bold font-display mt-1 text-white">Community Style Stream</h3>
              </div>
              
              {/* Main Social Icons header links */}
              <div className="flex gap-2">
                <a 
                  href="https://instagram.com" 
                  target="_blank" 
                  rel="noreferrer" 
                  className="p-2 bg-zinc-900 border border-zinc-800 hover:border-zinc-700 hover:bg-zinc-800 text-zinc-300 hover:text-white rounded-xl transition-all"
                  title="Follow us on Instagram"
                >
                  <Instagram size={15} />
                </a>
                <a 
                  href="https://facebook.com" 
                  target="_blank" 
                  rel="noreferrer" 
                  className="p-2 bg-zinc-900 border border-zinc-800 hover:border-zinc-700 hover:bg-zinc-800 text-zinc-300 hover:text-white rounded-xl transition-all"
                  title="Like us on Facebook"
                >
                  <Facebook size={15} />
                </a>
              </div>
            </div>

            <p className="text-xs text-zinc-500 max-w-xl">
              Get inspired by daily outfit layouts, custom kicks styling, and local aesthetic trends. Click the heart to like, or follow official hubs to lock pre-release notifications!
            </p>

            {/* Immersive Social Stream Lookbook Slider */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              
              {/* Instagram Card 1 */}
              <motion.div 
                whileHover={{ y: -4 }}
                transition={{ duration: 0.2 }}
                className="bg-[#0e0e0e] border border-zinc-850 rounded-2xl overflow-hidden group relative"
              >
                <div className="aspect-square w-full bg-zinc-950 overflow-hidden relative">
                  <img 
                    src="https://images.unsplash.com/photo-1549298916-b41d501d3772?q=80&w=600&auto=format&fit=crop" 
                    alt="Street apparel showcase" 
                    className="w-full h-full object-cover opacity-85 group-hover:opacity-100 group-hover:scale-105 transition-all duration-500" 
                  />
                  <div className="absolute top-2.5 left-2.5 bg-black/60 backdrop-blur-md px-2 py-1 rounded-lg text-[9px] font-bold font-mono text-zinc-300 flex items-center gap-1">
                    <Instagram size={10} className="text-[#f27d26]" /> @shoppi_looks
                  </div>
                </div>
                <div className="p-3.5 flex justify-between items-center text-xs">
                  <div>
                    <span className="font-extrabold text-white block">Dunk Style Fusion</span>
                    <span className="text-[10px] text-zinc-500 mt-0.5 block font-mono">Kathmandu, NP</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <button 
                      onClick={(e) => {
                        e.currentTarget.classList.toggle('text-red-500');
                        const hCount = e.currentTarget.querySelector('.likes-qty');
                        if (hCount) {
                          const currentVal = parseInt(hCount.textContent || '0', 10);
                          const liked = e.currentTarget.classList.contains('text-red-500');
                          hCount.textContent = String(liked ? currentVal + 1 : currentVal - 1);
                        }
                      }}
                      className="flex items-center gap-1 text-zinc-500 hover:text-red-500 transition-colors cursor-pointer group/btn"
                    >
                      <Heart size={14} className="fill-current stroke-[2.5]" />
                      <span className="text-[10px] font-mono font-bold text-zinc-400 group-hover/btn:text-white likes-qty">254</span>
                    </button>
                    <div className="flex items-center gap-1 text-zinc-500">
                      <MessageCircle size={14} />
                      <span className="text-[10px] font-mono font-bold text-zinc-400">18</span>
                    </div>
                  </div>
                </div>
              </motion.div>

              {/* Instagram Card 2 */}
              <motion.div 
                whileHover={{ y: -4 }}
                transition={{ duration: 0.2 }}
                className="bg-[#0e0e0e] border border-zinc-850 rounded-2xl overflow-hidden group relative"
              >
                <div className="aspect-square w-full bg-zinc-950 overflow-hidden relative">
                  <img 
                    src="https://images.unsplash.com/photo-1511556532299-8f662fc26c06?q=80&w=600&auto=format&fit=crop" 
                    alt="Model look streetwear" 
                    className="w-full h-full object-cover opacity-85 group-hover:opacity-100 group-hover:scale-105 transition-all duration-500" 
                  />
                  <div className="absolute top-2.5 left-2.5 bg-black/60 backdrop-blur-md px-2 py-1 rounded-lg text-[9px] font-bold font-mono text-zinc-300 flex items-center gap-1">
                    <Instagram size={10} className="text-[#f27d26]" /> @aesthet_nepal
                  </div>
                </div>
                <div className="p-3.5 flex justify-between items-center text-xs">
                  <div>
                    <span className="font-extrabold text-white block">Minimal Canvas Fit</span>
                    <span className="text-[10px] text-zinc-500 mt-0.5 block font-mono">Lalitpur, NP</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <button 
                      onClick={(e) => {
                        e.currentTarget.classList.toggle('text-red-500');
                        const hCount = e.currentTarget.querySelector('.likes-qty');
                        if (hCount) {
                          const currentVal = parseInt(hCount.textContent || '0', 10);
                          const liked = e.currentTarget.classList.contains('text-red-500');
                          hCount.textContent = String(liked ? currentVal + 1 : currentVal - 1);
                        }
                      }}
                      className="flex items-center gap-1 text-zinc-500 hover:text-red-500 transition-colors cursor-pointer group/btn"
                    >
                      <Heart size={14} className="fill-current stroke-[2.5]" />
                      <span className="text-[10px] font-mono font-bold text-zinc-400 group-hover/btn:text-white likes-qty">189</span>
                    </button>
                    <div className="flex items-center gap-1 text-zinc-500">
                      <MessageCircle size={14} />
                      <span className="text-[10px] font-mono font-bold text-zinc-400">12</span>
                    </div>
                  </div>
                </div>
              </motion.div>

            </div>
          </div>

        </div>

        {/* Right Column: Premium Contact Us Inquiry Form */}
        <div className="lg:col-span-5 bg-[#0e0e0e] border border-zinc-850 p-6 md:p-8 rounded-3xl relative overflow-hidden shadow-2xl">
          
          {/* Form background accent glowing ball */}
          <div className="absolute -top-12 -right-12 w-40 h-40 bg-[#f27d26]/10 rounded-full blur-3xl" />
          
          <div className="relative z-10">
            <span className="text-[10px] bg-[#f27d26]/15 text-[#f27d26] font-extrabold uppercase px-2.5 py-1 rounded-lg tracking-widest font-mono">
              ★ Active Contact Station ★
            </span>
            
            <h3 className="text-2xl font-black mt-4 text-white tracking-tight">Interactive Inquiry Studio</h3>
            <p className="text-xs text-zinc-400 mt-2 leading-relaxed">
              Have customized measurements requirements, bulk boutique questions, or logistics shipping inquiries? Text our team directly.
            </p>

            <AnimatePresence mode="wait">
              {!contactSubmitted ? (
                <motion.form 
                  key="contact-form"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  onSubmit={handleContactSubmit} 
                  className="space-y-4 mt-6"
                >
                  {/* Name field */}
                  <div>
                    <label className="text-[10px] uppercase font-bold text-zinc-400 tracking-wider font-mono block mb-1.5 ms-1">
                      Full Name
                    </label>
                    <input 
                      type="text"
                      required
                      value={contactForm.name}
                      onChange={(e) => setContactForm({ ...contactForm, name: e.target.value })}
                      placeholder="e.g., Sameer Khan"
                      className="w-full bg-[#161616] border border-zinc-800 rounded-xl px-4 py-2.5 text-xs text-white focus:outline-none focus:border-[#f27d26] transition font-medium"
                    />
                  </div>

                  {/* Email field */}
                  <div>
                    <label className="text-[10px] uppercase font-bold text-zinc-400 tracking-wider font-mono block mb-1.5 ms-1">
                      Email Address
                    </label>
                    <input 
                      type="email"
                      required
                      value={contactForm.email}
                      onChange={(e) => setContactForm({ ...contactForm, email: e.target.value })}
                      placeholder="your.email@gmail.com"
                      className="w-full bg-[#161616] border border-zinc-800 rounded-xl px-4 py-2.5 text-xs text-white focus:outline-none focus:border-[#f27d26] transition font-medium"
                    />
                  </div>

                  {/* Subject option dropdown */}
                  <div>
                    <label className="text-[10px] uppercase font-bold text-zinc-400 tracking-wider font-mono block mb-1.5 ms-1">
                      Regarding Topic
                    </label>
                    <select
                      value={contactForm.subject}
                      onChange={(e) => setContactForm({ ...contactForm, subject: e.target.value })}
                      className="w-full bg-[#161616] border border-zinc-800 rounded-xl px-4 py-2.5 text-xs text-zinc-300 focus:outline-none focus:border-[#f27d26] cursor-pointer"
                    >
                      <option value="General Inquiry">General Streetwear Consultation</option>
                      <option value="Sizing Support">Custom Sizing Metric Request</option>
                      <option value="Order Dispute">Order & Courier Transit Tracker</option>
                      <option value="Collaborations">B2B Custom Designs Partnership</option>
                    </select>
                  </div>

                  {/* Message box */}
                  <div>
                    <label className="text-[10px] uppercase font-bold text-zinc-400 tracking-wider font-mono block mb-1.5 ms-1">
                      Inquiry Message
                    </label>
                    <textarea 
                      required
                      rows={4}
                      value={contactForm.message}
                      onChange={(e) => setContactForm({ ...contactForm, message: e.target.value })}
                      placeholder="Specify your height/weight or query here..."
                      className="w-full bg-[#161616] border border-zinc-800 rounded-xl px-4 py-2.5 text-xs text-white focus:outline-none focus:border-[#f27d26] transition font-medium resize-none leading-relaxed"
                    />
                  </div>

                  {/* Submit Button */}
                  <button
                    type="submit"
                    disabled={isContactSubmitting}
                    className="w-full py-3 bg-[#f27d26] hover:bg-neutral-100 hover:text-black text-white font-extrabold text-xs uppercase tracking-widest rounded-xl transition-all duration-300 shadow-lg shadow-[#f27d26]/12 flex items-center justify-center gap-2 cursor-pointer disabled:opacity-50"
                  >
                    {isContactSubmitting ? (
                      <>
                        <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                        <span>Transmitting Inquiry...</span>
                      </>
                    ) : (
                      <>
                        <Send size={12} />
                        <span>Dispatch Message</span>
                      </>
                    )}
                  </button>
                </motion.form>
              ) : (
                <motion.div 
                  key="contact-success"
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0 }}
                  className="py-12 text-center flex flex-col items-center justify-center space-y-4"
                >
                  <div className="w-14 h-14 bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 rounded-full flex items-center justify-center mb-2">
                    <CheckCircle size={24} className="animate-pulse" />
                  </div>
                  <h4 className="text-white font-black text-base uppercase tracking-tight">Message Dispatched!</h4>
                  <p className="text-xs text-zinc-400 leading-relaxed max-w-xs mx-auto">
                    Inquiry secured. Our Kathmandu support guild will review and contact you back at <span className="text-white font-semibold font-mono">{contactForm.email}</span> within 2 hours.
                  </p>
                  <span className="text-[10px] text-zinc-600 font-mono">
                    Resetting inquiry pad shortly...
                  </span>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>

      </section>

      {/* App Footer */}
      <footer className="bg-[#0c0c0c] border-t border-[#222222] py-12 px-6 mt-auto">
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-8">
          <div className="space-y-4 md:col-span-2">
            <span className="text-3xl font-black text-white tracking-tight font-display">Online Shoppi</span>
            <p className="text-xs text-zinc-400 max-w-sm leading-relaxed mt-2.5">
              Styled for modern citizens, manufacture-guided for organic, heavyweight premium cotton pieces. Connecting streetwear fans across Nepal. Inspired by high-fidelity premium shopping.
            </p>
            <div className="flex gap-3 pt-2 text-xs text-zinc-400">
              <p className="flex items-center gap-1">
                <Phone size={12} className="text-[#f27d26]" />
                <span>+977 9800000000</span>
              </p>
              <p className="flex items-center gap-1 ml-4 animate-pulse">
                <Mail size={12} className="text-[#f27d26]" />
                <span>support@onlineshoppi.com</span>
              </p>
            </div>
          </div>

          <div>
            <h4 className="font-black text-xs uppercase tracking-widest text-[#f27d26] mb-4">Quick Links</h4>
            <div className="space-y-2.5 text-xs font-bold text-zinc-400">
              <p className="hover:text-[#f27d26] transition cursor-pointer">Explore Streetwear</p>
              <p className="hover:text-[#f27d26] transition cursor-pointer">Fast Hoodies Catalog</p>
              <p className="hover:text-[#f27d26] transition cursor-pointer">T-Shirts Collection</p>
              <p className="hover:text-[#f27d26] transition cursor-pointer">Cargo Pants fit</p>
            </div>
          </div>

          <div>
            <h4 className="font-black text-xs uppercase tracking-widest text-zinc-500 mb-4">Store Hub</h4>
            <div className="space-y-2.5 text-xs text-zinc-400 leading-normal">
              <p className="flex gap-1.5">
                <MapPin size={12} className="text-[#f27d26] shrink-0 mt-0.5" />
                <span>New Baneshwor, Marg-15, Kathmandu, Nepal</span>
              </p>
              <p className="text-[10px] font-mono font-bold uppercase text-zinc-500 pt-1">
                ★ 7 provinces coverage dispatches
              </p>
            </div>
          </div>
        </div>

        <div className="max-w-7xl mx-auto border-t border-[#222222] mt-10 pt-6 flex flex-col sm:flex-row justify-between items-center text-[11px] text-zinc-500">
          <p>© {new Date().getFullYear()} Online Shoppi. Developed for Nepal Streetwear Lovers.</p>
          <div className="flex gap-4 mt-2 sm:mt-0 font-bold">
            <span className="hover:text-zinc-300 transition cursor-pointer">Privacy Guarantee</span>
            <span>•</span>
            <span className="hover:text-zinc-300 transition cursor-pointer">Terms for Delivery</span>
            <span>•</span>
            <span className="hover:text-zinc-300 transition cursor-pointer">Sitemap logs</span>
          </div>
        </div>
      </footer>

      {/* Dynamic Popups / Modals Panel drawers */}
      <AnimatePresence>
        {/* Product Details popup drawer */}
        {selectedProduct && (
          <ProductDetailsModal
            product={selectedProduct}
            onClose={() => setSelectedProduct(null)}
            onAddToCart={handleAddToCart}
            onInstantBuy={handleInstantBuy}
          />
        )}

        {/* Shipping details Login profile setup */}
        {showLogin && (
          <LoginModal
            onClose={() => setShowLogin(false)}
            onLoginSuccess={handleLoginSuccess}
          />
        )}

        {/* E-commerce Shopping bag drawer panel */}
        {showCart && (
          <CartSidebar
            isOpen={showCart}
            onClose={() => setShowCart(false)}
            cart={cart}
            onUpdateQty={handleUpdateCartQty}
            onRemoveItem={handleRemoveCartItem}
            onCheckout={handleCartToCheckout}
            deliveryCost={DELIVERY_COST}
          />
        )}

        {/* Checkout Modal forms with interactive eSewa/Khalti simulation sms OTP */}
        {showCheckout && checkoutItems.length > 0 && (
          <CheckoutModal
            onClose={() => {
              setShowCheckout(false);
              setCheckoutItems([]);
            }}
            checkoutItems={checkoutItems}
            userProfile={userProfile}
            onOrderConfirmed={handleOrderConfirmed}
            couponDiscountPercent={checkoutCouponDiscountPercent}
            appliedCoupon={checkoutAppliedCoupon}
            deliveryCost={DELIVERY_COST}
          />
        )}

        {/* Placed orders logs review tab */}
        {showOrdersTab && (
          <OrderHistoryModal
            isOpen={showOrdersTab}
            onClose={() => setShowOrdersTab(false)}
            orders={orders}
            onCancelOrder={handleCancelOrder}
            onUpdateStatus={handleUpdateOrderStatus}
          />
        )}

        {/* Wishlist / Favorites Modal panel */}
        {showFavorites && (
          <FavoritesModal
            isOpen={showFavorites}
            onClose={() => setShowFavorites(false)}
            likedProducts={products.filter((p) => likedIds.includes(p.id))}
            onToggleLike={handleToggleLike}
            onOpenDetails={(p) => {
              setSelectedProduct(p);
              setShowFavorites(false);
            }}
            onQuickBuy={(p) => {
              handleInstantBuy(p);
              setShowFavorites(false);
            }}
          />
        )}
      </AnimatePresence>

      {/* Persistent dynamic multi-status toast component */}
      <ToastNotification toasts={toasts} onDismiss={handleDismissToast} />
    </div>
  );
}
