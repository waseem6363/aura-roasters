import React, { useState } from 'react';
import { Product } from '../data/catalog';

interface ProductVisualProps {
  product: Product;
  className?: string;
  priority?: boolean;
}

/**
 * Renders either the bespoke high-resolution studio photograph (with graceful fallback)
 * or an architectural dark-studio SVG composition tailored to each secondary catalog item.
 */
export const ProductVisual: React.FC<ProductVisualProps> = ({
  product,
  className = '',
}) => {
  const [imgError, setImgError] = useState(false);

  if (product.imageUrl && !imgError) {
    return (
      <div className={`relative w-full h-full overflow-hidden bg-[#14100D] ${className}`}>
        <img
          src={product.imageUrl}
          alt={`${product.name} — ${product.shortSummary}`}
          referrerPolicy="no-referrer"
          onError={() => setImgError(true)}
          className="w-full h-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.03]"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0F0C0A]/45 via-transparent to-transparent"
        />
      </div>
    );
  }

  return (
    <div
      className={`relative w-full h-full overflow-hidden bg-[#14100D] flex items-center justify-center ${className}`}
      role="img"
      aria-label={`${product.name} studio visual`}
    >
      {/* Subtle studio overhead spotlight */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            'radial-gradient(ellipse 68% 58% at 50% 38%, rgba(217, 119, 6, 0.14) 0%, rgba(24, 19, 16, 0.35) 55%, rgba(15, 12, 10, 0.92) 100%)',
        }}
      />
      {/* Subtle slate table horizon */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-0 inset-x-0 h-[24%] border-t border-[#F5F0EB]/[0.06] bg-gradient-to-b from-[#1B1511] to-[#110D0B]"
      />
      <div className="relative z-10 w-[76%] h-[76%] flex items-center justify-center transition-transform duration-500 ease-out group-hover:scale-[1.04]">
        <StudioIllustration artworkKey={product.artworkKey} />
      </div>
    </div>
  );
};

