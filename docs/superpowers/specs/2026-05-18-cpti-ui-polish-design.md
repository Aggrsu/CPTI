# CPTI UI 精化 — 设计文档

**日期:** 2026-05-18 | **状态:** 已确认

---

## 一、总览

目标：将全站视觉从"emoji 拼贴"提升为"抽象几何 + SVG 剪影"的精致设计。

| 维度 | Before | After |
|------|--------|-------|
| 视觉元素 | emoji 为主 | CSS 几何形状 + SVG 剪影 |
| 层次 | 单一渐变 + 毛玻璃 | 多层叠压 + 光晕 + 玻璃拟态 |
| 质感 | 扁平色块 | 微阴影 + 半透明叠层 + 渐变 |
| 动画 | 淡入/上浮 | 缓慢旋转 + shimmer + 粒子浮动 |

---

## 二、人格画像重设计（PersonalityPortrait）

### 结构：三层

```
┌────────── 280×320 ──────────┐
│  Layer 1: 几何背景 (CSS)     │  clip-path 形状 + 渐变
│  Layer 2: SVG 角色剪影       │  内联 <svg>，姿态轮廓
│  Layer 3: 粒子装饰 (CSS)     │  div 小圆/三角，缓慢浮动
└──────────────────────────────┘
```

### 恋爱脑 — 柔软波浪 + 依偎双影

- **背景**: 3 个 `rounded-full` 圆角矩形，大小递减、透明度递增，从粉到珊瑚渐变，错位叠加
- **SVG 剪影**: 两人并肩靠头轮廓 — 2 个椭圆头 + 2 条曲线身体 + 底部弧形座
- **粒子**: 8 个粉色小圆点沿波浪线排布，`animate-float` 不同 delay

### 理性主导 — 网格斜线 + 直立单影

- **背景**: `repeating-linear-gradient` 45° 细网格线 + 半透明蓝色叠加层
- **SVG 剪影**: 单人手插口袋直立 — 矩形身躯 + 圆形头 + 直线四肢
- **粒子**: 6 个小方块在网格节点位置，`animate-pulse` 规律闪烁

### 傲娇王 — 尖锐菱形 + 背对交叉手影

- **背景**: 3 个菱形 (`clip-path: polygon(50% 0, 100% 50%, 50% 100%, 0 50%)`) 大小交替、旋转角度不同，紫→粉渐变
- **SVG 剪影**: 人物背对、手臂交叉 — 三角形身体 + 圆形头 + 折线手臂
- **粒子**: 5 个小三角形碎片散布，`animate-float` 随机浮动
- **底部**: 粉色柔光椭圆（内心柔软暗示）

### 洒脱派 — 流线弧 + 行走侧影

- **背景**: 3 条贝塞尔弧线 `border-radius` 非对称椭圆横向排布，绿→天蓝渐变
- **SVG 剪影**: 侧身行走姿态 — 椭圆头 + 斜线身体 + 迈步腿
- **粒子**: 6 个叶形椭圆沿弧线排布，`animate-float` 缓慢漂移

---

## 三、欢迎页优化

| 元素 | 改动 |
|------|------|
| CPTI 标题 | 加 `tracking-[0.3em]` + 上下细线 (`h-[1px] w-12 bg-coral-400/30`) |
| 主视觉 | 替换圆+emoji 为 4 个 CSS 多边形叠层（clip-path）+ 缓慢旋转 |
| 副标题 | 前后加装饰点 `· 2分钟 · 找到最适合你的恋爱关系定位 ·` |
| CTA 按钮 | 加 `ring-2 ring-coral-400/20 ring-offset-2` 玻璃态外环 |
| 漂浮装饰 | emoji 改为几何粒子（圆点 + 菱形 + 三角） |

### 几何主视觉实现

```css
/* 4 层 CSS 多边形交替旋转 */
.layer-1 { clip-path: polygon(25% 0, 100% 25%, 75% 100%, 0 75%); animation: spin 20s linear infinite; }
.layer-2 { clip-path: polygon(0 0, 80% 20%, 100% 80%, 20% 100%); animation: spin 25s linear infinite reverse; }
.layer-3 { clip-path: polygon(50% 0, 100% 50%, 50% 100%, 0 50%); animation: spin 30s linear infinite; }
/* 中心: CPTI 首字母或抽象图标 */
```

