type PouchColor = { base: string; deep: string; tint: string; ink: string };

function wrap(text: string, max: number) {
  const words = text.split(" ");
  const lines: string[] = [];
  for (const word of words) {
    const last = lines[lines.length - 1];
    if (last && `${last} ${word}`.length <= max) lines[lines.length - 1] = `${last} ${word}`;
    else lines.push(word);
  }
  return lines.slice(0, 2);
}

export function Pouch({
  name,
  color,
  weight = "80g",
  intensity,
  variant = "front",
  className = "",
}: {
  name: string;
  color: PouchColor;
  weight?: string;
  intensity?: number;
  variant?: "front" | "back";
  className?: string;
}) {
  const lines = wrap(name, 12);
  const display = "var(--font-display), 'Helvetica Neue', Arial, sans-serif";
  const sans = "var(--font-sans), 'Helvetica Neue', Arial, sans-serif";
  const id = name.replace(/\W/g, "");

  return (
    <svg
      viewBox="0 0 260 420"
      className={className}
      role="img"
      aria-label={`${name} makhana container, ${weight}`}
    >
      <defs>
        <linearGradient id={`body-${id}`} x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor={color.deep} stopOpacity="0.95" />
          <stop offset="22%" stopColor={color.base} />
          <stop offset="78%" stopColor={color.base} />
          <stop offset="100%" stopColor={color.deep} stopOpacity="0.95" />
        </linearGradient>
        <linearGradient id={`lid-${id}`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#f6f1e7" />
          <stop offset="100%" stopColor="#d9cfb8" />
        </linearGradient>
      </defs>

      {/* ground shadow */}
      <ellipse cx="130" cy="402" rx="92" ry="10" fill="#000" opacity="0.12" />

      {/* canister body */}
      <rect x="46" y="78" width="168" height="296" rx="26" fill={`url(#body-${id})`} />
      {/* side shading */}
      <rect x="46" y="78" width="168" height="296" rx="26" fill="#000" opacity="0.06" />
      <rect x="52" y="84" width="20" height="284" rx="10" fill="#fff" opacity="0.08" />

      {/* lid */}
      <ellipse cx="130" cy="78" rx="88" ry="16" fill={`url(#lid-${id})`} stroke={color.deep} strokeOpacity="0.25" />
      <rect x="46" y="62" width="168" height="20" rx="10" fill={`url(#lid-${id})`} stroke={color.deep} strokeOpacity="0.2" />
      <ellipse cx="130" cy="62" rx="88" ry="16" fill={`url(#lid-${id})`} stroke={color.deep} strokeOpacity="0.25" />
      {/* lid knob */}
      <ellipse cx="130" cy="52" rx="14" ry="6" fill={color.deep} opacity="0.35" />

      {/* label band */}
      <rect x="56" y="170" width="148" height="150" rx="14" fill={color.tint} opacity="0.92" />
      <rect x="56" y="170" width="148" height="150" rx="14" fill="none" stroke={color.deep} strokeOpacity="0.15" />

      {/* brand */}
      <text
        x="130"
        y="198"
        textAnchor="middle"
        fill={color.ink}
        fontSize="9"
        letterSpacing="3"
        fontFamily={display}
        fontWeight="700"
        opacity="0.7"
      >
        MAKHO
      </text>
      <line x1="92" y1="206" x2="168" y2="206" stroke={color.deep} strokeOpacity="0.3" strokeWidth="0.8" />

      {/* flavour name */}
      {lines.map((line, i) => (
        <text
          key={line}
          x="130"
          y={lines.length === 1 ? 246 : 234 + i * 28}
          textAnchor="middle"
          fill={color.ink}
          fontSize="22"
          fontWeight="700"
          letterSpacing="-0.5"
          fontFamily={display}
        >
          {line}
        </text>
      ))}

      {/* intensity dots */}
      {typeof intensity === "number" && intensity > 0 && (
        <g>
          {[0, 1, 2, 3, 4].map((i) => (
            <circle
              key={i}
              cx={100 + i * 15}
              cy={292}
              r="3"
              fill={color.deep}
              opacity={i < intensity ? 0.85 : 0.18}
            />
          ))}
        </g>
      )}

      {/* weight */}
      <text
        x="130"
        y="312"
        textAnchor="middle"
        fill={color.ink}
        fontSize="11"
        fontWeight="700"
        letterSpacing="1"
        fontFamily={sans}
        opacity="0.8"
      >
        NET {weight.toUpperCase()}
      </text>

      {/* bottom badge */}
      <circle cx="130" cy="352" r="16" fill={color.deep} opacity="0.85" />
      <text x="130" y="356" textAnchor="middle" fill="#f6f1e7" fontSize="9" fontWeight="700" fontFamily={display} letterSpacing="0.5">
        MK
      </text>

      {/* footer text */}
      <text x="130" y="408" textAnchor="middle" fill={color.ink} fontSize="6" letterSpacing="1.4" fontFamily={sans} opacity="0.5">
        MAKHO · PREMIUM ROASTED FOX NUTS
      </text>
    </svg>
  );
}
