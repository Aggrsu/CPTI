# CPTI 第一阶段：欢迎页 — 实现计划

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** 从零搭建 React + TypeScript + Tailwind + Vite 项目，实现 CPTI 品牌氛围型欢迎页。

**Architecture:** Vite 脚手架 + React Router 路由 + React Context 状态管理 + Tailwind CSS 样式 + CSS 自定义动画。欢迎页作为 `/` 路由的独立页面组件。

**Tech Stack:** React 18, TypeScript, Tailwind CSS 3, Vite 5, React Router v6

---

### Task 1: 项目脚手架 — 配置文件

**Files:**
- Create: `package.json`
- Create: `index.html`
- Create: `vite.config.ts`
- Create: `tsconfig.json`
- Create: `tsconfig.node.json`
- Create: `postcss.config.js`
- Create: `tailwind.config.js`
- Create: `src/vite-env.d.ts`

- [ ] **Step 1: 创建 package.json**

```json
{
  "name": "cpti",
  "private": true,
  "version": "1.0.0",
  "type": "module",
  "scripts": {
    "dev": "vite",
    "build": "tsc && vite build",
    "preview": "vite preview"
  },
  "dependencies": {
    "react": "^18.3.1",
    "react-dom": "^18.3.1",
    "react-router-dom": "^6.26.0"
  },
  "devDependencies": {
    "@types/react": "^18.3.3",
    "@types/react-dom": "^18.3.0",
    "@vitejs/plugin-react": "^4.3.1",
    "autoprefixer": "^10.4.19",
    "postcss": "^8.4.40",
    "tailwindcss": "^3.4.7",
    "typescript": "^5.5.4",
    "vite": "^5.4.0"
  }
}
```

- [ ] **Step 2: 创建 index.html**

```html
<!DOCTYPE html>
<html lang="zh-CN">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0, maximum-scale=1.0, user-scalable=no" />
    <meta name="description" content="CPTI - 发现你的 CP 人格，找到最适合你的恋爱关系定位" />
    <title>CPTI · 发现你的 CP 人格</title>
  </head>
  <body>
    <div id="root"></div>
    <script type="module" src="/src/main.tsx"></script>
  </body>
</html>
```

- [ ] **Step 3: 创建 vite.config.ts**

```typescript
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  plugins: [react()],
})
```

- [ ] **Step 4: 创建 tsconfig.json**

```json
{
  "compilerOptions": {
    "target": "ES2020",
    "useDefineForClassFields": true,
    "lib": ["ES2020", "DOM", "DOM.Iterable"],
    "module": "ESNext",
    "skipLibCheck": true,
    "moduleResolution": "bundler",
    "allowImportingTsExtensions": true,
    "isolatedModules": true,
    "moduleDetection": "force",
    "noEmit": true,
    "jsx": "react-jsx",
    "strict": true,
    "noUnusedLocals": true,
    "noUnusedParameters": true,
    "noFallthroughCasesInSwitch": true
  },
  "include": ["src"],
  "references": [{ "path": "./tsconfig.node.json" }]
}
```

- [ ] **Step 5: 创建 tsconfig.node.json**

```json
{
  "compilerOptions": {
    "target": "ES2022",
    "lib": ["ES2023"],
    "module": "ESNext",
    "skipLibCheck": true,
    "moduleResolution": "bundler",
    "allowImportingTsExtensions": true,
    "isolatedModules": true,
    "moduleDetection": "force",
    "noEmit": true,
    "strict": true,
    "noUnusedLocals": true,
    "noUnusedParameters": true,
    "noFallthroughCasesInSwitch": true
  },
  "include": ["vite.config.ts"]
}
```

- [ ] **Step 6: 创建 postcss.config.js**

```javascript
export default {
  plugins: {
    tailwindcss: {},
    autoprefixer: {},
  },
}
```

- [ ] **Step 7: 创建 tailwind.config.js**

