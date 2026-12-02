import React, { useState, useMemo, useCallback } from 'react';
import { Search, Filter, ChevronUp, ChevronDown } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import { MENU_CATEGORIES } from '../data/menu';

const CATEGORY_ORDER = [
  { key: 'SOUPS', label: 'Soups', icon: '🥄' },
  { key: 'STARTERS_APPS', label: 'Starters & Appetizers', icon: '🍟' },
  { key: 'MAIN_COURSE_VEG', label: 'Main Course (Veg)', icon: '🥘' },
  { key: 'MAIN_COURSE_NON_VEG', label: 'Main Course (Non-Veg)', icon: '🍗' },
  { key: 'RICE_BIRYANI', label: 'Rice & Biryani', icon: '🍚' },
  { key: 'INDIAN_BREADS', label: 'Indian Breads', icon: '🫓' },
  { key: 'CHINESE_FAST_FOOD', label: 'Chinese & Fast Food', icon: '🍜' },
  { key: 'SIDES_SALADS', label: 'Sides & Salads', icon: '🥗' },
  { key: 'DESSERTS', label: 'Desserts', icon: '🍰' },
  { key: 'BEVERAGES', label: 'Beverages', icon: '🥤' },
];

const FEATURED_IDS = [
  'paneer-butter-masala',
  'butter-chicken',
  'mutton-rogan-josh',
  'chicken-dum-biryani',
  'kadai-paneer',
  'paneer-tikka',
  'chicken-tikka-masala',
  'mutton-kosha',
];

const BESTSELLER_IDS = [
  'butter-chicken',
  'dal-makhani',
  'paneer-butter-masala',
  'mutton-rogan-josh',
  'chicken-dum-biryani',
  'mutton-kosha',
  'veg-dum-biryani',
  'tandoori-chicken-full',
];

