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
