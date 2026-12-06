import { useState } from 'react';
import { motion } from 'framer-motion';
import { Plus, Minus, Sparkles, Flame } from 'lucide-react';
import DietBadge from './DietBadge';
import { useCart } from '../context/CartContext';
import { useToast } from '../context/ToastContext';
import { formatINR } from '../utils/whatsapp';

export default function MenuCard({ item }) {
  const { items, addToCart, updateQuantity } = useCart();
  const { showToast } = useToast();
  const [selectedIdx, setSelectedIdx] = useState(0);
  const [imgError, setImgError] = useState(false);

  const hasVariants = Array.isArray(item.variants) && item.variants.length > 0;
  const activeVariant = hasVariants ? item.variants[selectedIdx] : null;
  const activePrice = activeVariant ? activeVariant.price : item.price;
  const activeDiet = activeVariant ? activeVariant.diet : item.diet;
  const cartKey = activeVariant ? `${item.id}::${activeVariant.label}` : item.id;

  const cartItem = items.find((i) => i.cartKey === cartKey);

  const handleAdd = () => {
    addToCart(item, activeVariant);
    const label = activeVariant ? `${item.name} (${activeVariant.label})` : item.name;
    showToast(`Added ${label} to your cart`);
  };

  return (
    <motion.article
      layout
      initial={{ opacity: 0, y: 14 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3 }}
      className="group flex flex-col rounded-2xl bg-white border border-[#E6DAC8] overflow-hidden shadow-2xs hover:shadow-[0_14px_34px_rgba(90,18,33,0.10)] hover:border-[#D4A017]/60 transition-all duration-300"
    >
      {/* Dish Image */}
      <div className="relative h-44 w-full overflow-hidden bg-[#241E20]">
        {!imgError && item.image ? (
          <img
            src={item.image}
            alt={item.name}
            loading="lazy"
            onError={() => setImgError(true)}
            className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
          />
        ) : (
          <div className="h-full w-full flex flex-col items-center justify-center bg-gradient-to-br from-[#3B0A14] to-[#171415] text-[#E5B842] p-4 text-center">
            <span className="font-serif-display text-lg font-bold">{item.name}</span>
            <span className="text-[11px] uppercase tracking-widest text-[#FAF6F0]/70 mt-1">
              {item.category}
            </span>
          </div>
        )}

        <div className="absolute inset-0 bg-gradient-to-t from-[#171415]/55 via-transparent to-transparent pointer-events-none" />

        {/* Badges */}
        <div className="absolute top-3 left-3 flex flex-wrap gap-1.5">
          {item.bestseller && (
            <span className="inline-flex items-center gap-1 rounded-full bg-[#D4A017] text-[#171415] px-2.5 py-0.5 text-[11px] font-bold shadow">
              <Flame className="h-3 w-3" />
              Bestseller
            </span>
          )}
          {item.featured && (
            <span className="inline-flex items-center gap-1 rounded-full bg-[#5A1221] text-[#FAF6F0] border border-[#D4A017]/40 px-2.5 py-0.5 text-[11px] font-semibold shadow">
              <Sparkles className="h-3 w-3 text-[#E5B842]" />
              Chef&apos;s Pick
            </span>
          )}
        </div>

        <span className="absolute bottom-2.5 right-3 rounded-full bg-[#171415]/85 backdrop-blur-xs text-[#E5B842] px-3 py-1 text-sm font-bold border border-[#D4A017]/30">
          {formatINR(activePrice)}
        </span>
      </div>

      {/* Content */}
      <div className="flex-1 p-4 sm:p-5 flex flex-col justify-between gap-4">
        <div className="space-y-2">
          <div className="flex items-start justify-between gap-2">
            <div className="space-y-1">
              <div className="flex items-center gap-2">
                <DietBadge diet={activeDiet} />
                <span className="text-[10px] font-bold uppercase tracking-widest text-[#8B6A52]">
                  {item.category}
                </span>
              </div>
              <h3 className="font-serif-display text-xl font-bold text-[#1C1819] leading-snug">
                {item.name}
              </h3>
            </div>
          </div>

          <p className="text-xs sm:text-sm text-[#5B5254] leading-relaxed line-clamp-2">
            {item.description}
          </p>

          {/* Variant Pills */}
          {hasVariants && (
            <div className="pt-1 flex flex-wrap gap-1.5" role="group" aria-label={`Select option for ${item.name}`}>
              {item.variants.map((variant, idx) => {
                const isSelected = idx === selectedIdx;
                return (
                  <button
                    key={variant.label}
                    type="button"
                    onClick={() => setSelectedIdx(idx)}
                    className={`px-2.5 py-1 rounded-full text-xs font-semibold border transition-all cursor-pointer ${
                      isSelected
                        ? 'bg-[#5A1221] text-[#FAF6F0] border-[#5A1221]'
                        : 'bg-[#FAF6F0] text-[#463C3E] border-[#D9CBB8] hover:border-[#5A1221]'
                    }`}
                  >
                    {variant.label} • {formatINR(variant.price)}
                  </button>
                );
              })}
            </div>
          )}
        </div>

        {/* Action Row */}
        <div className="pt-2 border-t border-[#EFE7DA] flex items-center justify-between gap-3">
          <span className="text-base font-bold text-[#5A1221]">{formatINR(activePrice)}</span>

          {cartItem ? (
            <div className="inline-flex items-center rounded-full bg-[#5A1221] text-[#FAF6F0] shadow-sm">
              <button
                type="button"
                onClick={() => updateQuantity(cartKey, -1)}
                aria-label={`Decrease quantity of ${item.name}`}
                className="p-2 hover:bg-[#3B0A14] rounded-l-full transition-colors cursor-pointer"
              >
                <Minus className="h-3.5 w-3.5" />
              </button>
              <span className="px-3 text-xs font-bold">{cartItem.quantity}</span>
              <button
                type="button"
                onClick={() => updateQuantity(cartKey, 1)}
                aria-label={`Increase quantity of ${item.name}`}
                className="p-2 hover:bg-[#3B0A14] rounded-r-full transition-colors cursor-pointer"
              >
                <Plus className="h-3.5 w-3.5" />
              </button>
            </div>
          ) : (
            <button
              type="button"
              onClick={handleAdd}
              className="inline-flex items-center gap-1.5 rounded-full bg-[#FAF6F0] hover:bg-[#5A1221] text-[#5A1221] hover:text-[#FAF6F0] border border-[#5A1221]/40 px-4 py-2 text-xs font-bold transition-all cursor-pointer"
            >
              <Plus className="h-3.5 w-3.5" />
              Add to Cart
            </button>
          )}
        </div>
      </div>
    </motion.article>
  );
}
