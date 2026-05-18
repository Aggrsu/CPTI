import { forwardRef } from 'react';
import type { Personality } from '../types';
import PersonalityPortrait from './PersonalityPortrait';
import DimensionBar from './DimensionBar';
import TypeBadge from './TypeBadge';

interface Props {
  personality: Personality;
  scores: Record<string, number>;
}

const ResultCard = forwardRef<HTMLDivElement, Props>(({ personality, scores }, ref) => {
  const barColor = (() => {
    switch (personality.id) {
      case 'lovebrain': return 'bg-coral-400';
      case 'rational': return 'bg-[#5B7FA5]';
      case 'tsundere': return 'bg-[#7B5EA7]';
      case 'freebird': return 'bg-[#7EC8A0]';
    }
  })();

  const bgGradient = (() => {
    switch (personality.id) {
      case 'lovebrain': return 'from-[#FFF0F0] to-[#FFE0E0]';
      case 'rational': return 'from-[#F0F4F8] to-[#D0DAE8]';
      case 'tsundere': return 'from-[#F5F0FA] to-[#FFE0E0]';
      case 'freebird': return 'from-[#F0F8F4] to-[#E0F0E8]';
    }
  })();

  const shadowColor = (() => {
    switch (personality.id) {
      case 'lovebrain': return 'shadow-xl shadow-coral-400/15';
      case 'rational': return 'shadow-xl shadow-[#5B7FA5]/15';
      case 'tsundere': return 'shadow-xl shadow-[#7B5EA7]/15';
      case 'freebird': return 'shadow-xl shadow-[#7EC8A0]/15';
    }
  })();

  const tagColor = (() => {
    switch (personality.id) {
      case 'lovebrain': return 'text-coral-400 bg-coral-400/10';
      case 'rational': return 'text-[#5B7FA5] bg-[#5B7FA5]/10';
      case 'tsundere': return 'text-[#7B5EA7] bg-[#7B5EA7]/10';
      case 'freebird': return 'text-[#7EC8A0] bg-[#7EC8A0]/10';
    }
  })();

  return (
    <div ref={ref} className={`w-full max-w-sm mx-auto rounded-3xl bg-gradient-to-b ${bgGradient} p-6 ring-1 ring-white/60 ${shadowColor}`}>
      {/* 人格画像 */}
      <PersonalityPortrait type={personality.id} size="large" />

      {/* 人格名称 + tagline */}
      <TypeBadge personality={personality} />

      {/* 维度指标 */}
      <div className="mt-4 space-y-2">
        <DimensionBar label="情感表达" value={scores.expression ?? 0} max={20} color={barColor} />
        <DimensionBar label="关系投入" value={scores.investment ?? 0} max={20} color={barColor} />
        <DimensionBar label="浪漫指数" value={scores.romance ?? 0} max={20} color={barColor} />
        <DimensionBar label="独立指数" value={scores.independence ?? 0} max={20} color={barColor} />
      </div>

      {/* 描述 */}
      <div className="mt-4 text-center">
        <p className="text-sm text-rose leading-loose">{personality.description}</p>
      </div>

      {/* 标签 */}
      <div className="flex flex-wrap gap-2 justify-center mt-3">
        {personality.traits.map((t) => (
          <span key={t} className={`text-xs px-2.5 py-1 rounded-full ${tagColor}`}>
            {t}
          </span>
        ))}
      </div>
    </div>
  );
});

ResultCard.displayName = 'ResultCard';
export default ResultCard;