const StudioIllustration: React.FC<{ artworkKey: Product['artworkKey'] }> = ({ artworkKey }) => {
  switch (artworkKey) {
    case 'colombian':
      return (
        <svg viewBox="0 0 320 240" className="w-full h-full drop-shadow-[0_18px_28px_rgba(0,0,0,0.65)]" fill="none">
          <defs>
            <linearGradient id="colBag" x1="85" y1="30" x2="230" y2="210" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#2A201B" />
              <stop offset="48%" stopColor="#191310" />
              <stop offset="100%" stopColor="#0E0B09" />
            </linearGradient>
            <linearGradient id="goldFoil" x1="108" y1="100" x2="212" y2="150" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#F59E0B" />
              <stop offset="50%" stopColor="#D97706" />
              <stop offset="100%" stopColor="#92400E" />
            </linearGradient>
          </defs>
          {/* Cast shadow */}
          <ellipse cx="160" cy="212" rx="74" ry="11" fill="#070504" opacity="0.75" />
          {/* Coffee pouch body */}
          <path d="M104 36H216L225 58L218 202C217.5 208 212 211 206 211H114C108 211 102.5 208 102 202L95 58L104 36Z" fill="url(#colBag)" stroke="#3B2E26" strokeWidth="1.2" />
          {/* Top crimp seal */}
          <rect x="104" y="36" width="112" height="12" fill="#231A15" />
          <line x1="102" y1="54" x2="218" y2="54" stroke="#D97706" strokeOpacity="0.35" strokeWidth="1" />
          {/* Degassing valve */}
          <circle cx="160" cy="76" r="7" fill="#120E0C" stroke="#4D3C31" strokeWidth="1.2" />
          <circle cx="160" cy="76" r="2" fill="#D97706" opacity="0.55" />
          {/* Embossed gold label frame */}
          <rect x="115" y="96" width="90" height="74" rx="2" fill="#14100E" stroke="url(#goldFoil)" strokeWidth="1.2" />
          <line x1="127" y1="115" x2="193" y2="115" stroke="#D97706" strokeOpacity="0.45" strokeWidth="0.8" />
          <text x="160" y="109" textAnchor="middle" fill="#D97706" fontSize="6.5" letterSpacing="2.4" fontFamily="Plus Jakarta Sans, sans-serif">HUILA · 1850M</text>
          <text x="160" y="136" textAnchor="middle" fill="#F5F0EB" fontSize="12" fontFamily="Playfair Display, serif">Colombian</text>
          <text x="160" y="151" textAnchor="middle" fill="#F5F0EB" fontSize="11" fontStyle="italic" fontFamily="Playfair Display, serif">Supremo</text>
          <text x="160" y="163" textAnchor="middle" fill="#B8ADA3" fontSize="5.8" letterSpacing="1.6" fontFamily="Plus Jakarta Sans, sans-serif">DARK ROAST</text>
          {/* Scattered roasted beans */}
          <g transform="translate(68 194) rotate(-18)">
            <ellipse cx="0" cy="0" rx="11" ry="7.5" fill="#2D1D14" stroke="#4E3424" strokeWidth="0.8" />
            <path d="M-8 0C-3 -2 3 2 8 0" stroke="#0F0A08" strokeWidth="1.2" />
          </g>
          <g transform="translate(88 205) rotate(24)">
            <ellipse cx="0" cy="0" rx="10" ry="7" fill="#3A2519" stroke="#5A3C29" strokeWidth="0.8" />
            <path d="M-7 0C-2 -1.8 2 1.8 7 0" stroke="#0F0A08" strokeWidth="1.2" />
          </g>
          <g transform="translate(238 198) rotate(15)">
            <ellipse cx="0" cy="0" rx="11" ry="7.5" fill="#332016" stroke="#523726" strokeWidth="0.8" />
            <path d="M-8 0C-3 -2 3 2 8 0" stroke="#0F0A08" strokeWidth="1.2" />
          </g>
          <g transform="translate(254 208) rotate(-30)">
            <ellipse cx="0" cy="0" rx="9" ry="6.5" fill="#261710" stroke="#472F20" strokeWidth="0.8" />
            <path d="M-6 0C-2 -1.5 2 1.5 6 0" stroke="#0F0A08" strokeWidth="1.1" />
          </g>
        </svg>
      );

    case 'cold-brew':
      return (
        <svg viewBox="0 0 320 240" className="w-full h-full drop-shadow-[0_18px_28px_rgba(0,0,0,0.65)]" fill="none">
          <defs>
            <linearGradient id="amberGlass" x1="115" y1="50" x2="205" y2="210" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#7C3F12" stopOpacity="0.85" />
              <stop offset="45%" stopColor="#3B1D0A" stopOpacity="0.95" />
              <stop offset="100%" stopColor="#160B04" />
            </linearGradient>
            <linearGradient id="glassHighlight" x1="128" y1="75" x2="142" y2="200" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#FDE68A" stopOpacity="0.45" />
              <stop offset="100%" stopColor="#D97706" stopOpacity="0.02" />
            </linearGradient>
          </defs>
          <ellipse cx="160" cy="214" rx="68" ry="10" fill="#060403" opacity="0.8" />
          {/* Apothecary bottle neck & cap */}
          <rect x="145" y="24" width="30" height="16" rx="2" fill="#1A1411" stroke="#44352C" strokeWidth="1.2" />
          <line x1="146" y1="30" x2="174" y2="30" stroke="#D97706" strokeOpacity="0.5" strokeWidth="1" />
          <path d="M148 40H172V64C172 72 198 78 198 98V198C198 206 191 212 183 212H137C129 212 122 206 122 198V98C122 78 148 72 148 64V40Z" fill="url(#amberGlass)" stroke="#92400E" strokeOpacity="0.65" strokeWidth="1.2" />
          {/* Liquid fill glow */}
          <path d="M126 106H194V196C194 202 189 207 183 207H137C131 207 126 202 126 196V106Z" fill="#210F05" opacity="0.72" />
          {/* Specular highlight */}
          <path d="M132 98C132 88 144 82 148 76V198H132V98Z" fill="url(#glassHighlight)" />
          {/* Matte obsidian apothecary label */}
          <rect x="125" y="114" width="70" height="68" fill="#130F0C" stroke="#D97706" strokeOpacity="0.6" strokeWidth="1" />
          <text x="160" y="129" textAnchor="middle" fill="#D97706" fontSize="6" letterSpacing="2.2" fontFamily="Plus Jakarta Sans, sans-serif">20-HOUR STEEP</text>
          <text x="160" y="147" textAnchor="middle" fill="#F5F0EB" fontSize="11.5" fontFamily="Playfair Display, serif">Cold Brew</text>
          <text x="160" y="160" textAnchor="middle" fill="#F5F0EB" fontSize="9.5" fontStyle="italic" fontFamily="Playfair Display, serif">Reserve</text>
          <line x1="138" y1="169" x2="182" y2="169" stroke="#D97706" strokeOpacity="0.35" strokeWidth="0.7" />
          <text x="160" y="177" textAnchor="middle" fill="#B8ADA3" fontSize="5.5" letterSpacing="1.4" fontFamily="Plus Jakarta Sans, sans-serif">500 ML · 1:1 RATIO</text>
          {/* Rocks glass beside bottle */}
          <path d="M214 152H262L257 208C256.5 210.5 254.5 212 252 212H224C221.5 212 219.5 210.5 219 208L214 152Z" fill="#1C120B" fillOpacity="0.82" stroke="#D97706" strokeOpacity="0.35" strokeWidth="1" />
          <path d="M217 170H259L256 206H220L217 170Z" fill="#5A280A" opacity="0.75" />
          <rect x="228" y="163" width="18" height="18" rx="3" transform="rotate(14 237 172)" fill="#F5F0EB" fillOpacity="0.16" stroke="#F5F0EB" strokeOpacity="0.3" strokeWidth="0.8" />
        </svg>
      );

    case 'burr-grinder':
      return (
        <svg viewBox="0 0 320 240" className="w-full h-full drop-shadow-[0_18px_28px_rgba(0,0,0,0.65)]" fill="none">
          <defs>
            <linearGradient id="metalBody" x1="120" y1="60" x2="195" y2="210" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#39312B" />
              <stop offset="35%" stopColor="#1E1916" />
              <stop offset="72%" stopColor="#13100E" />
              <stop offset="100%" stopColor="#2B231E" />
            </linearGradient>
            <linearGradient id="brassAccent" x1="120" y1="100" x2="190" y2="100" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#92400E" />
              <stop offset="50%" stopColor="#F59E0B" />
              <stop offset="100%" stopColor="#78350F" />
            </linearGradient>
          </defs>
          <ellipse cx="154" cy="214" rx="58" ry="9" fill="#060403" opacity="0.82" />
          {/* Crank arm & walnut knob */}
          <path d="M154 46H228C234 46 238 49 238 55V62" stroke="#B8ADA3" strokeWidth="4.5" strokeLinecap="round" />
          <ellipse cx="238" cy="36" rx="14" ry="15" fill="#5C3419" stroke="#8C532A" strokeWidth="1.2" />
          <ellipse cx="234" cy="31" rx="4" ry="5" fill="#A16236" opacity="0.45" />
          {/* Shaft collar */}
          <rect x="145" y="42" width="18" height="16" rx="2" fill="url(#brassAccent)" />
          {/* Grinder top lid */}
          <rect x="122" y="58" width="64" height="14" rx="3" fill="#241D19" stroke="#463A32" strokeWidth="1" />
          {/* Knurled anodized aluminum body */}
          <rect x="124" y="72" width="60" height="138" rx="5" fill="url(#metalBody)" stroke="#40352E" strokeWidth="1.2" />
          {/* Knurling precision lines */}
          {Array.from({ length: 13 }).map((_, idx) => (
            <line
              key={idx}
              x1={129 + idx * 4.2}
              y1="92"
              x2={129 + idx * 4.2}
              y2="162"
              stroke="#F5F0EB"
              strokeOpacity="0.09"
              strokeWidth="1"
            />
          ))}
          {/* 24-click brass collar ring */}
          <rect x="123" y="168" width="62" height="10" fill="url(#brassAccent)" />
          {Array.from({ length: 9 }).map((_, idx) => (
            <line
              key={idx}
              x1={128 + idx * 6.5}
              y1="169"
              x2={128 + idx * 6.5}
              y2="177"
              stroke="#140F0C"
              strokeWidth="1"
            />
          ))}
          {/* Ground catch cup seam */}
          <line x1="124" y1="184" x2="184" y2="184" stroke="#0B0807" strokeWidth="1.6" />
          <text x="154" y="200" textAnchor="middle" fill="#B8ADA3" fontSize="5.8" letterSpacing="2.2" fontFamily="Plus Jakarta Sans, sans-serif">24-CLICK CERAMIC</text>
        </svg>
      );

    case 'espresso-glasses':
      return (
        <svg viewBox="0 0 320 240" className="w-full h-full drop-shadow-[0_18px_28px_rgba(0,0,0,0.65)]" fill="none">
          <defs>
            <linearGradient id="cremaTop" x1="0" y1="0" x2="1" y2="0">
              <stop offset="0%" stopColor="#B45309" />
              <stop offset="50%" stopColor="#F59E0B" />
              <stop offset="100%" stopColor="#92400E" />
            </linearGradient>
            <linearGradient id="espressoShot" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#92400E" />
              <stop offset="30%" stopColor="#451A03" />
              <stop offset="100%" stopColor="#140802" />
            </linearGradient>
          </defs>
          <ellipse cx="115" cy="206" rx="46" ry="8" fill="#060403" opacity="0.8" />
          <ellipse cx="212" cy="206" rx="46" ry="8" fill="#060403" opacity="0.8" />
          {/* Left Glass (Filled with Espresso) */}
          <g transform="translate(66 86)">
            {/* Outer borosilicate wall */}
            <path d="M6 12C6 6 12 4 49 4C86 4 92 6 92 12L84 106C83 115 74 120 49 120C24 120 15 115 14 106L6 12Z" fill="#F5F0EB" fillOpacity="0.06" stroke="#F5F0EB" strokeOpacity="0.34" strokeWidth="1.2" />
            {/* Suspended inner espresso chamber */}
            <path d="M16 32H82L75 94C74 101 66 105 49 105C32 105 24 101 23 94L16 32Z" fill="url(#espressoShot)" />
            {/* Thick golden crema ellipse */}
            <ellipse cx="49" cy="32" rx="33" ry="7" fill="url(#cremaTop)" />
            <ellipse cx="49" cy="12" rx="43" ry="7.5" stroke="#F5F0EB" strokeOpacity="0.4" strokeWidth="1.1" />
            {/* Glass specular streak */}
            <path d="M16 20L21 98" stroke="#F5F0EB" strokeOpacity="0.28" strokeWidth="2.5" strokeLinecap="round" />
          </g>
          {/* Right Glass (Empty architectural view showing suspended double wall) */}
          <g transform="translate(163 86)">
            <path d="M6 12C6 6 12 4 49 4C86 4 92 6 92 12L84 106C83 115 74 120 49 120C24 120 15 115 14 106L6 12Z" fill="#F5F0EB" fillOpacity="0.05" stroke="#F5F0EB" strokeOpacity="0.32" strokeWidth="1.2" />
            <path d="M15 16L22 92C23 100 31 104 49 104C67 104 75 100 76 92L83 16" stroke="#D97706" strokeOpacity="0.45" strokeWidth="1" fill="#F5F0EB" fillOpacity="0.03" />
            <ellipse cx="49" cy="12" rx="43" ry="7.5" stroke="#F5F0EB" strokeOpacity="0.4" strokeWidth="1.1" />
            <path d="M16 20L21 98" stroke="#F5F0EB" strokeOpacity="0.25" strokeWidth="2.5" strokeLinecap="round" />
          </g>
        </svg>
      );

    case 'matcha-bundle':
      return (
        <svg viewBox="0 0 320 240" className="w-full h-full drop-shadow-[0_18px_28px_rgba(0,0,0,0.65)]" fill="none">
          <defs>
            <linearGradient id="matchaTin" x1="175" y1="110" x2="255" y2="205" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#1E2B20" />
              <stop offset="50%" stopColor="#131D15" />
              <stop offset="100%" stopColor="#0C130E" />
            </linearGradient>
            <linearGradient id="espressoPouch" x1="65" y1="45" x2="170" y2="205" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#281F1A" />
              <stop offset="100%" stopColor="#120E0C" />
            </linearGradient>
          </defs>
          <ellipse cx="160" cy="212" rx="104" ry="11" fill="#060403" opacity="0.8" />
          {/* Espresso pouch (left) */}
          <path d="M74 44H168L174 62L168 202C167.5 207 163 210 158 210H84C79 210 74.5 207 74 202L68 62L74 44Z" fill="url(#espressoPouch)" stroke="#3E3028" strokeWidth="1.2" />
          <rect x="84" y="96" width="74" height="64" fill="#130F0C" stroke="#D97706" strokeOpacity="0.55" strokeWidth="1" />
          <text x="121" y="114" textAnchor="middle" fill="#D97706" fontSize="5.5" letterSpacing="2" fontFamily="Plus Jakarta Sans, sans-serif">HOUSE ESPRESSO</text>
          <text x="121" y="133" textAnchor="middle" fill="#F5F0EB" fontSize="11" fontFamily="Playfair Display, serif">Velvet</text>
          <text x="121" y="146" textAnchor="middle" fill="#F5F0EB" fontSize="10" fontStyle="italic" fontFamily="Playfair Display, serif">Crema</text>
          {/* Ceremonial Uji Matcha Tin (right) */}
          <rect x="180" y="116" width="74" height="94" rx="4" fill="url(#matchaTin)" stroke="#3D5942" strokeWidth="1.2" />
          <rect x="178" y="106" width="78" height="16" rx="3" fill="#1A261C" stroke="#4B6E51" strokeWidth="1" />
          <rect x="190" y="134" width="54" height="54" fill="#0E1510" stroke="#A3B18A" strokeOpacity="0.55" strokeWidth="0.9" />
          <text x="217" y="149" textAnchor="middle" fill="#A3B18A" fontSize="5.5" letterSpacing="1.8" fontFamily="Plus Jakarta Sans, sans-serif">UJI · KYOTO</text>
          <text x="217" y="166" textAnchor="middle" fill="#F5F0EB" fontSize="10.5" fontFamily="Playfair Display, serif">Matcha</text>
          <text x="217" y="178" textAnchor="middle" fill="#A3B18A" fontSize="5.2" letterSpacing="1.4" fontFamily="Plus Jakarta Sans, sans-serif">CEREMONIAL</text>
          {/* Chasen bamboo whisk silhouette accent */}
          <path d="M254 152C264 152 272 166 272 184C272 198 265 208 256 208" stroke="#C8A26B" strokeWidth="1.3" strokeOpacity="0.65" />
          <path d="M255 156C262 162 266 176 265 198" stroke="#C8A26B" strokeWidth="0.9" strokeOpacity="0.45" />
        </svg>
      );

    case 'barista-apron':
    default:
      return (
        <svg viewBox="0 0 320 240" className="w-full h-full drop-shadow-[0_18px_28px_rgba(0,0,0,0.65)]" fill="none">
          <defs>
            <linearGradient id="waxCanvas" x1="95" y1="50" x2="225" y2="215" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#2B2420" />
              <stop offset="55%" stopColor="#1D1815" />
              <stop offset="100%" stopColor="#13100E" />
            </linearGradient>
            <linearGradient id="bridleLeather" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#9A5322" />
              <stop offset="100%" stopColor="#5C2D0F" />
            </linearGradient>
          </defs>
          <ellipse cx="160" cy="218" rx="68" ry="8" fill="#060403" opacity="0.75" />
          {/* Cross-back bridle leather straps */}
          <path d="M126 54C126 24 194 24 194 54" stroke="url(#bridleLeather)" strokeWidth="8" strokeLinecap="round" />
          <path d="M100 120L76 112" stroke="url(#bridleLeather)" strokeWidth="6" strokeLinecap="round" />
          <path d="M220 120L244 112" stroke="url(#bridleLeather)" strokeWidth="6" strokeLinecap="round" />
          {/* Waxed canvas apron body */}
          <path d="M124 54H196L200 106L222 122L218 212H102L98 122L120 106L124 54Z" fill="url(#waxCanvas)" stroke="#3D332D" strokeWidth="1.3" />
          {/* Subtle topstitching */}
          <path d="M128 59H192L196 108L217 124L213 207H107L103 124L124 108L128 59Z" stroke="#D97706" strokeOpacity="0.22" strokeWidth="0.9" strokeDasharray="3 3" />
          {/* Solid brass grommets */}
          <circle cx="129" cy="61" r="4" fill="#140F0C" stroke="#D97706" strokeWidth="1.8" />
          <circle cx="191" cy="61" r="4" fill="#140F0C" stroke="#D97706" strokeWidth="1.8" />
          {/* Chest pocket */}
          <rect x="139" y="76" width="42" height="28" rx="2" fill="#231D19" stroke="#473B34" strokeWidth="1" />
          <line x1="152" y1="76" x2="152" y2="104" stroke="#D97706" strokeOpacity="0.35" strokeWidth="0.8" />
          {/* Leather towel loop & brass ring */}
          <rect x="192" y="128" width="14" height="7" rx="1.5" fill="url(#bridleLeather)" />
          <circle cx="199" cy="141" r="6" stroke="#D97706" strokeWidth="1.8" />
          {/* Twin waist pockets */}
          <rect x="114" y="142" width="42" height="44" rx="2" fill="#241E1A" stroke="#473B34" strokeWidth="1" />
          <rect x="164" y="142" width="42" height="44" rx="2" fill="#241E1A" stroke="#473B34" strokeWidth="1" />
          {/* Leather brand patch */}
          <rect x="168" y="147" width="18" height="10" rx="1" fill="url(#bridleLeather)" />
        </svg>
      );
  }
};
