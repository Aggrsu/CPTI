# CPTI 第二阶段：测试页 + 算法 — 设计文档

**日期:** 2026-05-18 | **状态:** 已确认

---

## 一、测试页 UI

```
┌──────────────────────────────┐
│  ← 返回         1/15        │  顶栏（固定，sticky top-0）
│  ═══════════════░░░░░░░░░░  │  进度条（主色填充）
│                              │
│     😤                      │  题号 emoji
│     约会时对方迟到半小时      │  题目（大字号居中）
│     你会？                   │
│                              │
│  ┌─────────────────────────┐ │
│  │ 😤 嘴上说没事但心里气炸  │ │  选项 A
│  └─────────────────────────┘ │
│  ┌─────────────────────────┐ │
│  │ 😌 趁这时间打完两把游戏  │ │  选项 B
│  └─────────────────────────┘ │
│  ┌─────────────────────────┐ │
│  │ 🥰 担心对方是不是出事   │ │  选项 C
│  └─────────────────────────┘ │
└──────────────────────────────┘
```

### 交互规格

| 操作 | 效果 |
|------|------|
| 点击选项 | 选项背景变 coral-400，弹性缩放 → 300ms 后自动切下一题 |
| 切题动画 | 整题卡片从右侧滑入（translateX 50% → 0，300ms） |
| 进度条 | 渐变色填充，从 0% → 100%（`(currentStep/15)*100%`） |
| 返回按钮 | 弹出确认弹窗"确定放弃测试吗？"，确认后回 `/` |
| 最后一题 | 点击选项 → navigate 到 `/result/:type` |

---

## 二、15 道题目（完整数据）

### 题 1 — 约会时对方迟到半小时
- A 😤 嘴上说没事但心里气炸了 → tsundere+2, lovebrain+1
- B 😌 趁这时间打完两把游戏 → freebird+2, tsundere+1
- C 🥰 担心对方是不是出什么事了 → lovebrain+2, rational+1

### 题 2 — crush 突然不回消息一整天
- A 😫 连发好几条消息追问 → lovebrain+2, tsundere+1
- B 🤔 冷静分析是不是自己说错话 → rational+2, lovebrain+1
- C 😎 无所谓该干嘛干嘛 → freebird+2, rational+1

### 题 3 — 对方给你准备了惊喜
- A 😭 感动到哭立刻发朋友圈 → lovebrain+2, tsundere+1
- B 😐 "花这钱干嘛…"但其实超开心 → tsundere+2, lovebrain+1
- C 🤓 开心但盘算下次回什么礼 → rational+2, freebird+1

### 题 4 — 恋爱纪念日怎么过
- A 🎀 精心策划一整天约会行程 → lovebrain+2, rational+1
- B 💐 一束花+手写信就够了 → tsundere+2, lovebrain+1
- C 🍜 随便吃个饭在一起就好 → freebird+2, rational+1

### 题 5 — 对方提分手
- A 😭 崩溃大哭拼命挽留 → lovebrain+2, tsundere+1
- B 😤 "分就分"转身后偷偷哭 → tsundere+2, freebird+1
- C 😐 冷静问原因体面告别 → rational+2, freebird+1

### 题 6 — 喜欢的人夸了别的异性
- A 😒 当场黑脸但死不承认吃醋 → tsundere+2, lovebrain+1
- B 🙄 "哦是吗那你去追TA啊" → tsundere+2, freebird+1
- C 🧐 默默记下那个人的特点 → rational+2, lovebrain+1

### 题 7 — 第一次约会选什么地方
- A 🕯️ 浪漫法餐厅烛光晚餐 → lovebrain+2, rational+1
- B 🎬 电影院+逛吃经典组合 → rational+2, tsundere+1
- C ☕ 随便走走喝杯咖啡 → freebird+2, lovebrain+1

### 题 8 — 恋爱中最受不了什么
- A 📵 对方忽冷忽热回消息慢 → lovebrain+2, tsundere+1
- B 🗓️ 对方做事没计划临时抱佛脚 → rational+2, tsundere+1
- C 🔗 对方太粘人没有个人空间 → freebird+2, rational+1

