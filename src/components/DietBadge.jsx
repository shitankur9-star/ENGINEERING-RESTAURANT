export default function DietBadge({ diet = 'veg', showLabel = false }) {
  if (diet === 'both') {
    return (
      <span className="inline-flex items-center gap-1.5">
        <span
          title="Vegetarian option available"
          className="inline-flex h-4 w-4 items-center justify-center rounded-[3px] border border-emerald-700 bg-white/95"
        >
          <span className="h-2 w-2 rounded-full bg-emerald-700" />
        </span>
        <span
          title="Non-Vegetarian option available"
          className="inline-flex h-4 w-4 items-center justify-center rounded-[3px] border border-[#8E1C28] bg-white/95"
        >
          <span className="h-2 w-2 rounded-full bg-[#8E1C28]" />
        </span>
        {showLabel && <span className="text-[11px] font-medium text-[#5B5254]">Veg / Non-Veg</span>}
      </span>
    );
  }

  const isVeg = diet === 'veg';
  return (
    <span className="inline-flex items-center gap-1.5">
      <span
        title={isVeg ? 'Vegetarian' : 'Non-Vegetarian'}
        className={`inline-flex h-4 w-4 items-center justify-center rounded-[3px] border bg-white/95 ${
          isVeg ? 'border-emerald-700' : 'border-[#8E1C28]'
        }`}
      >
        <span
          className={`h-2 w-2 rounded-full ${isVeg ? 'bg-emerald-700' : 'bg-[#8E1C28]'}`}
        />
      </span>
      {showLabel && (
        <span className={`text-[11px] font-semibold ${isVeg ? 'text-emerald-800' : 'text-[#8E1C28]'}`}>
          {isVeg ? 'Veg' : 'Non-Veg'}
        </span>
      )}
    </span>
  );
}
