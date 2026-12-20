import React from 'react';
import { BakeryVisualVariant } from '../data/ncmBakeryData';

export function BakeryHeroDisplayShowcase() {
  return (
    <div className="relative rounded-2xl overflow-hidden border border-[#D4CBB8] bg-[#16271D] shadow-lg aspect-[16/10] w-full flex items-center justify-center select-none">
      <svg
        viewBox="0 0 640 400"
        className="w-full h-full object-cover"
        role="img"
        aria-label="NCM Bakery illuminated glass cake chiller showcase"
      >
        <defs>
          <linearGradient id="cafeWall" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#14291E" />
            <stop offset="55%" stopColor="#1D3829" />
            <stop offset="100%" stopColor="#0E1C14" />
          </linearGradient>
          <linearGradient id="chillerGlow" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#FFF7E2" stopOpacity="0.34" />
            <stop offset="100%" stopColor="#1A241E" stopOpacity="0.1" />
          </linearGradient>
          <linearGradient id="marbleFront" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#EAE5DA" />
            <stop offset="50%" stopColor="#F6F3EB" />
            <stop offset="100%" stopColor="#DDD6C7" />
          </linearGradient>
        </defs>

        {/* Dark café wall & pendant lights */}
        <rect width="640" height="400" fill="url(#cafeWall)" />
        <rect x="44" y="42" width="140" height="92" rx="4" fill="#234131" opacity="0.7" />
        <rect x="52" y="50" width="124" height="76" fill="#0F2017" opacity="0.65" />

        {/* Hanging lamps */}
        {[340, 465, 570].map((cx, i) => (
          <g key={i}>
            <line x1={cx} y1="0" x2={cx} y2="48" stroke="#0C1711" strokeWidth="4" />
            <path d={`M${cx - 28} 72 L${cx + 28} 72 L${cx + 14} 48 L${cx - 14} 48 Z`} fill="#243129" />
            <ellipse cx={cx} cy="73" rx="22" ry="4" fill="#FDE6A6" opacity="0.9" />
            <polygon
              points={`${cx - 24},74 ${cx + 24},74 ${cx + 55},145 ${cx - 55},145`}
              fill="#FDE6A6"
              opacity="0.11"
            />
          </g>
        ))}

        {/* Glass Display Chiller Cabinet */}
        <rect x="132" y="106" width="474" height="248" rx="8" fill="#1C2721" stroke="#364A3E" strokeWidth="3" />
        <rect x="142" y="116" width="454" height="196" rx="4" fill="#25322B" />
        <rect x="142" y="116" width="454" height="196" rx="4" fill="url(#chillerGlow)" />

        {/* Shelf 1 (Top): Pandan, Mille Crepe, Blueberry, Nutella */}
        <rect x="146" y="180" width="446" height="5" fill="#C9D3CC" opacity="0.55" />
        <rect x="146" y="118" width="446" height="4" fill="#FFF2CA" opacity="0.7" />
        {/* Cake 1: Pandan Gula Melaka */}
        <ellipse cx="195" cy="176" rx="28" ry="6" fill="#14522E" />
        <rect x="172" y="144" width="46" height="32" rx="4" fill="#9FD38B" />
        <rect x="172" y="144" width="46" height="8" rx="3" fill="#BFEAAB" />
        {/* Cake 2: Rainbow / Biscoff Crepe */}
        <ellipse cx="268" cy="176" rx="28" ry="6" fill="#14522E" />
        <rect x="245" y="146" width="46" height="30" rx="4" fill="#F2DEC1" />
        <rect x="245" y="144" width="46" height="7" rx="3" fill="#C46A28" />
        {/* Cake 3: Blueberry Cheesecake */}
        <ellipse cx="342" cy="176" rx="28" ry="6" fill="#14522E" />
        <rect x="319" y="148" width="46" height="28" rx="4" fill="#F7E6EC" />
        <rect x="319" y="145" width="46" height="8" rx="3" fill="#5D2461" />
        {/* Cake 4: Almond Rocher */}
        <ellipse cx="420" cy="176" rx="28" ry="6" fill="#14522E" />
        <rect x="396" y="142" width="48" height="34" rx="4" fill="#592C19" />
        <circle cx="408" cy="141" r="4" fill="#3C1A0B" />
        <circle cx="420" cy="141" r="4" fill="#3C1A0B" />
        <circle cx="432" cy="141" r="4" fill="#3C1A0B" />
        {/* Cake 5: Burnt Cheese */}
        <ellipse cx="515" cy="176" rx="30" ry="6" fill="#14522E" />
        <rect x="490" y="145" width="50" height="31" rx="5" fill="#F3D69E" />
        <ellipse cx="515" cy="146" rx="25" ry="6" fill="#7D3612" />

        {/* Shelf 2 (Middle): Slices & Chilled cakes */}
        <rect x="146" y="248" width="446" height="5" fill="#C9D3CC" opacity="0.55" />
        <rect x="146" y="186" width="446" height="4" fill="#FFF2CA" opacity="0.55" />
        {[178, 224, 270, 326, 376, 428, 480, 535].map((x, idx) => {
          const colors = ['#D2762B', '#F2E7D3', '#612B16', '#5A215C', '#B8E09B', '#E5B263', '#3E1D11', '#EEDBBE'];
          const topColors = ['#8F3F14', '#C67028', '#331409', '#411343', '#7BB35D', '#99531E', '#261009', '#B96428'];
          return (
            <g key={x}>
              <ellipse cx={x + 15} cy="244" rx="18" ry="4" fill="#14522E" />
              <rect x={x} y="218" width="30" height="26" rx="3" fill={colors[idx]} />
              <rect x={x} y="215" width="30" height="6" rx="2" fill={topColors[idx]} />
            </g>
          );
        })}

        {/* Shelf 3 (Bottom): Whole Batik & Crepe cakes */}
        <rect x="146" y="254" width="446" height="4" fill="#FFF2CA" opacity="0.45" />
        <ellipse cx="206" cy="306" rx="34" ry="7" fill="#14522E" />
        <rect x="178" y="274" width="56" height="32" rx="4" fill="#3D1C0E" />
        <ellipse cx="298" cy="306" rx="34" ry="7" fill="#14522E" />
        <rect x="270" y="272" width="56" height="34" rx="4" fill="#EFE4D2" />
        <ellipse cx="395" cy="306" rx="34" ry="7" fill="#14522E" />
        <rect x="367" y="274" width="56" height="32" rx="4" fill="#D4742E" />
        <ellipse cx="500" cy="306" rx="34" ry="7" fill="#14522E" />
        <rect x="472" y="272" width="56" height="34" rx="4" fill="#70361A" />

        {/* Vertical Glass Mullions */}
        <line x1="292" y1="116" x2="292" y2="312" stroke="#18221D" strokeWidth="4" opacity="0.65" />
        <line x1="448" y1="116" x2="448" y2="312" stroke="#18221D" strokeWidth="4" opacity="0.65" />

        {/* Counter Front Countertop */}
        <rect x="0" y="346" width="640" height="54" fill="url(#marbleFront)" />
        <rect x="132" y="314" width="474" height="32" fill="#2A3830" />

        {/* Small NCM Badge on Countertop Left */}
        <image
          href="/assets/aistudio/LOGO-HIJAU_af73bc11.png"
          x="36"
          y="302"
          width="66"
          height="66"
          preserveAspectRatio="xMidYMid meet"
        />
      </svg>
    </div>
  );
}

