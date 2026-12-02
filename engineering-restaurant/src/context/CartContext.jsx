import React, { createContext, useContext, useState, useEffect, useCallback, useMemo } from 'react';
import { RESTAURANT } from '../data/restaurant';
import { MENU_CATEGORIES } from '../data/menu';

const CartContext = createContext();

export const useCart = () => {
  const context = useContext(CartContext);
  if (!context) {
    throw new Error('useCart must be used within CartProvider');
  }
  return context;
};

const STORAGE_KEY = 'engineering_restaurant_cart';

const loadCart = () => {
  try {
    const stored = localStorage.getItem(STORAGE_KEY);
    return stored ? JSON.parse(stored) : {};
  } catch {
    return {};
  }
};

export const CartProvider = ({ children }) => {
  const [cart, setCart] = useState(loadCart);
  const [isCartOpen, setIsCartOpen] = useState(false);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(cart));
  }, [cart]);

  const addToCart = useCallback((item) => {
    setCart((prev) => {
      const existing = prev[item.id];
      if (existing) {
        return {
          ...prev,
          [item.id]: {
            ...existing,
            quantity: existing.quantity + 1,
          },
        };
      }
      return {
        ...prev,
        [item.id]: {
          ...item,
          quantity: 1,
        },
      };
    });
  }, []);

  const removeFromCart = useCallback((itemId) => {
    setCart((prev) => {
      const newCart = { ...prev };
      delete newCart[itemId];
      return newCart;
    });
  }, []);

  const updateQuantity = useCallback((itemId, newQuantity) => {
    setCart((prev) => {
      const newCart = { ...prev };
      if (newQuantity <= 0) {
        delete newCart[itemId];
      } else {
        const item = { ...newCart[itemId] };
        item.quantity = newQuantity;
        newCart[itemId] = item;
      }
      return newCart;
    });
  }, []);

  const clearCart = useCallback(() => {
    setCart({});
  }, []);

  const openCart = useCallback(() => setIsCartOpen(true), []);
  const closeCart = useCallback(() => setIsCartOpen(false), []);

  const getCartItemsWithDetails = useMemo(() => {
    const items = Object.values(cart).map((cartItem) => {
      const menuItem = Object.values(MENU_CATEGORIES)
        .flat()
        .find((item) => item.id === cartItem.id);

      if (!menuItem) {
        return null;
      }

      return {
        ...cartItem,
        ...menuItem,
      };
    }).filter(Boolean);

    return items;
  }, [cart]);

  const subtotal = useMemo(() => {
    return getCartItemsWithDetails.reduce(
      (sum, item) => sum + item.price * item.quantity,
      0
    );
  }, [getCartItemsWithDetails]);

  const deliveryCharge = useMemo(() => {
    if (subtotal === 0) return 0;
    if (subtotal >= RESTAURANT.freeDeliveryAbove) return 0;
    return RESTAURANT.deliveryCharges;
  }, [subtotal]);

  const total = subtotal + deliveryCharge;

  const itemCount = useMemo(() => {
    return getCartItemsWithDetails.reduce((sum, item) => sum + item.quantity, 0);
  }, [getCartItemsWithDetails]);

  const getWhatsAppMessage = useCallback((customer) => {
    if (getCartItemsWithDetails.length === 0) return '';

    const lines = [
      `🍽️ *New Order Received - ${RESTAURANT.name}*`,
      '',
      `*Order Summary:*`,
      ...getCartItemsWithDetails.map((item) => {
        const itemType = item.veg ? '🌱 Veg' : '🍖 Non-Veg';
        return `• ${item.name} - ${item.quantity} x ₹${item.price} = ₹${item.price * item.quantity} (${itemType})`;
      }),
      '',
      `*Subtotal:* ₹${subtotal}`,
      `*Delivery Charge:* ₹${deliveryCharge}`,
      `*Total Amount:* *₹${total}*`,
      '',
      `*Customer Details:*`,
      `Name: ${customer.name}`,
      `Phone: ${customer.phone}`,
      `Address: ${customer.address}`,
    ];

    if (customer.notes) {
      lines.push('', `*Special Instructions:* ${customer.notes}`);
    }

    lines.push(
      '',
      `_Note: This is a demo order. Restaurants will manually confirm._`
    );

    return lines.join('\n');
  }, [getCartItemsWithDetails, subtotal, deliveryCharge, total]);

  const placeOrderOnWhatsApp = useCallback(
    (customer) => {
      const message = getWhatsAppMessage(customer);

      const url = `https://wa.me/${RESTAURANT.whatsapp.replace(/\D/g, '')}?text=${encodeURIComponent(message)}`;
      window.open(url, '_blank');
    },
    [getWhatsAppMessage]
  );

  const value = useMemo(
    () => ({
      cart,
      isCartOpen,
      addToCart,
      removeFromCart,
      updateQuantity,
      clearCart,
      openCart,
      closeCart,
      getCartItemsWithDetails,
      subtotal,
      deliveryCharge,
      total,
      itemCount,
      getWhatsAppMessage,
      placeOrderOnWhatsApp,
    }),
    [
      cart,
      isCartOpen,
      addToCart,
      removeFromCart,
      updateQuantity,
      clearCart,
      openCart,
      closeCart,
      getCartItemsWithDetails,
      subtotal,
      deliveryCharge,
      total,
      itemCount,
      getWhatsAppMessage,
      placeOrderOnWhatsApp,
    ]
  );

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
};
