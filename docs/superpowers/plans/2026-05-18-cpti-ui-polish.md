# CPTI UI 精化 — 实现计划

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task.

**Goal:** 将全站视觉从 emoji 风格提升为抽象几何+SVG剪影+玻璃拟态的精致设计。

**Architecture:** CSS clip-path 几何形状 + 内联 SVG 角色剪影 + CSS 动画粒子 + Tailwind 玻璃拟态。不改动功能逻辑。

**Tech Stack:** React 18, TypeScript, Tailwind CSS 3, inline SVG

---

### Task 1: 补充配置 — tailwind.config.js + index.css

**Files:**
- Modify: `tailwind.config.js`
- Modify: `src/index.css`

- [ ] **Step 1: tailwind 补充 coral-300 + 新动画**

在 `tailwind.config.js` 的 `colors.coral` 中：
```js
coral: {
  300: '#FCA5A5',  // 新增
  400: '#F97373',
  500: '#F85C5C',
},
```

在 `theme.extend.animation` 中新增：
```js
'spin-slow': 'spin 20s linear infinite',
'spin-slower': 'spin 30s linear infinite reverse',
'shimmer': 'shimmer 2s ease-in-out infinite',
'float-particle': 'floatParticle 6s ease-in-out infinite',
```

在 `theme.extend.keyframes` 中新增：
```js
shimmer: {
  '0%':   { backgroundPosition: '-200% 0' },
  '100%': { backgroundPosition: '200% 0' },
},
floatParticle: {
  '0%, 100%': { transform: 'translateY(0) translateX(0)', opacity: '0.4' },
  '50%':      { transform: 'translateY(-12px) translateX(6px)', opacity: '0.8' },
},
```

- [ ] **Step 2: index.css 追加全局样式**

在 `src/index.css` 末尾追加：
```css
.shimmer-bar {
  background: linear-gradient(
    90deg,
    transparent 0%,
    rgba(255, 255, 255, 0.5) 50%,
    transparent 100%
  );
  background-size: 200% 100%;
  animation: shimmer 2s ease-in-out infinite;
}
```

---

### Task 2: 重写 PersonalityPortrait（核心）

**Files:**
- Modify: `src/components/PersonalityPortrait.tsx` (完整替换)

- [ ] **Step 1: 完整替换人格画像组件**

