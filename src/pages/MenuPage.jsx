import { useMemo, useState } from 'react';
import { Search, ShoppingBag, SlidersHorizontal, X } from 'lucide-react';
import PageHead from '../components/PageHead';
import MenuCard from '../components/MenuCard';
import { MENU_CATEGORIES, MENU_ITEMS } from '../data/menuData';
import { useCart } from '../context/CartContext';
import { formatINR } from '../utils/whatsapp';

const DIET_FILTERS = [
  { key: 'all', label: 'All Dishes' },
  { key: 'veg', label: 'Pure Veg' },
  { key: 'non-veg', label: 'Non-Veg' },
];

export default function MenuPage() {
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [dietFilter, setDietFilter] = useState('all');
  const [searchQuery, setSearchQuery] = useState('');
  const { totalItems, grandTotal, openCart } = useCart();

  const filteredItems = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return MENU_ITEMS.filter((item) => {
      const catMatch = selectedCategory === 'All' || item.category === selectedCategory;

      let dietMatch = true;
      if (dietFilter === 'veg') {
        dietMatch = item.diet === 'veg' || item.diet === 'both';
      } else if (dietFilter === 'non-veg') {
        dietMatch = item.diet === 'non-veg' || item.diet === 'both';
      }

      const searchMatch =
        !q ||
        item.name.toLowerCase().includes(q) ||
        item.category.toLowerCase().includes(q) ||
        item.description.toLowerCase().includes(q);

      return catMatch && dietMatch && searchMatch;
    });
  }, [selectedCategory, dietFilter, searchQuery]);

  const groupedSections = useMemo(() => {
    const categoriesToShow =
      selectedCategory === 'All'
        ? MENU_CATEGORIES.filter((c) => c !== 'All')
        : [selectedCategory];

    return categoriesToShow
      .map((cat) => ({
        category: cat,
        items: filteredItems.filter((item) => item.category === cat),
      }))
      .filter((group) => group.items.length > 0);
  }, [filteredItems, selectedCategory]);

  return (
    <>
      <PageHead
        title="Full Menu"
        description="Explore all 85+ dishes across Soups, Starters, Indian Veg & Non-Veg Curries, Rice & Biryani, Indian Breads, Chinese & Fast Food, Sides, Desserts, and Beverages."
      />

      {/* Header Banner */}
      <section className="pt-28 pb-12 sm:pt-36 sm:pb-16 bg-[#171415] text-[#FAF6F0]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div className="space-y-3 max-w-2xl">
            <span className="text-xs font-bold uppercase tracking-[0.25em] text-[#E5B842]">
              Digital Menu • {MENU_ITEMS.length} Dishes
            </span>
            <h1 className="font-serif-display text-4xl sm:text-6xl font-bold">
              Crafted For Every Craving
            </h1>
            <p className="text-sm sm:text-base text-[#D8CFC3]">
              Filter by category, search any dish, choose your preferred option, and order directly on WhatsApp. Prices shown are sample menu rates in Indian Rupees (₹).
            </p>
          </div>

          <button
            type="button"
            onClick={openCart}
            className="inline-flex items-center gap-3 rounded-full bg-[#D4A017] hover:bg-[#E5B842] text-[#171415] px-6 py-3.5 text-sm font-bold shadow-lg transition-colors self-start md:self-auto cursor-pointer"
          >
            <ShoppingBag className="h-4 w-4" />
            <span>
              View Cart ({totalItems}) {totalItems > 0 ? `• ${formatINR(grandTotal)}` : ''}
            </span>
          </button>
        </div>
      </section>

      {/* Sticky Filter & Search Toolbar */}
      <section className="sticky top-[64px] sm:top-[68px] z-30 bg-[#FAF6F0]/95 backdrop-blur-md border-b border-[#E5DAC8] shadow-2xs">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-4 space-y-3">
          {/* Search + Diet Filters */}
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-3">
            <div className="relative flex-1 max-w-md">
              <Search className="h-4 w-4 text-[#8B6A52] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search biryani, paneer, kosha, naan, noodles..."
                aria-label="Search menu items"
                className="w-full rounded-full bg-white border border-[#D9CBB8] pl-10 pr-9 py-2.5 text-sm focus:outline-none focus:border-[#5A1221]"
              />
              {searchQuery && (
                <button
                  type="button"
                  onClick={() => setSearchQuery('')}
                  aria-label="Clear search"
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-[#8B6A52] hover:text-[#1C1819] cursor-pointer"
                >
                  <X className="h-4 w-4" />
                </button>
              )}
            </div>

            <div className="flex items-center gap-2 flex-wrap">
              <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#5B5254] mr-1">
                <SlidersHorizontal className="h-3.5 w-3.5" />
                Dietary:
              </span>
              {DIET_FILTERS.map((df) => (
                <button
                  key={df.key}
                  type="button"
                  onClick={() => setDietFilter(df.key)}
                  className={`px-3.5 py-1.5 rounded-full text-xs font-semibold border transition-colors cursor-pointer ${
                    dietFilter === df.key
                      ? 'bg-[#5A1221] text-[#FAF6F0] border-[#5A1221]'
                      : 'bg-white text-[#463C3E] border-[#D9CBB8] hover:border-[#5A1221]'
                  }`}
                >
                  {df.label}
                </button>
              ))}
            </div>
          </div>

          {/* Category Tabs */}
          <div
            className="flex items-center gap-2 overflow-x-auto no-scrollbar pb-1"
            role="tablist"
            aria-label="Menu Categories"
          >
            {MENU_CATEGORIES.map((category) => {
              const active = selectedCategory === category;
              return (
                <button
                  key={category}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setSelectedCategory(category)}
                  className={`shrink-0 px-4 py-2 rounded-full text-xs font-bold tracking-wide transition-all cursor-pointer border ${
                    active
                      ? 'bg-[#171415] text-[#E5B842] border-[#171415] shadow-xs'
                      : 'bg-white text-[#463C3E] border-[#E5DAC8] hover:border-[#5A1221] hover:text-[#5A1221]'
                  }`}
                >
                  {category}
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {/* Menu Grid */}
      <section className="py-10 sm:py-14 bg-[#FAF6F0] min-h-[50vh]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          {groupedSections.length === 0 ? (
            <div className="text-center py-20 space-y-4">
              <h2 className="font-serif-display text-3xl font-bold text-[#1C1819]">
                No matching dishes found
              </h2>
              <p className="text-sm text-[#5B5254]">
                Try clearing your search or switching back to &ldquo;All&rdquo; categories.
              </p>
              <button
                type="button"
                onClick={() => {
                  setSelectedCategory('All');
                  setDietFilter('all');
                  setSearchQuery('');
                }}
                className="rounded-full bg-[#5A1221] text-[#FAF6F0] px-6 py-2.5 text-sm font-semibold cursor-pointer"
              >
                Reset Filters
              </button>
            </div>
          ) : (
            <div className="space-y-14">
              {groupedSections.map((group) => (
                <div key={group.category} className="space-y-6">
                  <div className="flex items-baseline justify-between border-b border-[#E2D6C3] pb-3">
                    <h2 className="font-serif-display text-3xl sm:text-4xl font-bold text-[#5A1221]">
                      {group.category}
                    </h2>
                    <span className="text-xs font-semibold uppercase tracking-widest text-[#8B6A52]">
                      {group.items.length} {group.items.length === 1 ? 'Item' : 'Items'}
                    </span>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                    {group.items.map((item) => (
                      <MenuCard key={item.id} item={item} />
                    ))}
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </section>
    </>
  );
}
