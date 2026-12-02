
import React from 'react';
import { useCart } from '../context/CartContext';
import { Link } from 'react-router-dom';
import { X, Trash2 } from 'lucide-react';

const CartSidebar = () => {
  const {
    closeCart,
    removeFromCart,
    updateQuantity,
    getCartItemsWithDetails,
    subtotal,
    deliveryCharge,
    total,
    itemCount,
    placeOrderOnWhatsApp,
  } = useCart();

  return (
    <>
      {/* Background Overlay */}
      <div
        className="fixed inset-0 z-50 bg-black/40 backdrop-blur-sm"
        onClick={closeCart}
        aria-hidden="true"
      />

      {/* Cart Sidebar */}
      <aside
        className="fixed top-0 right-0 z-[60] w-full sm:w-96 max-w-md h-full bg-cream shadow-2xl flex flex-col animate-slide-in"
        role="dialog"
        aria-modal="true"
        aria-label="Shopping cart"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="flex items-center justify-between p-6 border-b border-charcoal-100">
          <div>
            <h2 className="text-2xl font-serif font-bold text-charcoal">
              My Cart
            </h2>
            <p className="text-sm text-charcoal/60 mt-1">
              {itemCount} {itemCount === 1 ? 'item' : 'items'}
            </p>
          </div>

          <button
            onClick={closeCart}
            className="w-10 h-10 rounded-full flex items-center justify-center text-charcoal hover:bg-charcoal-50 transition-colors"
            aria-label="Close cart"
          >
            <X size={24} />
          </button>
        </div>

        {/* Cart Items */}
        <div className="flex-1 overflow-y-auto p-6">

          {getCartItemsWithDetails.length === 0 ? (
            <div className="text-center py-16">
              <div className="text-5xl mb-4">🛍️</div>

              <h3 className="text-lg font-semibold text-charcoal">
                Your cart is empty
              </h3>

              <p className="text-sm text-charcoal/60 mt-2">
                Add some delicious dishes to get started.
              </p>

              <Link
                to="/menu"
                onClick={closeCart}
                className="mt-5 inline-block text-gold font-semibold hover:underline"
              >
                Explore Our Menu
              </Link>
            </div>
          ) : (
            <div className="space-y-5">

              {getCartItemsWithDetails.map((item) => (
                <div
                  key={item.id}
                  className="flex gap-3 p-3 rounded-xl bg-charcoal-50 border border-charcoal-100"
                >
                  {/* Product Image */}
                  <img
                    src={item.image}
                    alt={item.name}
                    className="w-20 h-20 object-cover rounded-lg"
                    onError={(e) => {
                      e.target.onerror = null;
                      e.target.src = 'https://images.unsplash.com/photo-1542838132-92c53300491e?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80';
                    }}
                  />

                  {/* Product Details */}
                  <div className="flex-1 min-w-0">

                    <p className="font-semibold text-charcoal truncate">
                      {item.name}
                    </p>

                    <p className="text-sm text-charcoal/60 mt-1">
                      ₹{item.price}
                    </p>

                    {/* Quantity Controls */}
                    <div className="flex items-center gap-3 mt-3">
                      <button
                        onClick={() =>
                          updateQuantity(item.id, item.quantity - 1)
                        }
                        className="w-7 h-7 rounded-full border border-charcoal-300 text-charcoal hover:bg-burgundy-50"
                        aria-label={`Decrease ${item.name} quantity`}
                      >
                        -
                      </button>

                      <span className="font-medium text-sm">
                        {item.quantity}
                      </span>

                      <button
                        onClick={() =>
                          updateQuantity(item.id, item.quantity + 1)
                        }
                        className="w-7 h-7 rounded-full border border-charcoal-300 text-charcoal hover:bg-burgundy-50"
                        aria-label={`Increase ${item.name} quantity`}
                      >
                        +
                      </button>
                    </div>
                  </div>

                  {/* Price and Remove */}
                  <div className="flex flex-col items-end justify-between">
                    <p className="font-semibold text-charcoal">
                      ₹{item.price * item.quantity}
                    </p>

                    <button
                      onClick={() => removeFromCart(item.id)}
                      className="p-2 text-red-500 hover:bg-red-50 rounded-full transition-colors"
                      aria-label={`Remove ${item.name}`}
                    >
                      <Trash2 size={17} />
                    </button>
                  </div>
                </div>
              ))}

            </div>
          )}
        </div>

        {/* Cart Footer */}
        {getCartItemsWithDetails.length > 0 && (
          <div className="p-6 border-t border-charcoal-100 bg-cream">

            <div className="space-y-3 text-sm">

              <div className="flex justify-between">
                <span className="text-charcoal/60">Subtotal</span>
                <span className="font-medium">₹{subtotal}</span>
              </div>

              <div className="flex justify-between">
                <span className="text-charcoal/60">Delivery Charge</span>
                <span className="font-medium">
                  {deliveryCharge === 0 ? 'FREE' : `₹${deliveryCharge}`}
                </span>
              </div>

              <div className="flex justify-between pt-3 border-t border-charcoal-100 text-lg font-bold text-charcoal">
                <span>Total</span>
                <span>₹{total}</span>
              </div>
            </div>

            <button
              onClick={() => {
                closeCart();
                // Customer details must be collected before placing an order.
              }}
              className="w-full mt-5 btn-primary"
            >
              Continue to Checkout
            </button>

          </div>
        )}

      </aside>
    </>
  );
};

export default CartSidebar;
