import React from 'react';
import { VisualTheme } from '../data/naskenData';
import { BakeryVisualVariant } from '../data/ncmBakeryData';
import { BakeryProductVisual } from './NcmBakeryVisuals';

export function NaskenLogoMark({
  size = 36,
  className = '',
}: {
  size?: number;
  className?: string;
}) {
  const sizeClass =
    size <= 30
      ? 'w-8 h-8'
      : size <= 36
      ? 'w-9 h-9'
      : size <= 40
      ? 'w-10 h-10'
      : 'w-11 h-11';

  return (
    <img
      src="/assets/aistudio/LOGO-HIJAU_af73bc11.png"
      alt="Nasken Coffee logo"
      width={size}
      height={size}
      className={`${sizeClass} shrink-0 rounded-full object-contain aspect-square select-none ${className}`}
    />
  );
}

export function HeroIcedLatteArtwork() {
  return (
    <div className="relative w-full h-full min-h-[290px] sm:min-h-[360px] lg:min-h-[440px] flex items-center justify-center select-none">
      {/* Architectural wooden slats backdrop on right */}
      <div
        aria-hidden="true"
        className="absolute right-0 top-4 bottom-12 w-40 md:w-52 rounded-l-2xl overflow-hidden opacity-85 hidden sm:flex gap-2.5 p-3 bg-[#361B0D]"
      >
        {Array.from({ length: 8 }).map((_, idx) => (
          <div
            key={idx}
            className="flex-1 rounded-sm bg-gradient-to-b from-[#9E5623] via-[#7A3B14] to-[#4A220A]"
          />
        ))}
      </div>

      {/* Warm cream luminous halo behind cup */}
      <div
        aria-hidden="true"
        className="absolute w-64 h-64 md:w-80 md:h-80 rounded-full bg-gradient-to-br from-[#F7F1E2]/25 via-[#F5B82E]/15 to-transparent blur-xl"
      />

      <svg
        viewBox="0 0 460 440"
        className="relative z-10 w-full max-w-[430px] drop-shadow-2xl"
        role="img"
        aria-label="Nasken Coffee Signature Iced Latte on wooden café pedestal"
      >
        <defs>
          <linearGradient id="pedestalTop" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#F5EFE2" />
            <stop offset="100%" stopColor="#DECFAF" />
          </linearGradient>
          <linearGradient id="pedestalSide" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#7C441E" />
            <stop offset="50%" stopColor="#B46830" />
            <stop offset="100%" stopColor="#653515" />
          </linearGradient>
          <linearGradient id="espressoSwirl" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#4F1E0A" />
            <stop offset="45%" stopColor="#9C491A" />
            <stop offset="78%" stopColor="#D89F6E" />
            <stop offset="100%" stopColor="#F7F1E7" />
          </linearGradient>
          <linearGradient id="ringArc" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#F5B82E" />
            <stop offset="100%" stopColor="#D4843E" />
          </linearGradient>
          <clipPath id="heroCupClip">
            <path d="M168 94 L298 94 L274 306 C272 315 264 322 254 322 L212 322 C202 322 194 315 192 306 Z" />
          </clipPath>
        </defs>

        {/* Pedestal */}
        <ellipse cx="232" cy="368" rx="164" ry="42" fill="#0B1F15" opacity="0.45" />
        <path
          d="M72 318 L72 354 C72 378 144 398 232 398 C320 398 392 378 392 354 L392 318 Z"
          fill="url(#pedestalSide)"
        />
        {/* Fluted grooves */}
        {Array.from({ length: 15 }).map((_, idx) => {
          const x = 92 + idx * 20;
          return (
            <line
              key={idx}
              x1={x}
              y1="336"
              x2={x}
              y2="386"
              stroke="#4B240C"
              strokeWidth="2.5"
              opacity="0.45"
            />
          );
        })}
        <ellipse cx="232" cy="318" rx="160" ry="38" fill="url(#pedestalTop)" />
        <ellipse cx="232" cy="322" rx="74" ry="15" fill="#CBB692" opacity="0.5" />

        {/* Back orbit arc */}
        <path
          d="M112 246 C100 170 210 112 332 142"
          fill="none"
          stroke="url(#ringArc)"
          strokeWidth="4"
          strokeLinecap="round"
        />

        {/* Tilted Iced Latte Cup */}
        <g transform="rotate(11 232 208)">
          {/* Cup base fill */}
          <g clipPath="url(#heroCupClip)">
            <rect x="160" y="90" width="145" height="240" fill="url(#espressoSwirl)" />
            {/* Creamy milk marbling */}
            <path
              d="M170 228 Q210 205 245 242 T290 225 L290 325 L170 325 Z"
              fill="#F8F3EA"
              opacity="0.92"
            />
            <path
              d="M172 175 Q220 218 258 170 T295 210 L295 258 Q242 232 172 252 Z"
              fill="#B96531"
              opacity="0.72"
            />
            {/* Ice cubes */}
            <rect
              x="184"
              y="108"
              width="32"
              height="28"
              rx="6"
              transform="rotate(-10 184 108)"
              fill="#FFFDF9"
              opacity="0.48"
            />
            <rect
              x="222"
              y="102"
              width="34"
              height="30"
              rx="6"
              transform="rotate(14 222 102)"
              fill="#FFFDF9"
              opacity="0.42"
            />
            <rect
              x="252"
              y="114"
              width="28"
              height="26"
              rx="6"
              transform="rotate(-6 252 114)"
              fill="#FFFDF9"
              opacity="0.38"
            />
          </g>

          {/* Cup glass rim & highlights */}
          <path
            d="M168 94 L298 94 L274 306 C272 315 264 322 254 322 L212 322 C202 322 194 315 192 306 Z"
            fill="none"
            stroke="rgba(255,255,255,0.6)"
            strokeWidth="2.5"
          />
          <rect x="162" y="84" width="142" height="12" rx="6" fill="#F4F0E8" opacity="0.92" />
          {/* Straw */}
          <rect x="255" y="42" width="10" height="248" rx="5" fill="#FFFFFF" opacity="0.75" />

          {/* Nasken Cup Crest */}
          <image
            href="/assets/aistudio/LOGO-HIJAU_af73bc11.png"
            x="194"
            y="166"
            width="76"
            height="76"
            preserveAspectRatio="xMidYMid meet"
          />
        </g>

        {/* Front orbit arc */}
        <path
          d="M112 246 C126 306 346 254 332 142"
          fill="none"
          stroke="url(#ringArc)"
          strokeWidth="4.2"
          strokeLinecap="round"
        />

        {/* Orbiting Coffee Beans */}
        <g transform="translate(110 250) rotate(-18)">
          <ellipse cx="0" cy="0" rx="18" ry="13" fill="#462210" />
          <path d="M-13 0 Q0 -4 13 0" stroke="#251006" strokeWidth="2.5" fill="none" />
        </g>
        <g transform="translate(342 186) rotate(24)">
          <ellipse cx="0" cy="0" rx="20" ry="15" fill="#4E2612" />
          <path d="M-14 0 Q0 5 14 0" stroke="#251006" strokeWidth="2.6" fill="none" />
        </g>
        <g transform="translate(344 102)">
          <circle cx="0" cy="0" r="14" fill="#F8F5EE" opacity="0.95" />
        </g>
      </svg>
    </div>
  );
}