```typescript
import type { PersonalityId } from '../types';

interface Props {
  type: PersonalityId;
  size?: 'large' | 'small';
}

/* ========== SVG 角色剪影 ========== */

function LovebrainSilhouette() {
  return (
    <svg viewBox="0 0 120 160" className="w-full h-full" fill="none">
      {/* 左边人物 */}
      <ellipse cx="38" cy="40" rx="16" ry="18" fill="white" opacity="0.35" />
      <path d="M22 65 Q20 100 30 130 Q35 140 38 135" stroke="white" strokeWidth="2.5" strokeLinecap="round" opacity="0.35" />
      <path d="M30 90 L18 105" stroke="white" strokeWidth="2.5" strokeLinecap="round" opacity="0.3" />
      <path d="M45 130 Q50 140 48 145" stroke="white" strokeWidth="2.5" strokeLinecap="round" opacity="0.3" />
      {/* 右边人物 */}
      <ellipse cx="82" cy="45" rx="16" ry="18" fill="white" opacity="0.35" />
      <path d="M82 63 Q84 100 78 130 Q75 140 72 135" stroke="white" strokeWidth="2.5" strokeLinecap="round" opacity="0.35" />
      <path d="M76 88 L88 103" stroke="white" strokeWidth="2.5" strokeLinecap="round" opacity="0.3" />
      <path d="M68 130 Q64 140 66 145" stroke="white" strokeWidth="2.5" strokeLinecap="round" opacity="0.3" />
      {/* 连接弧（手牵手暗示） */}
      <path d="M54 100 Q60 108 66 100" stroke="white" strokeWidth="2" strokeLinecap="round" opacity="0.3" />
      {/* 底部座 */}
      <ellipse cx="60" cy="150" rx="40" ry="6" fill="white" opacity="0.12" />
    </svg>
  );
}

function RationalSilhouette() {
  return (
    <svg viewBox="0 0 120 160" className="w-full h-full" fill="none">
      {/* 头 */}
      <rect x="44" y="28" width="32" height="38" rx="16" fill="white" opacity="0.35" />
      {/* 身体 */}
      <rect x="42" y="68" width="36" height="48" rx="4" fill="white" opacity="0.3" />
      {/* 左臂 */}
      <path d="M42 76 L32 100 L36 102" stroke="white" strokeWidth="3" strokeLinecap="round" opacity="0.3" />
      {/* 右臂 */}
      <path d="M78 76 L88 100 L84 102" stroke="white" strokeWidth="3" strokeLinecap="round" opacity="0.3" />
      {/* 左腿 */}
      <rect x="46" y="116" width="10" height="28" rx="4" fill="white" opacity="0.25" />
      {/* 右腿 */}
      <rect x="64" y="116" width="10" height="28" rx="4" fill="white" opacity="0.25" />
      {/* 底部座 */}
      <rect x="36" y="146" width="48" height="4" rx="2" fill="white" opacity="0.15" />
    </svg>
  );
}

function TsundereSilhouette() {
  return (
    <svg viewBox="0 0 120 160" className="w-full h-full" fill="none">
      {/* 头 */}
      <circle cx="60" cy="36" r="18" fill="white" opacity="0.35" />
      {/* 身体（略侧） */}
      <path d="M44 60 L40 115 L80 115 L76 60 Z" fill="white" opacity="0.3" />
      {/* 交叉手臂 */}
      <path d="M46 72 L58 82 L70 72" stroke="white" strokeWidth="3" strokeLinecap="round" opacity="0.35" />
      <path d="M74 72 L62 83 L50 72" stroke="white" strokeWidth="3" strokeLinecap="round" opacity="0.35" />
      {/* 左腿 */}
      <rect x="48" y="115" width="9" height="26" rx="4" fill="white" opacity="0.25" />
      {/* 右腿 */}
      <rect x="63" y="115" width="9" height="26" rx="4" fill="white" opacity="0.25" />
      {/* 底部粉色柔光 */}
      <ellipse cx="60" cy="148" rx="30" ry="8" fill="#F97373" opacity="0.2" />
    </svg>
  );
}

function FreebirdSilhouette() {
  return (
    <svg viewBox="0 0 120 160" className="w-full h-full" fill="none">
      {/* 头 */}
      <circle cx="55" cy="38" r="16" fill="white" opacity="0.35" />
      {/* 身体（侧身行走） */}
      <path d="M40 58 L35 120 L65 120 L60 58 Z" fill="white" opacity="0.3" />
      {/* 左臂（前摆） */}
      <path d="M50 72 L38 82" stroke="white" strokeWidth="2.5" strokeLinecap="round" opacity="0.3" />
      {/* 右臂（后摆） */}
      <path d="M58 76 L72 88" stroke="white" strokeWidth="2.5" strokeLinecap="round" opacity="0.25" />
      {/* 前腿 */}
      <path d="M44 118 L38 145 L46 145" stroke="white" strokeWidth="3" strokeLinecap="round" opacity="0.25" />
      {/* 后腿 */}
      <path d="M56 118 L62 145 L54 145" stroke="white" strokeWidth="3" strokeLinecap="round" opacity="0.25" />
      {/* 底部座 */}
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
```

---

### Task 3: 重写 WelcomePage

**Files:**
- Modify: `src/pages/WelcomePage.tsx` (完整替换)

- [ ] **Step 1: 替换欢迎页**

