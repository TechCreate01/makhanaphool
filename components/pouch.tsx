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
  const lines = wrap(name, 11);
  const display = "var(--font-display), 'Helvetica Neue', Arial, sans-serif";
  const sans = "var(--font-sans), 'Helvetica Neue', Arial, sans-serif";

  return (
    <svg
      viewBox="0 0 320 420"
      className={className}
      role="img"
      aria-label={`${name} makhana pouch, ${weight}`}
    >
      <defs>
        <linearGradient id={`body-${name.replace(/\W/g, "")}`} x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor={color.deep} />
          <stop offset="18%" stopColor={color.base} />
          <stop offset="62%" stopColor={color.base} />
          <stop offset="100%" stopColor={color.deep} />
        </linearGradient>
      </defs>

      <ellipse cx="160" cy="402" rx="118" ry="12" fill="#000" opacity="0.13" />

      {/* top seal */}
      <path d="M64 66 h192 v34 h-192 z" fill={color.deep} opacity="0.95" />
      <path d="M64 66 q12 6 24 0 t24 0 t24 0 t24 0 t24 0 t24 0 t24 0 t24 0 v6 h-192 z" fill={color.deep} />

      {/* body */}
      <path
        d="M54 96 L266 96 L282 378 Q284 400 262 400 L58 400 Q36 400 38 378 Z"
        fill={`url(#body-${name.replace(/\W/g, "")})`}
      />

      {/* gusset shading */}
      <path d="M54 96 Q44 240 44 392 Q36 400 38 378 L54 96 Z" fill="#000" opacity="0.1" />
      <path d="M266 96 Q276 240 278 392 Q284 398 282 378 L266 96 Z" fill="#000" opacity="0.12" />

      {variant === "front" ? (
        <>
          <path d="M66 112 Q58 250 64 386" stroke="#fff" strokeWidth="10" strokeLinecap="round" opacity="0.08" fill="none" />

          <rect x="72" y="146" width="176" height="196" rx="5" fill={color.tint} />
          <rect x="72" y="146" width="176" height="196" rx="5" fill="none" stroke={color.deep} strokeOpacity="0.18" />

          <text x="160" y="180" textAnchor="middle" fill={color.ink} fontSize="9.5" letterSpacing="2.6" fontFamily={display} fontWeight="700">
            MAKHANAPHOOL
          </text>
          <line x1="118" y1="190" x2="202" y2="190" stroke="#c1a163" strokeWidth="0.9" />

          <text x="160" y="222" textAnchor="middle" fill={color.ink} fontSize="9" letterSpacing="2.2" fontFamily={sans} fontWeight="600">
            ROASTED MAKHANA
          </text>

          {lines.map((line, i) => (
            <text
              key={line}
              x="160"
              y={lines.length === 1 ? 262 : 250 + i * 27}
              textAnchor="middle"
              fill={color.ink}
              fontSize="25"
              fontWeight="700"
              letterSpacing="-0.6"
              fontFamily={display}
            >
              {line}
            </text>
          ))}

          <line x1="136" y1="296" x2="184" y2="296" stroke={color.deep} strokeOpacity="0.35" strokeWidth="0.8" />

          {typeof intensity === "number" && intensity > 0 && (
            <g>
              <text x="92" y="318" fill={color.ink} fontSize="6.5" letterSpacing="1.4" fontFamily={sans} opacity="0.65">
                FLAVOUR
              </text>
              {[0, 1, 2, 3, 4].map((i) => (
                <circle
                  key={i}
                  cx={96 + i * 10}
                  cy={328}
                  r="2.6"
                  fill={i < intensity ? color.deep : color.deep}
                  opacity={i < intensity ? 0.9 : 0.18}
                />
              ))}
            </g>
          )}

          <text x="228" y="330" textAnchor="end" fill={color.ink} fontSize="10" fontWeight="700" letterSpacing="0.6" fontFamily={sans}>
            NET {weight.toUpperCase()}
          </text>

          <circle cx="96" cy="368" r="18" fill="#c1a163" />
          <text x="96" y="372" textAnchor="middle" fill="#14342a" fontSize="10" fontWeight="700" fontFamily={display} letterSpacing="0.5">
            MP
          </text>
          <text x="126" y="366" fill={color.ink} fontSize="7" letterSpacing="1.5" fontFamily={sans} opacity="0.75">
            PREMIUM
          </text>
          <text x="126" y="377" fill={color.ink} fontSize="7" letterSpacing="1.5" fontFamily={sans} opacity="0.75">
            SNACKING
          </text>
        </>
      ) : (
        <>
          <rect x="58" y="112" width="204" height="272" rx="4" fill="#fbf8f1" />
          <text x="76" y="140" fill="#14342a" fontSize="10" fontWeight="700" letterSpacing="0.4" fontFamily={sans}>
            INGREDIENTS
          </text>
          {[0, 1, 2, 3, 4].map((i) => (
            <rect key={i} x="76" y={150 + i * 10} width={i === 4 ? 96 : 168} height="3.5" rx="1.5" fill="#14342a" opacity="0.14" />
          ))}

          <text x="76" y="216" fill="#14342a" fontSize="10" fontWeight="700" letterSpacing="0.4" fontFamily={sans}>
            NUTRITION
          </text>
          <line x1="76" y1="224" x2="244" y2="224" stroke="#14342a" strokeOpacity="0.2" />
          {[0, 1, 2, 3, 4, 5].map((i) => (
            <g key={i}>
              <rect x="76" y={234 + i * 15} width="86" height="3.5" rx="1.5" fill="#14342a" opacity="0.12" />
              <rect x="210" y={234 + i * 15} width="34" height="3.5" rx="1.5" fill="#14342a" opacity="0.2" />
            </g>
          ))}

          <text x="76" y="346" fill="#14342a" fontSize="7" letterSpacing="1.1" fontFamily={sans} opacity="0.6">
            ROASTED IN SMALL BATCHES
          </text>
          <text x="76" y="357" fill="#14342a" fontSize="7" letterSpacing="1.1" fontFamily={sans} opacity="0.6">
            STORE COOL &amp; DRY
          </text>

          {[0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11].map((i) => (
            <rect
              key={i}
              x={168 + i * 6}
              y="336"
              width={i % 3 === 0 ? 3 : 1.6}
              height="26"
              fill="#14342a"
              opacity="0.75"
            />
          ))}
        </>
      )}

      <text x="160" y="396" textAnchor="middle" fill="#f6f1e7" fontSize="5.5" letterSpacing="1.2" fontFamily={sans} opacity="0.55">
        MAKHANAPHOOL · PREMIUM ROASTED FOX NUTS
      </text>
    </svg>
  );
}
