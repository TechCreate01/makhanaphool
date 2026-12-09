export function LogoMark({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 40 40" className={className} aria-hidden="true">
      <circle cx="20" cy="20" r="19" fill="none" stroke="currentColor" strokeWidth="1.4" />
      <path
        d="M20 31c-6.4 0-11.5-4.4-11.5-10.9 0 0 5 1.4 8.3 5.1 1.2 1.4 2 3 2.4 4.6M20 31c6.4 0 11.5-4.4 11.5-10.9 0 0-5 1.4-8.3 5.1-1.2 1.4-2 3-2.4 4.6"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.4"
        strokeLinecap="round"
      />
      <path d="M20 29V15" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" />
      <circle cx="20" cy="11" r="3.2" fill="currentColor" />
    </svg>
  );
}

export function Logo({ light = false, compact = false }: { light?: boolean; compact?: boolean }) {
  return (
    <span className={`inline-flex items-center gap-2.5 ${light ? "text-cream" : "text-forest"}`}>
      <LogoMark className="h-8 w-8 shrink-0" />
      <span className="leading-none">
        <span className="block font-display text-[15px] font-bold tracking-[0.18em] uppercase">Makhanaphool</span>
        {!compact && (
          <span className={`mt-1 block text-[8px] font-semibold tracking-[0.34em] uppercase ${light ? "text-cream/55" : "text-forest/50"}`}>
            Premium Roasted Makhana
          </span>
        )}
      </span>
    </span>
  );
}
