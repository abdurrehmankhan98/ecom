import React from 'react';
import { motion } from 'motion/react';
import { X, Box, Ban, Truck, Clock, ShieldCheck, Check, RotateCcw, Info } from 'lucide-react';
import { Order } from '../types';

interface OrderHistoryModalProps {
  isOpen: boolean;
  onClose: () => void;
  orders: Order[];
  onCancelOrder: (orderId: string) => void;
  onUpdateStatus?: (orderId: string, status: Order['status']) => void;
}

const STATUS_STEPS: { status: 'Pending' | 'Shipped' | 'Delivered'; label: string; desc: string; icon: any }[] = [
  { status: 'Pending', label: 'Pending', desc: 'Secure Packing & Hub Sorting', icon: Clock },
  { status: 'Shipped', label: 'Shipped', desc: 'In-Transit Courier Delivery', icon: Truck },
  { status: 'Delivered', label: 'Delivered', desc: 'Successfully Received in Nepal', icon: ShieldCheck }
];

export default function OrderHistoryModal({
  isOpen,
  onClose,
  orders,
  onCancelOrder,
  onUpdateStatus,
}: OrderHistoryModalProps) {
  if (!isOpen) return null;

  const getStepIndex = (status: Order['status']) => {
    if (status === 'Pending') return 0;
    if (status === 'Shipped') return 1;
    if (status === 'Delivered') return 2;
    return -1; // Cancelled
  };

  const getStepStatus = (currentStatus: Order['status'], stepStatus: 'Pending' | 'Shipped' | 'Delivered') => {
    const currentIndex = getStepIndex(currentStatus);
    const stepIndex = stepStatus === 'Pending' ? 0 : stepStatus === 'Shipped' ? 1 : 2;
    if (currentIndex === -1) return 'cancelled';
    if (stepIndex < currentIndex) return 'completed';
    if (stepIndex === currentIndex) return 'active';
    return 'upcoming';
  };

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      onClick={onClose}
      className="fixed inset-0 bg-black/85 backdrop-blur-md flex justify-center items-center z-50 p-4 cursor-pointer"
    >
      <motion.div
        initial={{ scale: 0.95, y: 30 }}
        animate={{ scale: 1, y: 0 }}
        exit={{ scale: 0.95, y: 30 }}
        className="bg-[#111111] border border-zinc-805 border-zinc-800 text-white rounded-3xl w-full max-w-3xl overflow-hidden relative cursor-default shadow-2xl p-6 md:p-8 max-h-[85vh] flex flex-col"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="flex items-center justify-between pb-4 border-b border-zinc-800 mb-6">
          <div>
            <h3 className="text-xl font-black text-white tracking-tight">Order Logs & Tracking</h3>
            <p className="text-xs text-zinc-400">Track and review your historic Online Shoppi purchases in Nepal</p>
          </div>
          <button
            onClick={onClose}
            className="p-2 bg-zinc-900 border border-zinc-800 hover:bg-zinc-800 text-zinc-400 hover:text-white rounded-full transition cursor-pointer"
          >
            <X size={16} />
          </button>
        </div>

        {/* Content Logs */}
        <div className="flex-1 overflow-y-auto space-y-6 pr-1">
          {orders.length === 0 ? (
            <div className="flex flex-col items-center justify-center py-12 text-center">
              <div className="w-16 h-16 bg-zinc-900 rounded-full flex items-center justify-center text-zinc-700 mb-4 border border-dashed border-zinc-800">
                <Box size={24} />
              </div>
              <h4 className="text-white font-bold text-sm">No Purchases Logged Yet</h4>
              <p className="text-xs text-zinc-500 mt-1.5 max-w-xs mx-auto leading-relaxed">
                Purchase single or bulk items in the collections tab to monitor tracking details & real-time delivery dispatches.
              </p>
            </div>
          ) : (
            orders.map((order) => (
              <div key={order.id} className="border border-zinc-800 rounded-2xl overflow-hidden shadow-xs bg-[#0c0c0c]">
                {/* Order Meta Header */}
                <div className="bg-zinc-950 p-4 border-b border-zinc-840 border-zinc-800 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between text-xs">
                  <div>
                    <span className="font-extrabold text-[#f1f1f1] block font-mono tracking-wider">{order.id}</span>
                    <span className="text-[10px] text-zinc-500 block mt-0.5">{order.date}</span>
                  </div>

                  <div className="flex flex-wrap items-center gap-3 sm:gap-4">
                    <div>
                      <span className="text-[9px] text-zinc-500 block font-mono">METHOD</span>
                      <span className="font-bold text-white text-[11px] uppercase font-mono">{order.paymentMethod}</span>
                    </div>

                    <div className="h-6 w-px bg-zinc-800" />

                    <div>
                      <span className="text-[9px] text-zinc-500 block font-mono">TOTAL PAYABLE</span>
                      <span className="font-black text-[#f27d26] text-sm font-mono">NPR {order.total.toLocaleString()}</span>
                    </div>

                    <div className="h-6 w-px bg-zinc-800" />

                    <span
                      className={`px-3 py-1 rounded-full font-bold text-[10px] uppercase tracking-wider border ${
                        order.status === 'Pending'
                          ? 'bg-amber-500/10 text-amber-400 border-amber-500/15'
                          : order.status === 'Cancelled'
                          ? 'bg-red-500/10 text-red-400 border-red-500/15'
                          : order.status === 'Shipped'
                          ? 'bg-blue-500/10 text-blue-400 border-blue-500/15'
                          : 'bg-emerald-500/10 text-emerald-400 border-emerald-500/15'
                      }`}
                    >
                      {order.status}
                    </span>
                  </div>
                </div>

                {/* VISUAL TIMELINE PROGRESS BAR COMPONENT */}
                <div className="px-4 py-4 bg-[#111111] border-b border-zinc-800">
                  <div className="flex items-center justify-between text-[11px] mb-3">
                    <span className="text-zinc-400 font-extrabold tracking-wider uppercase flex items-center gap-1.5 font-display">
                      <Info size={12} className="text-[#f27d26]" />
                      Real-Time Tracking Status
                    </span>
                    {order.status !== 'Cancelled' && (
                      <span className="text-[10px] text-zinc-500 font-medium">
                        *Click steps to transition order status (Interactive)*
                      </span>
                    )}
                  </div>

                  {order.status === 'Cancelled' ? (
                    <div className="py-2.5 px-3 bg-red-950/10 border border-red-900/20 rounded-xl flex items-center justify-between">
                      <div className="flex items-center gap-2.5">
                        <Ban size={15} className="text-red-500" />
                        <div>
                          <span className="text-red-400 font-black text-xs uppercase block">ORDER CANCELLED</span>
                          <span className="text-[10px] text-zinc-500 block">No tracking logistics are active.</span>
                        </div>
                      </div>
                      <button
                        onClick={() => onUpdateStatus?.(order.id, 'Pending')}
                        className="flex items-center gap-1 py-1 px-2.5 rounded-lg text-[10px] font-bold bg-white text-black hover:bg-[#f27d26] hover:text-white transition cursor-pointer"
                        title="Restore order tracking"
                      >
                        <RotateCcw size={10} />
                        Restore Order
                      </button>
                    </div>
                  ) : (
                    <div className="py-2">
                      <div className="relative flex justify-between items-center max-w-md mx-auto px-6">
                        {/* Background line */}
                        <div className="absolute top-[18px] left-[15%] right-[15%] h-0.5 bg-zinc-800" />
                        
                        {/* Foreground active line */}
                        <div 
                          className="absolute top-[18px] left-[15%] h-0.5 bg-[#f27d26] transition-all duration-500 ease-in-out"
                          style={{ 
                            width: order.status === 'Pending' ? '0%' : order.status === 'Shipped' ? '35%' : '70%' 
                          }} 
                        />

                        {/* Interactive Steps */}
                        {STATUS_STEPS.map((step) => {
                          const stepStatus = getStepStatus(order.status, step.status);
                          const isCompleted = stepStatus === 'completed';
                          const isActive = stepStatus === 'active';
                          const StepIcon = step.icon;

                          return (
                            <button
                              key={step.status}
                              onClick={() => onUpdateStatus?.(order.id, step.status)}
                              className="flex flex-col items-center relative z-10 focus:outline-none cursor-pointer group"
                              title={`Set status to ${step.label}`}
                            >
                              <div
                                className={`w-9 h-9 rounded-full flex items-center justify-center transition-all duration-300 border-2 ${
                                  isCompleted
                                    ? 'bg-[#f27d26] text-white border-[#f27d26]'
                                    : isActive
                                    ? 'bg-[#111111] text-[#f27d26] border-[#f27d26] shadow-lg shadow-[#f27d26]/20 scale-110'
                                    : 'bg-zinc-950 text-zinc-500 border-zinc-800 group-hover:border-zinc-500 group-hover:text-white'
                                }`}
                              >
                                {isCompleted ? (
                                  <Check size={14} className="stroke-[3]" />
                                ) : (
                                  <StepIcon size={14} />
                                )}
                              </div>
                              <span
                                className={`text-[10px] font-black uppercase mt-2 tracking-wide transition-colors duration-200 ${
                                  isActive ? 'text-[#f27d26]' : isCompleted ? 'text-zinc-300' : 'text-zinc-500'
                                }`}
                              >
                                {step.label}
                              </span>
                            </button>
                          );
                        })}
                      </div>

                      {/* Display human message based on current status */}
                      <div className="mt-4 text-center text-xs text-zinc-400 bg-zinc-950/40 p-2.5 rounded-xl border border-zinc-900 max-w-sm mx-auto leading-normal">
                        {order.status === 'Pending' && (
                          <span className="flex items-center justify-center gap-1.5 text-[11px]">
                            📦 <span className="font-semibold text-white">Hub Preparation:</span> Packing verified items at Kathmandu sorting point.
                          </span>
                        )}
                        {order.status === 'Shipped' && (
                          <span className="flex items-center justify-center gap-1.5 text-[11px] text-amber-500">
                            🚚 <span className="font-semibold text-white">Courier En-Route:</span> Dispatched with fast transit across Nepal.
                          </span>
                        )}
                        {order.status === 'Delivered' && (
                          <span className="flex items-center justify-center gap-1.5 text-[11px] text-emerald-400">
                            🎉 <span className="font-semibold text-white">Completed:</span> Package was delivered securely to customer.
                          </span>
                        )}
                      </div>
                    </div>
                  )}
                </div>

                {/* Items loop */}
                <div className="p-4 space-y-3.5 divide-y divide-zinc-900 bg-[#0c0c0c]">
                  {order.items.map((item, index) => (
                    <div key={index} className="flex gap-3.5 pt-3.5 first:pt-0">
                      <div className="w-12 h-15 rounded bg-zinc-900 overflow-hidden flex-shrink-0 border border-zinc-800">
                        <img 
                          src={item.image} 
                          className="w-full h-full object-cover" 
                          onError={(e) => {
                            e.currentTarget.onerror = null;
                            e.currentTarget.src = 'https://images.unsplash.com/photo-1578932750294-f5075e85f44a?q=80&w=200&auto=format&fit=crop';
                          }}
                        />
                      </div>
                      <div className="flex-1 min-w-0">
                        <p className="text-xs font-bold text-white leading-tight">{item.name}</p>
                        <p className="text-[10.5px] text-zinc-500 mt-1">
                          Size: <span className="font-bold text-zinc-300">{item.size}</span> • Color:{' '}
                          <span className="font-bold text-zinc-300">{item.color}</span> • Qty:{' '}
                          <span className="font-bold text-zinc-300 font-sans">{item.quantity}</span>
                        </p>
                      </div>
                      <span className="text-xs font-black text-[#f27d26] mt-0.5">
                        NPR {(item.price * item.quantity).toLocaleString()}
                      </span>
                    </div>
                  ))}
                </div>

                {/* Delivery footer actions */}
                <div className="bg-zinc-950 p-4 border-t border-zinc-800 flex flex-col gap-3.5 sm:flex-row sm:items-center sm:justify-between text-xs text-zinc-400">
                  <div className="flex items-center gap-2">
                    <Truck size={14} className="text-zinc-500" />
                    <p className="text-[11px] leading-snug">
                      Deliver to:{' '}
                      <span className="font-semibold text-zinc-300">
                        {order.shippingDetails.fullName}, {order.shippingDetails.address}, {order.shippingDetails.city}
                      </span>
                    </p>
                  </div>

                  {order.status === 'Pending' && (
                    <button
                      onClick={() => onCancelOrder(order.id)}
                      className="text-[10px] font-extrabold uppercase tracking-wider text-red-500 hover:text-white hover:bg-red-500/10 border border-red-500/20 py-2 px-3 rounded-xl transition flex items-center justify-center gap-1 cursor-pointer"
                    >
                      <Ban size={11} className="shrink-0" />
                      Cancel Order
                    </button>
                  )}
                </div>
              </div>
            ))
          )}
        </div>
      </motion.div>
    </motion.div>
  );
}