```javascript
/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        warm: {
          50: '#FFF5F0',
          100: '#FFEDE0',
          200: '#FFD4C4',
        },
        coral: {
          400: '#F97373',
          500: '#F85C5C',
        },
        honey: '#FBBF6B',
        cocoa: '#4A3535',
        rose: '#9E7B7B',
      },
      fontFamily: {
        sans: ['"PingFang SC"', '"Hiragino Sans GB"', '"Microsoft YaHei"', 'sans-serif'],
      },
      animation: {
        'float-up': 'floatUp 8s ease-in-out infinite',
        'float-up-delayed': 'floatUp 10s ease-in-out 2s infinite',
        'float-up-slow': 'floatUp 12s ease-in-out 4s infinite',
        'pulse-glow': 'pulseGlow 2.5s ease-in-out infinite',
        'fade-in-up': 'fadeInUp 0.6s ease-out forwards',
      },
      keyframes: {
        floatUp: {
          '0%': { transform: 'translateY(0) rotate(0deg)', opacity: '0.3' },
          '50%': { transform: 'translateY(-40px) rotate(10deg)', opacity: '0.6' },
          '100%': { transform: 'translateY(-80px) rotate(0deg)', opacity: '0' },
        },
        pulseGlow: {
          '0%, 100%': { boxShadow: '0 0 8px rgba(249, 115, 115, 0.3)' },
          '50%': { boxShadow: '0 0 24px rgba(249, 115, 115, 0.6)' },
        },
        fadeInUp: {
          '0%': { transform: 'translateY(20px)', opacity: '0' },
          '100%': { transform: 'translateY(0)', opacity: '1' },
        },
      },
    },
  },
  plugins: [],
}
```

- [ ] **Step 8: 创建 src/vite-env.d.ts**

```typescript
/// <reference types="vite/client" />
```

- [ ] **Step 9: 安装依赖**

Run: `cd e:\AAAA测试文件 && npm install`
Expected: 所有依赖安装成功，无错误。

---

### Task 2: TypeScript 类型定义

**Files:**
- Create: `src/types/index.ts`

- [ ] **Step 1: 创建类型文件**

```typescript
export type PersonalityId = 'lovebrain' | 'rational' | 'tsundere' | 'freebird';

export interface Personality {
  id: PersonalityId;
  name: string;
  tagline: string;
  description: string;
  traits: string[];
  emoji: string;
  rarity: number; // 1-4, higher = rarer, for tie-breaking
}

export interface Question {
  id: number;
  text: string;
  options: Option[];
}

export interface Option {
  text: string;
  emoji: string;
  scores: Record<PersonalityId, number>;
}

export interface TestState {
  currentStep: number;
  answers: number[];
  resultType: PersonalityId | null;
}
```

---

### Task 3: TestContext 状态管理

**Files:**
- Create: `src/context/TestContext.tsx`

- [ ] **Step 1: 创建 TestContext**

```typescript
import { createContext, useContext, useState, useCallback, type ReactNode } from 'react';
import type { PersonalityId, TestState } from '../types';

interface TestContextValue extends TestState {
  setAnswer: (questionIndex: number, choiceIndex: number) => void;
  setResult: (type: PersonalityId) => void;
  reset: () => void;
}

const initialState: TestState = {
  currentStep: 0,
  answers: [],
  resultType: null,
};

const TestContext = createContext<TestContextValue | null>(null);

export function TestProvider({ children }: { children: ReactNode }) {
  const [state, setState] = useState<TestState>(initialState);

  const setAnswer = useCallback((questionIndex: number, choiceIndex: number) => {
    setState((prev) => {
      const next = [...prev.answers];
      next[questionIndex] = choiceIndex;
      return { ...prev, answers: next, currentStep: questionIndex + 1 };
    });
  }, []);

  const setResult = useCallback((type: PersonalityId) => {
    setState((prev) => ({ ...prev, resultType: type }));
  }, []);

  const reset = useCallback(() => {
    setState(initialState);
  }, []);

  return (
    <TestContext.Provider value={{ ...state, setAnswer, setResult, reset }}>
      {children}
    </TestContext.Provider>
  );
}

export function useTest() {
  const ctx = useContext(TestContext);
  if (!ctx) throw new Error('useTest must be used within TestProvider');
  return ctx;
}
```

---

### Task 4: 全局样式 + 动画

**Files:**
- Create: `src/index.css`

- [ ] **Step 1: 创建全局样式文件**

