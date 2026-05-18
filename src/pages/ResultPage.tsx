import { useMemo, useRef } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import type { PersonalityId } from '../types';
import { personalities } from '../data/personalities';
import { calculateDimensions } from '../utils/dimensions';
import { useTest } from '../context/TestContext';
import ResultCard from '../components/ResultCard';
import ShareButton from '../components/ShareButton';

export default function ResultPage() {
  const { type } = useParams<{ type: string }>();
  const navigate = useNavigate();
  const { answers, reset } = useTest();
  const cardRef = useRef<HTMLDivElement>(null);

  const personality = personalities[type as PersonalityId];

  const dimensionScores = useMemo(() => {
    if (answers.length === 0) return { expression: 8, investment: 8, romance: 8, independence: 8 };
    return calculateDimensions(answers);
  }, [answers]);

  const handleRetry = () => {
    reset();
    navigate('/');
  };

  if (!personality) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center text-rose gap-4">
        <p>未知人格类型</p>
        <button onClick={handleRetry} className="text-coral-400 underline">
          返回首页
        </button>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-warm-50 flex flex-col items-center px-6 py-8 pb-12 max-w-[414px] mx-auto">
      {/* 结果卡片（同时也是分享截图目标） */}
      <ResultCard ref={cardRef} personality={personality} scores={dimensionScores} />

      {/* 分享按钮 */}
      <div className="mt-6 w-full max-w-sm">
        <ShareButton cardRef={cardRef} />
      </div>

      {/* 重新测试 */}
      <button
        onClick={handleRetry}
        className="mt-4 text-rose text-sm hover:text-coral-400 transition-colors underline underline-offset-4"
      >
        🔄 重新测试
      </button>

      {/* CPTI 品牌 */}
      <p className="mt-8 text-rose text-xs opacity-50">CPTI · 发现你在恋爱中的角色</p>
    </div>
  );
}
