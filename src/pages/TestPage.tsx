import { useState, useCallback } from 'react';
import { useNavigate } from 'react-router-dom';
import { useTest } from '../context/TestContext';
import { questions } from '../data/questions';
import { calculateResult } from '../utils/calculator';
import ProgressBar from '../components/ProgressBar';
import QuestionCard from '../components/QuestionCard';

export default function TestPage() {
  const navigate = useNavigate();
  const { currentStep, answers, setAnswer, setResult, reset } = useTest();
  const [showConfirm, setShowConfirm] = useState(false);

  const handleSelect = useCallback(
    (choiceIndex: number) => {
      setAnswer(currentStep, choiceIndex);

      if (currentStep >= questions.length - 1) {
        const finalAnswers = [...answers];
        finalAnswers[currentStep] = choiceIndex;
        const type = calculateResult(finalAnswers);
        setResult(type);
        setTimeout(() => navigate(`/result/${type}`), 400);
      }
    },
    [currentStep, answers, setAnswer, setResult, navigate],
  );

  const handleBack = () => {
    if (currentStep > 0 && answers.length > 0) {
      setShowConfirm(true);
    } else {
      reset();
      navigate('/');
    }
  };

  const handleConfirmQuit = () => {
    reset();
    navigate('/');
  };

  if (currentStep >= questions.length) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-warm-50">
        <p className="text-cocoa text-lg animate-pulse">正在分析你的 CP 人格...</p>
      </div>
    );
  }

  const question = questions[currentStep];

  return (
    <div className="min-h-screen bg-warm-50 flex flex-col">
      {/* 顶栏 */}
      <div className="sticky top-0 z-10 bg-warm-50/80 backdrop-blur-md">
        <div className="flex items-center justify-between px-4 py-3 max-w-[414px] mx-auto w-full">
          <button
            onClick={handleBack}
            className="text-cocoa hover:text-coral-400 transition-colors text-lg px-1"
          >
            ← 返回
          </button>
          <span className="text-xs text-rose bg-warm-200/60 px-3 py-1 rounded-full">
            Q{currentStep + 1}/{questions.length}
          </span>
        </div>
        <div className="px-4 pb-3 max-w-[414px] mx-auto w-full">
          <ProgressBar current={currentStep} total={questions.length} />
        </div>
      </div>

      {/* 题目区 */}
      <div className="flex-1 flex items-center px-6 pb-8 max-w-[414px] mx-auto w-full">
        <QuestionCard
          question={question}
          questionIndex={currentStep}
          onSelect={handleSelect}
        />
      </div>

      {/* 确认弹窗 */}
      {showConfirm && (
        <div className="fixed inset-0 z-20 flex items-center justify-center bg-black/30 backdrop-blur-sm">
          <div className="bg-white rounded-2xl p-6 mx-8 shadow-xl text-center max-w-xs">
            <p className="text-cocoa text-lg font-semibold mb-2">确定放弃测试吗？</p>
            <p className="text-rose text-sm mb-5">当前进度不会保存</p>
            <div className="flex gap-3">
              <button
                onClick={() => setShowConfirm(false)}
                className="flex-1 py-2.5 text-rose border border-warm-200 rounded-xl hover:bg-warm-50 transition-colors"
              >
                继续测试
              </button>
              <button
                onClick={handleConfirmQuit}
                className="flex-1 py-2.5 bg-coral-400 text-white rounded-xl hover:bg-coral-500 transition-colors"
              >
                确定放弃
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