export function MenuVisualArtwork({
  visual,
  imageUrl,
  bakeryVisual,
  title,
}: {
  visual: VisualTheme;
  imageUrl?: string;
  bakeryVisual?: BakeryVisualVariant;
  title: string;
}) {
  if (imageUrl) {
    return (
      <div className="relative w-full h-full bg-white border-b border-[#EFEAE0] flex items-center justify-center overflow-hidden p-2">
        <img
          src={imageUrl}
          alt={title}
          className="w-full h-full object-contain select-none"
        />
      </div>
    );
  }

  if (bakeryVisual) {
    return <BakeryProductVisual variant={bakeryVisual} name={title} />;
  }

  switch (visual) {
    case 'matcha-latte':
      return (
        <div className="relative w-full h-full bg-gradient-to-br from-[#0F6432] via-[#0B542A] to-[#074220] flex items-center justify-center overflow-hidden">
          <img
            src="/assets/aistudio/MATCHA-768x768_75c2a0de.jpg"
            alt={title}
            className="w-full h-full object-contain select-none [mask-image:linear-gradient(to_right,transparent,black_7%,black_93%,transparent)]"
          />
        </div>
      );
    case 'santai-platter':
      return (
        <div className="relative w-full h-full bg-gradient-to-br from-[#1B6A37] via-[#13532B] to-[#083B1D] flex items-center justify-center overflow-hidden">
          <img
            src="/assets/aistudio/FRIES-CHEESY-DRUMWINGS-768x768_a6b6463c.jpg"
            alt={title}
            className="w-full h-full object-contain select-none [mask-image:linear-gradient(to_right,transparent,black_7%,black_93%,transparent)]"
          />
        </div>
      );
    case 'iced-latte':
      return (
        <div className="relative w-full h-full bg-gradient-to-br from-[#0F5B2E] via-[#0B4A24] to-[#073318] flex items-center justify-center overflow-hidden">
          <img
            src="/assets/aistudio/LATTE_4b4ff278.jpg"
            alt={title}
            className="w-full h-full object-contain select-none [mask-image:linear-gradient(to_right,transparent,black_7%,black_93%,transparent)]"
          />
        </div>
      );
    case 'light-bites':
      return (
        <div className="relative w-full h-full bg-gradient-to-br from-[#1B6A37] via-[#13532B] to-[#083B1D] flex items-center justify-center overflow-hidden">
          <img
            src="/assets/aistudio/MAKANAN-RINGAN-768x768_119711cd.jpg"
            alt={title}
            className="w-full h-full object-contain select-none [mask-image:linear-gradient(to_right,transparent,black_7%,black_93%,transparent)]"
          />
        </div>
      );
    case 'drumwings':
      return (
        <div className="relative w-full h-full bg-gradient-to-br from-[#0E6930] via-[#10572A] to-[#0A3A1B] flex items-center justify-center overflow-hidden">
          <img
            src="/assets/aistudio/DRUMWINGS-768x768_74e71bee.jpg"
            alt={title}
            className="w-full h-full object-contain select-none [mask-image:linear-gradient(to_right,transparent,black_7%,black_93%,transparent)]"
          />
        </div>
      );
    case 'manis-crepe':
      return (
        <div className="relative w-full h-full bg-gradient-to-br from-[#0D622D] via-[#0F7133] to-[#0B4A21] flex items-center justify-center overflow-hidden">
          <img
            src="/assets/aistudio/KEK-DAN-BUTTERCREAM-768x768_af3e4482.jpg"
            alt={title}
            className="w-full h-full object-contain select-none [mask-image:linear-gradient(to_right,transparent,black_7%,black_93%,transparent)]"
          />
        </div>
      );
    case 'bakery-croissant':
      return (
        <div className="relative w-full h-full bg-gradient-to-br from-[#EFE7D6] to-[#DFD3BC] flex items-center justify-center overflow-hidden p-4">
          <svg viewBox="0 0 220 160" className="w-44 h-32" role="img" aria-label={title}>
            <ellipse cx="110" cy="118" rx="68" ry="16" fill="#C9BA9E" opacity="0.5" />
            <path d="M46 92 C60 54 160 54 174 92 C156 108 136 110 110 110 C84 110 64 108 46 92 Z" fill="#D58734" />
            <path d="M74 68 Q92 92 84 108" stroke="#9B5614" strokeWidth="3" fill="none" />
            <path d="M110 62 Q110 88 110 110" stroke="#9B5614" strokeWidth="3" fill="none" />
            <path d="M146 68 Q128 92 136 108" stroke="#9B5614" strokeWidth="3" fill="none" />
          </svg>
        </div>
      );
    case 'rice-dish':
      return (
        <div className="relative w-full h-full bg-gradient-to-br from-[#283B2E] to-[#17251C] flex items-center justify-center overflow-hidden p-4">
          <svg viewBox="0 0 220 160" className="w-44 h-32" role="img" aria-label={title}>
            <circle cx="110" cy="84" r="56" fill="#FAF7F0" />
            <circle cx="96" cy="76" r="24" fill="#F1EAD9" />
            <ellipse cx="128" cy="96" rx="22" ry="15" fill="#D27A25" />
            <circle cx="128" cy="64" r="14" fill="#B92B1B" />
            <circle cx="80" cy="108" r="9" fill="#46964B" />
          </svg>
        </div>
      );
    case 'americano':
      return (
        <div className="relative w-full h-full bg-gradient-to-br from-[#2B201A] to-[#17110E] flex items-center justify-center overflow-hidden p-4">
          <svg viewBox="0 0 220 160" className="w-44 h-32" role="img" aria-label={title}>
            <path d="M78 28 L142 28 L133 134 C132 140 127 144 121 144 L99 144 C93 144 88 140 87 134 Z" fill="#3B1D0E" />
            <rect x="86" y="38" width="22" height="18" rx="4" fill="#FFFFFF" opacity="0.24" />
            <rect x="114" y="42" width="20" height="18" rx="4" fill="#FFFFFF" opacity="0.2" />
            <rect x="74" y="22" width="72" height="8" rx="4" fill="#EAE4D8" />
          </svg>
        </div>
      );
    case 'chocolate':
    default:
      return (
        <div className="relative w-full h-full bg-gradient-to-br from-[#3C2218] to-[#23120C] flex items-center justify-center overflow-hidden p-4">
          <svg viewBox="0 0 220 160" className="w-44 h-32" role="img" aria-label={title}>
            <rect x="44" y="72" width="132" height="44" rx="8" fill="#E8DFD0" />
            <ellipse cx="82" cy="72" rx="24" ry="14" fill="#6F3C1E" />
            <ellipse cx="138" cy="72" rx="24" ry="14" fill="#522912" />
            <ellipse cx="110" cy="64" rx="26" ry="15" fill="#824724" />
          </svg>
        </div>
      );
  }
}

