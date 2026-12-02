import type { HeroVisualVariant } from '@/lib/media/resolve-hero-images';

interface HeroBlueprintIllustrationProps {
  variant: HeroVisualVariant;
  title: string;
  dimensionsLabel: string;
  loadLabel: string;
  heightLabel: string;
}

/**
 * Precision vector engineering schematic used as a crisp fallback whenever a
 * product photo in `public/` is missing or fails to load.
 */
export function HeroBlueprintIllustration({
  variant,
  title,
  dimensionsLabel,
  loadLabel,
  heightLabel,
}: HeroBlueprintIllustrationProps) {
  return (
    <svg
      viewBox="0 0 420 220"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      role="img"
      aria-label={`Esquema técnico de ${title} (${dimensionsLabel}, carga ${loadLabel}, altura ${heightLabel})`}
      className="h-full w-full"
    >
      {/* Engineering ground guide & bottom dimension rail */}
      <line
        x1="20"
        y1="184"
        x2="400"
        y2="184"
        stroke="#94A3B8"
        strokeWidth="1.25"
        strokeDasharray="4 4"
      />
      <line x1="48" y1="200" x2="372" y2="200" stroke="#0047AB" strokeWidth="1.25" />
      <line x1="48" y1="194" x2="48" y2="206" stroke="#0047AB" strokeWidth="1.5" />
      <line x1="372" y1="194" x2="372" y2="206" stroke="#0047AB" strokeWidth="1.5" />
      <rect x="160" y="191" width="100" height="18" rx="4" fill="#EEF5FF" />
      <text
        x="210"
        y="203"
        textAnchor="middle"
        fill="#003A8C"
        fontSize="10"
        fontWeight="700"
        fontFamily="system-ui, sans-serif"
      >
        {dimensionsLabel}
      </text>

      {/* Top right engineering tags */}
      <rect x="282" y="18" width="114" height="22" rx="6" fill="#008C72" />
      <text
        x="339"
        y="33"
        textAnchor="middle"
        fill="#FFFFFF"
        fontSize="10"
        fontWeight="700"
        fontFamily="system-ui, sans-serif"
      >
        Carga: {loadLabel}
      </text>

      <rect x="158" y="18" width="116" height="22" rx="6" fill="#0F172A" />
      <text
        x="216"
        y="33"
        textAnchor="middle"
        fill="#A8E7FF"
        fontSize="10"
        fontWeight="700"
        fontFamily="system-ui, sans-serif"
      >
        Altura: {heightLabel}
      </text>

      {variant === 'bed' ? (
        <>
          <rect x="44" y="66" width="13" height="86" rx="4" fill="#0F172A" />
          <rect x="363" y="86" width="13" height="66" rx="4" fill="#0F172A" />
          <path
            d="M62 114L138 70C142 67.5 147 68.5 150 72.5L162 90L254 90L354 106C358 107 360 110 360 114V126H62V114Z"
            fill="#DBEAFE"
            stroke="#0047AB"
            strokeWidth="2.5"
            strokeLinejoin="round"
          />
          <rect x="56" y="126" width="308" height="14" rx="4" fill="#0047AB" />
          <rect
            x="132"
            y="92"
            width="168"
            height="30"
            rx="6"
            fill="#FFFFFF"
            fillOpacity="0.92"
            stroke="#008C72"
            strokeWidth="2.4"
          />
          <line x1="168" y1="92" x2="168" y2="122" stroke="#008C72" strokeWidth="1.8" />
          <line x1="216" y1="92" x2="216" y2="122" stroke="#008C72" strokeWidth="1.8" />
          <line x1="264" y1="92" x2="264" y2="122" stroke="#008C72" strokeWidth="1.8" />
          <line x1="68" y1="26" x2="68" y2="126" stroke="#334155" strokeWidth="2.5" strokeLinecap="round" />
          <path d="M56 30C56 25 68 25 68 30C68 25 80 25 80 30" stroke="#008C72" strokeWidth="2.4" strokeLinecap="round" />
          <path d="M120 140L190 166M190 140L120 166" stroke="#475569" strokeWidth="3" strokeLinecap="round" />
          <path d="M230 140L300 166M300 140L230 166" stroke="#475569" strokeWidth="3" strokeLinecap="round" />
          <rect x="92" y="162" width="236" height="8" rx="4" fill="#1E293B" />
          <circle cx="104" cy="176" r="9" fill="#0F172A" />
          <circle cx="104" cy="176" r="3.5" fill="#00A8E8" />
          <circle cx="316" cy="176" r="9" fill="#0F172A" />
          <circle cx="316" cy="176" r="3.5" fill="#00A8E8" />
        </>
      ) : null}

      {variant === 'stretcher' ? (
        <>
          {/* Articulated stretcher mattress */}
          <path
            d="M58 98L132 70C136 68 142 70 145 74L156 92H356C361 92 364 95 364 100V110H58V98Z"
            fill="#DBEAFE"
            stroke="#0047AB"
            strokeWidth="2.5"
            strokeLinejoin="round"
          />
          <rect x="52" y="110" width="316" height="12" rx="4" fill="#0047AB" />
          {/* Foldable side rail */}
          <rect x="148" y="82" width="150" height="24" rx="5" fill="#FFFFFF" fillOpacity="0.9" stroke="#008C72" strokeWidth="2.3" />
          <line x1="196" y1="82" x2="196" y2="106" stroke="#008C72" strokeWidth="1.8" />
          <line x1="250" y1="82" x2="250" y2="106" stroke="#008C72" strokeWidth="1.8" />
          {/* Dual hydraulic lift columns */}
          <rect x="132" y="122" width="22" height="40" rx="4" fill="#334155" />
          <rect x="266" y="122" width="22" height="40" rx="4" fill="#334155" />
          {/* Lower tray + O2 cylinder */}
          <rect x="90" y="156" width="240" height="10" rx="4" fill="#0F172A" />
          <rect x="166" y="142" width="88" height="12" rx="6" fill="#008C72" fillOpacity="0.25" stroke="#008C72" strokeWidth="2" />
          {/* Large 150mm hospital castors */}
          <circle cx="106" cy="174" r="10.5" fill="#0F172A" />
          <circle cx="106" cy="174" r="4" fill="#00A8E8" />
          <circle cx="314" cy="174" r="10.5" fill="#0F172A" />
          <circle cx="314" cy="174" r="4" fill="#00A8E8" />
        </>
      ) : null}

      {variant === 'cart' ? (
        <>
          {/* Push handle */}
          <path d="M112 72H132V168" stroke="#334155" strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M294 72H312" stroke="#008C72" strokeWidth="3" strokeLinecap="round" />
          {/* Main cart stainless frame */}
          <rect x="132" y="66" width="162" height="100" rx="6" fill="#F8FAFC" stroke="#0047AB" strokeWidth="2.5" />
          {/* Top stainless guardrail */}
          <path d="M132 54H294V66H132V54Z" fill="#DBEAFE" stroke="#0047AB" strokeWidth="2" />
          {/* Upper drawer */}
          <rect x="142" y="76" width="142" height="26" rx="4" fill="#FFFFFF" stroke="#008C72" strokeWidth="2" />
          <rect x="196" y="86" width="34" height="5" rx="2.5" fill="#008C72" />
          {/* Lower stainless shelf */}
          <rect x="142" y="138" width="142" height="12" rx="3" fill="#CBD5E1" stroke="#334155" strokeWidth="1.5" />
          {/* Side waste basin */}
          <path d="M296 92H334L328 134H302L296 92Z" fill="#CCFBF1" stroke="#008C72" strokeWidth="2" strokeLinejoin="round" />
          {/* Castors */}
          <circle cx="148" cy="175" r="8.5" fill="#0F172A" />
          <circle cx="148" cy="175" r="3" fill="#00A8E8" />
          <circle cx="278" cy="175" r="8.5" fill="#0F172A" />
          <circle cx="278" cy="175" r="3" fill="#00A8E8" />
        </>
      ) : null}

      {variant === 'kinesiology' ? (
        <>
          {/* High-density therapeutic top + angled headrest */}
          <path
            d="M66 90L132 76C136 75 140 78 142 82L146 92H352C357 92 360 95 360 100V114H66V90Z"
            fill="#CCFBF1"
            stroke="#008C72"
            strokeWidth="2.5"
            strokeLinejoin="round"
          />
          {/* Heavy-duty anti-vibration frame */}
          <rect x="64" y="114" width="296" height="13" rx="4" fill="#0047AB" />
          {/* Reinforced diagonal H-legs */}
          <path d="M104 127L92 178M316 127L328 178" stroke="#0F172A" strokeWidth="5.5" strokeLinecap="round" />
          <path d="M102 152H318" stroke="#334155" strokeWidth="4" strokeLinecap="round" />
          <path d="M148 127L190 152M272 127L230 152" stroke="#00A8E8" strokeWidth="3" strokeLinecap="round" />
          {/* Anti-slip leveling feet */}
          <rect x="82" y="175" width="22" height="7" rx="3.5" fill="#008C72" />
          <rect x="316" y="175" width="22" height="7" rx="3.5" fill="#008C72" />
        </>
      ) : null}
    </svg>
  );
}
