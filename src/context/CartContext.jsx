import { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';
import { RESTAURANT_INFO } from '../data/restaurantData';

const STORAGE_KEY = 'engineering_restaurant_cart_v1';

const CartContext = createContext(null);

export function CartProvider({ children }) {
  const [items, setItems] = useState(() => {
    try {
      const saved = window.localStorage.getItem(STORAGE_KEY);
      if (!saved) return [];
      const parsed = JSON.parse(saved);
      return Array.isArray(parsed) ? parsed : [];
    } catch {
      return [];
    }
  });

  const [isCartOpen, setIsCartOpen] = useState(false);

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
    } catch {
      // Ignore storage quota errors cleanly
    }
  }, [items]);

  const makeKey = (id, variant) => (variant ? `${id}::${variant}` : id);

  const addToCart = useCallback((dish, variantObj = null) => {
    const variant = variantObj ? variantObj.label : null;
    const price = variantObj ? variantObj.price : dish.price;
    const diet = variantObj ? variantObj.diet : dish.diet;
    const cartKey = makeKey(dish.id, variant);

    setItems((prev) => {
      const existing = prev.find((i) => i.cartKey === cartKey);
      if (existing) {
        return prev.map((i) =>
          i.cartKey === cartKey ? { ...i, quantity: i.quantity + 1 } : i
        );
      }
      return [
        ...prev,
        {
          cartKey,
          id: dish.id,
          name: dish.name,
          category: dish.category,
          image: dish.image,
          variant,
          price,
          diet,
          quantity: 1,
        },
      ];
    });
  }, []);

  const updateQuantity = useCallback((cartKey, delta) => {
    setItems((prev) =>
      prev
        .map((item) =>
          item.cartKey === cartKey ? { ...item, quantity: item.quantity + delta } : item
        )
        .filter((item) => item.quantity > 0)
    );
  }, []);

  const removeFromCart = useCallback((cartKey) => {
    setItems((prev) => prev.filter((item) => item.cartKey !== cartKey));
  }, []);

  const clearCart = useCallback(() => {
    setItems([]);
  }, []);

  const openCart = useCallback(() => setIsCartOpen(true), []);
  const closeCart = useCallback(() => setIsCartOpen(false), []);

  const summary = useMemo(() => {
    const totalItems = items.reduce((acc, item) => acc + item.quantity, 0);
    const subtotal = items.reduce((acc, item) => acc + item.price * item.quantity, 0);
    const deliveryFee =
      subtotal === 0
        ? 0
        : subtotal >= RESTAURANT_INFO.freeDeliveryThreshold
          ? 0
          : RESTAURANT_INFO.deliveryFee;
    const grandTotal = subtotal + deliveryFee;
    return { totalItems, subtotal, deliveryFee, grandTotal };
  }, [items]);

  const value = {
    items,
    ...summary,
    isCartOpen,
    openCart,
    closeCart,
    addToCart,
    updateQuantity,
    removeFromCart,
    clearCart,
  };

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

export function useCart() {
  const ctx = useContext(CartContext);
  if (!ctx) throw new Error('useCart must be used within CartProvider');
  return ctx;
}
