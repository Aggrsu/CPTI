import type { Personality, PersonalityId } from '../types';

export const personalities: Record<PersonalityId, Personality> = {
  lovebrain: {
    id: 'lovebrain',
    name: '甜蜜恋爱脑',
    emoji: '💕',
    rarity: 2,
    tagline: '你就是我的全世界',
    description:
      '在恋爱中你全情投入，浪漫是你的本能。你擅长用言语和行动表达爱意，对伴侣需求高度敏感，总是第一时间察觉对方的情绪变化。你的热情让感情充满温度——但要记得，爱人先爱己，别在付出中弄丢了自己。',
    traits: ['浪漫至上', '高表达欲', '需要陪伴', '情感细腻'],
  },
  rational: {
    id: 'rational',
    name: '理性主导者',
    emoji: '📋',
    rarity: 3,
    tagline: '我们的未来我都规划好了',
    description:
      '你用头脑而非冲动经营感情。爱对你来说不是甜言蜜语，而是责任和行动。你擅长规划未来、解决问题、用实际付出来证明真心。伴侣生病时你不会只嘘寒问暖——你会挂号买药煮粥一条龙安排好。你的可靠和担当，比一百句情话都有分量。',
    traits: ['务实可靠', '主动掌控', '行动派', '规划未来'],
  },
  tsundere: {
    id: 'tsundere',
    name: '傲娇嘴硬王',
    emoji: '😤',
    rarity: 4,
    tagline: '谁喜欢你啊…（其实超喜欢）',
    description:
      '嘴上说着"无所谓"，心里比谁都在意。你不会轻易说爱，但每个行动都在悄悄表达。对方迟到你会气炸但嘴上说"没事"，收到惊喜会吐槽"花这钱干嘛"但转头就跟朋友炫耀。了解你的人知道——嘴硬之下藏着最柔软的心，你是最让人欲罢不能的 CP 类型。',
    traits: ['嘴硬心软', '口是心非', '互怼式亲密', '外冷内热'],
  },
  freebird: {
    id: 'freebird',
    name: '自由洒脱派',
    emoji: '🕊️',
    rarity: 1,
    tagline: '爱是并肩走，不是绑一起',
    description:
      '你相信最好的爱情是两人既亲密又独立。不粘人、不查岗、不制造不必要的 drama。你需要自己的空间，也尊重对方的边界。有人觉得你不够爱，其实你是把控制欲换成了信任。你的爱轻盈而持久——像空气，不占地方但不可或缺。',
    traits: ['独立自主', '轻松佛系', '尊重边界', '随缘不黏'],
  },
};