function CakeBoardAndCrest() {
  return (
    <g>
      <ellipse cx="160" cy="196" rx="108" ry="26" fill="#0B5C2F" />
      <ellipse cx="160" cy="193" rx="106" ry="24" fill="#106B38" stroke="#D9ECE0" strokeWidth="1.2" strokeDasharray="3 5" />
    </g>
  );
}

const BAKERY_PHOTO_MAP: Partial<Record<BakeryVisualVariant, string>> = {
  'burnt-original': '/assets/aistudio/cake-01_b72f7082.webp',
  'burnt-biscoff': '/assets/aistudio/cake-02_6a293449.webp',
  'burnt-nutella': '/assets/aistudio/cake-03_4e3674b3.webp',
  'chilled-biscoff': '/assets/aistudio/cake-04_5a889234.webp',
  'chilled-blueberry': '/assets/aistudio/cake-05_915e8c22.webp',
  'chilled-chocolate': '/assets/aistudio/cake-06_8a20f8ce.webp',
  'almond-rocher': '/assets/aistudio/cake-10_024ee4cb.webp',
  'batik-biscoff': '/assets/aistudio/cake-11_d6419247.webp',
  'batik-indulgence': '/assets/aistudio/cake-12_d7bfced2.webp',
  'nutty-nutella': '/assets/aistudio/cake-19_28413f2e.webp',
  'pandan-gula-melaka': '/assets/aistudio/cake-20_679ea431.webp',
  'premium-biscoff': '/assets/aistudio/cake-21_b31e5a8d.webp',
  'crepe-biscoff': '/assets/aistudio/cake-26_14b9ed9f.webp',
  'crepe-dark-cookies': '/assets/aistudio/cake-27_4a43521e.webp',
  'crepe-nutella': '/assets/aistudio/cake-28_922dac3b.webp',
  'seasonal-sponge': '/assets/aistudio/cake-31_2898662b.webp',
  'seasonal-crepe': '/assets/aistudio/cake-32_ebfe59bc.webp',
  'cookie-almond-london': '/assets/aistudio/almond-london-pack_a8a009d6.webp',
  'cookie-almond-rocher': '/assets/aistudio/almond-rocher-pack_844e9a4c.webp',
  'cookie-arab-makmur': '/assets/aistudio/arab-makmur-pack_c9845534.webp',
};