const Menu = () => {
  const {
    cart,
    addToCart,
    removeFromCart,
    updateQuantity,
    getCartItemsWithDetails,
    subtotal,
    itemCount,
    placeOrderOnWhatsApp,
  } = useCart();

  const [activeCategory, setActiveCategory] = useState('SOUPS');
  const [searchQuery, setSearchQuery] = useState('');
  const [filterType, setFilterType] = useState('all');
  const [cartQuantityModal, setCartQuantityModal] = useState(null);

  const allItems = useMemo(() => {
    return CATEGORY_ORDER.flatMap((cat) =>
      MENU_CATEGORIES[cat.key].map((item) => ({ ...item, categoryKey: cat.key }))
    );
  }, []);

  const filteredItems = useMemo(() => {
    const query = searchQuery.toLowerCase().trim();
    let items = allItems.filter((item) => item.categoryKey === activeCategory);

    if (query) {
      items = items.filter(
        (item) =>
          item.name.toLowerCase().includes(query) ||
          item.description.toLowerCase().includes(query)
      );
    }

    if (filterType === 'veg') {
      items = items.filter((item) => item.veg);
    } else if (filterType === 'nonveg') {
      items = items.filter((item) => !item.veg);
    }

    return items;
  }, [allItems, activeCategory, searchQuery, filterType]);

  const cartItem = useCallback(
    (id) => cart[id],
    [cart]
  );

  const isInCart = (id) => !!cart[id];

  const addHandler = (item) => {
    addToCart({
      id: item.id,
      name: item.name,
      price: item.price,
      image: item.image,
      veg: item.veg,
      quantity: 1,
    });
    setCartQuantityModal(null);
  };

  return (
    <main>
      <section className="relative h-[60vh] min-h-[400px] flex items-center justify-center bg-charcoal overflow-hidden">
        <img
          src="https://images.unsplash.com/photo-1542838132-92c53300491e?ixlib=rb-4.0.3&auto=format&fit=crop&w=1600&q=80"
          alt="Restaurant menu"
          className="absolute inset-0 w-full h-full object-cover opacity-40"
        />
        <div className="relative z-10 text-center px-6">
          <h1 className="text-5xl md:text-6xl font-bold text-white font-serif">Our Menu</h1>
          <p className="mt-4 text-white/80 text-lg">
            Explore our premium multi-cuisine offerings
          </p>
        </div>
      </section>

      <section className="py-24">
        <div className="section-padding">
          <div className="container-custom max-w-7xl">
            <div className="flex flex-col lg:flex-row justify-between items-start lg:items-center gap-6 mb-12">
              <div className="flex items-center gap-4">
                <div className="relative">
                  <Search size={18} className="absolute left-3 top-1/2 -translate-y-1/2 text-charcoal/50" />
                  <input
                    type="text"
                    placeholder="Search dishes..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="pl-10 pr-4 py-3 rounded-full border border-charcoal-200 focus:ring-2 focus:ring-burgundy-800 focus:border-transparent outline-none w-64 text-sm transition-all"
                  />
                </div>

                <div className="relative">
                  <Filter size={18} className="absolute left-3 top-1/2 -translate-y-1/2 text-charcoal/50" />
                  <select
                    value={filterType}
                    onChange={(e) => setFilterType(e.target.value)}
                    className="pl-10 pr-10 py-3 rounded-full border border-charcoal-200 focus:ring-2 focus:ring-burgundy-800 focus:border-transparent outline-none w-48 text-sm transition-all appearance-none cursor-pointer"
                  >
                    <option value="all">All Dietary</option>
                    <option value="veg">Vegetarian Only</option>
                    <option value="nonveg">Non-Vegetarian Only</option>
                  </select>
                </div>
              </div>

              <div className="flex items-center gap-3 self-start lg:self-center">
                <button
                  onClick={placeOrderOnWhatsApp}
                  className="flex-1 bg-burgundy-800 px-6 py-3 font-semibold text-white rounded-full hover:bg-burgundy-700 transition-all"
                  disabled={itemCount === 0}
                >
                  Place Order on WhatsApp
                </button>
              </div>
            </div>

            <div className="relative">
              <div className="flex items-center gap-1 mb-8 pl-8">
                <span className="text-xs font-bold text-charcoal tracking-widest uppercase mb-2 block">
                  Menu Categories
                </span>
                <div className="flex gap-2 overflow-x-auto pb-2 no-scrollbar" id="category-tabs">
                  {CATEGORY_ORDER.map((cat) => (
                    <button
                      key={cat.key}
                      onClick={() => setActiveCategory(cat.key)}
                      className={`px-5 py-2.5 rounded-full font-medium text-sm whitespace-nowrap transition-all duration-300 ${
                        activeCategory === cat.key
                          ? 'bg-burgundy-800 text-white shadow-lg shadow-burgundy-800/30'
                          : 'bg-white text-charcoal border border-charcoal-200 hover:border-burgundy-800 hover:text-burgundy-800 hover:-translate-y-0.5'
                      }`}
                    >
                      {cat.icon} {cat.label}
                    </button>
                  ))}
                </div>
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-12 gap-0">
                <div className="lg:col-span-2 border-b lg:border-b-0 border-r border-charcoal-100 sticky top-0 z-20 bg-white h-[calc(100vh-140px)] overflow-y-auto">
                  <div className="p-4 border-b border-charcoal-100">
                    <p className="text-xs font-bold text-charcoal tracking-widest uppercase">Filter</p>
                    <div className="space-y-3 mt-3">
                      {CATEGORY_ORDER.map((cat) => (
                        <button
                          key={cat.key}
                          onClick={() => setActiveCategory(cat.key)}
                          className={`w-full flex items-center gap-3 px-4 py-2.5 rounded-xl text-left transition-all duration-200 ${
                            activeCategory === cat.key
                              ? 'bg-burgundy-50 text-burgundy-800 font-semibold border border-burgundy-200'
                              : 'text-charcoal/70 hover:bg-charcoal-50 hover:text-burgundy-800'
                          }`}
                        >
                          {cat.label}
                        </button>
                      ))}
                    </div>
                  </div>
                </div>

                <div className="lg:col-span-10 pt-8 lg:pt-0 min-h-[60vh]">
                  {filteredItems.length === 0 ? (
                    <div className="text-center py-20">
                      <p className="text-charcoal/60 text-lg">No dishes found matching your search.</p>
                    </div>
                  ) : (
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                      {filteredItems.map((item) => {
                        const isFeatured = FEATURED_IDS.includes(item.id);
                        const isBestseller = BESTSELLER_IDS.includes(item.id);
                        const inCart = isInCart(item.id);
                        const currentQty = cart[item.id]?.quantity || 0;

                        return (
                          <div
                            key={item.id}
                            className="group relative rounded-3xl overflow-hidden border border-charcoal-100 bg-white hover:shadow-xl hover:shadow-burgundy-800/10 transition-all duration-500"
                          >
                            <div className="relative aspect-[4/3] overflow-hidden bg-charcoal-50">
                              <img
                                src={item.image}
                                alt={item.name}
                                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                                onError={(e) => {
                                  e.target.onerror = null;
                                  e.target.src = 'https://images.unsplash.com/photo-1542838132-92c53300491e?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80';
                                }}
                              />
                              <div className="absolute top-3 left-3 flex flex-col gap-1.5 z-10">
                                {isFeatured && (
                                  <span className="px-2 py-0.5 rounded-full bg-gold text-[10px] font-bold text-charcoal uppercase tracking-tighter">
                                    Featured
                                  </span>
                                )}
                                {isBestseller && (
                                  <span className="px-2 py-0.5 rounded-full bg-burgundy-800 text-white text-[10px] font-bold text-[10px] uppercase tracking-tighter">
                                    Bestseller
                                  </span>
                                )}
                              </div>
                              <span className={`absolute top-3 right-3 z-10 px-3 py-1 rounded-full text-xs font-bold ${
                                item.veg
                                  ? 'bg-green-100 text-green-700'
                                  : 'bg-red-100 text-red-700'
                              }`}>
                                {item.veg ? '🌱 Veg' : '🍖 Non-Veg'}
                              </span>
                            </div>

                            <div className="p-5">
                              <div className="flex items-baseline justify-between gap-3 mb-2">
                                <h3 className="text-xl font-bold text-charcoal line-clamp-1">{item.name}</h3>
                                <span className="text-xl font-bold text-burgundy-800">₹{item.price}</span>
                              </div>
                              <p className="text-charcoal/60 text-sm line-clamp-2 mb-4">
                                {item.description}
                              </p>

                              <div className="flex items-center justify-between">
                                {inCart && currentQty > 0 ? (
                                  <div className="flex items-center gap-2 border border-charcoal-200 rounded-full overflow-hidden">
                                    <button
                                      onClick={() => updateQuantity(item.id, currentQty - 1)}
                                      className="w-8 h-8 flex items-center justify-center hover:bg-charcoal-100 transition-colors"
                                    >
                                      <ChevronUp size={14} className="text-charcoal" />
                                    </button>
                                    <span className="px-2 text-sm font-medium text-charcoal">
                                      {currentQty}
                                    </span>
                                    <button
                                      onClick={() => updateQuantity(item.id, currentQty + 1)}
                                      className="w-8 h-8 flex items-center justify-center hover:bg-charcoal-100 transition-colors"
                                    >
                                      <ChevronDown size={14} className="text-charcoal" />
                                    </button>
                                  </div>
                                ) : (
                                  <button
                                    onClick={() => addHandler(item)}
                                    className="flex-1 flex items-center justify-center gap-2 py-2.5 rounded-lg bg-burgundy-800 text-white font-semibold text-sm hover:bg-burgundy-700 transition-all"
                                  >
                                    Add to Cart
                                  </button>
                                )}
                              </div>
                            </div>
                          </div>
                        );
                      })}
                    </div>
                  )}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
};

export default Menu;