import { useState, useEffect, useCallback } from 'react';
import type { Question } from '../types';

interface Props {
  question: Question;
  questionIndex: number;
  onSelect: (choiceIndex: number) => void;
}

export default function QuestionCard({ question, questionIndex, onSelect }: Props) {
  const [selected, setSelected] = useState<number | null>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    setSelected(null);
    setVisible(false);
    const timer = setTimeout(() => setVisible(true), 50);
    return () => clearTimeout(timer);
  }, [questionIndex]);

  const handleSelect = useCallback(
    (idx: number) => {
      if (selected !== null) return;
      setSelected(idx);
      setTimeout(() => onSelect(idx), 300);
    },
    [selected, onSelect],
  );

  return (
    <div
      className="w-full transition-all duration-300 ease-out"
      style={{
        transform: visible ? 'translateX(0)' : 'translateX(50%)',
        opacity: visible ? 1 : 0,
      }}
    >
      {/* 题目 */}
      <div className="text-center mb-6">
        <span className="text-5xl block mb-3">{question.emoji}</span>
        <h2 className="text-xl font-semibold text-cocoa leading-relaxed">
          {question.text}
        </h2>
      </div>

      {/* 选项 */}
      <div className="flex flex-col gap-3">
        {question.options.map((opt, idx) => {
          const isSelected = selected === idx;
          return (
            <button
              key={idx}
              onClick={() => handleSelect(idx)}
              className={`w-full text-left p-4 rounded-2xl border-2 transition-all duration-200 active:scale-[0.98] ${
                isSelected
                  ? 'bg-gradient-to-r from-coral-400 to-coral-500 border-coral-400 text-white shadow-lg shadow-coral-400/30 scale-[1.02] ring-2 ring-coral-400/30'
                  : 'bg-white/80 backdrop-blur-sm border-warm-200/60 text-cocoa shadow-sm hover:shadow-md hover:border-coral-400/40'
              }`}
            >
              <span className="text-xl mr-3 align-middle">{opt.emoji}</span>
              <span className="align-middle">{opt.text}</span>
            </button>
          );
        })}
      </div>
    </div>
  );
}
