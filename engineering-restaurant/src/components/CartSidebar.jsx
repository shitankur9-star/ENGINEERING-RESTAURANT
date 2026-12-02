import React from 'react';
import { useCart } from '../context/CartContext';
import { Link } from 'react-router-dom';
import { X, Trash2 } from 'lucide-react';

const CartSidebar = () => {
  const {
    cart,
    isCartOpen,
    openCart,
    closeCart,
    addToCart,
    removeFromCart,
    updateQuantity,
    getCartItemsWithDetails,
    subtotal,
    deliveryCharge,
    total,
    itemCount,
    placeOrderOnWhatsApp,
  } = useCart();

  const handleClose = () => {
    setTimeout(closeCart, 300);
  };

  return (
    <div
      className={`fixed inset-0 z-40 bg-black/40 backdrop-blur-sm hidden md:block transition-all duration-300 ${
        isCartOpen
          ? 'block'
          : 'hidden'
      }`}
    >
      <div
        className={`fixed top-0 right-0 w-80 max-w-md h-full bg-cream shadow-2xl transform transition-transform ${
          isCartOpen ? 'translate-x-0' : 'translate-x-full'
        } md:translate-x-0 transition-transform duration-300`}
        onClick={handleClose}
      >
        <div
          className="h-full overflow-y-auto p-6"
          style={{ maxHeight: 'calc(100vh - 120px)' }}
        >
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-2xl font-serif font-bold text-charcoal">My Cart</h2>
            <button
              onClick={handleClose}
              className="text-charcoal/60 hover:text-charcoal transition-colors"
            >
              <X size={24} />
            </button>
          </div>

          {getCartItemsWithDetails.length === 0 ? (
            <div className="text-center py-12">
              <p className="text-charcoal/50 text-sm">Your cart is empty</p>
              <Link
                to="/menu"
                className="mt-3 inline-block text-gold font-medium hover:underline transition-colors"
              >
                Start Ordering
              </Link>
            </div>
          ) : (
            <div className="space-y-5">
              {getCartItemsWithDetails.map((item) => (
                <div
                  key={item.id}
                  className="flex items-center justify-between px-4 py-3 rounded-lg bg-charcoal-50 border border-charcoal-100"
                >
                  <div className="flex items-center gap-4">
                    <img
                      src={item.image}
                      alt={item.name}
                      className="w-16 h-16 object-cover rounded-lg"
                    />
                    <div>
                      <p className="font-medium text-charcoal">{item.name}</p>
                      <p className="text-sm text-charcoal/60">Qty: {item.quantity}</p>
                    </div>
                  </div>

                  <div className="flex items-center gap-2">
                    <button
                      onClick={() => updateQuantity(item.id, item.quantity - 1)}
                      className="w-8 h-8 rounded-full border border-charcoal-300 text-center text-charcoal/50 hover:text-burgundy-800 transition-colors"
                      disabled={item.quantity <= 1}
                    >
                      -
                    </button>
                    <span className="text-sm font-medium text-charcoal">{item.quantity}</span>
                    <button
                      onClick={() => updateQuantity(item.id, item.quantity + 1)}
                      className="w-8 h-8 rounded-full border border-charcoal-300 text-center text-charcoal/50 hover:text-burgundy-800 transition-colors"
                    >
                      +
                    </button>
                  </div>

                  <div className="text-right text-sm">
                    <span className="text-charcoal">₹{item.price}</span>
                    <span className="text-charcoal/60 ml-2">= ₹{item.price * item.quantity}</span>
                  </div>

                  <button
                    onClick={() => removeFromCart(item.id)}
                    className="ml-4 text-xs text-gold hover:text-burgundy-800 transition-colors"
                    aria-label="Remove item"
                  >
                    <Check size={14} className="hidden" />
                  </button>
                </div>
              ))}

              <div className="pt-4 border-t border-charcoal-100">
                <div className="flex justify-between text-sm">
                  <span>Subtotal</span>
                  <span>₹{subtotal}</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span>Delivery</span>
                  <span>₹{deliveryCharge}</span>
                </div>
                <div className="mt-3 flex justify-between font-semibold text-charcoal">
                  <span>Total</span>
                  <span>₹{total}</span>
                </div>
              </div>
            </div>
          )}

          <div className="mt-6 pt-6 border-t border-charcoal-100">
            <button
              onClick={placeOrderOnWhatsApp}
              className="w-full btn-primary"
            >
              Place Order on WhatsApp
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CartSidebar;