import { useState } from 'react';
import { Link } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { X, Plus, Minus, Trash2, ShoppingBag, MessageCircle, ArrowRight, Info } from 'lucide-react';
import { useCart } from '../context/CartContext';
import { useToast } from '../context/ToastContext';
import DietBadge from './DietBadge';
import { RESTAURANT_INFO } from '../data/restaurantData';
import { buildOrderWhatsAppUrl, formatINR } from '../utils/whatsapp';

export default function CartDrawer() {
  const {
    items,
    totalItems,
    subtotal,
    deliveryFee,
    grandTotal,
    isCartOpen,
    closeCart,
    updateQuantity,
    removeFromCart,
    clearCart,
  } = useCart();
  const { showToast } = useToast();

  const [customer, setCustomer] = useState({
    name: '',
    phone: '',
    address: '',
    instructions: '',
  });
  const [errors, setErrors] = useState({});

  const handlePlaceOrder = (e) => {
    e.preventDefault();
    const nextErrors = {};
    if (!customer.name.trim()) nextErrors.name = 'Please enter your name.';
    if (!customer.phone.trim() || customer.phone.trim().length < 10) {
      nextErrors.phone = 'Enter a valid 10-digit mobile number.';
    }
    if (!customer.address.trim()) nextErrors.address = 'Please enter your delivery address.';

    if (Object.keys(nextErrors).length > 0) {
      setErrors(nextErrors);
      showToast('Please fill in your delivery details to continue.', 'error');
      return;
    }

    setErrors({});
    const url = buildOrderWhatsAppUrl({
      items,
      subtotal,
      deliveryFee,
      grandTotal,
      customer,
    });
    window.open(url, '_blank', 'noopener,noreferrer');
    showToast('Opening WhatsApp with your formatted order! Please send the message to request confirmation.');
  };

  return (
    <AnimatePresence>
      {isCartOpen && (
        <div className="fixed inset-0 z-50 flex justify-end" role="dialog" aria-modal="true" aria-label="Food Order Cart">
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={closeCart}
            className="fixed inset-0 bg-[#171415]/65 backdrop-blur-xs"
          />

          {/* Panel */}
          <motion.aside
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', damping: 28, stiffness: 280 }}
            className="relative z-10 w-full max-w-md bg-[#FAF6F0] text-[#1C1819] h-full flex flex-col shadow-2xl border-l border-[#E2D6C3]"
          >
            {/* Header */}
            <div className="px-5 py-4 bg-[#171415] text-[#FAF6F0] flex items-center justify-between border-b border-[#D4A017]/30">
              <div className="flex items-center gap-2.5">
                <ShoppingBag className="h-5 w-5 text-[#E5B842]" />
                <div>
                  <h2 className="font-serif-display text-xl font-bold leading-none">Your Order Cart</h2>
                  <p className="text-xs text-[#D8CFC3] mt-0.5">
                    {totalItems} {totalItems === 1 ? 'item' : 'items'} selected
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={closeCart}
                aria-label="Close cart"
                className="rounded-full p-1.5 text-[#FAF6F0]/75 hover:text-[#FAF6F0] hover:bg-white/10 transition-colors cursor-pointer"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            {/* Body */}
            <div className="flex-1 overflow-y-auto px-5 py-4 space-y-5">
              {items.length === 0 ? (
                <div className="text-center py-14 px-4 space-y-4">
                  <div className="mx-auto h-16 w-16 rounded-full bg-[#EFE7DA] flex items-center justify-center text-[#5A1221]">
                    <ShoppingBag className="h-7 w-7" />
                  </div>
                  <h3 className="font-serif-display text-2xl font-bold text-[#1C1819]">
                    Your plate is empty
                  </h3>
                  <p className="text-sm text-[#5B5254] max-w-xs mx-auto">
                    Explore our 85+ freshly prepared Indian, Tandoori, Biryani, and Indo-Chinese dishes to start your WhatsApp order.
                  </p>
                  <Link
                    to="/menu"
                    onClick={closeCart}
                    className="inline-flex items-center gap-2 rounded-full bg-[#5A1221] text-[#FAF6F0] px-6 py-3 text-sm font-semibold hover:bg-[#3B0A14] transition-colors"
                  >
                    Browse Full Menu
                    <ArrowRight className="h-4 w-4" />
                  </Link>
                </div>
              ) : (
                <>
                  {/* Free delivery indicator */}
                  <div className="rounded-xl bg-[#EFE7DA] border border-[#D4A017]/30 px-3.5 py-2.5 text-xs text-[#463C3E]">
                    {subtotal >= RESTAURANT_INFO.freeDeliveryThreshold ? (
                      <span className="font-semibold text-emerald-800">
                        You unlocked FREE sample delivery (orders above {formatINR(RESTAURANT_INFO.freeDeliveryThreshold)})!
                      </span>
                    ) : (
                      <span>
                        Add{' '}
                        <strong className="text-[#5A1221]">
                          {formatINR(RESTAURANT_INFO.freeDeliveryThreshold - subtotal)}
                        </strong>{' '}
                        more for free sample delivery.
                      </span>
                    )}
                  </div>

                  {/* Items */}
                  <div className="space-y-3">
                    <div className="flex items-center justify-between">
                      <span className="text-xs font-bold uppercase tracking-wider text-[#5B5254]">
                        Selected Dishes
                      </span>
                      <button
                        type="button"
                        onClick={clearCart}
                        className="text-xs font-semibold text-[#8E1C28] hover:underline cursor-pointer"
                      >
                        Clear all
                      </button>
                    </div>

                    {items.map((item) => (
                      <div
                        key={item.cartKey}
                        className="flex items-start justify-between gap-3 rounded-xl bg-white p-3 border border-[#E5DAC8] shadow-2xs"
                      >
                        <div className="min-w-0 flex-1 space-y-1">
                          <div className="flex items-center gap-2">
                            <DietBadge diet={item.diet} />
                            <h4 className="text-sm font-semibold text-[#1C1819] truncate">
                              {item.name}
                            </h4>
                          </div>
                          {item.variant && (
                            <span className="inline-block text-[11px] font-medium bg-[#FAF6F0] border border-[#E5DAC8] text-[#5A1221] px-2 py-0.5 rounded-full">
                              {item.variant}
                            </span>
                          )}
                          <p className="text-xs text-[#5B5254]">
                            {formatINR(item.price)} each • Line total:{' '}
                            <strong className="text-[#1C1819]">
                              {formatINR(item.price * item.quantity)}
                            </strong>
                          </p>
                        </div>

                        <div className="flex flex-col items-end gap-2 shrink-0">
                          <button
                            type="button"
                            onClick={() => removeFromCart(item.cartKey)}
                            aria-label={`Remove ${item.name}`}
                            className="text-[#8E7F82] hover:text-[#8E1C28] transition-colors cursor-pointer"
                          >
                            <Trash2 className="h-3.5 w-3.5" />
                          </button>

                          <div className="inline-flex items-center rounded-full border border-[#D9CBB8] bg-[#FAF6F0]">
                            <button
                              type="button"
                              onClick={() => updateQuantity(item.cartKey, -1)}
                              aria-label="Decrease quantity"
                              className="p-1.5 text-[#5A1221] hover:bg-[#EFE7DA] rounded-l-full transition-colors cursor-pointer"
                            >
                              <Minus className="h-3 w-3" />
                            </button>
                            <span className="px-2.5 text-xs font-bold text-[#1C1819]">
                              {item.quantity}
                            </span>
                            <button
                              type="button"
                              onClick={() => updateQuantity(item.cartKey, 1)}
                              aria-label="Increase quantity"
                              className="p-1.5 text-[#5A1221] hover:bg-[#EFE7DA] rounded-r-full transition-colors cursor-pointer"
                            >
                              <Plus className="h-3 w-3" />
                            </button>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>

                  {/* Order Summary */}
                  <div className="rounded-xl bg-white p-4 border border-[#E5DAC8] space-y-2 text-sm">
                    <h3 className="font-serif-display text-lg font-bold text-[#1C1819] pb-1 border-b border-[#EFE7DA]">
                      Order Summary
                    </h3>
                    <div className="flex justify-between text-[#5B5254]">
                      <span>Subtotal</span>
                      <span className="font-medium text-[#1C1819]">{formatINR(subtotal)}</span>
                    </div>
                    <div className="flex justify-between text-[#5B5254]">
                      <span>Sample Delivery Charge</span>
                      <span className="font-medium text-[#1C1819]">
                        {deliveryFee === 0 ? 'FREE' : formatINR(deliveryFee)}
                      </span>
                    </div>
                    <div className="flex justify-between pt-2 border-t border-[#EFE7DA] text-base font-bold text-[#5A1221]">
                      <span>Grand Total</span>
                      <span>{formatINR(grandTotal)}</span>
                    </div>
                  </div>

                  {/* Customer Delivery Form */}
                  <form id="whatsapp-order-form" onSubmit={handlePlaceOrder} className="space-y-3">
                    <h3 className="font-serif-display text-lg font-bold text-[#1C1819]">
                      Delivery Details
                    </h3>

                    <div>
                      <label htmlFor="cart-name" className="block text-xs font-semibold text-[#463C3E] mb-1">
                        Customer Name *
                      </label>
                      <input
                        id="cart-name"
                        type="text"
                        value={customer.name}
                        onChange={(e) => setCustomer((c) => ({ ...c, name: e.target.value }))}
                        placeholder="e.g. Subhajit Roy"
                        className="w-full rounded-xl bg-white border border-[#D9CBB8] px-3.5 py-2.5 text-sm focus:outline-none focus:border-[#5A1221]"
                      />
                      {errors.name && <p className="text-xs text-[#8E1C28] mt-1">{errors.name}</p>}
                    </div>

                    <div>
                      <label htmlFor="cart-phone" className="block text-xs font-semibold text-[#463C3E] mb-1">
                        Phone Number *
                      </label>
                      <input
                        id="cart-phone"
                        type="tel"
                        value={customer.phone}
                        onChange={(e) => setCustomer((c) => ({ ...c, phone: e.target.value }))}
                        placeholder="10-digit mobile number"
                        className="w-full rounded-xl bg-white border border-[#D9CBB8] px-3.5 py-2.5 text-sm focus:outline-none focus:border-[#5A1221]"
                      />
                      {errors.phone && <p className="text-xs text-[#8E1C28] mt-1">{errors.phone}</p>}
                    </div>

                    <div>
                      <label htmlFor="cart-address" className="block text-xs font-semibold text-[#463C3E] mb-1">
                        Delivery Address *
                      </label>
                      <textarea
                        id="cart-address"
                        rows={2}
                        value={customer.address}
                        onChange={(e) => setCustomer((c) => ({ ...c, address: e.target.value }))}
                        placeholder="Hostel / Street / Landmark near Dishari Club, Cooch Behar"
                        className="w-full rounded-xl bg-white border border-[#D9CBB8] px-3.5 py-2 text-sm focus:outline-none focus:border-[#5A1221]"
                      />
                      {errors.address && <p className="text-xs text-[#8E1C28] mt-1">{errors.address}</p>}
                    </div>

                    <div>
                      <label htmlFor="cart-instructions" className="block text-xs font-semibold text-[#463C3E] mb-1">
                        Special Instructions (Optional)
                      </label>
                      <input
                        id="cart-instructions"
                        type="text"
                        value={customer.instructions}
                        onChange={(e) =>
                          setCustomer((c) => ({ ...c, instructions: e.target.value }))
                        }
                        placeholder="Less spicy, extra chutney, no onion, etc."
                        className="w-full rounded-xl bg-white border border-[#D9CBB8] px-3.5 py-2.5 text-sm focus:outline-none focus:border-[#5A1221]"
                      />
                    </div>

                    <div className="flex items-start gap-2 rounded-xl bg-[#5A1221]/8 border border-[#5A1221]/20 p-3 text-xs text-[#463C3E]">
                      <Info className="h-4 w-4 text-[#5A1221] shrink-0 mt-0.5" />
                      <span>
                        Your order is sent directly to our WhatsApp ({RESTAURANT_INFO.whatsapp}). An order is confirmed only after our restaurant desk replies to confirm it.
                      </span>
                    </div>
                  </form>
                </>
              )}
            </div>

            {/* Footer CTA */}
            {items.length > 0 && (
              <div className="p-4 bg-white border-t border-[#E5DAC8]">
                <button
                  type="submit"
                  form="whatsapp-order-form"
                  className="w-full rounded-full bg-[#5A1221] hover:bg-[#3B0A14] text-[#FAF6F0] py-3.5 px-5 text-sm font-semibold flex items-center justify-center gap-2 shadow-lg transition-colors cursor-pointer"
                >
                  <MessageCircle className="h-4 w-4 text-[#E5B842]" />
                  <span>Place Order on WhatsApp • {formatINR(grandTotal)}</span>
                </button>
              </div>
            )}
          </motion.aside>
        </div>
      )}
    </AnimatePresence>
  );
}
