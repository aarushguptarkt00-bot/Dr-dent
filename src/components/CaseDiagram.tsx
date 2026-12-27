import type { DiagramVariant } from '../data/clinicData';

interface CaseDiagramProps {
  variant: DiagramVariant;
  caseNumber: string;
  category: string;
  airwayGain?: string;
}

/**
 * Refined cephalometric & 3D surgical schematic visual rendered as crisp vector art
 * for clinical archive entries without patient photography.
 */
export function CaseDiagram({ variant, caseNumber, category, airwayGain }: CaseDiagramProps) {
  const isLight = variant === 'gummy-impaction' || variant === 'bimax-rotation';

  const bgClass = isLight
    ? 'bg-[#EEF4F8] text-[#0B2545]'
    : 'bg-[#0B2545] text-white';

  const gridStroke = isLight ? '#C8D8E6' : '#1E3A5F';
  const primaryStroke = isLight ? '#0077B6' : '#38BDF8';
  const accentFill = isLight ? 'rgba(0, 119, 182, 0.14)' : 'rgba(56, 189, 248, 0.16)';
  const subtleStroke = isLight ? '#64748B' : '#94A3B8';

  return (
    <div
      className={`relative flex h-full w-full flex-col justify-between overflow-hidden p-5 ${bgClass}`}
      aria-label={`${category} cephalometric schematic for ${caseNumber}`}
    >
      {/* Subtle diagnostic reference grid */}
      <svg
        className="pointer-events-none absolute inset-0 h-full w-full"
        viewBox="0 0 400 300"
        preserveAspectRatio="xMidYMid slice"
        fill="none"
      >
        {/* Reference crosshairs & calibrated grid lines */}
        <path
          d="M0 60H400M0 120H400M0 180H400M0 240H400M80 0V300M160 0V300M240 0V300M320 0V300"
          stroke={gridStroke}
          strokeWidth="0.75"
          strokeOpacity="0.65"
        />

        {/* Frankfort horizontal plane */}
        <line
          x1="40"
          y1="108"
          x2="360"
          y2="108"
          stroke={subtleStroke}
          strokeWidth="1"
          strokeDasharray="4 4"
        />

        {/* Variant-specific anatomical jaw/airway vector geometry */}
        {variant === 'airway-expansion' && (
          <g>
            {/* Cranial & airway corridor comparison */}
            <path
              d="M170 52 C210 52 246 82 248 118 C249 144 234 156 226 168 C218 182 232 204 220 228 C206 254 176 260 156 252"
              stroke={subtleStroke}
              strokeWidth="1.4"
            />
            <path
              d="M188 116 L204 116 L204 238 L188 238 Z"
              fill={accentFill}
              stroke={primaryStroke}
              strokeWidth="1.25"
              strokeDasharray="3 3"
            />
            <path
              d="M214 116 C236 132 242 162 232 192 C226 212 224 228 216 238 L204 238 L204 116 Z"
              fill={primaryStroke}
              fillOpacity="0.22"
              stroke={primaryStroke}
              strokeWidth="1.75"
            />
            <path d="M182 178 H248" stroke={primaryStroke} strokeWidth="1.5" />
            <circle cx="182" cy="178" r="3" fill={primaryStroke} />
            <circle cx="248" cy="178" r="3" fill={primaryStroke} />
          </g>
        )}

        {variant === 'gummy-impaction' && (
          <g>
            {/* Vertical maxillary impaction vector */}
            <path
              d="M118 108 H282 M136 154 H264"
              stroke={subtleStroke}
              strokeWidth="1.25"
              strokeDasharray="4 4"
            />
            <rect x="138" y="132" width="124" height="32" rx="4" fill={accentFill} stroke={primaryStroke} strokeWidth="1.75" />
            <path d="M156 164 V182 M180 164 V182 M204 164 V182 M228 164 V182 M248 164 V182" stroke={primaryStroke} strokeWidth="1.5" />
            <path d="M200 126 V96 M192 104 L200 96 L208 104" stroke={primaryStroke} strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
            <path d="M138 196 C160 226 240 226 262 196" stroke={subtleStroke} strokeWidth="1.5" />
          </g>
        )}

        {variant === 'short-face' && (
          <g>
            {/* Mandibular advancement sagittal vector */}
            <path
              d="M148 76 C192 76 226 98 228 134 C228 156 218 176 216 196 C214 214 198 226 178 226"
              stroke={subtleStroke}
              strokeWidth="1.3"
              strokeDasharray="4 3"
            />
            <path
              d="M168 158 H254 L238 214 C226 224 202 226 184 220"
              fill={accentFill}
              stroke={primaryStroke}
              strokeWidth="1.85"
              strokeLinejoin="round"
            />
            <path d="M188 188 H242 M234 181 L242 188 L234 195" stroke={primaryStroke} strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
          </g>
        )}

        {variant === 'bimax-rotation' && (
          <g>
            {/* Dual-jaw counterclockwise occlusal plane rotation */}
            <circle cx="198" cy="148" r="68" stroke={gridStroke} strokeWidth="1.25" />
            <line x1="122" y1="168" x2="274" y2="128" stroke={subtleStroke} strokeWidth="1.3" strokeDasharray="4 4" />
            <line x1="122" y1="148" x2="278" y2="148" stroke={primaryStroke} strokeWidth="2.1" />
            <path d="M262 132 A68 68 0 0 1 266 150" stroke={primaryStroke} strokeWidth="1.75" />
            <path d="M138 148 L244 148 L228 192 C202 204 168 202 152 184 Z" fill={accentFill} stroke={primaryStroke} strokeWidth="1.5" />
          </g>
        )}

        {variant === 'asymmetry-cant' && (
          <g>
            {/* Vertical symmetry midline and occlusal leveling */}
            <line x1="200" y1="42" x2="200" y2="258" stroke={primaryStroke} strokeWidth="1.5" strokeDasharray="4 4" />
            <line x1="112" y1="166" x2="288" y2="142" stroke={subtleStroke} strokeWidth="1.4" strokeDasharray="3 3" />
            <line x1="112" y1="154" x2="288" y2="154" stroke={primaryStroke} strokeWidth="2.1" />
            <path
              d="M128 106 C128 190 162 234 200 234 C238 234 272 190 272 106"
              fill={accentFill}
              stroke={primaryStroke}
              strokeWidth="1.65"
            />
            <circle cx="200" cy="234" r="4" fill={primaryStroke} />
          </g>
        )}

        {(variant === 'openbite-anterior' || variant === 'class2-mandible' || variant === 'class3-maxilla') && (
          <g>
            {/* Anterior bite closure & skeletal alignment arc */}
            <path d="M128 134 C156 118 228 118 258 136 L252 148 H134 Z" fill={accentFill} stroke={primaryStroke} strokeWidth="1.65" />
            <path d="M138 188 C164 176 226 176 254 188 L244 216 C214 226 176 226 146 216 Z" fill={accentFill} stroke={subtleStroke} strokeWidth="1.5" />
            <path d="M212 178 V152 M204 160 L212 152 L220 160" stroke={primaryStroke} strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
            <line x1="120" y1="150" x2="280" y2="150" stroke={primaryStroke} strokeWidth="1.2" strokeDasharray="3 3" />
          </g>
        )}
      </svg>

      {/* Top quiet clinical reference metadata */}
      <div className="relative z-10 flex items-center justify-between text-xs font-medium tracking-wide">
        <span className={isLight ? 'text-slate-600' : 'text-sky-200/90'}>
          {caseNumber} · 3D Cephalometric Plan
        </span>
        {airwayGain && (
          <span className={`tabular-nums ${isLight ? 'text-[#0077B6]' : 'text-sky-300'}`}>
            {airwayGain}
          </span>
        )}
      </div>

      {/* Bottom clinical label */}
      <div className="relative z-10 flex items-end justify-between">
        <span className={`text-xs ${isLight ? 'text-slate-500' : 'text-slate-300'}`}>
          {category} Protocol
        </span>
        <span className={`font-mono text-[11px] tabular-nums ${isLight ? 'text-slate-500' : 'text-slate-400'}`}>
          CBCT Verified
        </span>
      </div>
    </div>
  );
}
