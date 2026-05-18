import type { PersonalityId } from '../types';

interface Props {
  type: PersonalityId;
  size?: 'large' | 'small';
}

/* ========== SVG 角色剪影 ========== */

function LovebrainSilhouette() {
  return (
    <svg viewBox="0 0 120 160" className="w-full h-full" fill="none">
      <ellipse cx="38" cy="40" rx="16" ry="18" fill="white" opacity="0.35" />
      <path d="M22 65 Q20 100 30 130 Q35 140 38 135" stroke="white" strokeWidth="2.5" strokeLinecap="round" opacity="0.35" />
      <path d="M30 90 L18 105" stroke="white" strokeWidth="2.5" strokeLinecap="round" opacity="0.3" />
      <path d="M45 130 Q50 140 48 145" stroke="white" strokeWidth="2.5" strokeLinecap="round" opacity="0.3" />
      <ellipse cx="82" cy="45" rx="16" ry="18" fill="white" opacity="0.35" />
      <path d="M82 63 Q84 100 78 130 Q75 140 72 135" stroke="white" strokeWidth="2.5" strokeLinecap="round" opacity="0.35" />
      <path d="M76 88 L88 103" stroke="white" strokeWidth="2.5" strokeLinecap="round" opacity="0.3" />
      <path d="M68 130 Q64 140 66 145" stroke="white" strokeWidth="2.5" strokeLinecap="round" opacity="0.3" />
      <path d="M54 100 Q60 108 66 100" stroke="white" strokeWidth="2" strokeLinecap="round" opacity="0.3" />
      <ellipse cx="60" cy="150" rx="40" ry="6" fill="white" opacity="0.12" />
    </svg>
  );
}

function RationalSilhouette() {
  return (
    <svg viewBox="0 0 120 160" className="w-full h-full" fill="none">
      <rect x="44" y="28" width="32" height="38" rx="16" fill="white" opacity="0.35" />
      <rect x="42" y="68" width="36" height="48" rx="4" fill="white" opacity="0.3" />
      <path d="M42 76 L32 100 L36 102" stroke="white" strokeWidth="3" strokeLinecap="round" opacity="0.3" />
      <path d="M78 76 L88 100 L84 102" stroke="white" strokeWidth="3" strokeLinecap="round" opacity="0.3" />
      <rect x="46" y="116" width="10" height="28" rx="4" fill="white" opacity="0.25" />
      <rect x="64" y="116" width="10" height="28" rx="4" fill="white" opacity="0.25" />
      <rect x="36" y="146" width="48" height="4" rx="2" fill="white" opacity="0.15" />
    </svg>
  );
}

function TsundereSilhouette() {
  return (
    <svg viewBox="0 0 120 160" className="w-full h-full" fill="none">
      <circle cx="60" cy="36" r="18" fill="white" opacity="0.35" />
      <path d="M44 60 L40 115 L80 115 L76 60 Z" fill="white" opacity="0.3" />
      <path d="M46 72 L58 82 L70 72" stroke="white" strokeWidth="3" strokeLinecap="round" opacity="0.35" />
      <path d="M74 72 L62 83 L50 72" stroke="white" strokeWidth="3" strokeLinecap="round" opacity="0.35" />
      <rect x="48" y="115" width="9" height="26" rx="4" fill="white" opacity="0.25" />
      <rect x="63" y="115" width="9" height="26" rx="4" fill="white" opacity="0.25" />
      <ellipse cx="60" cy="148" rx="30" ry="8" fill="#F97373" opacity="0.2" />
    </svg>
  );
}

function FreebirdSilhouette() {
  return (
    <svg viewBox="0 0 120 160" className="w-full h-full" fill="none">
      <circle cx="55" cy="38" r="16" fill="white" opacity="0.35" />
      <path d="M40 58 L35 120 L65 120 L60 58 Z" fill="white" opacity="0.3" />
      <path d="M50 72 L38 82" stroke="white" strokeWidth="2.5" strokeLinecap="round" opacity="0.3" />
      <path d="M58 76 L72 88" stroke="white" strokeWidth="2.5" strokeLinecap="round" opacity="0.25" />
      <path d="M44 118 L38 145 L46 145" stroke="white" strokeWidth="3" strokeLinecap="round" opacity="0.25" />
      <path d="M56 118 L62 145 L54 145" stroke="white" strokeWidth="3" strokeLinecap="round" opacity="0.25" />
      <ellipse cx="50" cy="150" rx="30" ry="5" fill="white" opacity="0.12" />
    </svg>
  );
}

/* ========== 粒子装饰 ========== */