```typescript
import { useNavigate } from 'react-router-dom';

function GeometricVisual() {
  return (
    <div className="w-44 h-44 relative mx-auto">
      {/* 旋转几何层 */}
      <div
        className="absolute inset-0 rounded-3xl bg-gradient-to-br from-coral-400/30 to-honey/30 animate-spin-slow"
        style={{ clipPath: 'polygon(25% 0%, 100% 25%, 75% 100%, 0% 75%)' }}
      />
      <div
        className="absolute inset-4 rounded-3xl bg-gradient-to-tl from-coral-400/25 to-coral-300/25 animate-spin-slower"
        style={{ clipPath: 'polygon(0% 10%, 80% 0%, 100% 80%, 10% 100%)' }}
      />
      <div
        className="absolute inset-8 rounded-2xl bg-gradient-to-br from-coral-400/20 to-honey/20 animate-spin-slow"
        style={{ clipPath: 'polygon(50% 0%, 100% 50%, 50% 100%, 0% 50%)' }}
      />
      {/* 中心 CPTI */}
      <div className="absolute inset-0 flex items-center justify-center">
        <span className="text-3xl font-extrabold text-coral-400 tracking-[0.3em]">CPTI</span>
      </div>
    </div>
  );
}

function ParticleField() {
  const shapes = [
    { shape: 'rounded-full', w: 'w-2', h: 'h-2', left: '8%',  top: '20%', delay: '0s' },
    { shape: 'rounded-full', w: 'w-1.5', h: 'h-1.5', left: '80%', top: '15%', delay: '0.8s' },
    { shape: 'rounded-full', w: 'w-2', h: 'h-2', left: '70%', top: '75%', delay: '1.5s' },
    { shape: 'rotate-45',  w: 'w-1.5', h: 'h-1.5', left: '15%', top: '70%', delay: '2.2s' },
    { shape: 'rounded-full', w: 'w-1', h: 'h-1', left: '50%', top: '10%', delay: '0.4s' },
    { shape: 'rounded-full', w: 'w-2', h: 'h-2', left: '90%', top: '45%', delay: '1.8s' },
    { shape: 'rotate-45',  w: 'w-1.5', h: 'h-1.5', left: '35%', top: '85%', delay: '3s' },
    { shape: 'rounded-full', w: 'w-1', h: 'h-1', left: '55%', top: '90%', delay: '0.6s' },
  ];

  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none">
      {shapes.map((s, i) => (
        <div
          key={i}
          className={`absolute ${s.w} ${s.h} ${s.shape} bg-coral-400/20`}
          style={{
            left: s.left,
            top: s.top,
            animation: `floatUp ${6 + (i % 3) * 3}s ease-in-out ${s.delay} infinite`,
          }}
        />
      ))}
    </div>
  );
}

export default function WelcomePage() {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-gradient-to-b from-warm-50 to-warm-100 flex flex-col items-center justify-center px-8 relative overflow-hidden select-none">
      <ParticleField />

      {/* CPTI 主标题 + 装饰线 */}
      <div
        className="mb-8 text-center opacity-0"
        style={{ animation: 'fadeInUp 0.6s ease-out 0.1s forwards' }}
      >
        <div className="flex items-center gap-4 justify-center mb-2">
          <div className="h-[1px] w-10 bg-coral-400/25" />
          <h1 className="text-4xl font-extrabold text-coral-400 tracking-[0.25em]">CPTI</h1>
          <div className="h-[1px] w-10 bg-coral-400/25" />
        </div>
        <p className="text-rose text-xs tracking-[0.15em]">COUPLE PERSONALITY TEST</p>
      </div>

      {/* 几何主视觉 */}
      <div
        className="mb-8 opacity-0"
        style={{ animation: 'fadeInUp 0.6s ease-out 0.25s forwards' }}
      >
        <GeometricVisual />
      </div>

      {/* 标题 */}
      <div
        className="text-center mb-4 opacity-0"
        style={{ animation: 'fadeInUp 0.6s ease-out 0.4s forwards' }}
      >
        <h2 className="text-3xl font-bold text-cocoa mb-3 tracking-wide">
          发现你在<span className="text-coral-400">恋爱中</span>的角色
        </h2>
        <p className="text-rose text-sm">
          · 2分钟 · 找到最适合你的恋爱关系定位 ·
        </p>
      </div>

      {/* CTA */}
      <div
        className="w-full max-w-xs mb-6 opacity-0"
        style={{ animation: 'fadeInUp 0.6s ease-out 0.6s forwards' }}
      >
        <button
          onClick={() => navigate('/test')}
          className="w-full py-4 bg-gradient-to-r from-coral-400 to-coral-500 text-white text-lg font-semibold rounded-2xl shadow-lg shadow-coral-400/30 ring-2 ring-coral-400/20 ring-offset-2 ring-offset-warm-50 active:scale-[0.98] hover:scale-[1.02] transition-all duration-200"
        >
          ✦ 开始测试 ✦
        </button>
      </div>

      {/* 社交证明 */}
      <div
        className="text-center opacity-0"
        style={{ animation: 'fadeInUp 0.6s ease-out 0.75s forwards' }}
      >
        <p className="text-rose text-xs">
          已有 <span className="text-coral-400 font-semibold">10w+</span> 人找到 CP
        </p>
      </div>
    </div>
  );
}
```

---

### Task 4: 修改 ProgressBar（shimmer）+ DimensionBar（末端亮点）

**Files:**
- Modify: `src/components/ProgressBar.tsx`
- Modify: `src/components/DimensionBar.tsx`

- [ ] **Step 1: ProgressBar 加 shimmer 层**

```typescript
interface Props {
  current: number;
  total: number;
}

export default function ProgressBar({ current, total }: Props) {
  const pct = Math.round((current / total) * 100);

  return (
    <div className="w-full h-2 bg-warm-200 rounded-full overflow-hidden relative">
      <div
        className="h-full bg-gradient-to-r from-coral-400 to-honey rounded-full transition-all duration-500 ease-out"
        style={{ width: `${pct}%` }}
      >
        <div className="shimmer-bar absolute inset-0 rounded-full" />
      </div>
    </div>
  );
}
```

- [ ] **Step 2: DimensionBar 加末端亮点**

