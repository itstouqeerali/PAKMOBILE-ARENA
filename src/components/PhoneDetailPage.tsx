import React, { useState, useMemo, useEffect, useRef, useCallback } from 'react';
import { 
  ArrowLeft, 
  Scale, 
  Check, 
  Star, 
  CheckCircle2, 
  XCircle, 
  Cpu, 
  Camera, 
  Battery, 
  Smartphone, 
  Wifi, 
  Layers, 
  Zap, 
  CheckCheck,
  Store,
  Compass,
  MessageSquarePlus,
  Send,
  User,
  MapPin,
  Sparkles,
  HardDrive,
  ChevronRight,
  ChevronLeft,
  Expand,
  X,
  Home as HomeIcon
} from 'lucide-react';
import { PhoneSpec, UserReview } from '../types';
import { PHONES_DATA } from '../data/phones';
import { PhoneCard } from './PhoneCard';
import { PhoneReviewSection } from './PhoneReviewSection';

interface PhoneDetailPageProps {
  phone: PhoneSpec;
  onBack: () => void;
  onNavigateToHome?: () => void;
  onSelectBrand?: (brand: string) => void;
  onToggleCompare: (phone: PhoneSpec) => void;
  isCompared: boolean;
  onNavigateToCompare: () => void;
  onSelectPhone?: (phone: PhoneSpec) => void;
  onAskAi?: (prompt: string) => void;
}

/**
 * High-fidelity Vector Device Visualizer
 * Provides a pixel-perfect, realistic titanium smartphone illustration that renders 
 * dynamically in any colorway with titanium sheen, camera optics, and S-Pen stylus.
 */
const DeviceVisual: React.FC<{
  phone: PhoneSpec;
  selectedColor: string;
  colorHex: string;
}> = ({ phone, selectedColor, colorHex }) => {
  const isSamsungA54 = phone.id === 'samsung-galaxy-a54-5g' || (phone.brand.toLowerCase() === 'samsung' && !phone.id.includes('ultra'));
  const isSamsungUltra = phone.id.includes('s25-ultra') || phone.id.includes('s24-ultra');
  const isTecno = phone.brand.toLowerCase() === 'tecno' || phone.id.includes('tecno') || phone.id.includes('spark');
  const isApple = phone.brand.toLowerCase() === 'apple' || phone.id.includes('iphone');
  const isRealme = phone.brand.toLowerCase() === 'realme' || phone.id.includes('realme');

  // Derive frame & accent colors based on base color hex
  const baseColor = colorHex || '#475569';

  return (
    <div className="relative w-full h-full flex items-center justify-center p-4">
      <svg
        viewBox="0 0 280 400"
        className="w-full max-h-72 drop-shadow-xl select-none transition-all duration-300"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <defs>
          <linearGradient id={`frame-grad-${phone.id}`} x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#ffffff" stopOpacity="0.4" />
            <stop offset="50%" stopColor={baseColor} />
            <stop offset="100%" stopColor="#000000" stopOpacity="0.5" />
          </linearGradient>
          <linearGradient id={`back-grad-${phone.id}`} x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor={baseColor} stopOpacity="0.9" />
            <stop offset="40%" stopColor={baseColor} />
            <stop offset="100%" stopColor={baseColor} stopOpacity="0.75" />
          </linearGradient>
          <linearGradient id={`lens-grad-${phone.id}`} x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#1e293b" />
            <stop offset="50%" stopColor="#0f172a" />
            <stop offset="100%" stopColor="#020617" />
          </linearGradient>
          <filter id={`glow-${phone.id}`} x="-20%" y="-20%" width="140%" height="140%">
            <feDropShadow dx="0" dy="8" stdDeviation="12" floodOpacity="0.25" />
          </filter>
        </defs>

        {/* Device Shadow & Outer Frame */}
        <rect
          x="35"
          y="15"
          width="190"
          height="370"
          rx={isTecno ? "30" : isSamsungA54 ? "24" : "26"}
          fill={`url(#frame-grad-${phone.id})`}
          stroke="rgba(255,255,255,0.25)"
          strokeWidth="1.5"
          filter={`url(#glow-${phone.id})`}
        />

        {/* Inner Back Plate */}
        <rect
          x="38"
          y="18"
          width="184"
          height="364"
          rx={isTecno ? "28" : isSamsungA54 ? "22" : "23"}
          fill={`url(#back-grad-${phone.id})`}
        />

        {/* Specular Sheen across glass */}
        <path
          d="M 38 18 L 160 18 L 60 382 L 38 382 Z"
          fill="white"
          opacity="0.07"
        />

        {isSamsungA54 ? (
          /* Samsung Galaxy A54 5G Signature Floating Triple Lens Array */
          <g>
            {/* Lens 1 (Top - 50MP Main OIS) */}
            <circle cx="68" cy="55" r="16" fill="#111827" stroke="#cbd5e1" strokeWidth="2.5" />
            <circle cx="68" cy="55" r="12" fill={`url(#lens-grad-${phone.id})`} />
            <circle cx="68" cy="55" r="6" fill="#030712" />
            <circle cx="65" cy="52" r="2.5" fill="#60a5fa" opacity="0.6" />

            {/* Lens 2 (Middle - 12MP Ultrawide) */}
            <circle cx="68" cy="98" r="16" fill="#111827" stroke="#cbd5e1" strokeWidth="2.5" />
            <circle cx="68" cy="98" r="12" fill={`url(#lens-grad-${phone.id})`} />
            <circle cx="68" cy="98" r="6" fill="#030712" />
            <circle cx="65" cy="95" r="2.5" fill="#60a5fa" opacity="0.6" />

            {/* Lens 3 (Bottom - 5MP Macro) */}
            <circle cx="68" cy="141" r="16" fill="#111827" stroke="#cbd5e1" strokeWidth="2.5" />
            <circle cx="68" cy="141" r="12" fill={`url(#lens-grad-${phone.id})`} />
            <circle cx="68" cy="141" r="6" fill="#030712" />
            <circle cx="65" cy="138" r="2.5" fill="#60a5fa" opacity="0.6" />

            {/* Single LED Flash to the right between lens 1 and lens 2 */}
            <circle cx="98" cy="76" r="6.5" fill="#fef08a" stroke="#cbd5e1" strokeWidth="1.5" opacity="0.9" />

            {/* Subtle SAMSUNG Branding */}
            <text
              x="130"
              y="348"
              textAnchor="middle"
              fill="rgba(255,255,255,0.4)"
              fontSize="10"
              fontWeight="bold"
              letterSpacing="3"
            >
              SAMSUNG
            </text>
          </g>
        ) : isSamsungUltra ? (
          /* Samsung Galaxy S25 Ultra Signature Camera Array & S-Pen */
          <g>
            {/* Camera 1 (Top Left - 200MP Main) */}
            <circle cx="70" cy="55" r="19" fill="#18191b" stroke="#94a3b8" strokeWidth="2" />
            <circle cx="70" cy="55" r="14" fill={`url(#lens-grad-${phone.id})`} />
            <circle cx="70" cy="55" r="8" fill="#090d16" />
            <circle cx="67" cy="52" r="3" fill="#60a5fa" opacity="0.6" />

            {/* Camera 2 (Middle Left - 50MP Ultrawide) */}
            <circle cx="70" cy="100" r="19" fill="#18191b" stroke="#94a3b8" strokeWidth="2" />
            <circle cx="70" cy="100" r="14" fill={`url(#lens-grad-${phone.id})`} />
            <circle cx="70" cy="100" r="8" fill="#090d16" />
            <circle cx="67" cy="97" r="3" fill="#60a5fa" opacity="0.6" />

            {/* Camera 3 (Bottom Left - 50MP Periscope) */}
            <circle cx="70" cy="145" r="19" fill="#18191b" stroke="#94a3b8" strokeWidth="2" />
            <circle cx="70" cy="145" r="14" fill={`url(#lens-grad-${phone.id})`} />
            <circle cx="70" cy="145" r="8" fill="#090d16" />
            <circle cx="67" cy="142" r="3" fill="#60a5fa" opacity="0.6" />

            {/* Right Column: Flash */}
            <circle cx="110" cy="55" r="8" fill="#fef08a" stroke="#cbd5e1" strokeWidth="1.5" opacity="0.9" />

            {/* Right Column: Laser AF Sensor */}
            <circle cx="110" cy="90" r="7" fill="#0f172a" stroke="#64748b" strokeWidth="1" />
            <circle cx="110" cy="90" r="3" fill="#ef4444" opacity="0.7" />

            {/* Right Column: 3x Telephoto */}
            <circle cx="110" cy="125" r="13" fill="#18191b" stroke="#94a3b8" strokeWidth="1.5" />
            <circle cx="110" cy="125" r="9" fill={`url(#lens-grad-${phone.id})`} />
            <circle cx="108" cy="123" r="2.5" fill="#60a5fa" opacity="0.6" />

            {/* Subtle SAMSUNG Branding */}
            <text
              x="130"
              y="345"
              textAnchor="middle"
              fill="rgba(255,255,255,0.4)"
              fontSize="10"
              fontWeight="bold"
              letterSpacing="3"
            >
              SAMSUNG
            </text>

            {/* Built-in S-Pen Stylus leaning beside phone */}
            <g transform="translate(235, 120) rotate(6)">
              <rect x="0" y="0" width="8" height="230" rx="4" fill={baseColor} stroke="#cbd5e1" strokeWidth="1" />
              <rect x="1" y="0" width="6" height="12" rx="2" fill="#94a3b8" />
              <rect x="1" y="70" width="6" height="22" rx="2" fill="#1e293b" />
              <path d="M 0 226 L 4 235 L 8 226 Z" fill="#0f172a" />
            </g>
          </g>
        ) : isTecno ? (
          /* Tecno Spark 40 Pro+ 3D Curved Aesthetic with Vertical 3-Ring Island */
          <g>
            {/* 3D Curved Edge Highlights */}
            <path d="M 40 25 Q 36 200 40 375" stroke="rgba(255,255,255,0.3)" strokeWidth="3" fill="none" />
            <path d="M 220 25 Q 224 200 220 375" stroke="rgba(255,255,255,0.15)" strokeWidth="3" fill="none" />

            {/* Vertical Pill Camera Island */}
            <rect 
              x="48" 
              y="32" 
              width="48" 
              height="124" 
              rx="24" 
              fill="rgba(255,255,255,0.15)" 
              stroke="rgba(255,255,255,0.35)" 
              strokeWidth="1.2" 
            />

            {/* Lens 1 (Top - 50MP Main) */}
            <circle cx="72" cy="54" r="16" fill="#111827" stroke="#cbd5e1" strokeWidth="1.5" />
            <circle cx="72" cy="54" r="12" fill={`url(#lens-grad-${phone.id})`} />
            <circle cx="72" cy="54" r="6" fill="#030712" />
            <circle cx="69" cy="51" r="2.5" fill="#38bdf8" opacity="0.7" />

            {/* Lens 2 (Middle - Auxiliary Depth) */}
            <circle cx="72" cy="94" r="16" fill="#111827" stroke="#cbd5e1" strokeWidth="1.5" />
            <circle cx="72" cy="94" r="12" fill={`url(#lens-grad-${phone.id})`} />
            <circle cx="72" cy="94" r="6" fill="#030712" />
            <circle cx="69" cy="91" r="2.5" fill="#38bdf8" opacity="0.7" />

            {/* Lens 3 (Bottom - AI Lens) */}
            <circle cx="72" cy="134" r="16" fill="#111827" stroke="#cbd5e1" strokeWidth="1.5" />
            <circle cx="72" cy="134" r="12" fill={`url(#lens-grad-${phone.id})`} />
            <circle cx="72" cy="134" r="6" fill="#030712" />
            <circle cx="69" cy="131" r="2.5" fill="#38bdf8" opacity="0.7" />

            {/* Quad LED Flash & Sensor */}
            <circle cx="106" cy="54" r="6.5" fill="#fef08a" stroke="#cbd5e1" strokeWidth="1.2" />
            <circle cx="106" cy="54" r="3" fill="#facc15" />

            {/* Micro 50MP text */}
            <text
              x="106"
              y="74"
              textAnchor="middle"
              fill="rgba(255,255,255,0.6)"
              fontSize="6"
              fontWeight="bold"
              letterSpacing="0.5"
            >
              50MP
            </text>
            <text
              x="106"
              y="82"
              textAnchor="middle"
              fill="rgba(255,255,255,0.4)"
              fontSize="5"
              fontWeight="medium"
            >
              AI CAM
            </text>

            {/* Authentic TECNO SPARK Branding */}
            <text
              x="130"
              y="338"
              textAnchor="middle"
              fill="rgba(255,255,255,0.5)"
              fontSize="9"
              fontWeight="bold"
              letterSpacing="2.5"
            >
              TECNO SPARK
            </text>
          </g>
        ) : isApple ? (
          /* Apple iPhone 15 Pro Max Sculpted Titanium & Triangular Pro Island */
          <g>
            {/* Matte Glass Pro Camera Bump */}
            <rect 
              x="48" 
              y="32" 
              width="78" 
              height="78" 
              rx="20" 
              fill="rgba(255,255,255,0.18)" 
              stroke="rgba(255,255,255,0.35)" 
              strokeWidth="1.2" 
            />
            
            {/* Top Left Lens (48MP Main OIS) */}
            <circle cx="68" cy="52" r="15" fill="#111827" stroke="#cbd5e1" strokeWidth="2" />
            <circle cx="68" cy="52" r="11" fill={`url(#lens-grad-${phone.id})`} />
            <circle cx="68" cy="52" r="6" fill="#030712" />
            <circle cx="65" cy="49" r="2.5" fill="#38bdf8" opacity="0.65" />

            {/* Bottom Left Lens (12MP 5x Tetraprism Telephoto) */}
            <circle cx="68" cy="88" r="15" fill="#111827" stroke="#cbd5e1" strokeWidth="2" />
            <circle cx="68" cy="88" r="11" fill={`url(#lens-grad-${phone.id})`} />
            <circle cx="68" cy="88" r="6" fill="#030712" />
            <circle cx="65" cy="85" r="2.5" fill="#38bdf8" opacity="0.65" />

            {/* Right Middle Lens (12MP Ultra-Wide) */}
            <circle cx="104" cy="70" r="15" fill="#111827" stroke="#cbd5e1" strokeWidth="2" />
            <circle cx="104" cy="70" r="11" fill={`url(#lens-grad-${phone.id})`} />
            <circle cx="104" cy="70" r="6" fill="#030712" />
            <circle cx="101" cy="67" r="2.5" fill="#38bdf8" opacity="0.65" />

            {/* Adaptive True Tone Flash */}
            <circle cx="104" cy="46" r="6.5" fill="#fef08a" stroke="#cbd5e1" strokeWidth="1.2" opacity="0.95" />
            <circle cx="104" cy="46" r="3" fill="#facc15" />

            {/* LiDAR Scanner & Mic */}
            <circle cx="104" cy="94" r="5" fill="#0f172a" stroke="#475569" strokeWidth="1.2" />
            <circle cx="86" cy="94" r="2" fill="#020617" />

            {/* Subtle Centered Apple Logo */}
            <g transform="translate(122, 185) scale(0.65)" opacity="0.4" fill="white">
              <path d="M15.2 12.9c-.03-2.9 2.37-4.3 2.48-4.37-1.35-1.97-3.45-2.24-4.2-2.27-1.78-.18-3.48 1.05-4.38 1.05-.91 0-2.31-1.02-3.8-0.99-1.95.03-3.76 1.14-4.76 2.88-2.03 3.52-.52 8.74 1.45 11.59.97 1.4 2.12 2.96 3.63 2.9 1.46-.06 2.01-.94 3.78-.94 1.76 0 2.27.94 3.79.91 1.56-.03 2.55-1.41 3.5-2.82 1.11-1.62 1.56-3.19 1.59-3.27-.03-.02-3.05-1.17-3.08-4.67zM12.4 4.5c.8-0.97 1.34-2.32 1.19-3.67-1.15.05-2.55.77-3.37 1.73-.72.83-1.35 2.18-1.18 3.5 1.29.1 2.61-.69 3.36-1.56z" />
            </g>
          </g>
        ) : isRealme ? (
          /* Realme 12 Pro Plus 5G Luxury Watch Dial & Golden 3D Seam */
          <g>
            {/* Center Golden 3D Zipper Seam running top to bottom */}
            <line x1="130" y1="18" x2="130" y2="382" stroke="#eab308" strokeWidth="2.5" opacity="0.9" />
            <line x1="129" y1="18" x2="129" y2="382" stroke="#fef08a" strokeWidth="0.8" opacity="0.95" />
            <line x1="131" y1="18" x2="131" y2="382" stroke="#ca8a04" strokeWidth="0.8" opacity="0.8" />

            {/* Luxury Watch Golden Fluted Outer Bezel */}
            <circle cx="130" cy="110" r="54" fill="none" stroke="#eab308" strokeWidth="3.5" opacity="0.95" />
            <circle cx="130" cy="110" r="51" fill="none" stroke="#fef08a" strokeWidth="1" opacity="0.8" />
            <circle cx="130" cy="110" r="49" fill="#0f172a" stroke="#ca8a04" strokeWidth="2" />
            <circle cx="130" cy="110" r="46" fill={`url(#lens-grad-${phone.id})`} />

            {/* Sunburst Dial Texture Ring */}
            <circle cx="130" cy="110" r="40" fill="none" stroke="rgba(234,179,8,0.25)" strokeWidth="1" strokeDasharray="3 2" />

            {/* Top Main Camera (50MP Sony IMX890 OIS) */}
            <circle cx="112" cy="92" r="13" fill="#0a0f1d" stroke="#64748b" strokeWidth="1.5" />
            <circle cx="112" cy="92" r="8.5" fill="#020617" />
            <circle cx="110" cy="90" r="2.5" fill="#38bdf8" opacity="0.8" />

            {/* Top Right Camera (8MP Ultra-Wide) */}
            <circle cx="148" cy="92" r="13" fill="#0a0f1d" stroke="#64748b" strokeWidth="1.5" />
            <circle cx="148" cy="92" r="8.5" fill="#020617" />
            <circle cx="146" cy="90" r="2.5" fill="#38bdf8" opacity="0.8" />

            {/* Bottom Center 64MP Periscope Rectangular Prism Lens */}
            <rect x="120" y="118" width="20" height="15" rx="3" fill="#020617" stroke="#64748b" strokeWidth="1.5" />
            <circle cx="130" cy="125" r="4.5" fill="#0f172a" />
            <circle cx="128" cy="123" r="1.5" fill="#38bdf8" opacity="0.9" />

            {/* 120X SuperZoom Micro Inscription */}
            <text
              x="130"
              y="108"
              textAnchor="middle"
              fill="#fbbf24"
              fontSize="6"
              fontWeight="bold"
              letterSpacing="0.8"
            >
              120X
            </text>

            {/* realme Lower-case Branding on Back */}
            <text
              x="75"
              y="350"
              textAnchor="middle"
              fill="rgba(255,255,255,0.7)"
              fontSize="12"
              fontWeight="bold"
              letterSpacing="0.5"
            >
              realme
            </text>
          </g>
        ) : (
          /* Generic Flagship Circular / Modern Matrix Island */
          <g>
            <circle cx="130" cy="100" r="45" fill="rgba(255,255,255,0.15)" stroke="rgba(255,255,255,0.3)" strokeWidth="1.5" />
            <circle cx="115" cy="85" r="14" fill="#18191b" stroke="#94a3b8" strokeWidth="2" />
            <circle cx="145" cy="85" r="14" fill="#18191b" stroke="#94a3b8" strokeWidth="2" />
            <circle cx="130" cy="118" r="14" fill="#18191b" stroke="#94a3b8" strokeWidth="2" />
          </g>
        )}
      </svg>
    </div>
  );
};