const PARTICLES: Record<PersonalityId, React.ReactNode> = {
  lovebrain: (
    <>
      {[0, 1, 2, 3, 4, 5, 6, 7].map((i) => (
        <div
          key={i}
          className="absolute w-2 h-2 rounded-full bg-coral-400/30"
          style={{
            left: `${10 + (i % 4) * 22}%`,
            top: `${15 + (i % 3) * 28}%`,
            animation: `floatParticle ${4 + (i % 3) * 2}s ease-in-out ${i * 0.6}s infinite`,
          }}
        />
      ))}
    </>
  ),
  rational: (
    <>
      {[0, 1, 2, 3, 4, 5].map((i) => (
        <div
          key={i}
          className="absolute w-2 h-2 bg-[#5B7FA5]/25"
          style={{
            left: `${15 + (i % 3) * 30}%`,
            top: `${20 + (i % 2) * 40}%`,
            animation: `floatParticle ${5 + i * 1.5}s ease-in-out ${i * 0.8}s infinite`,
          }}
        />
      ))}
    </>
  ),
  tsundere: (
    <>
      {[0, 1, 2, 3, 4].map((i) => (
        <div
          key={i}
          className="absolute w-2 h-2 bg-[#7B5EA7]/25"
          style={{
            left: `${12 + i * 16}%`,
            top: `${18 + (i % 3) * 25}%`,
            clipPath: 'polygon(50% 0, 100% 100%, 0 100%)',
            animation: `floatParticle ${4 + (i % 2) * 3}s ease-in-out ${i * 1}s infinite`,
          }}
        />
      ))}
    </>
  ),
  freebird: (
    <>
      {[0, 1, 2, 3, 4, 5].map((i) => (
        <div
          key={i}
          className="absolute w-3 h-1.5 rounded-full bg-[#7EC8A0]/30"
          style={{
            left: `${8 + i * 14}%`,
            top: `${20 + (i % 3) * 28}%`,
            transform: `rotate(${i * 30}deg)`,
            animation: `floatParticle ${5 + (i % 3) * 2}s ease-in-out ${i * 0.7}s infinite`,
          }}
        />
      ))}
    </>
  ),
};

/* ========== 几何背景 ========== */

const GEOMETRIC_BG: Record<PersonalityId, React.ReactNode> = {
  lovebrain: (
    <>
      <div className="absolute top-6 left-4 w-32 h-40 rounded-[60%] bg-coral-400/8 rotate-12" />
      <div className="absolute top-10 right-6 w-28 h-36 rounded-[55%] bg-coral-400/10 -rotate-6" />
      <div className="absolute bottom-8 left-8 w-36 h-28 rounded-[50%] bg-coral-400/6 rotate-[20deg]" />
    </>
  ),
  rational: (
    <div
      className="absolute inset-0 opacity-[0.06]"
      style={{
        backgroundImage:
          'repeating-linear-gradient(45deg, #5B7FA5 0, #5B7FA5 1px, transparent 1px, transparent 16px)',
      }}
    />
  ),
  tsundere: (
    <>
      <div className="absolute top-10 left-6 w-24 h-24 bg-[#7B5EA7]/12 rotate-45" style={{ clipPath: 'polygon(50% 0, 100% 50%, 50% 100%, 0 50%)' }} />
      <div className="absolute top-16 right-8 w-20 h-20 bg-[#7B5EA7]/10 rotate-12" style={{ clipPath: 'polygon(50% 0, 100% 50%, 50% 100%, 0 50%)' }} />
      <div className="absolute bottom-10 left-10 w-28 h-28 bg-[#F97373]/8 -rotate-[30deg]" style={{ clipPath: 'polygon(50% 0, 100% 50%, 50% 100%, 0 50%)' }} />
    </>
  ),
  freebird: (
    <>
      <div className="absolute top-8 left-0 right-0 h-px bg-[#7EC8A0]/15" style={{ borderRadius: '50%', transform: 'scaleY(60)' }} />
      <div className="absolute top-1/2 left-0 right-0 h-px bg-[#7EC8A0]/10" style={{ borderRadius: '50%', transform: 'scaleY(40) translateY(-20px)' }} />
      <div className="absolute bottom-8 left-0 right-0 h-px bg-[#7EC8A0]/12" style={{ borderRadius: '50%', transform: 'scaleY(50) translateY(10px)' }} />
    </>
  ),
};

/* ========== 样式表 ========== */

const STYLES: Record<PersonalityId, { bg: string }> = {
  lovebrain:  { bg: 'from-[#FFF0F0] to-[#FFE0E0]' },
  rational:   { bg: 'from-[#F0F4F8] to-[#D0DAE8]' },
  tsundere:   { bg: 'from-[#F5F0FA] to-[#FFE0E0]' },
  freebird:   { bg: 'from-[#F0F8F4] to-[#E0F0E8]' },
};

/* ========== 组件 ========== */

export default function PersonalityPortrait({ type, size = 'large' }: Props) {
  const style = STYLES[type];
  const dims = size === 'large' ? 'w-72 h-80' : 'w-36 h-40';
  const svgDims = size === 'large' ? 'w-40 h-52' : 'w-20 h-28';

  const Silhouette = {
    lovebrain: LovebrainSilhouette,
    rational: RationalSilhouette,
    tsundere: TsundereSilhouette,
    freebird: FreebirdSilhouette,
  }[type];

  return (
    <div className={`${dims} mx-auto relative rounded-3xl bg-gradient-to-br ${style.bg} overflow-hidden`}>
      {/* Layer 1: 几何背景 */}
      {GEOMETRIC_BG[type]}

      {/* Layer 2: SVG 剪影 */}
      <div className={`absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 ${svgDims}`}>
        <Silhouette />
      </div>

      {/* Layer 3: 粒子 */}
      {size === 'large' && PARTICLES[type]}
    </div>
  );
}