```css
@tailwind base;
@tailwind components;
@tailwind utilities;

@layer base {
  * {
    -webkit-tap-highlight-color: transparent;
  }

  body {
    @apply font-sans text-cocoa bg-warm-50;
    -webkit-font-smoothing: antialiased;
    -moz-osx-font-smoothing: grayscale;
  }

  /* 移动端优先，PC 端居中 */
  #root {
    @apply min-h-screen;
    max-width: 414px;
    margin: 0 auto;
    position: relative;
    overflow: hidden;
  }
}

@layer utilities {
  .animation-delay-200 {
    animation-delay: 0.2s;
  }
  .animation-delay-400 {
    animation-delay: 0.4s;
  }
  .animation-delay-600 {
    animation-delay: 0.6s;
  }
  .animation-delay-800 {
    animation-delay: 0.8s;
  }
}
```

---

### Task 5: WelcomePage 欢迎页组件

**Files:**
- Create: `src/pages/WelcomePage.tsx`

- [ ] **Step 1: 创建 WelcomePage 组件（含完整动画）**

```typescript
import { useNavigate } from 'react-router-dom';

function FloatingDecorations() {
  const elements = [
    { char: '💕', left: '10%', size: 'text-2xl', delay: 'animation-delay-200' },
    { char: '✨', left: '75%', size: 'text-xl', delay: 'animation-delay-400' },
    { char: '🌸', left: '85%', size: 'text-2xl', delay: 'animation-delay-600' },
    { char: '💝', left: '20%', size: 'text-xl', delay: 'animation-delay-800' },
    { char: '🌟', left: '60%', size: 'text-lg', delay: '' },
    { char: '💫', left: '40%', size: 'text-xl', delay: 'animation-delay-300' },
    { char: '🫧', left: '90%', size: 'text-lg', delay: 'animation-delay-500' },
    { char: '💗', left: '5%', size: 'text-lg', delay: 'animation-delay-700' },
  ];

  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none">
      {elements.map((el, i) => (
        <span
          key={i}
          className={`absolute bottom-0 ${el.size} ${el.delay} opacity-0`}
          style={{
            left: el.left,
            animation: `floatUp ${6 + (i % 3) * 3}s ease-in-out ${i * 0.8}s infinite`,
          }}
        >
          {el.char}
        </span>
      ))}
    </div>
  );
}

export default function WelcomePage() {
  const navigate = useNavigate();

  const handleStart = () => {
    navigate('/test');
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-warm-50 to-warm-100 flex flex-col items-center justify-center px-8 relative overflow-hidden select-none">
      {/* 漂浮装饰 */}
      <FloatingDecorations />

      {/* 主视觉区 */}
      <div
        className="mb-8 opacity-0"
        style={{ animation: 'fadeInUp 0.6s ease-out 0.1s forwards' }}
      >
        <div className="w-48 h-48 mx-auto bg-gradient-to-br from-coral-400 to-honey rounded-full flex items-center justify-center shadow-lg shadow-coral-400/20">
          <span className="text-7xl">💕</span>
        </div>
      </div>

      {/* 标题区 */}
      <div
        className="text-center mb-4 opacity-0"
        style={{ animation: 'fadeInUp 0.6s ease-out 0.3s forwards' }}
      >
        <h1 className="text-3xl font-bold text-cocoa mb-2 tracking-wide">
          发现你的 <span className="text-coral-400">CP 人格</span>
        </h1>
        <p className="text-rose text-sm">
          15道题 · 2分钟 · 找到最适合你的恋爱关系定位
        </p>
      </div>

      {/* 人格预览标签 */}
      <div
        className="flex gap-2 mb-8 opacity-0"
        style={{ animation: 'fadeInUp 0.6s ease-out 0.45s forwards' }}
      >
        {['💕 恋爱脑', '📋 理性主导', '😤 傲娇王', '🕊️ 洒脱派'].map((tag) => (
          <span
            key={tag}
            className="text-xs bg-white/70 text-cocoa px-2.5 py-1.5 rounded-full shadow-sm"
          >
            {tag}
          </span>
        ))}
      </div>

      {/* CTA 按钮 */}
      <div
        className="w-full max-w-xs mb-6 opacity-0"
        style={{ animation: 'fadeInUp 0.6s ease-out 0.6s forwards' }}
      >
        <button
          onClick={handleStart}
          className="w-full py-4 bg-gradient-to-r from-coral-400 to-coral-500 text-white text-lg font-semibold rounded-2xl shadow-lg shadow-coral-400/30 active:scale-[0.98] hover:scale-[1.02] transition-transform duration-200 animate-pulse-glow"
        >
          ✦ 开始测试 ✦
        </button>
      </div>

      {/* 社交证明 */}
      <div
        className="text-center opacity-0"
        style={{ animation: 'fadeInUp 0.6s ease-out 0.75s forwards' }}
      >
        <p className="text-rose text-xs flex items-center gap-1 justify-center">
          <span>👥</span>
          已有 <span className="text-coral-400 font-semibold">10w+</span> 人找到 CP
        </p>
      </div>
    </div>
  );
}
```

