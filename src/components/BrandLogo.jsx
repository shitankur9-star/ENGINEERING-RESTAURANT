export default function BrandLogo({ light = false, size = 'md' }) {
  const iconDim = size === 'sm' ? 'h-9 w-9' : 'h-11 w-11';
  const titleColor = light ? 'text-[#FAF6F0]' : 'text-[#1C1819]';
  const subColor = light ? 'text-[#E5B842]' : 'text-[#5A1221]';

  return (
    <div className="inline-flex items-center gap-3 select-none">
      <div
        className={`${iconDim} rounded-full flex items-center justify-center border border-[#D4A017]/60 bg-[#5A1221] text-[#E5B842] shadow-sm shrink-0`}
      >
        <svg
          viewBox="0 0 40 40"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="w-6 h-6"
          aria-hidden="true"
        >
          {/* Cloche dome + precision engineering ring */}
          <circle cx="20" cy="20" r="16.5" stroke="currentColor" strokeWidth="1.2" strokeDasharray="3 2" opacity="0.65" />
          <path
            d="M9 24.5C9 18.4249 13.9249 13.5 20 13.5C26.0751 13.5 31 18.4249 31 24.5H9Z"
            stroke="currentColor"
            strokeWidth="1.8"
            strokeLinejoin="round"
          />
          <path d="M7 27.5H33" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
          <circle cx="20" cy="11" r="2" fill="currentColor" />
          <path d="M16 19.5L20 16.5L24 19.5" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      </div>
      <div className="leading-tight">
        <span
          className={`block font-serif-display font-bold tracking-wider uppercase ${
            size === 'sm' ? 'text-base' : 'text-lg sm:text-xl'
          } ${titleColor}`}
        >
          Engineering
        </span>
        <span
          className={`block text-[10px] sm:text-[11px] font-semibold tracking-[0.28em] uppercase ${subColor}`}
        >
          Restaurant
        </span>
      </div>
    </div>
  );
}
