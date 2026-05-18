import type { Question } from '../types';

export const questions: Question[] = [
  {
    id: 1,
    text: '约会时对方迟到半小时，你会？',
    emoji: '😤',
    options: [
      { text: '嘴上说没事但心里气炸了', emoji: '😤', scores: { lovebrain: 1, rational: 0, tsundere: 2, freebird: 0 } },
      { text: '趁这时间打完两把游戏', emoji: '😌', scores: { lovebrain: 0, rational: 0, tsundere: 1, freebird: 2 } },
      { text: '担心对方是不是出什么事了', emoji: '🥰', scores: { lovebrain: 2, rational: 1, tsundere: 0, freebird: 0 } },
    ],
  },
  {
    id: 2,
    text: 'crush 突然不回消息一整天，你会？',
    emoji: '📵',
    options: [
      { text: '连发好几条消息追问', emoji: '😫', scores: { lovebrain: 2, rational: 0, tsundere: 1, freebird: 0 } },
      { text: '冷静分析是不是自己说错话', emoji: '🤔', scores: { lovebrain: 1, rational: 2, tsundere: 0, freebird: 0 } },
      { text: '无所谓，该干嘛干嘛', emoji: '😎', scores: { lovebrain: 0, rational: 1, tsundere: 0, freebird: 2 } },
    ],
  },
  {
    id: 3,
    text: '对方给你准备了惊喜，你会？',
    emoji: '🎁',
    options: [
      { text: '感动到哭，立刻发朋友圈', emoji: '😭', scores: { lovebrain: 2, rational: 0, tsundere: 1, freebird: 0 } },
      { text: '"花这钱干嘛…"但其实超开心', emoji: '😐', scores: { lovebrain: 1, rational: 0, tsundere: 2, freebird: 0 } },
      { text: '开心但盘算下次回什么礼', emoji: '🤓', scores: { lovebrain: 0, rational: 2, tsundere: 0, freebird: 1 } },
    ],
  },
  {
    id: 4,
    text: '恋爱纪念日怎么过？',
    emoji: '💝',
    options: [
      { text: '精心策划一整天约会行程', emoji: '🎀', scores: { lovebrain: 2, rational: 1, tsundere: 0, freebird: 0 } },
      { text: '一束花+手写信就够了', emoji: '💐', scores: { lovebrain: 1, rational: 0, tsundere: 2, freebird: 0 } },
      { text: '随便吃个饭，在一起就好', emoji: '🍜', scores: { lovebrain: 0, rational: 1, tsundere: 0, freebird: 2 } },
    ],
  },
  {
    id: 5,
    text: '对方提分手，你会？',
    emoji: '💔',
    options: [
      { text: '崩溃大哭，拼命挽留', emoji: '😭', scores: { lovebrain: 2, rational: 0, tsundere: 1, freebird: 0 } },
      { text: '"分就分"转身后偷偷哭', emoji: '😤', scores: { lovebrain: 0, rational: 0, tsundere: 2, freebird: 1 } },
      { text: '冷静问原因，体面告别', emoji: '😐', scores: { lovebrain: 0, rational: 2, tsundere: 0, freebird: 1 } },
    ],
  },
  {
    id: 6,
    text: '喜欢的人夸了别的异性，你会？',
    emoji: '😒',
    options: [
      { text: '当场黑脸但死不承认吃醋', emoji: '😒', scores: { lovebrain: 1, rational: 0, tsundere: 2, freebird: 0 } },
      { text: '"哦是吗那你去追TA啊"', emoji: '🙄', scores: { lovebrain: 0, rational: 0, tsundere: 2, freebird: 1 } },
      { text: '默默记下那个人的特点', emoji: '🧐', scores: { lovebrain: 1, rational: 2, tsundere: 0, freebird: 0 } },
    ],
  },
  {
    id: 7,
    text: '第一次约会选什么地方？',
    emoji: '💕',
    options: [
      { text: '浪漫法餐厅，烛光晚餐', emoji: '🕯️', scores: { lovebrain: 2, rational: 1, tsundere: 0, freebird: 0 } },
      { text: '电影院+逛吃经典组合', emoji: '🎬', scores: { lovebrain: 0, rational: 2, tsundere: 1, freebird: 0 } },
      { text: '随便走走喝杯咖啡', emoji: '☕', scores: { lovebrain: 1, rational: 0, tsundere: 0, freebird: 2 } },
    ],
  },
  {
    id: 8,
    text: '恋爱中最受不了什么？',
    emoji: '😣',
    options: [
      { text: '对方忽冷忽热回消息慢', emoji: '📵', scores: { lovebrain: 2, rational: 0, tsundere: 1, freebird: 0 } },
      { text: '对方做事没计划临时抱佛脚', emoji: '🗓️', scores: { lovebrain: 0, rational: 2, tsundere: 1, freebird: 0 } },
      { text: '对方太粘人没有个人空间', emoji: '🔗', scores: { lovebrain: 0, rational: 1, tsundere: 0, freebird: 2 } },
    ],
  },
  {
    id: 9,
    text: '吵架后你通常会怎么做？',
    emoji: '💢',
    options: [
      { text: '主动道歉求和，不想冷战', emoji: '🙇', scores: { lovebrain: 2, rational: 0, tsundere: 0, freebird: 1 } },
      { text: '等对方先开口，虽然心里很慌', emoji: '💪', scores: { lovebrain: 1, rational: 0, tsundere: 2, freebird: 0 } },
      { text: '冷静一下再说，急不来', emoji: '🧘', scores: { lovebrain: 0, rational: 2, tsundere: 0, freebird: 1 } },
    ],
  },
  {
    id: 10,
    text: '对象偷偷翻你手机，你会？',
    emoji: '📱',
    options: [
      { text: '为了表示坦荡随TA翻', emoji: '🤲', scores: { lovebrain: 2, rational: 0, tsundere: 0, freebird: 1 } },
      { text: '"翻够了没？密码也告诉你？"', emoji: '😏', scores: { lovebrain: 0, rational: 1, tsundere: 2, freebird: 0 } },
      { text: '严肃沟通信任问题', emoji: '🗣️', scores: { lovebrain: 0, rational: 2, tsundere: 0, freebird: 1 } },
    ],
  },
  {
    id: 11,
    text: '对方生病了，你会？',
    emoji: '🤒',
    options: [
      { text: '立刻请假寸步不离陪TA', emoji: '🏃', scores: { lovebrain: 2, rational: 1, tsundere: 0, freebird: 0 } },
      { text: '嘴上说"多大点事"但已在路上', emoji: '😤', scores: { lovebrain: 1, rational: 0, tsundere: 2, freebird: 0 } },
      { text: '挂号买药煮粥一条龙安排好', emoji: '🍲', scores: { lovebrain: 1, rational: 2, tsundere: 0, freebird: 0 } },
    ],
  },
  {
    id: 12,
    text: '恋爱中你的朋友圈发什么？',
    emoji: '📷',
    options: [
      { text: '频繁发合照秀恩爱', emoji: '📱', scores: { lovebrain: 2, rational: 0, tsundere: 1, freebird: 0 } },
      { text: '偶尔发但配文很高冷', emoji: '😏', scores: { lovebrain: 0, rational: 1, tsundere: 2, freebird: 0 } },
      { text: '几乎不发，两人事两人知', emoji: '🤫', scores: { lovebrain: 0, rational: 1, tsundere: 0, freebird: 2 } },
    ],
  },
  {
    id: 13,
    text: '对方父母不太喜欢你，你会？',
    emoji: '😰',
    options: [
      { text: '加倍努力一定要让他们改观', emoji: '💪', scores: { lovebrain: 2, rational: 1, tsundere: 0, freebird: 0 } },
      { text: '"无所谓又不是跟他们谈恋爱"', emoji: '😐', scores: { lovebrain: 0, rational: 0, tsundere: 2, freebird: 1 } },
      { text: '理性分析原因制定改善计划', emoji: '📝', scores: { lovebrain: 1, rational: 2, tsundere: 0, freebird: 0 } },
    ],
  },
  {
    id: 14,
    text: '在一起久了觉得平淡，你会？',
    emoji: '🌊',
    options: [
      { text: '策划旅行或新鲜活动重燃激情', emoji: '✈️', scores: { lovebrain: 2, rational: 0, tsundere: 1, freebird: 0 } },
      { text: '平淡很正常，细水长流才是真', emoji: '🌊', scores: { lovebrain: 0, rational: 2, tsundere: 0, freebird: 1 } },
      { text: '需要独处时间找回自己', emoji: '🏔️', scores: { lovebrain: 0, rational: 1, tsundere: 0, freebird: 2 } },
    ],
  },
  {
    id: 15,
    text: '恋爱中你更像什么角色？',
    emoji: '🎭',
    options: [
      { text: '被宠的小公主/小王子', emoji: '👑', scores: { lovebrain: 2, rational: 0, tsundere: 1, freebird: 0 } },
      { text: '负责掌舵的船长', emoji: '⚓', scores: { lovebrain: 1, rational: 2, tsundere: 0, freebird: 0 } },
      { text: '并肩同行的伙伴', emoji: '🤝', scores: { lovebrain: 0, rational: 1, tsundere: 0, freebird: 2 } },
    ],
  },
];