### 题 9 — 吵架后通常会怎么做
- A 🙇 主动道歉求和不想冷战 → lovebrain+2, freebird+1
- B 💪 等对方先开口虽然心里很慌 → tsundere+2, lovebrain+1
- C 🧘 冷静一下再说急不来 → rational+2, freebird+1

### 题 10 — 对象偷偷翻你手机
- A 🤲 为了表示坦荡随TA翻 → lovebrain+2, freebird+1
- B 😏 "翻够了没？密码也告诉你？" → tsundere+2, rational+1
- C 🗣️ 严肃沟通信任问题 → rational+2, freebird+1

### 题 11 — 对方生病了
- A 🏃 立刻请假寸步不离陪TA → lovebrain+2, rational+1
- B 😤 嘴上说"多大点事"但已在路上 → tsundere+2, lovebrain+1
- C 🍲 挂号买药煮粥一条龙安排好 → rational+2, lovebrain+1

### 题 12 — 恋爱中朋友圈发什么
- A 📱 频繁发合照秀恩爱 → lovebrain+2, tsundere+1
- B 😏 偶尔发但配文很高冷 → tsundere+2, rational+1
- C 🤫 几乎不发两人事两人知 → freebird+2, rational+1

### 题 13 — 对方父母不太喜欢你
- A 💪 加倍努力一定要让他们改观 → lovebrain+2, rational+1
- B 😐 "无所谓又不是跟他们谈恋爱" → tsundere+2, freebird+1
- C 📝 理性分析原因制定改善计划 → rational+2, lovebrain+1

### 题 14 — 在一起久了觉得平淡
- A ✈️ 策划旅行或新鲜活动重燃激情 → lovebrain+2, tsundere+1
- B 🌊 平淡很正常细水长流才是真 → rational+2, freebird+1
- C 🏔️ 需要独处时间找回自己 → freebird+2, rational+1

### 题 15 — 恋爱中你像什么角色
- A 👑 被宠的小公主/小王子 → lovebrain+2, tsundere+1
- B ⚓ 负责掌舵的船长 → rational+2, lovebrain+1
- C 🤝 并肩同行的伙伴 → freebird+2, rational+1

---

## 三、算法设计

### 计分

```
answers: number[]  // 15 个选项索引 (0-based)

result = questions.reduce((scores, q, i) => {
  const choice = q.options[answers[i]];
  for (const [type, pts] of Object.entries(choice.scores)) {
    scores[type] += pts;
  }
  return scores;
}, { lovebrain: 0, rational: 0, tsundere: 0, freebird: 0 });
```

最高分人格 = 结果

### 平局处理

稀有度权重（高 → 低）：**傲娇王 (4) > 理性主导 (3) > 恋爱脑 (2) > 洒脱派 (1)**

---

## 四、文件变更

| 文件 | 操作 | 说明 |
|------|------|------|
| `src/data/questions.ts` | 新建 | 15 道题完整数据 |
| `src/utils/calculator.ts` | 新建 | 人格计算 + 平局处理 |
| `src/components/ProgressBar.tsx` | 新建 | 顶部进度条组件 |
| `src/components/QuestionCard.tsx` | 新建 | 题目卡片（含切入动画） |
| `src/pages/TestPage.tsx` | 修改 | 替换占位内容，实现测试页 |
| `src/types/index.ts` | 修改 | 补充 emoji 字段到 Question |

---

## 五、状态流

```
TestPage
  │
  ├── currentStep: 0-14 (对应 15 题)
  │
  ├── QuestionCard
  │     └── 点击选项 → setAnswer(idx, choice) → currentStep++
  │
  ├── ProgressBar
  │     └── (currentStep / 15) * 100%
  │
  └── currentStep === 15
        → calculateResult(answers)
        → setResult(type)
        → navigate('/result/' + type)
```