```typescript
interface Props {
  label: string;
  value: number;
  max: number;
  color: string;
}

export default function DimensionBar({ label, value, max, color }: Props) {
  const pct = Math.min(Math.round((value / max) * 100), 100);

  return (
    <div className="flex items-center gap-3">
      <span className="text-xs text-rose w-16 text-right shrink-0">{label}</span>
      <div className="flex-1 h-3 bg-warm-200 rounded-full overflow-hidden relative">
        <div
          className={`h-full rounded-full transition-all duration-700 ease-out ${color}`}
          style={{ width: `${pct}%` }}
        />
        {pct > 0 && (
          <div
            className={`absolute top-1/2 -translate-y-1/2 w-2.5 h-2.5 rounded-full bg-white shadow-sm ${color}`}
            style={{ left: `calc(${pct}% - 5px)` }}
          />
        )}
      </div>
      <span className="text-xs text-cocoa w-6 text-right shrink-0">{value}</span>
    </div>
  );
}
```

---

### Task 5: 修改 QuestionCard（玻璃态 + 渐变选中）

**Files:**
- Modify: `src/components/QuestionCard.tsx`

- [ ] **Step 1: 选项卡片玻璃拟态 + 选中渐变**

修改选项按钮的 className：
```typescript
// 将默认态 className 改为：
'bg-white/80 backdrop-blur-sm border-warm-200/60 text-cocoa shadow-sm hover:shadow-md hover:border-coral-400/40'

// 将选中态 className 改为：
'bg-gradient-to-r from-coral-400 to-coral-500 border-coral-400 text-white shadow-lg shadow-coral-400/30 scale-[1.02] ring-2 ring-coral-400/30'
```

同时修改题目区：题号 emoji 和题目文字保持核心逻辑不变，只改样式。

---

### Task 6: 修改 TestPage（毛玻璃顶栏 + 题号胶囊）

**Files:**
- Modify: `src/pages/TestPage.tsx`

- [ ] **Step 1: 顶栏毛玻璃 + 题号胶囊样式**

修改顶栏：
```typescript
// 顶栏容器 className 改为：
'sticky top-0 z-10 bg-warm-50/80 backdrop-blur-md'

// 题号显示改为胶囊样式：
<span className="text-xs text-rose bg-warm-200/60 px-3 py-1 rounded-full">
  Q{currentStep + 1}/{questions.length}
</span>
```

---

### Task 7: 修改 ResultCard + ShareButton（容器样式 + 标签色）

**Files:**
- Modify: `src/components/ResultCard.tsx`
- Modify: `src/components/ShareButton.tsx`

- [ ] **Step 1: ResultCard 容器加 ring + 标签半透明色底**

ResultCard 外层 div className 改为：
```typescript
`w-full max-w-sm mx-auto rounded-3xl bg-gradient-to-b ${bgGradient} p-6 shadow-xl ring-1 ring-white/60`
```

其中 `shadow-xl` 需要按人格色加彩色阴影，例如：
```typescript
const shadowColor = {
  lovebrain: 'shadow-xl shadow-coral-400/15',
  rational: 'shadow-xl shadow-[#5B7FA5]/15',
  tsundere: 'shadow-xl shadow-[#7B5EA7]/15',
  freebird: 'shadow-xl shadow-[#7EC8A0]/15',
}[personality.id];
```

标签 className 改为：
```typescript
`text-xs px-2.5 py-1 rounded-full bg-${tagColor}/10 text-${tagColor}`
```

其中 tagColor 按人格映射为 Tailwind 颜色名。

- [ ] **Step 2: ShareButton 风格一致**

保持 ShareButton 核心逻辑，按钮 className 与 CTA 一致：
```typescript
'w-full max-w-xs py-4 bg-gradient-to-r from-coral-400 to-coral-500 text-white text-lg font-semibold rounded-2xl shadow-lg shadow-coral-400/30 ring-2 ring-coral-400/20 ring-offset-2 ring-offset-warm-50 active:scale-[0.98] hover:scale-[1.02] transition-all duration-200 disabled:opacity-60'
```

---

### Task 8: 端到端验证

- [ ] **Step 1: 启动 dev server 验证**

```bash
cd e:\AAAA测试文件 && npm run dev
```

浏览器验证：
1. 欢迎页：几何旋转主视觉 + 装饰线 + 粒子漂浮
2. 测试页：玻璃态选项卡片 + shimmer 进度条 + Q1/15 胶囊
3. 结果页：SVG 剪影画像 + 维度条末端亮点 + 彩色标签
4. 分享：截图包含新画像
5. 重新测试：回到新欢迎页

---

## 自检清单

1. **Spec coverage**: 所有 spec 要点覆盖 — 人格画像重写 (T2)、欢迎页几何主视觉 (T3)、进度条 shimmer (T4)、维度条亮点 (T4)、玻璃态选项 (T5)、毛玻璃顶栏 (T6)、题号胶囊 (T6)、ResultCard ring (T7)、标签半透明 (T7)、keyframes 补充 (T1)

2. **Placeholder scan**: 无 TBD/TODO

3. **Type consistency**: PersonalityId 保持一致，Props 接口不变，不改功能逻辑