export function BakeryProductVisual({
  variant,
  name,
}: {
  variant: BakeryVisualVariant;
  name: string;
}) {
  const [imgError, setImgError] = React.useState(false);
  const photoSrc = BAKERY_PHOTO_MAP[variant];

  if (photoSrc && !imgError) {
    return (
      <div className="w-full h-full bg-gradient-to-br from-[#DCE7DF] via-[#E8EFE9] to-[#D2DFD6] flex items-center justify-center p-4">
        <img
          src={photoSrc}
          alt={name}
          referrerPolicy="no-referrer"
          onError={() => setImgError(true)}
          className="w-full h-full object-contain"
        />
      </div>
    );
  }

  const isCookie =
    variant === 'cookie-almond-london' ||
    variant === 'cookie-almond-rocher' ||
    variant === 'cookie-arab-makmur';

  if (isCookie) {
    const fillPrimary =
      variant === 'cookie-almond-london'
        ? '#3E2012'
        : variant === 'cookie-almond-rocher'
        ? '#2B160E'
        : '#F0E4CC';
    const dotColor =
      variant === 'cookie-almond-london'
        ? '#DFBD89'
        : variant === 'cookie-almond-rocher'
        ? '#D95D6F'
        : '#DC3B2D';

    return (
      <div className="w-full h-full bg-gradient-to-br from-[#DCE7DF] via-[#E8EFE9] to-[#D2DFD6] flex items-center justify-center p-4">
        <svg viewBox="0 0 320 220" className="w-full h-full max-h-[210px]" role="img" aria-label={name}>
          {/* Back Tub */}
          <ellipse cx="114" cy="96" rx="56" ry="38" fill="#1E2823" opacity="0.2" />
          <ellipse cx="114" cy="86" rx="56" ry="36" fill="#DCE5DF" stroke="#B7C7BD" strokeWidth="2" />
          <ellipse cx="114" cy="84" rx="48" ry="28" fill="#2A2F2C" opacity="0.72" />
          <rect x="64" y="64" width="100" height="12" rx="4" fill="#18221D" />

          {/* Front Open Tub */}
          <ellipse cx="188" cy="134" rx="64" ry="52" fill="#0E2016" opacity="0.15" />
          <circle cx="188" cy="120" r="62" fill="#F8FAF8" stroke="#BACAC0" strokeWidth="3" />
          <circle cx="188" cy="120" r="54" fill="#1C221F" opacity="0.08" />

          {/* Cookies inside Tub */}
          {[
            [188, 92],
            [162, 102],
            [214, 102],
            [154, 126],
            [188, 122],
            [222, 126],
            [168, 148],
            [208, 148],
            [188, 154],
          ].map(([cx, cy], idx) => (
            <g key={idx}>
              <ellipse cx={cx} cy={cy} rx="12" ry="10" fill={fillPrimary} />
              <circle cx={cx} cy={cy - 2} r="3" fill={dotColor} />
            </g>
          ))}
        </svg>
      </div>
    );
  }

  // Cake configurations mapped per variant
  let bodyColor = '#F4D99E';
  let topColor = '#733010';
  let sideStripe: string | null = null;
  let accentType: 'biscoff' | 'nutella' | 'blueberry' | 'rocher' | 'pandan' | 'oreo' | 'flag' | 'none' = 'none';

  switch (variant) {
    case 'burnt-original':
      bodyColor = '#E8BE78';
      topColor = '#6B280A';
      break;
    case 'burnt-biscoff':
      bodyColor = '#ECC784';
      topColor = '#B55B1A';
      accentType = 'biscoff';
      break;
    case 'burnt-nutella':
      bodyColor = '#E8BE78';
      topColor = '#3E1C0C';
      accentType = 'nutella';
      break;
    case 'chilled-biscoff':
      bodyColor = '#F7E7CB';
      topColor = '#C7651F';
      sideStripe = '#A95924';
      accentType = 'biscoff';
      break;
    case 'chilled-blueberry':
      bodyColor = '#EED4DE';
      topColor = '#532158';
      sideStripe = '#B97848';
      accentType = 'blueberry';
      break;
    case 'chilled-chocolate':
      bodyColor = '#8F4C2D';
      topColor = '#3D190C';
      sideStripe = '#A8663F';
      accentType = 'rocher';
      break;
    case 'almond-rocher':
      bodyColor = '#934729';
      topColor = '#461B0D';
      accentType = 'rocher';
      break;
    case 'batik-biscoff':
      bodyColor = '#4A2514';
      topColor = '#CA6C22';
      accentType = 'biscoff';
      break;
    case 'batik-indulgence':
      bodyColor = '#3A1C10';
      topColor = '#281108';
      accentType = 'oreo';
      break;
    case 'nutty-nutella':
      bodyColor = '#6D331B';
      topColor = '#3D1A0C';
      accentType = 'nutella';
      break;
    case 'pandan-gula-melaka':
      bodyColor = '#CAE3BD';
      topColor = '#D9ECCE';
      accentType = 'pandan';
      break;
    case 'premium-biscoff':
      bodyColor = '#F6EAD5';
      topColor = '#B9461A';
      accentType = 'biscoff';
      break;
    case 'crepe-biscoff':
      bodyColor = '#F2EFEA';
      topColor = '#BA5822';
      sideStripe = '#D8CFC3';
      accentType = 'biscoff';
      break;
    case 'crepe-dark-cookies':
      bodyColor = '#F2EFEA';
      topColor = '#232020';
      sideStripe = '#D8CFC3';
      accentType = 'oreo';
      break;
    case 'crepe-nutella':
      bodyColor = '#B87556';
      topColor = '#4C2111';
      sideStripe = '#8B5035';
      accentType = 'nutella';
      break;
    case 'seasonal-sponge':
      bodyColor = '#5E2716';
      topColor = '#F8F6F2';
      accentType = 'flag';
      break;
    case 'seasonal-crepe':
      bodyColor = '#F2EDE4';
      topColor = '#F8F6F2';
      sideStripe = '#D9D0C3';
      accentType = 'flag';
      break;
  }

  return (
    <div className="w-full h-full bg-gradient-to-br from-[#DCE7DF] via-[#E8EFE9] to-[#D2DFD6] flex items-center justify-center p-4">
      <svg viewBox="0 0 320 230" className="w-full h-full max-h-[215px]" role="img" aria-label={name}>
        <CakeBoardAndCrest />

        {/* Cake Base */}
        <path
          d="M78 106 L78 176 C78 192 242 192 242 176 L242 106 Z"
          fill={bodyColor}
        />

        {/* Horizontal Layer Stripes for Crepe / Biscuit Crumb Bottom */}
        {sideStripe && (
          <g>
            {[122, 134, 146, 158, 170].map((y) => (
              <path
                key={y}
                d={`M78 ${y} C78 ${y + 13} 242 ${y + 13} 242 ${y}`}
                fill="none"
                stroke={sideStripe}
                strokeWidth="2"
                opacity="0.7"
              />
            ))}
          </g>
        )}

        {/* Cake Top */}
        <ellipse cx="160" cy="106" rx="82" ry="24" fill={topColor} />

        {/* Flavor-Specific Top Garnishes */}
        {accentType === 'biscoff' && (
          <g>
            {[95, 118, 142, 166, 190, 212].map((x, idx) => (
              <rect
                key={x}
                x={x - 7}
                y={84 + (idx % 2 === 0 ? 4 : 0)}
                width="14"
                height="20"
                rx="2"
                fill="#C96A22"
                stroke="#F7EFE4"
                strokeWidth="1"
              />
            ))}
          </g>
        )}

        {accentType === 'oreo' && (
          <g>
            {[98, 122, 146, 174, 198, 218].map((x, idx) => (
              <circle
                key={x}
                cx={x}
                cy={94 + (idx % 2 === 0 ? 4 : -2)}
                r="10"
                fill="#1E1B1A"
                stroke="#EFEAE2"
                strokeWidth="1.2"
              />
            ))}
          </g>
        )}

        {accentType === 'rocher' && (
          <g>
            {[98, 124, 160, 196, 222].map((x, idx) => (
              <g key={x}>
                <circle cx={x} cy={96 + (idx % 2) * 5} r="9" fill="#5D2714" />
                <circle cx={x - 2} cy={94 + (idx % 2) * 5} r="3" fill="#B5754A" />
              </g>
            ))}
          </g>
        )}

        {accentType === 'nutella' && (
          <g>
            {[100, 130, 160, 190, 220].map((x) => (
              <circle key={x} cx={x} cy="98" r="8" fill="#562815" />
            ))}
            <path d="M96 106 Q160 118 224 106" stroke="#D5AC78" strokeWidth="2.5" fill="none" strokeDasharray="3 5" />
          </g>
        )}

        {accentType === 'blueberry' && (
          <g>
            {[106, 132, 158, 184, 208].map((x, idx) => (
              <circle key={x} cx={x} cy={98 + (idx % 2) * 4} r="6.5" fill="#2A1138" />
            ))}
          </g>
        )}

        {accentType === 'pandan' && (
          <g>
            <ellipse cx="160" cy="105" rx="68" ry="17" fill="#EAF4E2" opacity="0.7" />
            {[114, 138, 160, 184, 206].map((x) => (
              <ellipse key={x} cx={x} cy="104" rx="5" ry="2.5" fill="#7D491B" />
            ))}
          </g>
        )}

        {accentType === 'flag' && (
          <g>
            <rect x="92" y="96" width="136" height="5" fill="#CE1F26" rx="2" />
            <rect x="96" y="103" width="128" height="5" fill="#CE1F26" rx="2" />
            <rect x="92" y="94" width="46" height="16" fill="#0B2E6E" rx="2" />
            <circle cx="110" cy="102" r="4.5" fill="#F6C324" />
          </g>
        )}
      </svg>
    </div>
  );
}