---

### Task 6: App 路由 + 占位页面

**Files:**
- Create: `src/App.tsx`
- Create: `src/pages/TestPage.tsx` (占位)
- Create: `src/pages/ResultPage.tsx` (占位)

- [ ] **Step 1: 创建 App.tsx（路由配置）**

```typescript
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { TestProvider } from './context/TestContext';
import WelcomePage from './pages/WelcomePage';
import TestPage from './pages/TestPage';
import ResultPage from './pages/ResultPage';

export default function App() {
  return (
    <BrowserRouter>
      <TestProvider>
        <Routes>
          <Route path="/" element={<WelcomePage />} />
          <Route path="/test" element={<TestPage />} />
          <Route path="/result/:type" element={<ResultPage />} />
        </Routes>
      </TestProvider>
    </BrowserRouter>
  );
}
```

- [ ] **Step 2: 创建占位 TestPage**

```typescript
import { Link } from 'react-router-dom';

export default function TestPage() {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center text-rose">
      <p>测试页（第二阶段实现）</p>
      <Link to="/" className="mt-4 text-coral-400 underline">返回欢迎页</Link>
    </div>
  );
}
```

- [ ] **Step 3: 创建占位 ResultPage**

```typescript
import { useParams, Link } from 'react-router-dom';

export default function ResultPage() {
  const { type } = useParams();
  return (
    <div className="min-h-screen flex flex-col items-center justify-center text-rose">
      <p>结果页 - 人格: {type}</p>
      <p className="text-xs mt-2">（第三阶段实现）</p>
      <Link to="/" className="mt-4 text-coral-400 underline">返回欢迎页</Link>
    </div>
  );
}
```

---

### Task 7: 应用入口

**Files:**
- Create: `src/main.tsx`

- [ ] **Step 1: 创建 main.tsx**

```typescript
import React from 'react';
import ReactDOM from 'react-dom/client';
import App from './App';
import './index.css';

ReactDOM.createRoot(document.getElementById('root')!).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);
```

---

### Task 8: 验证 — 启动开发服务器

- [ ] **Step 1: 启动 dev server**

Run: `cd e:\AAAA测试文件 && npm run dev`
Expected: Vite dev server 启动成功，终端显示 `http://localhost:5173`

- [ ] **Step 2: 浏览器验证**

在浏览器打开 `http://localhost:5173`，验证：
- 欢迎页完整渲染
- 漂浮装饰动画播放
- 按钮 hover 缩放效果
- 按钮脉冲光晕动画
- 元素依次淡入入场
- 点击"开始测试"跳转到 `/test` 占位页
- 在占位页点击"返回欢迎页"回到 `/`

---

## 自检清单

1. **Spec coverage**: 欢迎页需求全覆盖 —
   - 品牌氛围型设计 ✓ (Task 5: 渐变背景 + 漂浮动画)
   - 主视觉插画区 ✓ (Task 5: 渐变大圆 + emoji)
   - 标题文案 ✓ (Task 5: "发现你的 CP 人格" + "15道题 · 2分钟")
   - CTA 按钮 ✓ (Task 5: 脉冲光晕 + hover 缩放)
   - 社交证明 ✓ (Task 5: "已有 10w+ 人找到 CP")
   - stagger fade-up 入场 ✓ (Task 5: 各元素不同 delay)
   - 温暖治愈配色 ✓ (Task 1: tailwind.config.js 自定义色板)
   - React Router 路由 ✓ (Task 6: App.tsx)
   - TestContext 状态管理 ✓ (Task 3)

2. **Placeholder scan**: 无 TBD/TODO，所有代码完整，占位页面有明确标注。

3. **Type consistency**: 
   - `PersonalityId`、`Personality`、`Question`、`Option`、`TestState` 统一在 `types/index.ts` 定义
   - `TestContext` 导入使用同一套类型
   - 路由 `/result/:type` 中的 `type` 参数对应 `PersonalityId`