function HalalArticleImage({ title }: { title: string }) {
  const [imgError, setImgError] = React.useState(false);

  if (imgError) {
    return (
      <div
        role="img"
        aria-label={title}
        className="w-full h-full bg-gradient-to-br from-[#1A3F2B] via-[#163828] to-[#0F261A] text-white flex flex-col justify-between p-5"
      >
        <div className="flex items-center justify-between">
          <NaskenLogoMark size={30} />
          <span className="text-[11px] tracking-widest uppercase text-[#F5B82E] font-semibold">
            Halalan Toyyiban
          </span>
        </div>
        <div>
          <p className="font-serif text-xl font-bold text-white leading-snug">
            Pensijilan Halal JAHEAIK
          </p>
          <p className="text-xs text-[#D5E1DA] mt-1">
            Nasken Coffee Airport (LTSIP KBR) · 28 Disember 2025
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="w-full h-full bg-[#163828] overflow-hidden">
      <img
        src="/assets/aistudio/halal-768x431_449b499d.jpg"
        alt={title}
        referrerPolicy="no-referrer"
        onError={() => setImgError(true)}
        className="w-full h-full object-cover object-center"
      />
    </div>
  );
}

function KrwArticleImage({ title }: { title: string }) {
  const [imgError, setImgError] = React.useState(false);

  if (imgError) {
    return (
      <div
        role="img"
        aria-label={title}
        className="w-full h-full bg-gradient-to-br from-[#7A131A] via-[#531317] to-[#13291D] text-white flex flex-col justify-between p-5"
      >
        <div className="flex items-center justify-between">
          <NaskenLogoMark size={30} />
          <span className="text-[11px] tracking-widest uppercase text-[#F5B82E] font-semibold">
            Penaja Utama 2025/2026
          </span>
        </div>
        <div>
          <p className="font-extrabold text-xl tracking-tight text-white leading-snug">
            Kelantan Red Warriors
          </p>
          <p className="text-xs text-white/80 mt-1">
            Supporting East Coast Football &amp; Community Pride
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="w-full h-full bg-[#13291D] overflow-hidden">
      <img
        src="/assets/aistudio/gmbar-bola-768x512_8550d701.jpg"
        alt={title}
        referrerPolicy="no-referrer"
        onError={() => setImgError(true)}
        className="w-full h-full object-cover object-center"
      />
    </div>
  );
}

function AirportArticleImage({ title }: { title: string }) {
  const [imgError, setImgError] = React.useState(false);

  if (imgError) {
    return (
      <div
        role="img"
        aria-label={title}
        className="w-full h-full bg-gradient-to-br from-[#1B422E] via-[#132E20] to-[#262019] text-white flex flex-col justify-between p-5"
      >
        <div className="flex items-center justify-between">
          <NaskenLogoMark size={30} />
          <span className="text-[11px] tracking-widest uppercase text-[#F5B82E] font-semibold">
            Cawangan Ke-36
          </span>
        </div>
        <div>
          <p className="font-serif text-xl font-bold text-white leading-snug">
            Perasmian LTSIP Kota Bharu
          </p>
          <p className="text-xs text-[#D5E1DA] mt-1">
            Dewan Berlepas · Lapangan Terbang Sultan Ismail Petra
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="w-full h-full bg-[#163828] overflow-hidden">
      <img
        src="/assets/aistudio/PMX-Airport-3-768x512_bbb4fb11.jpg"
        alt={title}
        referrerPolicy="no-referrer"
        onError={() => setImgError(true)}
        className="w-full h-full object-cover object-center"
      />
    </div>
  );
}

function TilawahArticleImage({ title }: { title: string }) {
  const [imgError, setImgError] = React.useState(false);

  if (imgError) {
    return (
      <div
        role="img"
        aria-label={title}
        className="w-full h-full bg-gradient-to-br from-[#3C2233] via-[#272D38] to-[#163828] text-white flex flex-col justify-between p-5"
      >
        <div className="flex items-center justify-between">
          <NaskenLogoMark size={30} />
          <span className="text-[11px] tracking-widest uppercase text-[#F5B82E] font-semibold">
            Kerjasama Komuniti
          </span>
        </div>
        <div>
          <p className="font-serif text-lg font-bold text-white leading-snug">
            Majlis Tilawah &amp; Menghafaz Al-Quran Peringkat Negeri Kelantan
          </p>
          <p className="text-xs text-[#D5E1DA] mt-1">Panji, Kota Bharu · 3 Mac 2024</p>
        </div>
      </div>
    );
  }

  return (
    <div className="w-full h-full bg-[#3C2233] overflow-hidden">
      <img
        src="/assets/aistudio/WhatsApp-Image-2024-03-04-at-11.42.26-AM-1-768x512_97de8fa7.jpeg"
        alt={title}
        referrerPolicy="no-referrer"
        onError={() => setImgError(true)}
        className="w-full h-full object-cover object-center"
      />
    </div>
  );
}

export function NewsVisualArtwork({
  theme,
  title,
}: {
  theme: 'halal' | 'krw' | 'airport' | 'setiu' | 'tilawah' | 'jeli';
  title: string;
}) {
  if (theme === 'setiu' || theme === 'jeli') {
    const branch = theme === 'setiu' ? 'SETIU' : 'JELI';
    const dateLine = theme === 'setiu' ? '20 Mac 2024 · 9 Ramadan 1445H' : '4 Feb 2024 · 23 Rejab 1445H';
    return (
      <div
        role="img"
        aria-label={title}
        className="w-full h-full bg-gradient-to-br from-[#102017] via-[#183827] to-[#0D1A12] text-white flex flex-col items-center justify-center p-5 text-center relative overflow-hidden"
      >
        <div className="mb-2">
          <NaskenLogoMark size={40} />
        </div>
        <p className="text-2xl font-extrabold tracking-tight leading-none text-white">KINI</p>
        <p className="text-2xl font-extrabold tracking-tight leading-none text-white mb-2">DIBUKA</p>
        <span className="px-4 py-0.5 bg-[#1F6A3C] text-[11px] font-bold tracking-widest uppercase text-white">
          NASKEN COFFEE {branch}
        </span>
        <p className="mt-2 text-[11px] text-[#E6DFD1]">{dateLine}</p>
        <p className="mt-1 text-xs font-bold text-[#F5B82E] tabular-nums">
          WAKTU OPERASI · 8.00 a.m – 11.00 p.m
        </p>
      </div>
    );
  }

  if (theme === 'halal') {
    return <HalalArticleImage title={title} />;
  }

  if (theme === 'krw') {
    return <KrwArticleImage title={title} />;
  }

  if (theme === 'airport') {
    return <AirportArticleImage title={title} />;
  }

  return <TilawahArticleImage title={title} />;
}