export const PhoneDetailPage: React.FC<PhoneDetailPageProps> = ({
  phone,
  onBack,
  onNavigateToHome,
  onSelectBrand,
  onToggleCompare,
  isCompared,
  onNavigateToCompare,
  onSelectPhone,
  onAskAi,
}) => {
  const [selectedColor, setSelectedColor] = useState<string>(phone.colors[0] || 'Default');
  const [imageError, setImageError] = useState(false);

  // Photo gallery state: index into galleryImages, lightbox open, per-image load errors,
  // and the touch x-position for swipe navigation inside the lightbox.
  const [galleryIndex, setGalleryIndex] = useState(0);
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const [thumbErrors, setThumbErrors] = useState<Record<string, boolean>>({});
  const [touchStartX, setTouchStartX] = useState<number | null>(null);
  // Main-photo swipe: start point of the current touch, plus a flag that
  // suppresses the tap-to-open-lightbox click right after a swipe.
  const mainTouchRef = useRef<{ x: number; y: number } | null>(null);
  const suppressMainClickRef = useRef(false);
  const suppressClearTimerRef = useRef<number | null>(null);
  // Auto-clears the suppress flag ~350ms after a swipe: the synthetic click
  // fired right after touchend is still swallowed, but a deliberate tap a
  // moment later (arrow, image, expand) must NOT be eaten — without this
  // the first tap after any swipe did nothing.

  // Colorways row: ONE horizontal scroll-snap row, never wrapped into 2 rows.
  // 1–3 colors share the row (flex-1, all visible, no scroll); 4+ colors get
  // fixed-width boxes (~3 visible at 390px) with the next box peeking at the
  // right edge, and soft mask fades mark the scrollable ends. Touch swipes
  // scroll natively (overflow-x); mouse drag + arrow keys are handled here.
  const colorRowRef = useRef<HTMLDivElement>(null);
  const colorDragRef = useRef<{ startX: number; startScroll: number; dragged: boolean; pointerId: number } | null>(null);
  const suppressColorClickRef = useRef(false);
  const [colorRowFades, setColorRowFades] = useState({ left: false, right: false });

  // Which ends of the color row can still scroll (drives the edge fades).
  const updateColorRowFades = useCallback(() => {
    const el = colorRowRef.current;
    if (!el) return;
    const max = el.scrollWidth - el.clientWidth;
    setColorRowFades({ left: el.scrollLeft > 4, right: el.scrollLeft < max - 4 });
  }, []);

  // Recompute the edge fades when the color list changes or the viewport resizes.
  useEffect(() => {
    updateColorRowFades();
    window.addEventListener('resize', updateColorRowFades);
    return () => window.removeEventListener('resize', updateColorRowFades);
  }, [updateColorRowFades, phone.colors.length]);

  // When the color changes (tapping a color box — the ONLY way a color
  // changes), scroll the selected color box into view inside the row.
  // CSS.escape is REQUIRED here: color names can contain selector-breaking
  // characters — e.g. iPhone "(PRODUCT)RED" makes the id
  // "colorway-btn-(product)red", and querySelector('#colorway-btn-(product)red')
  // throws a SyntaxError that the error boundary turns into the
  // "unexpected state" page. Found 2026-12-05: iPhone 11 crashed on load
  // (its first color is (PRODUCT)RED); 11 more phones crash when that color
  // is tapped (iPhone 7/12/12 mini/13/13 mini/14/14 Plus/SE 2020/XR,
  // Tecno Spark 20 Pro+ "Magic Skin 2.0 Green", Oppo Find X5 Pro
  // "Blue (eco leather)"). Never build a selector from a raw color name.
  useEffect(() => {
    const el = colorRowRef.current;
    if (!el) return;
    const btn = el.querySelector(`#${CSS.escape(`colorway-btn-${selectedColor.toLowerCase().replace(/\s+/g, '-')}`)}`);
    if (btn) (btn as HTMLElement).scrollIntoView({ behavior: 'smooth', inline: 'nearest', block: 'nearest' });
  }, [selectedColor]);

  // Arrow keys scroll the color row one box at a time (focus may sit on the
  // row itself or on one of its buttons — the event bubbles up either way).
  const handleColorRowKeyDown = (e: React.KeyboardEvent<HTMLDivElement>) => {
    const el = colorRowRef.current;
    if (!el) return;
    const first = el.querySelector('button');
    const step = first ? (first as HTMLElement).offsetWidth + 8 : 112; // box + gap
    if (e.key === 'ArrowRight') { e.preventDefault(); el.scrollBy({ left: step, behavior: 'smooth' }); }
    else if (e.key === 'ArrowLeft') { e.preventDefault(); el.scrollBy({ left: -step, behavior: 'smooth' }); }
    else if (e.key === 'Home') { e.preventDefault(); el.scrollTo({ left: 0, behavior: 'smooth' }); }
    else if (e.key === 'End') { e.preventDefault(); el.scrollTo({ left: el.scrollWidth, behavior: 'smooth' }); }
  };

  // Mouse drag-to-scroll. Touch swipes are left to the browser (native
  // overflow-x scrolling); no pointer capture is used here on purpose —
  // capturing the pointer would retarget the click to the row and break
  // color selection. A drag that ends on a box swallows that one click.
  const onColorRowPointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    if (e.pointerType === 'touch') return;
    const el = colorRowRef.current;
    if (!el) return;
    colorDragRef.current = { startX: e.clientX, startScroll: el.scrollLeft, dragged: false, pointerId: e.pointerId };
  };
  const onColorRowPointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    const d = colorDragRef.current;
    const el = colorRowRef.current;
    if (!d || !el || e.pointerId !== d.pointerId) return;
    const dx = e.clientX - d.startX;
    if (Math.abs(dx) > 5) d.dragged = true;
    if (d.dragged) el.scrollLeft = d.startScroll - dx;
  };
  const endColorRowDrag = () => {
    const d = colorDragRef.current;
    if (d?.dragged) {
      suppressColorClickRef.current = true;
      // The synthetic click fires right after pointerup; clear the flag
      // after it so the next deliberate tap still works.
      window.setTimeout(() => { suppressColorClickRef.current = false; }, 0);
    }
    colorDragRef.current = null;
  };

  // User submitted reviews state
  const [userReviews, setUserReviews] = useState<UserReview[]>(() => {
    try {
      if (typeof window !== 'undefined') {
        const saved = localStorage.getItem(`reviews_${phone.id}`);
        if (saved) {
          const parsed = JSON.parse(saved);
          if (Array.isArray(parsed)) return parsed;
        }
      }
    } catch {
      // Storage access might be restricted in sandbox
    }
    return [];
  });

  const [showReviewForm, setShowReviewForm] = useState(false);
  const [reviewName, setReviewName] = useState('');
  const [reviewCity, setReviewCity] = useState('');
  const [reviewRating, setReviewRating] = useState(5);
  const [reviewComment, setReviewComment] = useState('');
  const [reviewSubmitted, setReviewSubmitted] = useState(false);

  // Selected RAM/Storage variant state. Default to the variant whose price
  // matches the phone's headline price (pricePKR = min variant) so the
  // detail page shows the SAME price as the cards. variants[0] is NOT
  // always the cheapest — e.g. iPhone 11's first variant is 64GB @ 144,900
  // while pricePKR is the 128GB @ 135,500, so the page showed 144,900
  // while its card showed 135,500 (found 2026-12-05; 15 of 16 affected
  // phones have a matching variant). Falls back to variants[0] when no
  // variant's price equals pricePKR.
  const defaultVariantId = (variants?: PhoneSpec['variants']): string => {
    if (!variants || variants.length === 0) return '';
    const match = variants.find((v) => v.pricePKR === phone.pricePKR);
    return (match || variants[0]).id;
  };
  const [selectedVariantId, setSelectedVariantId] = useState<string>(() => {
    return defaultVariantId(phone.variants);
  });

  // Reset selected color, variant, and image status when phone changes
  useEffect(() => {
    setSelectedColor(phone.colors[0] || 'Default');
    setImageError(false);
    // Gallery starts on the first color's FIRST photo. The gallery is scoped
    // to the selected color (owner rule 2026-12-04), so its index is always
    // 0 here — the old code positioned inside the flat all-colors array and
    // produced an out-of-range index (S25 Ultra showed "3 / 2" on load).
    setGalleryIndex(0);
    setLightboxOpen(false);
    setThumbErrors({});
    if (phone.variants && phone.variants.length > 0) {
      setSelectedVariantId(defaultVariantId(phone.variants));
    } else {
      setSelectedVariantId('');
    }
    try {
      if (typeof window !== 'undefined') {
        const saved = localStorage.getItem(`reviews_${phone.id}`);
        if (saved) {
          const parsed = JSON.parse(saved);
          if (Array.isArray(parsed)) {
            setUserReviews(parsed);
          } else {
            setUserReviews([]);
          }
        } else {
          setUserReviews([]);
        }
      }
    } catch {
      setUserReviews([]);
    }
    setShowReviewForm(false);
    setReviewSubmitted(false);

    // Dynamic Pakistani SEO Title & Meta Description update
    if (typeof document !== 'undefined') {
      const pageTitle = phone.metaTitle || `${phone.name} Price in Pakistan & Specs | Mobile Price PK`;
      document.title = pageTitle;

      let metaDesc = document.querySelector('meta[name="description"]');
      if (!metaDesc) {
        metaDesc = document.createElement('meta');
        metaDesc.setAttribute('name', 'description');
        document.head.appendChild(metaDesc);
      }
      if (phone.metaDescription) {
        metaDesc.setAttribute('content', phone.metaDescription);
      }

      let ogTitle = document.querySelector('meta[property="og:title"]');
      if (!ogTitle) {
        ogTitle = document.createElement('meta');
        ogTitle.setAttribute('property', 'og:title');
        document.head.appendChild(ogTitle);
      }
      ogTitle.setAttribute('content', pageTitle);

      let ogDesc = document.querySelector('meta[property="og:description"]');
      if (!ogDesc) {
        ogDesc = document.createElement('meta');
        ogDesc.setAttribute('property', 'og:description');
        document.head.appendChild(ogDesc);
      }
      if (phone.metaDescription) {
        ogDesc.setAttribute('content', phone.metaDescription);
      }

      // Canonical + OG image/url/type + Twitter card (per-page SEO)
      const setMetaTag = (attr: string, key: string, content: string) => {
        let tag = document.querySelector(`meta[${attr}="${key}"]`);
        if (!tag) {
          tag = document.createElement('meta');
          tag.setAttribute(attr, key);
          document.head.appendChild(tag);
        }
        tag.setAttribute('content', content);
      };
      const pageUrl = `${window.location.origin}/phone/${phone.id}`;
      const pageDesc =
        phone.metaDescription ||
        `Official ${phone.name} price in Pakistan. View full specs, camera details, battery life, and prices.`;
      const pageImage = phone.image.startsWith('http')
        ? phone.image
        : `${window.location.origin}${phone.image}`;
      metaDesc.setAttribute('content', pageDesc);
      setMetaTag('property', 'og:image', pageImage);
      setMetaTag('property', 'og:url', pageUrl);
      setMetaTag('property', 'og:type', 'product');
      setMetaTag('name', 'twitter:card', 'summary_large_image');
      setMetaTag('name', 'twitter:title', pageTitle);
      setMetaTag('name', 'twitter:description', pageDesc);
      setMetaTag('name', 'twitter:image', pageImage);
      let canonical = document.querySelector('link[rel="canonical"]') as HTMLLinkElement | null;
      if (!canonical) {
        canonical = document.createElement('link');
        canonical.setAttribute('rel', 'canonical');
        document.head.appendChild(canonical);
      }
      canonical.setAttribute('href', pageUrl);
    }
  }, [phone.id, phone.colors, phone.variants, phone.metaTitle, phone.metaDescription, phone.name, phone.image]);

  // Derived current variant and dynamic active pricing/specs
  const currentVariant = useMemo(() => {
    if (!phone.variants || phone.variants.length === 0) return null;
    return phone.variants.find((v) => v.id === selectedVariantId) || phone.variants[0];
  }, [phone.variants, selectedVariantId]);

  const activePricePKR = currentVariant ? currentVariant.pricePKR : phone.pricePKR;
  const activeOfficialPricePKR = currentVariant?.officialPricePKR !== undefined ? currentVariant.officialPricePKR : phone.officialPricePKR;
  const activeMarketPriceRange = currentVariant ? currentVariant.marketPriceRangePKR : phone.marketPriceRangePKR;
  const activeRamSpec = currentVariant?.ram || phone.specs.ram;
  const activeStorageSpec = currentVariant?.storage || phone.specs.storage;

  // Short RAM/Storage labels for the spec table only (JSON-LD keeps the full
  // values above). The variant name ("8GB / 128GB") gives the cleanest pair;
  // otherwise trim the long variant string at its first descriptive tail.
  const shortSpec = (val: string): string => {
    let out = val;
    for (const sep of [';', ' (', ', ', ' with ', ' Unified', ' NVMe', ' UFS ', ' eMMC', ' high-speed', ' ultra-fast', ' internal storage']) {
      const i = out.indexOf(sep);
      if (i > 0) out = out.slice(0, i);
    }
    return out.trim();
  };
  const displayRamSpec = useMemo(() => {
    const parts = currentVariant?.name?.split(' / ');
    if (parts && parts.length === 2) return parts[0].trim();
    return shortSpec(activeRamSpec);
  }, [currentVariant, activeRamSpec]);
  const displayStorageSpec = useMemo(() => {
    const parts = currentVariant?.name?.split(' / ');
    if (parts && parts.length === 2) return parts[1].trim();
    if (currentVariant?.name) return shortSpec(currentVariant.name);
    return shortSpec(activeStorageSpec);
  }, [currentVariant, activeStorageSpec]);

  // Compute live review stats (combines official baseline or real user additions)
  const totalReviewsCount = phone.reviewCount + userReviews.length;
  const currentRating = useMemo(() => {
    if (totalReviewsCount === 0) return 0.0;
    if (phone.reviewCount === 0 && userReviews.length > 0) {
      const sum = userReviews.reduce((acc, r) => acc + r.rating, 0);
      return Number((sum / userReviews.length).toFixed(1));
    }
    if (userReviews.length === 0) return phone.rating;
    const initialSum = phone.rating * phone.reviewCount;
    const userSum = userReviews.reduce((acc, r) => acc + r.rating, 0);
    return Number(((initialSum + userSum) / totalReviewsCount).toFixed(1));
  }, [phone.rating, phone.reviewCount, userReviews, totalReviewsCount]);

  // Schema.org Product Structured Data (JSON-LD) for Search Engine Rich Snippets
  useEffect(() => {
    if (typeof document === 'undefined') return;

    const imagesList = Array.isArray(phone.images) && phone.images.length > 0 
      ? phone.images 
      : [phone.image];
    const absoluteImages = imagesList.map((img) =>
      img.startsWith('http') ? img : `https://pakmobilearena.online${img}`
    );

    const productSchema: Record<string, any> = {
      '@context': 'https://schema.org',
      '@type': 'Product',
      name: phone.name,
      image: absoluteImages,
      description:
        phone.metaDescription ||
        `Official ${phone.name} price in Pakistan starts at Rs. ${phone.pricePKR?.toLocaleString('en-PK')}. View full specs, camera details, battery life, and prices.`,
      brand: {
        '@type': 'Brand',
        name: phone.brand,
      },
      category: 'Mobile Phones',
      model: phone.model,
      sku: currentVariant?.id || phone.id,
      mpn: phone.id,
      offers: {
        '@type': 'AggregateOffer',
        priceCurrency: 'PKR',
        lowPrice: phone.marketPriceRangePKR?.min || phone.pricePKR,
        highPrice: phone.marketPriceRangePKR?.max || phone.officialPricePKR || phone.pricePKR,
        offerCount: phone.variants?.length || 1,
        price: activePricePKR,
            url: `https://pakmobilearena.online/phone/${phone.id}`,
        seller: {
          '@type': 'Organization',
          name: 'PakMobile Arena',
          url: 'https://pakmobilearena.online',
        },
      },
      additionalProperty: [
        {
          '@type': 'PropertyValue',
          name: 'RAM',
          value: activeRamSpec,
        },
        {
          '@type': 'PropertyValue',
          name: 'Storage',
          value: activeStorageSpec,
        },
        {
          '@type': 'PropertyValue',
          name: 'Processor',
          value: phone.specs.processor,
        },
        {
          '@type': 'PropertyValue',
          name: 'Main Camera',
          value: phone.specs.mainCamera,
        },
        {
          '@type': 'PropertyValue',
          name: 'Battery',
          value: phone.specs.battery,
        },
      ],
    };

    if (totalReviewsCount > 0) {
      productSchema.aggregateRating = {
        '@type': 'AggregateRating',
        ratingValue: currentRating > 0 ? currentRating.toString() : '4.5',
        reviewCount: totalReviewsCount.toString(),
        bestRating: '5',
        worstRating: '1',
      };
    }

    let script = document.getElementById('schema-product-jsonld') as HTMLScriptElement | null;
    if (!script) {
      script = document.createElement('script');
      script.id = 'schema-product-jsonld';
      script.type = 'application/ld+json';
      document.head.appendChild(script);
    }
    script.text = JSON.stringify(productSchema, null, 2);

    return () => {
      const el = document.getElementById('schema-product-jsonld');
      if (el) el.remove();
    };
  }, [
    phone.id,
    phone.name,
    phone.brand,
    phone.model,
    phone.image,
    phone.images,
    phone.pricePKR,
    phone.officialPricePKR,
    phone.marketPriceRangePKR,
    phone.metaDescription,
    phone.variants,
    phone.specs,
    currentVariant,
    activePricePKR,
    activeRamSpec,
    activeStorageSpec,
    currentRating,
    totalReviewsCount,
  ]);

  const formatPKR = (val: number) => {
    return '₨ ' + val.toLocaleString('en-PK');
  };

  const handleSelectRelated = (targetPhone: PhoneSpec) => {
    if (onSelectPhone) {
      onSelectPhone(targetPhone);
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleAddReview = (e: React.FormEvent) => {
    e.preventDefault();
    if (!reviewName.trim() || !reviewComment.trim()) return;

    const newRev: UserReview = {
      id: Date.now().toString(),
      userName: reviewName.trim(),
      city: reviewCity.trim() || 'Pakistan',
      rating: reviewRating,
      date: new Date().toLocaleDateString('en-PK', { month: 'short', day: 'numeric', year: 'numeric' }),
      comment: reviewComment.trim(),
    };

    const updated = [newRev, ...userReviews];
    setUserReviews(updated);
    try {
      if (typeof window !== 'undefined') {
        localStorage.setItem(`reviews_${phone.id}`, JSON.stringify(updated));
      }
    } catch {
      // Storage restricted or quota exceeded
    }
    if (typeof window !== 'undefined') {
      window.dispatchEvent(new CustomEvent('phone-review-updated', { detail: { phoneId: phone.id } }));
    }
    setReviewName('');
    setReviewCity('');
    setReviewComment('');
    setReviewSubmitted(true);
    setShowReviewForm(false);
    setTimeout(() => setReviewSubmitted(false), 4000);
  };

  // Active colorway hex code
  const activeColorHex = useMemo(() => {
    return phone.colorHexes?.[selectedColor] || '#475569';
  }, [phone.colorHexes, selectedColor]);

  // OWNER RULE (2026-12-04): the big photo belongs to the SELECTED color
  // only. It swipes ONLY when that color has MULTIPLE photos — and then it
  // cycles through THAT COLOR's photos, never into another color. A color
  // with a single photo has NO swipe, NO arrows, NO counter. Colors change
  // ONLY by tapping the color boxes below the photo.
  //
  // Data shape (verified 2026-12-04 on all 1,583 phones): every color has
  // exactly ONE photo in colorImages. phone.image is a byte-copy of some
  // color's photo on 1,399 phones, so the main shot must NOT be added to a
  // color's set — swiping would show the same frame twice and look like a
  // stuck glitch. The only genuine multi-photo case is a handful of phones
  // (e.g. S25 Ultra) whose images list carries extra generic angles: those
  // belong to the default (first) color's view.
  const colorPhotos = useMemo(() => {
    const firstColor = phone.colors[0];
    const colorImgs = new Set(Object.values(phone.colorImages || {}));
    const genericExtras = (phone.images || []).filter(
      (img) => img && img !== phone.image && !colorImgs.has(img)
    );
    const dedup = (list: (string | undefined)[]) => {
      const out: string[] = [];
      for (const img of list) if (img && !out.includes(img)) out.push(img);
      return out;
    };
    const map: Record<string, string[]> = {};
    for (const colorName of phone.colors) {
      const photos = dedup([phone.colorImages?.[colorName] || phone.image]);
      if (colorName === firstColor) {
        for (const extra of genericExtras) if (!photos.includes(extra)) photos.push(extra);
      }
      map[colorName] = photos.length > 0 ? photos : [phone.image];
    }
    return map;
  }, [phone.colors, phone.colorImages, phone.images, phone.image]);

  // Photos of the currently selected color — the ONLY swipeable set.
  const galleryImages = useMemo(() => {
    return colorPhotos[selectedColor] || [phone.image];
  }, [colorPhotos, selectedColor, phone.image]);

  // Displayed photo follows the index INSIDE the selected color's photos.
  const activeImage = useMemo(() => {
    return galleryImages[Math.min(galleryIndex, galleryImages.length - 1)] || phone.image;
  }, [galleryImages, galleryIndex, phone.image]);

  // Move WITHIN the selected color's photos (wrapping around). The selected
  // color NEVER changes here — that is the color boxes' job only.
  const goToGalleryIndex = (next: number) => {
    const len = galleryImages.length;
    if (len <= 1) return;
    setGalleryIndex(((next % len) + len) % len);
  };

  // Color selection: switch the colorway and show that color's first photo.
  // The within-color index resets so the new color always opens on its own
  // photo, never on a stale index from the previous color.
  const handleColorSelect = (colorName: string) => {
    setSelectedColor(colorName);
    setGalleryIndex(0);
    setImageError(false);
  };

  // Lightbox keyboard navigation (Esc closes, arrows slide) + body scroll lock.
  useEffect(() => {
    if (!lightboxOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setLightboxOpen(false);
      if (e.key === 'ArrowLeft') setGalleryIndex((i) => (i - 1 + galleryImages.length) % galleryImages.length);
      if (e.key === 'ArrowRight') setGalleryIndex((i) => (i + 1) % galleryImages.length);
    };
    window.addEventListener('keydown', onKey);
    document.body.style.overflow = 'hidden';
    return () => {
      window.removeEventListener('keydown', onKey);
      document.body.style.overflow = '';
    };
  }, [lightboxOpen, galleryImages.length]);

  // Filter up to 3 related phones sharing brand OR similar price range (+/- 20%), excluding the active phone
  const relatedPhones = useMemo(() => {
    const minPrice = phone.pricePKR * 0.8;
    const maxPrice = phone.pricePKR * 1.2;

    const otherPhones = PHONES_DATA.filter((p) => p.id !== phone.id);

    // 1. Same brand AND in similar price range
    const sameBrandSimilarPrice = otherPhones.filter(
      (p) => p.brand.toLowerCase() === phone.brand.toLowerCase() && p.pricePKR >= minPrice && p.pricePKR <= maxPrice
    );

    // 2. Same brand (different price range)
    const sameBrand = otherPhones.filter(
      (p) => p.brand.toLowerCase() === phone.brand.toLowerCase() && !sameBrandSimilarPrice.some((x) => x.id === p.id)
    );

    // 3. Different brand but within +/- 20% price band
    const similarPriceOtherBrands = otherPhones.filter(
      (p) => p.brand.toLowerCase() !== phone.brand.toLowerCase() && p.pricePKR >= minPrice && p.pricePKR <= maxPrice
    );

    // 4. Fallback: closest price delta
    const fallbacks = otherPhones
      .filter(
        (p) => 
          !sameBrandSimilarPrice.some((x) => x.id === p.id) &&
          !sameBrand.some((x) => x.id === p.id) &&
          !similarPriceOtherBrands.some((x) => x.id === p.id)
      )
      .sort((a, b) => Math.abs(a.pricePKR - phone.pricePKR) - Math.abs(b.pricePKR - phone.pricePKR));

    const combined = [...sameBrandSimilarPrice, ...similarPriceOtherBrands, ...sameBrand, ...fallbacks];
    return combined.slice(0, 3);
  }, [phone]);

  // Generate dynamic pros & cons based on phone specs
  const getPros = (p: PhoneSpec) => {
    return [
      `Next-gen ${p.specs.processor} delivers ultra-smooth performance and peak energy efficiency`,
      `Flagship ${p.specs.display.split(',')[0]} with ${p.specs.refreshRate} refresh rate and high outdoor visibility`,
      `Advanced optics featuring ${p.specs.mainCamera.split('+')[0].trim()} with exceptional dynamic range`,
      `Long-lasting ${p.specs.battery} battery with rapid ${p.specs.charging.split(',')[0]} support`,
      `Nationwide availability across Pakistan with official brand warranty`,
    ];
  };

  const getCons = (p: PhoneSpec) => {
    return [
      p.pricePKR > 200000 
        ? `Premium flagship pricing reflects high-end positioning` 
        : `No official expandable microSD slot for external storage`,
      `Premium retail price reflects prevailing Pakistani market exchange rates`,
      `Fast charging brick may need to be acquired separately depending on retail box pack`,
    ];
  };

  return (
    <div id="phone-detail-page" className="min-h-screen bg-slate-50 dark:bg-zinc-950 text-slate-900 dark:text-zinc-100 pb-20 transition-colors duration-200">
      
      {/* Clean Breadcrumb Navigation Line */}
      <div className="relative w-full bg-white dark:bg-slate-900 border-b border-slate-200 dark:border-slate-800 shadow-2xs">
        <div className="max-w-5xl mx-auto px-3 sm:px-4 py-2.5">
          <nav aria-label="Breadcrumb" className="flex items-center space-x-1.5 text-xs sm:text-sm font-medium text-slate-500 dark:text-zinc-400 min-w-0">
            <button
              id="breadcrumb-home"
              onClick={() => {
                if (onNavigateToHome) onNavigateToHome();
                else onBack();
              }}
              className="hover:text-orange-600 dark:hover:text-orange-400 transition-colors flex items-center gap-1.5 shrink-0 cursor-pointer font-medium"
            >
              <HomeIcon className="w-3.5 h-3.5" />
              <span>Home</span>
            </button>

            <ChevronRight className="w-3.5 h-3.5 text-slate-300 dark:text-zinc-600 shrink-0" />

            <button
              id="breadcrumb-brand"
              onClick={() => {
                if (onSelectBrand) onSelectBrand(phone.brand);
                else if (onNavigateToHome) onNavigateToHome();
                else onBack();
              }}
              className="hover:text-orange-600 dark:hover:text-orange-400 transition-colors shrink-0 cursor-pointer font-medium"
            >
              {phone.brand}
            </button>

            <ChevronRight className="w-3.5 h-3.5 text-slate-300 dark:text-zinc-600 shrink-0" />

            <span className="text-slate-800 dark:text-slate-200 font-semibold truncate max-w-[200px] sm:max-w-xs md:max-w-md">
              {phone.name}
            </span>
          </nav>
        </div>
      </div>

      {/* Main Flat Layout Container */}
      <div className="w-full max-w-5xl mx-auto px-3 sm:px-4 py-3 space-y-4 bg-transparent">
        
        {/* ========================================================================= */}
        {/* SEQUENCE 1: VISUALIZER, PRICING & VARIANTS */}
        {/* ========================================================================= */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-4 items-start">
          
          {/* Left Column: Visualizer & Colorways (Flat on page background) */}
          <div className="md:col-span-5 space-y-3">
            
            {/* Phone Image Showcase (Directly on page background).
                Swipeable ONLY when the selected color has multiple photos:
                horizontal touch swipes then cycle THAT COLOR's photos.
                A single-photo color does not swipe at all (no arrows, no
                counter) and swiping never changes the color. Vertical
                scrolling still works (touch-pan-y). */}
            <div
              className="relative w-full aspect-square bg-white dark:bg-slate-900 rounded-xl p-4 flex items-center justify-center border border-slate-200 dark:border-slate-800 group overflow-hidden shadow-2xs touch-pan-y select-none"
              onTouchStart={(e) => {
                const t = e.touches[0];
                mainTouchRef.current = { x: t.clientX, y: t.clientY };
                suppressMainClickRef.current = false;
              }}
              onTouchEnd={(e) => {
                const start = mainTouchRef.current;
                mainTouchRef.current = null;
                if (!start || galleryImages.length <= 1) return;
                const t = e.changedTouches[0];
                const dx = t.clientX - start.x;
                const dy = t.clientY - start.y;
                if (Math.abs(dx) > 50 && Math.abs(dx) > Math.abs(dy)) {
                  suppressMainClickRef.current = true;
                  if (suppressClearTimerRef.current !== null) {
                    window.clearTimeout(suppressClearTimerRef.current);
                  }
                  suppressClearTimerRef.current = window.setTimeout(() => {
                    suppressMainClickRef.current = false;
                  }, 350);
                  goToGalleryIndex(galleryIndex + (dx < 0 ? 1 : -1));
                }
              }}
            >
              {imageError ? (
                <DeviceVisual phone={phone} selectedColor={selectedColor} colorHex={activeColorHex} />
              ) : (
                <div className="relative w-full h-full flex items-center justify-center">
                  <img 
                    id="main-product-display-image"
                    key={`${activeImage}-${galleryIndex}-${selectedColor}`}
                    src={activeImage} 
                    alt={`${phone.name} - ${selectedColor}`}
                    draggable={false}
                    className="no-drag max-h-64 sm:max-h-72 w-auto object-contain drop-shadow-md dark:drop-shadow-[0_10px_25px_rgba(0,0,0,0.6)] group-hover:scale-105 transition-all duration-300 animate-in fade-in zoom-in-95 cursor-zoom-in"
                    referrerPolicy="no-referrer"
                    onClick={() => {
                      if (suppressMainClickRef.current) {
                        suppressMainClickRef.current = false;
                        return;
                      }
                      setLightboxOpen(true);
                    }}
                    onError={() => setImageError(true)}
                  />
                  {/* Swipe arrows + photo counter (multi-photo phones only).
                  Arrows sit at the far edges so they never cover the phone. */}
              {!imageError && galleryImages.length > 1 && (
                <>
                  <button
                    type="button"
                    onClick={(e) => { e.stopPropagation(); if (suppressMainClickRef.current) { suppressMainClickRef.current = false; return; } goToGalleryIndex(galleryIndex - 1); }}
                    aria-label="Previous photo"
                    className="absolute left-2 top-1/2 -translate-y-1/2 z-10 p-1.5 rounded-full bg-white/90 dark:bg-slate-800/90 text-slate-700 dark:text-zinc-200 border border-slate-200 dark:border-slate-700 shadow hover:text-orange-600 dark:hover:text-orange-400 cursor-pointer"
                  >
                    <ChevronLeft className="w-4 h-4" />
                  </button>
                  <button
                    type="button"
                    onClick={(e) => { e.stopPropagation(); if (suppressMainClickRef.current) { suppressMainClickRef.current = false; return; } goToGalleryIndex(galleryIndex + 1); }}
                    aria-label="Next photo"
                    className="absolute right-2 top-1/2 -translate-y-1/2 z-10 p-1.5 rounded-full bg-white/90 dark:bg-slate-800/90 text-slate-700 dark:text-zinc-200 border border-slate-200 dark:border-slate-700 shadow hover:text-orange-600 dark:hover:text-orange-400 cursor-pointer"
                  >
                    <ChevronRight className="w-4 h-4" />
                  </button>
                  <span className="absolute bottom-2 left-1/2 -translate-x-1/2 px-2 py-0.5 rounded-md bg-slate-900/60 text-white text-[11px] font-semibold">
                    {galleryIndex + 1} / {galleryImages.length}
                  </span>
                </>
              )}

            </div>
              )}

              {/* Brand Badge */}
              <span className="absolute top-3 left-3 px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider rounded-md bg-white/95 dark:bg-slate-800 text-slate-800 dark:text-zinc-200 border border-slate-200 dark:border-slate-700 shadow-2xs">
                {phone.brand}
              </span>

              {/* Enlarge photo button */}
              {!imageError && (
                <button
                  type="button"
                  onClick={() => {
                    if (suppressMainClickRef.current) {
                      suppressMainClickRef.current = false;
                      return;
                    }
                    setLightboxOpen(true);
                  }}
                  aria-label="Enlarge photo"
                  title="Enlarge photo"
                  className="absolute top-3 right-3 p-1.5 rounded-md bg-white/95 dark:bg-slate-800 text-slate-700 dark:text-zinc-200 border border-slate-200 dark:border-slate-700 shadow-2xs hover:text-orange-600 dark:hover:text-orange-400 cursor-pointer"
                >
                  <Expand className="w-4 h-4" />
                </button>
              )}

            </div>

            {/* Official Colorways Selection */}
            <div className="space-y-2">
              <div className="flex items-center justify-between text-xs">
                <span className="font-semibold text-slate-600 dark:text-zinc-400">
                  Official Colorways ({phone.colors.length}):
                </span>
                <span className="text-orange-700 dark:text-orange-400 font-bold bg-orange-50 dark:bg-orange-950/60 px-2 py-0.5 rounded border border-orange-200 dark:border-orange-800/50 text-[11px]">
                  {selectedColor}
                </span>
              </div>

              {/* Single horizontal scroll-snap row — NEVER a wrapping grid.
                  1–3 colors share the row, all visible, no scroll. 4+ colors
                  = fixed boxes, 3 visible + next peeking, swipe/scroll to the
                  rest. Soft mask fades at the ends mark that more colors exist.
                  snap-proximity, NOT mandatory: mandatory snap fights the
                  finger on mobile and makes the row stick/jolt mid-swipe. */}
              <div
                ref={colorRowRef}
                tabIndex={0}
                role="region"
                aria-label={`Phone colors — ${phone.colors.length} colors, swipe left or right to see more`}
                onScroll={updateColorRowFades}
                onKeyDown={handleColorRowKeyDown}
                onPointerDown={onColorRowPointerDown}
                onPointerMove={onColorRowPointerMove}
                onPointerUp={endColorRowDrag}
                onPointerLeave={endColorRowDrag}
                onPointerCancel={endColorRowDrag}
                onDragStart={(e) => e.preventDefault()}
                style={{
                  maskImage: colorRowFades.left || colorRowFades.right
                    ? `linear-gradient(to right, ${colorRowFades.left ? 'transparent' : 'black'} 0, black 28px, black calc(100% - 28px), ${colorRowFades.right ? 'transparent' : 'black'} 100%)`
                    : undefined,
                  WebkitMaskImage: colorRowFades.left || colorRowFades.right
                    ? `linear-gradient(to right, ${colorRowFades.left ? 'transparent' : 'black'} 0, black 28px, black calc(100% - 28px), ${colorRowFades.right ? 'transparent' : 'black'} 100%)`
                    : undefined,
                }}
                className="flex flex-nowrap gap-2 w-full overflow-x-auto no-scrollbar snap-x snap-proximity overscroll-x-contain select-none py-1 focus:outline-none focus-visible:ring-2 focus-visible:ring-orange-500/60 rounded-lg"
              >
                {phone.colors.map((colorName) => {
                  const isSelected = selectedColor === colorName;
                  const hexCode = phone.colorHexes?.[colorName] || '#475569';
                  const colorImg = phone.colorImages?.[colorName] || phone.image;
                  const imgFailed = !!thumbErrors[colorImg];

                  return (
                    <button
                      key={colorName}
                      id={`colorway-btn-${colorName.toLowerCase().replace(/\s+/g, '-')}`}
                      onClick={() => {
                        if (suppressColorClickRef.current) return;
                        handleColorSelect(colorName);
                      }}
                      className={`${phone.colors.length <= 3 ? 'flex-1 min-w-0 max-w-[180px]' : 'w-[104px] sm:w-[112px] shrink-0'} snap-start rounded-lg border overflow-hidden transition-all cursor-pointer ${
                        isSelected
                          ? 'bg-orange-50 dark:bg-orange-950/60 border-orange-500 ring-2 ring-orange-500/40 shadow-2xs'
                          : 'bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-800 hover:border-orange-400 dark:hover:border-orange-500'
                      }`}
                      title={`Select ${colorName}`}
                      aria-pressed={isSelected}
                    >
                      <span className="block w-full h-16 sm:h-20 bg-white dark:bg-slate-900 flex items-center justify-center p-1.5">
                        {imgFailed ? (
                          <span className="w-full h-full rounded-md block" style={{ backgroundColor: hexCode }} aria-hidden="true" />
                        ) : (
                          <img
                            src={colorImg}
                            alt={`${phone.name} in ${colorName}`}
                            className="max-h-full w-auto object-contain"
                            loading="lazy"
                            draggable={false}
                            onError={() => setThumbErrors((prev) => ({ ...prev, [colorImg]: true }))}
                          />
                        )}
                      </span>
                      <span className={`block px-1.5 py-1.5 text-[11px] leading-tight font-semibold text-center break-words ${
                        isSelected ? 'text-orange-900 dark:text-orange-300' : 'text-slate-700 dark:text-zinc-300'
                      }`}>
                        {colorName}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>

          </div>

          {/* Right Column: Title & Pricing */}
          <div className="md:col-span-7 space-y-3">
            
            {/* Standalone Price Card */}
            <div className="bg-white dark:bg-slate-900 rounded-xl border border-slate-200 dark:border-slate-800 p-4 space-y-4 shadow-2xs">
              <div>
                <div className="flex flex-wrap items-center gap-2 text-xs text-slate-500 dark:text-zinc-400 mb-1.5">
                  <span className="px-2 py-0.5 rounded-md bg-orange-50 dark:bg-orange-950/60 text-orange-800 dark:text-orange-300 font-bold border border-orange-200 dark:border-orange-800/60 text-[10px]">
                    {phone.brand} Official
                  </span>

                  {/* Rating indicator (hidden until real reviews exist) */}
                  {totalReviewsCount > 0 && (
                    <>
                      <div className="flex items-center gap-1 font-bold text-[11px]">
                        <Star className={`w-3.5 h-3.5 ${currentRating > 0 ? 'fill-amber-400 text-amber-400' : 'text-slate-300 dark:text-zinc-600'}`} />
                        <span className={currentRating > 0 ? 'text-amber-600 dark:text-amber-400' : 'text-slate-700 dark:text-zinc-300'}>
                          {currentRating.toFixed(1)}
                        </span>
                        <span className="text-slate-400 dark:text-zinc-500 font-normal">
                          ({totalReviewsCount})
                        </span>
                      </div>

                      <span>•</span>
                    </>
                  )}
                  <span>Released: {phone.releaseDate}</span>
                </div>

                <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-white tracking-tight font-['Outfit']">
                  {phone.name}
                </h1>
                <p className="text-xs text-slate-500 dark:text-zinc-400 mt-0.5">
                  1-Year Local Brand Warranty
                </p>
              </div>

              {/* Price Display */}
              <div className="p-3.5 rounded-lg bg-slate-50 dark:bg-slate-800/60 border border-slate-200/80 dark:border-slate-700/80 space-y-3">
                <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-1">
                  <div>
                    <span className="text-[11px] font-semibold text-slate-500 dark:text-zinc-400 block">
                      Estimated Market Price (PKR):
                    </span>
                    <div className="flex items-baseline gap-2 flex-wrap">
                      <span className="text-2xl sm:text-3xl font-extrabold text-orange-700 dark:text-orange-400 tracking-tight font-['Outfit']">
                        {formatPKR(activePricePKR)}
                      </span>
                      {activeOfficialPricePKR && (
                        <span className="text-xs text-slate-400 dark:text-zinc-500 line-through">
                          Market Avg: {formatPKR(activeOfficialPricePKR)}
                        </span>
                      )}
                    </div>
                  </div>
                </div>

                {/* Variant Selector */}
                {phone.variants && phone.variants.length > 0 && (
                  <div className="pt-2.5 border-t border-slate-200/80 dark:border-slate-700/80 flex flex-wrap items-center gap-1.5">
                    <span className="text-xs font-semibold text-slate-500 dark:text-zinc-400 mr-1">
                      Variant:
                    </span>
                    <div className="flex flex-wrap items-center gap-1.5">
                      {phone.variants.map((variant) => {
                        const isSelected = variant.id === (currentVariant?.id || phone.variants![0].id);
                        return (
                          <button
                            key={variant.id}
                            id={`variant-pill-${variant.id}`}
                            onClick={() => setSelectedVariantId(variant.id)}
                            className={`text-xs px-2.5 py-1 rounded-md border font-medium transition-all cursor-pointer ${
                              isSelected
                                ? 'bg-orange-600 text-white border-orange-600 shadow-2xs font-semibold'
                                : 'bg-white dark:bg-slate-900 text-slate-700 dark:text-zinc-300 border-slate-200 dark:border-slate-700 hover:border-orange-500 hover:bg-orange-50/40 dark:hover:bg-slate-800'
                            }`}
                            title={`Select ${variant.name} variant`}
                          >
                            {variant.name}
                          </button>
                        );
                      })}
                    </div>
                  </div>
                )}

                {/* Retail Range */}
                <div className="flex items-center justify-between text-xs text-slate-600 dark:text-zinc-400 pt-2 border-t border-slate-200/80 dark:border-slate-700/80">
                  <span className="flex items-center gap-1 font-medium">
                    <Store className="w-3.5 h-3.5 text-slate-400 dark:text-zinc-500 flex-shrink-0" />
                    <span>Retail Market Range:</span>
                  </span>
                  <span className="font-semibold text-slate-800 dark:text-zinc-200">
                    {formatPKR(activeMarketPriceRange.min)} – {formatPKR(activeMarketPriceRange.max)}
                  </span>
                </div>
              </div>

              {/* Quick Specs Highlight Bar */}
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                <div className="p-2 bg-slate-50 dark:bg-slate-800/60 rounded-lg border border-slate-200/70 dark:border-slate-700/70 flex items-center gap-2">
                  <Cpu className="w-4 h-4 text-orange-600 dark:text-orange-400 flex-shrink-0" />
                  <div className="truncate">
                    <span className="text-[9px] text-slate-400 dark:text-zinc-500 block uppercase">Processor</span>
                    <span className="text-xs font-bold text-slate-800 dark:text-zinc-200 truncate block">{phone.specs.processor.split('(')[0]}</span>
                  </div>
                </div>

                <div className="p-2 bg-slate-50 dark:bg-slate-800/60 rounded-lg border border-slate-200/70 dark:border-slate-700/70 flex items-center gap-2">
                  <Camera className="w-4 h-4 text-orange-600 dark:text-orange-400 flex-shrink-0" />
                  <div className="truncate">
                    <span className="text-[9px] text-slate-400 dark:text-zinc-500 block uppercase">Camera</span>
                    <span className="text-xs font-bold text-slate-800 dark:text-zinc-200 truncate block">{phone.specs.mainCamera.split('+')[0]}</span>
                  </div>
                </div>

                <div className="p-2 bg-slate-50 dark:bg-slate-800/60 rounded-lg border border-slate-200/70 dark:border-slate-700/70 flex items-center gap-2">
                  <Battery className="w-4 h-4 text-orange-600 dark:text-orange-400 flex-shrink-0" />
                  <div className="truncate">
                    <span className="text-[9px] text-slate-400 dark:text-zinc-500 block uppercase">Battery</span>
                    <span className="text-xs font-bold text-slate-800 dark:text-zinc-200 truncate block">{phone.specs.battery}</span>
                  </div>
                </div>

                <div className="p-2 bg-slate-50 dark:bg-slate-800/60 rounded-lg border border-slate-200/70 dark:border-slate-700/70 flex items-center gap-2">
                  <Zap className="w-4 h-4 text-amber-600 dark:text-amber-400 flex-shrink-0" />
                  <div className="truncate">
                    <span className="text-[9px] text-slate-400 dark:text-zinc-500 block uppercase">Display</span>
                    <span className="text-xs font-bold text-slate-800 dark:text-zinc-200 truncate block">{phone.specs.refreshRate}</span>
                  </div>
                </div>
              </div>

              {/* Action Buttons Bar: Compare */}
              <div className="flex flex-wrap items-center gap-2 pt-2 border-t border-slate-200/80 dark:border-slate-700/80">
                <button
                  id="detail-compare-btn"
                  onClick={() => onToggleCompare(phone)}
                  className={`flex-1 min-w-[130px] py-2.5 px-3 rounded-xl font-bold text-xs transition-all flex items-center justify-center gap-2 border cursor-pointer ${
                    isCompared
                      ? 'bg-orange-50 dark:bg-orange-950/60 text-orange-800 dark:text-orange-300 border-orange-400 dark:border-orange-700'
                      : 'bg-white dark:bg-slate-800 hover:bg-slate-50 dark:hover:bg-slate-700/60 border-slate-200 dark:border-slate-700 text-slate-800 dark:text-zinc-200'
                  }`}
                >
                  <Scale className="w-3.5 h-3.5 text-orange-600 dark:text-orange-400" />
                  <span>{isCompared ? 'In Compare' : 'Add to Compare'}</span>
                </button>

              </div>

            </div>

          </div>

        </div>

        {/* ========================================================================= */}
        {/* SEQUENCE 2: FULL TECHNICAL SPECIFICATIONS (FLAT INDIVIDUAL TABLES)        */}
        {/* ========================================================================= */}
        <div className="pt-2 space-y-4">
          <div>
            <div className="flex items-center gap-2 mb-1">
              <Layers className="w-5 h-5 text-orange-600 dark:text-orange-400" />
              <h2 className="text-xl sm:text-2xl font-extrabold text-slate-900 dark:text-white font-['Outfit'] tracking-tight">
                Full Technical Specifications
              </h2>
            </div>
            <p className="text-xs text-slate-500 dark:text-zinc-400">
              Verified hardware and software specifications for the official {phone.name} Pakistani market edition.
            </p>
          </div>

          <div className="space-y-4">
            
            {/* Table 1: Build & Design */}
            <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl overflow-hidden shadow-2xs">
              <div className="bg-slate-50 dark:bg-slate-800/60 px-4 py-2.5 border-b border-slate-200 dark:border-slate-800 flex items-center justify-between">
                <span className="font-bold text-slate-900 dark:text-white text-sm flex items-center gap-2">
                  <Smartphone className="w-4 h-4 text-orange-600 dark:text-orange-400" />
                  <span>Build & Design</span>
                </span>
                <span className="text-[11px] text-slate-500 dark:text-zinc-400 font-medium">Hardware Casing</span>
              </div>
              <div className="px-4 divide-y divide-slate-100 dark:divide-slate-800">
                <div className="flex flex-row items-baseline justify-between py-2.5 border-b border-gray-100 dark:border-white/5 gap-3 hover:bg-gray-50/50 dark:hover:bg-white/5 transition-colors">
                  <div className="w-[36%] shrink-0 text-[11px] font-semibold text-gray-500 dark:text-zinc-400 uppercase tracking-tight leading-snug break-words">Dimensions & Weight</div>
                  <div className="w-[64%] text-xs sm:text-sm font-semibold text-gray-900 dark:text-zinc-100 leading-snug break-words text-left">
                    {phone.specs.dimensions || '163.0 x 76.0 x 8.2 mm, ~195 grams'}
                  </div>
                </div>
                <div className="flex flex-row items-baseline justify-between py-2.5 border-b border-gray-100 dark:border-white/5 gap-3 hover:bg-gray-50/50 dark:hover:bg-white/5 transition-colors">
                  <div className="w-[36%] shrink-0 text-[11px] font-semibold text-gray-500 dark:text-zinc-400 uppercase tracking-tight leading-snug break-words">Build Materials</div>
                  <div className="w-[64%] text-xs sm:text-sm font-semibold text-gray-900 dark:text-zinc-100 leading-snug break-words text-left">
                    {phone.specs.buildMaterials || (phone.brand === 'Apple' ? 'Glass front, Ceramic Shield, Aerospace-grade titanium or aluminum frame' : phone.tags.includes('flagship') ? 'Gorilla Glass front and back, aluminum frame' : 'Glass front, durable polycarbonate body and frame')}
                  </div>
                </div>
                <div className="flex flex-row items-baseline justify-between py-2.5 border-b border-gray-100 dark:border-white/5 gap-3 hover:bg-gray-50/50 dark:hover:bg-white/5 transition-colors">
                  <div className="w-[36%] shrink-0 text-[11px] font-semibold text-gray-500 dark:text-zinc-400 uppercase tracking-tight leading-snug break-words">SIM Slot Configuration</div>
                  <div className="w-[64%] text-xs sm:text-sm font-semibold text-gray-900 dark:text-zinc-100 leading-snug break-words text-left">
                    {phone.specs.simSlot || (phone.brand === 'Apple' ? 'Nano-SIM and eSIM supported across all Pakistan networks' : 'Dual SIM (Nano-SIM, dual stand-by) + dedicated/hybrid microSD card slot')}
                  </div>
                </div>
                <div className="flex flex-row items-baseline justify-between py-2.5 border-b border-gray-100 dark:border-white/5 gap-3 hover:bg-gray-50/50 dark:hover:bg-white/5 transition-colors">
                  <div className="w-[36%] shrink-0 text-[11px] font-semibold text-gray-500 dark:text-zinc-400 uppercase tracking-tight leading-snug break-words">Water & Dust Resistance</div>
                  <div className="w-[64%] text-xs sm:text-sm font-semibold text-gray-900 dark:text-zinc-100 leading-snug break-words text-left">
                    {phone.specs.waterResistance || (phone.tags.includes('flagship') ? 'IP68 dust/water resistant (up to 1.5m for 30 mins)' : 'IP54 dust and splash resistant')}
                  </div>
                </div>
                <div className="flex flex-row items-baseline justify-between py-2.5 border-b border-gray-100 dark:border-white/5 gap-3 hover:bg-gray-50/50 dark:hover:bg-white/5 transition-colors">
                  <div className="w-[36%] shrink-0 text-[11px] font-semibold text-gray-500 dark:text-zinc-400 uppercase tracking-tight leading-snug break-words">Official Colorways</div>
                  <div className="w-[64%] text-xs sm:text-sm font-semibold text-gray-900 dark:text-zinc-100 leading-snug break-words text-left">{phone.colors.join(', ')}</div>
                </div>
              </div>
            </div>

            {/* Table 2: Display & Screen */}
            <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl overflow-hidden shadow-2xs">
              <div className="bg-slate-50 dark:bg-slate-800/60 px-4 py-2.5 border-b border-slate-200 dark:border-slate-800 flex items-center justify-between">
                <span className="font-bold text-slate-900 dark:text-white text-sm flex items-center gap-2">
                  <Zap className="w-4 h-4 text-amber-600 dark:text-amber-400" />
                  <span>Display & Screen</span>
                </span>
                <span className="text-[11px] text-slate-500 dark:text-zinc-400 font-medium">Panel Technology</span>
              </div>
              <div className="px-4 divide-y divide-slate-100 dark:divide-slate-800">
                <div className="flex flex-row items-baseline justify-between py-2.5 border-b border-gray-100 dark:border-white/5 gap-3 hover:bg-gray-50/50 dark:hover:bg-white/5 transition-colors">
                  <div className="w-[36%] shrink-0 text-[11px] font-semibold text-gray-500 dark:text-zinc-400 uppercase tracking-tight leading-snug break-words">Display Technology</div>
                  <div className="w-[64%] text-xs sm:text-sm font-semibold text-gray-900 dark:text-zinc-100 leading-snug break-words text-left">{phone.specs.display}</div>
                </div>
                <div className="flex flex-row items-baseline justify-between py-2.5 border-b border-gray-100 dark:border-white/5 gap-3 hover:bg-gray-50/50 dark:hover:bg-white/5 transition-colors">
                  <div className="w-[36%] shrink-0 text-[11px] font-semibold text-gray-500 dark:text-zinc-400 uppercase tracking-tight leading-snug break-words">Refresh Rate</div>
                  <div className="w-[64%] text-xs sm:text-sm font-semibold text-gray-900 dark:text-zinc-100 leading-snug break-words text-left">{phone.specs.refreshRate}</div>
                </div>
                <div className="flex flex-row items-baseline justify-between py-2.5 border-b border-gray-100 dark:border-white/5 gap-3 hover:bg-gray-50/50 dark:hover:bg-white/5 transition-colors">
                  <div className="w-[36%] shrink-0 text-[11px] font-semibold text-gray-500 dark:text-zinc-400 uppercase tracking-tight leading-snug break-words">Resolution & Density</div>
                  <div className="w-[64%] text-xs sm:text-sm font-semibold text-gray-900 dark:text-zinc-100 leading-snug break-words text-left">
                    {phone.specs.resolution || 'FHD+ (1080 x 2400 pixels)'}
                  </div>
                </div>
                <div className="flex flex-row items-baseline justify-between py-2.5 border-b border-gray-100 dark:border-white/5 gap-3 hover:bg-gray-50/50 dark:hover:bg-white/5 transition-colors">
                  <div className="w-[36%] shrink-0 text-[11px] font-semibold text-gray-500 dark:text-zinc-400 uppercase tracking-tight leading-snug break-words">Peak Brightness</div>
                  <div className="w-[64%] text-xs sm:text-sm font-semibold text-gray-900 dark:text-zinc-100 leading-snug break-words text-left">
                    {phone.specs.peakBrightness || (phone.tags.includes('flagship') ? 'Up to 2600 nits' : phone.tags.includes('budget') ? 'Up to 600 nits' : 'Up to 1200 nits')}
                  </div>
                </div>
                <div className="flex flex-row items-baseline justify-between py-2.5 border-b border-gray-100 dark:border-white/5 gap-3 hover:bg-gray-50/50 dark:hover:bg-white/5 transition-colors">
                  <div className="w-[36%] shrink-0 text-[11px] font-semibold text-gray-500 dark:text-zinc-400 uppercase tracking-tight leading-snug break-words">HDR Standards</div>
                  <div className="w-[64%] text-xs sm:text-sm font-semibold text-gray-900 dark:text-zinc-100 leading-snug break-words text-left">
                    {phone.specs.hdrSupport || (phone.tags.includes('flagship') ? 'HDR10+, Wide color gamut' : 'Standard color gamut, Eye Care certified')}
                  </div>
                </div>
              </div>
            </div>

            {/* Table 3: Performance, Chipset & OS */}
            <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl overflow-hidden shadow-2xs">
              <div className="bg-slate-50 dark:bg-slate-800/60 px-4 py-2.5 border-b border-slate-200 dark:border-slate-800 flex items-center justify-between">
                <span className="font-bold text-slate-900 dark:text-white text-sm flex items-center gap-2">
                  <Cpu className="w-4 h-4 text-orange-600 dark:text-orange-400" />
                  <span>Performance & Chipset</span>
                </span>
                <span className="text-[11px] text-slate-500 dark:text-zinc-400 font-medium">Processing Power</span>
              </div>
              <div className="px-4 divide-y divide-slate-100 dark:divide-slate-800">
                <div className="flex flex-row items-baseline justify-between py-2.5 border-b border-gray-100 dark:border-white/5 gap-3 hover:bg-gray-50/50 dark:hover:bg-white/5 transition-colors">
                  <div className="w-[36%] shrink-0 text-[11px] font-semibold text-gray-500 dark:text-zinc-400 uppercase tracking-tight leading-snug break-words">System Chipset</div>
                  <div className="w-[64%] text-xs sm:text-sm font-semibold text-gray-900 dark:text-zinc-100 leading-snug break-words text-left">{phone.specs.processor}</div>
                </div>
                <div className="flex flex-row items-baseline justify-between py-2.5 border-b border-gray-100 dark:border-white/5 gap-3 hover:bg-gray-50/50 dark:hover:bg-white/5 transition-colors">
                  <div className="w-[36%] shrink-0 text-[11px] font-semibold text-gray-500 dark:text-zinc-400 uppercase tracking-tight leading-snug break-words">RAM Capacity & Type</div>
                  <div className="w-[64%] text-xs sm:text-sm font-semibold text-gray-900 dark:text-zinc-100 leading-snug break-words text-left">{displayRamSpec}</div>
                </div>
                <div className="flex flex-row items-baseline justify-between py-2.5 border-b border-gray-100 dark:border-white/5 gap-3 hover:bg-gray-50/50 dark:hover:bg-white/5 transition-colors">
                  <div className="w-[36%] shrink-0 text-[11px] font-semibold text-gray-500 dark:text-zinc-400 uppercase tracking-tight leading-snug break-words">Internal Storage</div>
                  <div className="w-[64%] text-xs sm:text-sm font-semibold text-gray-900 dark:text-zinc-100 leading-snug break-words text-left">{displayStorageSpec}</div>
                </div>
                <div className="flex flex-row items-baseline justify-between py-2.5 border-b border-gray-100 dark:border-white/5 gap-3 hover:bg-gray-50/50 dark:hover:bg-white/5 transition-colors">
                  <div className="w-[36%] shrink-0 text-[11px] font-semibold text-gray-500 dark:text-zinc-400 uppercase tracking-tight leading-snug break-words">Operating System</div>
                  <div className="w-[64%] text-xs sm:text-sm font-semibold text-gray-900 dark:text-zinc-100 leading-snug break-words text-left">{phone.specs.os}</div>
                </div>
                <div className="flex flex-row items-baseline justify-between py-2.5 border-b border-gray-100 dark:border-white/5 gap-3 hover:bg-gray-50/50 dark:hover:bg-white/5 transition-colors">
                  <div className="w-[36%] shrink-0 text-[11px] font-semibold text-gray-500 dark:text-zinc-400 uppercase tracking-tight leading-snug break-words">AI Acceleration</div>
                  <div className="w-[64%] text-xs sm:text-sm font-semibold text-gray-900 dark:text-zinc-100 leading-snug break-words text-left">
                    {phone.id === 'samsung-galaxy-s24-ultra' || phone.id === 'samsung-galaxy-s26-ultra' || phone.id === 'samsung-galaxy-z-fold-6'
                      ? 'Galaxy AI Suite (Circle to Search with Google, Live Translate, Note Assist, Generative Photo Edit)'
                      : phone.brand === 'Apple'
                      ? 'Apple Neural Engine (Apple Intelligence machine learning)'
                      : phone.specs.processor.includes('8200') || phone.specs.processor.includes('Dimensity')
                      ? 'MediaTek APU AI Engine with scene recognition & noise reduction'
                      : phone.tags.includes('flagship')
                      ? 'Dedicated Neural Processing Unit (NPU) for on-device AI algorithms'
                      : 'On-chip AI enhancements for scene optimization and portrait processing'}
                  </div>
                </div>
              </div>
            </div>

            {/* Table 4: Main Rear Camera System */}
            <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl overflow-hidden shadow-2xs">
              <div className="bg-slate-50 dark:bg-slate-800/60 px-4 py-2.5 border-b border-slate-200 dark:border-slate-800 flex items-center justify-between">
                <span className="font-bold text-slate-900 dark:text-white text-sm flex items-center gap-2">
                  <Camera className="w-4 h-4 text-orange-600 dark:text-orange-400" />
                  <span>Main Rear Camera System</span>
                </span>
                <span className="text-[11px] text-slate-500 dark:text-zinc-400 font-medium">Optics & Photography</span>
              </div>
              <div className="px-4 divide-y divide-slate-100 dark:divide-slate-800">
                <div className="flex flex-row items-baseline justify-between py-2.5 border-b border-gray-100 dark:border-white/5 gap-3 hover:bg-gray-50/50 dark:hover:bg-white/5 transition-colors">
                  <div className="w-[36%] shrink-0 text-[11px] font-semibold text-gray-500 dark:text-zinc-400 uppercase tracking-tight leading-snug break-words">Sensor Configuration</div>
                  <div className="w-[64%] text-xs sm:text-sm font-semibold text-gray-900 dark:text-zinc-100 leading-snug break-words text-left">{phone.specs.mainCamera}</div>
                </div>
                <div className="flex flex-row items-baseline justify-between py-2.5 border-b border-gray-100 dark:border-white/5 gap-3 hover:bg-gray-50/50 dark:hover:bg-white/5 transition-colors">
                  <div className="w-[36%] shrink-0 text-[11px] font-semibold text-gray-500 dark:text-zinc-400 uppercase tracking-tight leading-snug break-words">Image Stabilization</div>
                  <div className="w-[64%] text-xs sm:text-sm font-semibold text-gray-900 dark:text-zinc-100 leading-snug break-words text-left">
                    {phone.specs.stabilization || (phone.specs.mainCamera.includes('OIS') ? 'Hardware Optical Image Stabilization (OIS) + EIS video stabilization' : 'Electronic Image Stabilization (EIS)')}
                  </div>
                </div>
                <div className="flex flex-row items-baseline justify-between py-2.5 border-b border-gray-100 dark:border-white/5 gap-3 hover:bg-gray-50/50 dark:hover:bg-white/5 transition-colors">
                  <div className="w-[36%] shrink-0 text-[11px] font-semibold text-gray-500 dark:text-zinc-400 uppercase tracking-tight leading-snug break-words">Video Recording</div>
                  <div className="w-[64%] text-xs sm:text-sm font-semibold text-gray-900 dark:text-zinc-100 leading-snug break-words text-left">
                    {phone.specs.videoRecording || (phone.tags.includes('flagship') ? '4K @ 30/60fps, 1080p @ 30/60fps' : '1080p @ 30fps')}
                  </div>
                </div>
                <div className="flex flex-row items-baseline justify-between py-2.5 border-b border-gray-100 dark:border-white/5 gap-3 hover:bg-gray-50/50 dark:hover:bg-white/5 transition-colors">
                  <div className="w-[36%] shrink-0 text-[11px] font-semibold text-gray-500 dark:text-zinc-400 uppercase tracking-tight leading-snug break-words">Optics Features</div>
                  <div className="w-[64%] text-xs sm:text-sm font-semibold text-gray-900 dark:text-zinc-100 leading-snug break-words text-left">
                    {phone.specs.opticsFeatures || (phone.tags.includes('flagship') ? 'Multi-directional PDAF, Super Night Mode, Pro Mode, HDR, Super Steady Video' : 'PDAF, Night Mode, Portrait Bokeh, HDR, LED Flash')}
                  </div>
                </div>
              </div>
            </div>

            {/* Table 5: Front Selfie Camera */}
            <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl overflow-hidden shadow-2xs">
              <div className="bg-slate-50 dark:bg-slate-800/60 px-4 py-2.5 border-b border-slate-200 dark:border-slate-800 flex items-center justify-between">
                <span className="font-bold text-slate-900 dark:text-white text-sm flex items-center gap-2">
                  <Camera className="w-4 h-4 text-orange-600 dark:text-orange-400" />
                  <span>Front Selfie Camera</span>
                </span>
                <span className="text-[11px] text-slate-500 dark:text-zinc-400 font-medium">Front Sensor</span>
              </div>
              <div className="px-4 divide-y divide-slate-100 dark:divide-slate-800">
                <div className="flex flex-row items-baseline justify-between py-2.5 border-b border-gray-100 dark:border-white/5 gap-3 hover:bg-gray-50/50 dark:hover:bg-white/5 transition-colors">
                  <div className="w-[36%] shrink-0 text-[11px] font-semibold text-gray-500 dark:text-zinc-400 uppercase tracking-tight leading-snug break-words">Resolution & Sensor</div>
                  <div className="w-[64%] text-xs sm:text-sm font-semibold text-gray-900 dark:text-zinc-100 leading-snug break-words text-left">{phone.specs.selfieCamera}</div>
                </div>
                <div className="flex flex-row items-baseline justify-between py-2.5 border-b border-gray-100 dark:border-white/5 gap-3 hover:bg-gray-50/50 dark:hover:bg-white/5 transition-colors">
                  <div className="w-[36%] shrink-0 text-[11px] font-semibold text-gray-500 dark:text-zinc-400 uppercase tracking-tight leading-snug break-words">Front Video Capabilities</div>
                  <div className="w-[64%] text-xs sm:text-sm font-semibold text-gray-900 dark:text-zinc-100 leading-snug break-words text-left">
                    {phone.specs.frontVideoRecording || (phone.tags.includes('flagship') ? '4K @ 30fps, 1080p @ 30/60fps' : '1080p @ 30fps')}
                  </div>
                </div>
              </div>
            </div>

            {/* Table 6: Battery & Power Delivery */}
            <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl overflow-hidden shadow-2xs">
              <div className="bg-slate-50 dark:bg-slate-800/60 px-4 py-2.5 border-b border-slate-200 dark:border-slate-800 flex items-center justify-between">
                <span className="font-bold text-slate-900 dark:text-white text-sm flex items-center gap-2">
                  <Battery className="w-4 h-4 text-orange-600 dark:text-orange-400" />
                  <span>Battery & Power Delivery</span>
                </span>
                <span className="text-[11px] text-slate-500 dark:text-zinc-400 font-medium">Power & Longevity</span>
              </div>
              <div className="px-4 divide-y divide-slate-100 dark:divide-slate-800">
                <div className="flex flex-row items-baseline justify-between py-2.5 border-b border-gray-100 dark:border-white/5 gap-3 hover:bg-gray-50/50 dark:hover:bg-white/5 transition-colors">
                  <div className="w-[36%] shrink-0 text-[11px] font-semibold text-gray-500 dark:text-zinc-400 uppercase tracking-tight leading-snug break-words">Battery Capacity</div>
                  <div className="w-[64%] text-xs sm:text-sm font-semibold text-gray-900 dark:text-zinc-100 leading-snug break-words text-left">{phone.specs.battery}</div>
                </div>
                <div className="flex flex-row items-baseline justify-between py-2.5 border-b border-gray-100 dark:border-white/5 gap-3 hover:bg-gray-50/50 dark:hover:bg-white/5 transition-colors">
                  <div className="w-[36%] shrink-0 text-[11px] font-semibold text-gray-500 dark:text-zinc-400 uppercase tracking-tight leading-snug break-words">Wired Charging</div>
                  <div className="w-[64%] text-xs sm:text-sm font-semibold text-gray-900 dark:text-zinc-100 leading-snug break-words text-left">{phone.specs.charging}</div>
                </div>
                <div className="flex flex-row items-baseline justify-between py-2.5 border-b border-gray-100 dark:border-white/5 gap-3 hover:bg-gray-50/50 dark:hover:bg-white/5 transition-colors">
                  <div className="w-[36%] shrink-0 text-[11px] font-semibold text-gray-500 dark:text-zinc-400 uppercase tracking-tight leading-snug break-words">Wireless & Reverse Power</div>
                  <div className="w-[64%] text-xs sm:text-sm font-semibold text-gray-900 dark:text-zinc-100 leading-snug break-words text-left">
                    {phone.specs.wirelessCharging || (phone.specs.charging.toLowerCase().includes('wireless') ? phone.specs.charging : 'Wired Fast Charging Protocol via USB Type-C')}
                  </div>
                </div>
              </div>
            </div>

            {/* Table 7: Connectivity & Extras */}
            <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl overflow-hidden shadow-2xs">
              <div className="bg-slate-50 dark:bg-slate-800/60 px-4 py-2.5 border-b border-slate-200 dark:border-slate-800 flex items-center justify-between">
                <span className="font-bold text-slate-900 dark:text-white text-sm flex items-center gap-2">
                  <Wifi className="w-4 h-4 text-orange-600 dark:text-orange-400" />
                  <span>Connectivity & Extras</span>
                </span>
                <span className="text-[11px] text-slate-500 dark:text-zinc-400 font-medium">Pakistan Carriers</span>
              </div>
              <div className="px-4 divide-y divide-slate-100 dark:divide-slate-800">
                <div className="flex flex-row items-baseline justify-between py-2.5 border-b border-gray-100 dark:border-white/5 gap-3 hover:bg-gray-50/50 dark:hover:bg-white/5 transition-colors">
                  <div className="w-[36%] shrink-0 text-[11px] font-semibold text-gray-500 dark:text-zinc-400 uppercase tracking-tight leading-snug break-words">Cellular Networks</div>
                  <div className="w-[64%] text-xs sm:text-sm font-semibold text-gray-900 dark:text-zinc-100 leading-snug break-words text-left">{phone.specs.network} (Jazz, Zong, Telenor, Ufone 4G/5G)</div>
                </div>
                <div className="flex flex-row items-baseline justify-between py-2.5 border-b border-gray-100 dark:border-white/5 gap-3 hover:bg-gray-50/50 dark:hover:bg-white/5 transition-colors">
                  <div className="w-[36%] shrink-0 text-[11px] font-semibold text-gray-500 dark:text-zinc-400 uppercase tracking-tight leading-snug break-words">Wi-Fi & Bluetooth</div>
                  <div className="w-[64%] text-xs sm:text-sm font-semibold text-gray-900 dark:text-zinc-100 leading-snug break-words text-left">
                    {phone.specs.wifiBluetooth || (phone.tags.includes('flagship') ? 'Wi-Fi 6/6E/7, Bluetooth 5.3+, NFC, USB Type-C' : 'Wi-Fi 802.11 a/b/g/n/ac (dual-band), Bluetooth 5.0+, USB Type-C')}
                  </div>
                </div>
                <div className="flex flex-row items-baseline justify-between py-2.5 border-b border-gray-100 dark:border-white/5 gap-3 hover:bg-gray-50/50 dark:hover:bg-white/5 transition-colors">
                  <div className="w-[36%] shrink-0 text-[11px] font-semibold text-gray-500 dark:text-zinc-400 uppercase tracking-tight leading-normal break-words">Special Hardware</div>
                  <div className="w-[64%] text-xs sm:text-sm font-semibold text-gray-900 dark:text-zinc-100 leading-snug break-words text-left">
                    {phone.specs.specialHardware || (phone.tags.includes('flagship') ? 'Stereo dual speakers with spatial audio, NFC, Hi-Res certified' : 'Loudspeaker, 3.5mm headphone jack or Type-C audio')}
                  </div>
                </div>
                <div className="flex flex-row items-baseline justify-between py-2.5 border-b border-gray-100 dark:border-white/5 gap-3 hover:bg-gray-50/50 dark:hover:bg-white/5 transition-colors">
                  <div className="w-[36%] shrink-0 text-[11px] font-semibold text-gray-500 dark:text-zinc-400 uppercase tracking-tight leading-snug break-words">Biometrics & Audio</div>
                  <div className="w-[64%] text-xs sm:text-sm font-semibold text-gray-900 dark:text-zinc-100 leading-snug break-words text-left">
                    {phone.specs.biometricsAudio || (phone.specs.display.toLowerCase().includes('amoled') ? 'Under-Display Optical Fingerprint Sensor, AI Face Unlock, Stereo Speakers' : 'Side-mounted Fingerprint Sensor, AI Face Unlock, Loudspeaker')}
                  </div>
                </div>
              </div>
            </div>

          </div>
        </div>

        {/* ========================================================================= */}
        {/* SEQUENCE 3: PROS & CONS ANALYSIS                                          */}
        {/* ========================================================================= */}
        <div className="pt-2 space-y-3">
          <div className="flex items-center gap-2">
            <CheckCheck className="w-5 h-5 text-orange-600 dark:text-orange-400" />
            <h2 className="text-xl sm:text-2xl font-extrabold text-slate-900 dark:text-white font-['Outfit'] tracking-tight">
              Pros & Cons Analysis
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {/* Pros List */}
            <div className="p-4 sm:p-5 rounded-xl bg-orange-50/70 dark:bg-orange-950/30 border border-orange-200 dark:border-orange-800/40 space-y-3">
              <div className="flex items-center gap-2 text-orange-900 dark:text-orange-300 font-bold text-sm">
                <CheckCircle2 className="w-4 h-4 text-orange-600 dark:text-orange-400" />
                <span>Reasons to Buy (The Good)</span>
              </div>
              <ul className="space-y-2.5">
                {getPros(phone).map((pro, index) => (
                  <li key={index} className="flex items-start gap-2 text-xs sm:text-sm text-orange-950 dark:text-orange-200 font-medium leading-relaxed">
                    <Check className="w-3.5 h-3.5 text-orange-600 dark:text-orange-400 mt-0.5 flex-shrink-0 font-bold" />
                    <span>{pro}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Cons List */}
            <div className="p-4 sm:p-5 rounded-xl bg-rose-50/70 dark:bg-rose-950/30 border border-rose-200 dark:border-rose-800/40 space-y-3">
              <div className="flex items-center gap-2 text-rose-900 dark:text-rose-300 font-bold text-sm">
                <XCircle className="w-4 h-4 text-rose-600 dark:text-rose-400" />
                <span>Points to Consider (The Bad)</span>
              </div>
              <ul className="space-y-2.5">
                {getCons(phone).map((con, index) => (
                  <li key={index} className="flex items-start gap-2 text-xs sm:text-sm text-rose-950 dark:text-rose-200 font-medium leading-relaxed">
                    <XCircle className="w-3.5 h-3.5 text-rose-500 dark:text-rose-400 mt-0.5 flex-shrink-0" />
                    <span>{con}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        {/* ========================================================================= */}
        {/* SEQUENCE 3.5: EDITORIAL EXPERT REVIEW & PAKISTAN MARKET VERDICT           */}
        {/* ========================================================================= */}
        <PhoneReviewSection 
          phone={phone} 
          onNavigateToCompare={onNavigateToCompare} 
        />

        {/* ========================================================================= */}
        {/* SEQUENCE 4: REAL USER RATINGS & COMMUNITY REVIEWS FEEDBACK SECTION        */}
        {/* ========================================================================= */}
        <div id="user-reviews-section" className="bg-white dark:bg-slate-900 rounded-xl p-4 sm:p-5 shadow-2xs border border-slate-200 dark:border-slate-800 space-y-4">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-slate-100 dark:border-slate-800 pb-3.5">
            <div className="flex items-center gap-2.5">
              <div className="p-2 bg-amber-50 dark:bg-amber-950/50 text-amber-600 dark:text-amber-400 rounded-lg border border-amber-200/60 dark:border-amber-800/40">
                <Star className="w-5 h-5 fill-amber-400 text-amber-400" />
              </div>
              <div>
                <h2 className="text-lg sm:text-xl font-bold text-slate-900 dark:text-white font-['Outfit']">
                  Real User Ratings & Community Feedback
                </h2>
                <p className="text-xs text-slate-500 dark:text-zinc-400">
                  {totalReviewsCount === 0 
                    ? 'No pre-written ratings. Ready for genuine Pakistani buyers to leave authentic feedback.'
                    : `Verified buyer reviews and rating breakdown for ${phone.name}.`}
                </p>
              </div>
            </div>

            <button
              id="write-review-toggle-btn"
              onClick={() => setShowReviewForm(!showReviewForm)}
              className="px-3.5 py-2 rounded-lg bg-orange-700 hover:bg-orange-600 text-white text-xs font-bold transition-all shadow-xs flex items-center justify-center gap-1.5 self-start sm:self-auto"
            >
              <MessageSquarePlus className="w-3.5 h-3.5" />
              <span>{showReviewForm ? 'Cancel' : 'Write a Review'}</span>
            </button>
          </div>

          {reviewSubmitted && (
            <div className="p-3 rounded-lg bg-orange-50 dark:bg-orange-950/70 border border-orange-300 dark:border-orange-700/60 text-orange-800 dark:text-orange-200 text-xs font-semibold flex items-center justify-between gap-2 animate-in fade-in shadow-xs">
              <div className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-orange-600 dark:text-orange-400 flex-shrink-0" />
                <span>Thank you! Your verified review has been published.</span>
              </div>
              <button 
                onClick={() => setReviewSubmitted(false)}
                className="text-orange-700 dark:text-orange-400 hover:text-orange-900 dark:hover:text-white text-xs font-bold p-1"
                aria-label="Dismiss banner"
              >
                ✕
              </button>
            </div>
          )}

          {/* Interactive Review Submission Form */}
          {showReviewForm && (
            <form onSubmit={handleAddReview} className="p-4 rounded-xl bg-slate-50 dark:bg-slate-800/60 border border-orange-200 dark:border-orange-800/50 space-y-3 animate-in fade-in slide-in-from-top-2">
              <h3 className="text-sm font-bold text-slate-900 dark:text-white flex items-center gap-1.5">
                <Sparkles className="w-4 h-4 text-orange-600 dark:text-orange-400" />
                <span>Submit Your Review for {phone.name}</span>
              </h3>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="text-[11px] font-bold text-slate-700 dark:text-zinc-300 block mb-1">
                    Your Name / Nickname *
                  </label>
                  <div className="relative">
                    <input 
                      type="text"
                      required
                      placeholder="e.g. Hamza Tariq"
                      value={reviewName}
                      onChange={(e) => setReviewName(e.target.value)}
                      className="w-full pl-8 pr-3 py-2 rounded-lg bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 text-xs font-medium focus:outline-hidden focus:ring-1 focus:ring-orange-500 text-slate-900 dark:text-white"
                    />
                    <User className="w-3.5 h-3.5 text-slate-400 absolute left-2.5 top-2.5" />
                  </div>
                </div>

                <div>
                  <label className="text-[11px] font-bold text-slate-700 dark:text-zinc-300 block mb-1">
                    Your City in Pakistan *
                  </label>
                  <div className="relative">
                    <input 
                      type="text"
                      placeholder="e.g. Lahore, Karachi, Islamabad"
                      value={reviewCity}
                      onChange={(e) => setReviewCity(e.target.value)}
                      className="w-full pl-8 pr-3 py-2 rounded-lg bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 text-xs font-medium focus:outline-hidden focus:ring-1 focus:ring-orange-500 text-slate-900 dark:text-white"
                    />
                    <MapPin className="w-3.5 h-3.5 text-slate-400 absolute left-2.5 top-2.5" />
                  </div>
                </div>
              </div>

              <div>
                <label className="text-[11px] font-bold text-slate-700 dark:text-zinc-300 block mb-1">
                  Rating (1 to 5 Stars) *
                </label>
                <div className="flex items-center gap-1.5">
                  {[1, 2, 3, 4, 5].map((starVal) => (
                    <button
                      type="button"
                      key={starVal}
                      onClick={() => setReviewRating(starVal)}
                      className="p-1 rounded-md hover:bg-amber-50 dark:hover:bg-amber-950/40 transition-colors"
                    >
                      <Star 
                        className={`w-5 h-5 ${
                          starVal <= reviewRating 
                            ? 'fill-amber-400 text-amber-400' 
                            : 'text-slate-300 dark:text-zinc-600'
                        }`} 
                      />
                    </button>
                  ))}
                  <span className="text-xs font-bold text-amber-600 dark:text-amber-400 ml-1.5">
                    {reviewRating}.0 / 5.0
                  </span>
                </div>
              </div>

              <div>
                <label className="text-[11px] font-bold text-slate-700 dark:text-zinc-300 block mb-1">
                  Your Real-World Review & Experience *
                </label>
                <textarea 
                  required
                  rows={3}
                  placeholder="Share your thoughts on battery life, camera quality, network coverage, thermals, or day-to-day usability..."
                  value={reviewComment}
                  onChange={(e) => setReviewComment(e.target.value)}
                  className="w-full p-2.5 rounded-lg bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 text-xs font-medium focus:outline-hidden focus:ring-1 focus:ring-orange-500 text-slate-900 dark:text-white"
                />
              </div>

              <div className="flex justify-end gap-2 pt-1">
                <button
                  type="button"
                  onClick={() => setShowReviewForm(false)}
                  className="px-3.5 py-1.5 rounded-lg bg-slate-200 dark:bg-slate-700 text-slate-700 dark:text-zinc-300 text-xs font-bold hover:bg-slate-300 transition-colors"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-4 py-1.5 rounded-lg bg-orange-700 hover:bg-orange-600 text-white text-xs font-bold transition-all shadow-xs flex items-center gap-1.5"
                >
                  <Send className="w-3.5 h-3.5" />
                  <span>Publish Review</span>
                </button>
              </div>
            </form>
          )}

          {/* Reviews List or Empty State */}
          {userReviews.length > 0 ? (
            <div className="space-y-3">
              {userReviews.map((rev) => (
                <div key={rev.id} className="p-3.5 rounded-xl bg-slate-50 dark:bg-slate-800/40 border border-slate-100 dark:border-slate-800 space-y-2">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <div className="w-7 h-7 rounded-full bg-orange-100 dark:bg-orange-950/80 text-orange-800 dark:text-orange-300 font-bold text-xs flex items-center justify-center">
                        {rev.userName.charAt(0).toUpperCase()}
                      </div>
                      <div>
                        <span className="text-xs font-bold text-slate-900 dark:text-white block">{rev.userName}</span>
                        <span className="text-[10px] text-slate-400 dark:text-zinc-500 flex items-center gap-1">
                          <MapPin className="w-2.5 h-2.5" />
                          {rev.city} • {rev.date}
                        </span>
                      </div>
                    </div>

                    <div className="flex items-center gap-0.5">
                      {[...Array(5)].map((_, i) => (
                        <Star 
                          key={i} 
                          className={`w-3 h-3 ${i < rev.rating ? 'fill-amber-400 text-amber-400' : 'text-slate-300 dark:text-zinc-700'}`} 
                        />
                      ))}
                    </div>
                  </div>

                  <p className="text-xs text-slate-700 dark:text-zinc-300 leading-relaxed pl-9">
                    "{rev.comment}"
                  </p>
                </div>
              ))}
            </div>
          ) : (
            <div className="p-6 rounded-xl bg-slate-50/70 dark:bg-slate-800/20 border border-dashed border-slate-200 dark:border-slate-800 text-center space-y-2">
              <div className="w-10 h-10 rounded-xl bg-orange-50 dark:bg-orange-950/60 text-orange-600 dark:text-orange-400 mx-auto flex items-center justify-center">
                <MessageSquarePlus className="w-5 h-5" />
              </div>
              <div className="max-w-md mx-auto">
                <h4 className="text-xs font-bold text-slate-900 dark:text-white">
                  No user reviews submitted yet
                </h4>
                <p className="text-[11px] text-slate-500 dark:text-zinc-400 mt-0.5 leading-relaxed">
                  Be the first Pakistani smartphone owner to rate and review the <span className="font-semibold text-slate-700 dark:text-zinc-300">{phone.name}</span>. Click the button above to publish your feedback.
                </p>
              </div>
            </div>
          )}
        </div>

        {/* ========================================================================= */}
        {/* SEQUENCE 5: RELATED / SIMILAR SMARTPHONES IN THIS RANGE                   */}
        {/* ========================================================================= */}
        {relatedPhones.length > 0 && (
          <div id="related-devices-section" className="pt-2 space-y-3">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-slate-200 dark:border-slate-800 pb-3">
              <div className="flex items-center gap-2">
                <Compass className="w-5 h-5 text-orange-600 dark:text-orange-400" />
                <div>
                  <h2 className="text-xl sm:text-2xl font-extrabold text-slate-900 dark:text-white font-['Outfit'] tracking-tight">
                    Similar Devices in this Range
                  </h2>
                  <p className="text-xs text-slate-500 dark:text-zinc-400">
                    Handpicked smartphones with comparable PKR price points, hardware class, or same brand ecosystem.
                  </p>
                </div>
              </div>
              <span className="text-[11px] font-bold text-orange-800 dark:text-orange-300 bg-orange-50 dark:bg-orange-950/60 px-2.5 py-1 rounded-lg border border-orange-200 dark:border-orange-800/60 self-start sm:self-auto">
                {relatedPhones.length} Alternative Picks
              </span>
            </div>

            {/* Responsive Grid: 1 column on mobile, 2 on tablet, 3 on desktop */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {relatedPhones.map((relPhone) => (
                <PhoneCard
                  key={relPhone.id}
                  phone={relPhone}
                  onSelect={handleSelectRelated}
                  onToggleCompare={onToggleCompare}
                  isCompared={isCompared}
                />
              ))}
            </div>
          </div>
        )}

        {/* Bottom CTA / Exploration Bar */}
        <div className="bg-gradient-to-r from-orange-800 to-orange-900 dark:from-orange-950 dark:to-orange-950 border border-orange-700/40 rounded-xl p-4 sm:p-5 text-white shadow-xs flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="space-y-0.5 text-center sm:text-left">
            <h3 className="text-base sm:text-lg font-bold font-['Outfit']">
              Compare with other devices
            </h3>
            <p className="text-xs text-orange-100 max-w-xl">
              Use our side-by-side comparison engine to find the best phone for your budget.
            </p>
          </div>

          <div className="flex flex-col sm:flex-row items-center gap-2.5 w-full sm:w-auto">
            <button
              onClick={onNavigateToCompare}
              className="w-full sm:w-auto px-4 py-2 rounded-lg bg-orange-700 hover:bg-orange-600 border border-orange-500 text-white text-xs font-bold transition-colors shadow-xs flex items-center justify-center gap-1.5"
            >
              <Scale className="w-4 h-4" />
              <span>Compare Devices</span>
            </button>
          </div>
        </div>

      </div>

      {/* Photo lightbox */}
      {lightboxOpen && (
        <div
          className="fixed inset-0 z-50 bg-black/90 flex items-center justify-center p-3"
          role="dialog"
          aria-modal="true"
          aria-label={`${phone.name} photo ${galleryIndex + 1} of ${galleryImages.length}`}
          onClick={() => setLightboxOpen(false)}
          onTouchStart={(e) => setTouchStartX(e.touches[0].clientX)}
          onTouchEnd={(e) => {
            if (touchStartX === null) return;
            const dx = e.changedTouches[0].clientX - touchStartX;
            if (Math.abs(dx) > 50) {
              setGalleryIndex((i) => (dx < 0 ? (i + 1) % galleryImages.length : (i - 1 + galleryImages.length) % galleryImages.length));
            }
            setTouchStartX(null);
          }}
        >
          {/* Close */}
          <button
            type="button"
            onClick={() => setLightboxOpen(false)}
            aria-label="Close photo viewer"
            className="absolute top-3 right-3 p-2 rounded-full bg-white/10 text-white hover:bg-white/25 cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>

          {/* Counter */}
          <span className="absolute top-4 left-4 px-2 py-0.5 rounded-md bg-white/10 text-white text-xs font-semibold">
            {galleryIndex + 1} / {galleryImages.length}
          </span>

          {/* Previous */}
          {galleryImages.length > 1 && (
            <button
              type="button"
              onClick={(e) => { e.stopPropagation(); setGalleryIndex((i) => (i - 1 + galleryImages.length) % galleryImages.length); }}
              aria-label="Previous photo"
              className="absolute left-2 sm:left-4 top-1/2 -translate-y-1/2 p-2 rounded-full bg-black/50 text-white ring-1 ring-white/25 hover:bg-black/70 cursor-pointer"
            >
              <ChevronLeft className="w-6 h-6" />
            </button>
          )}

          {/* Photo (clicking the photo itself does not close; the backdrop does) */}
          <img
            key={`${activeImage}-${galleryIndex}`}
            src={activeImage}
            alt={`${phone.name} - ${selectedColor} photo ${galleryIndex + 1}`}
            draggable={false}
            className="no-drag max-w-full max-h-[85vh] w-auto h-auto object-contain rounded-lg"
            onClick={(e) => e.stopPropagation()}
            onError={() => { setImageError(true); setLightboxOpen(false); }}
          />

          {/* Next */}
          {galleryImages.length > 1 && (
            <button
              type="button"
              onClick={(e) => { e.stopPropagation(); setGalleryIndex((i) => (i + 1) % galleryImages.length); }}
              aria-label="Next photo"
              className="absolute right-2 sm:right-4 top-1/2 -translate-y-1/2 p-2 rounded-full bg-black/50 text-white ring-1 ring-white/25 hover:bg-black/70 cursor-pointer"
            >
              <ChevronRight className="w-6 h-6" />
            </button>
          )}
        </div>
      )}

    </div>
  );
};