---

## 四、测试页优化

| 元素 | 改动 |
|------|------|
| 顶栏 | `backdrop-blur-md` + `bg-warm-50/80` 毛玻璃 |
| 进度条 | 加 shimmer 扫光动画（`bg-gradient-to-r` + `animate-shimmer`） |
| 选项卡片 | `bg-white/80 backdrop-blur-sm` 玻璃态 + `shadow-sm hover:shadow-md` |
| 选中态 | `bg-gradient-to-r from-coral-400 to-coral-500` 微渐变 + `ring-2 ring-coral-400/30` |
| 题号 | 改为 `Q1` 形式，放在小胶囊 `bg-warm-200 rounded-full px-3 py-1` |
| 题目 emoji | 与题号合并到同一行，字号缩小 |

### 进度条 shimmer keyframes

```css
@keyframes shimmer {
  0%   { background-position: -200% 0; }
  100% { background-position: 200% 0; }
}
.shimmer {
  background: linear-gradient(90deg, transparent 0%, rgba(255,255,255,0.4) 50%, transparent 100%);
  background-size: 200% 100%;
  animation: shimmer 2s ease-in-out infinite;
}
```

---

## 五、结果页优化

| 元素 | 改动 |
|------|------|
| ResultCard 容器 | `ring-1 ring-white/60` + `shadow-xl shadow-<人格色>/15` |
| 维度条 | 末端加亮点 `<div className="w-2 h-2 rounded-full bg-white shadow-sm" />` |
| 描述文字 | `leading-loose` + 首字 `text-coral-400 text-lg` |
| 特征标签 | `bg-<人格色>/10 text-<人格色>` 半透明色底 |
| 品牌文字 | 换成小字 `text-xs tracking-wider opacity-40` |

---

## 六、全局微调

### Tailwind 配置补充

在 `tailwind.config.js` 的 `theme.extend.colors` 中补充：

```js
coral: {
  300: '#FCA5A5',
  400: '#F97373',
  500: '#F85C5C',
},
```

在 `theme.extend.animation` 中补充：

```js
'spin-slow': 'spin 20s linear infinite',
'spin-slower': 'spin 30s linear infinite reverse',
'shimmer': 'shimmer 2s ease-in-out infinite',
'float-particle': 'floatParticle 6s ease-in-out infinite',
```

### 新增 keyframes

```css
@keyframes floatParticle {
  0%, 100% { transform: translateY(0) translateX(0); opacity: 0.6; }
  50%      { transform: translateY(-12px) translateX(6px); opacity: 1; }
}

@keyframes shimmer {
  0%   { background-position: -200% 0; }
  100% { background-position: 200% 0; }
}
```

---

## 七、文件变更清单

| 文件 | 操作 | 说明 |
|------|------|------|
| `src/components/PersonalityPortrait.tsx` | 重写 | CSS几何背景 + SVG剪影 + 粒子 |
| `src/components/ResultCard.tsx` | 修改 | 容器样式 + 维度条末端亮点 + 标签半透明 |
| `src/components/DimensionBar.tsx` | 修改 | 末端亮点 |
| `src/components/ShareButton.tsx` | 微调 | 按钮风格统一 |
| `src/pages/WelcomePage.tsx` | 重写 | 几何主视觉 + 标题装饰线 + 粒子替换emoji |
| `src/pages/TestPage.tsx` | 修改 | 玻璃态选项 + shimmer进度条 + 题号胶囊 |
| `src/components/QuestionCard.tsx` | 修改 | 选项卡片玻璃态 + 选中渐变 |
| `src/components/ProgressBar.tsx` | 修改 | shimmer扫光 |
| `src/index.css` | 修改 | 新增 keyframes |
| `tailwind.config.js` | 修改 | 补充颜色 + 动画 |
