export default function OwnerAvatar({ name, initials }) {
  return (
    <div
      className="relative aspect-[4/4.2] w-full overflow-hidden rounded-2xl bg-gradient-to-br from-[#2B171B] via-[#1C1718] to-[#3B0A14] flex flex-col items-center justify-center border border-[#D4A017]/25"
      aria-label={`Portrait placeholder for ${name}`}
    >
      {/* Subtle architectural concentric lines */}
      <div className="absolute inset-0 opacity-20 pointer-events-none flex items-center justify-center">
        <div className="h-44 w-44 rounded-full border border-[#D4A017]/60" />
        <div className="absolute h-56 w-56 rounded-full border border-dashed border-[#D4A017]/35" />
      </div>

      {/* Studio bust silhouette + crisp monogram */}
      <svg
        viewBox="0 0 120 120"
        className="w-28 h-28 text-[#E5B842]/20"
        fill="currentColor"
        aria-hidden="true"
      >
        <circle cx="60" cy="42" r="22" />
        <path d="M22 104C22 82.5 39 68 60 68C81 68 98 82.5 98 104V112H22V104Z" />
      </svg>

      {/* Elevated circular monogram crest */}
      <div className="absolute inset-0 flex flex-col items-center justify-center">
        <div className="h-20 w-20 rounded-full bg-[#5A1221]/90 border-2 border-[#D4A017] shadow-lg flex items-center justify-center">
          <span className="font-serif-display text-2xl font-bold tracking-wider text-[#FAF6F0]">
            {initials}
          </span>
        </div>
      </div>

      <span className="absolute bottom-3 text-[10px] font-semibold uppercase tracking-[0.22em] text-[#E5B842]/80">
        Co-Owner
      </span>
    </div>
  );
}
