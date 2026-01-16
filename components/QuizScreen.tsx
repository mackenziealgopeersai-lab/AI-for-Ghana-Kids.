
import React, { useState } from 'react';
import { QUIZ_QUESTIONS } from '../constants';
import { QuizResult } from '../types';

interface Props {
  onFinish: (result: QuizResult) => void;
  onBack: () => void;
}

const QuizScreen: React.FC<Props> = ({ onFinish, onBack }) => {
  const [currentIdx, setCurrentIdx] = useState(0);
  const [score, setScore] = useState(0);
  const [selectedOption, setSelectedOption] = useState<number | null>(null);
  const [showFeedback, setShowFeedback] = useState(false);

  const currentQuestion = QUIZ_QUESTIONS[currentIdx];

  const handleOptionClick = (idx: number) => {
    if (showFeedback) return;
    setSelectedOption(idx);
    setShowFeedback(true);
    
    if (idx === currentQuestion.correctIndex) {
      setScore(prev => prev + 1);
    }

    setTimeout(() => {
      if (currentIdx < QUIZ_QUESTIONS.length - 1) {
        setCurrentIdx(prev => prev + 1);
        setSelectedOption(null);
        setShowFeedback(false);
      } else {
        onFinish({ score: score + (idx === currentQuestion.correctIndex ? 1 : 0), total: QUIZ_QUESTIONS.length });
      }
    }, 1500);
  };

  const progressPercent = ((currentIdx) / QUIZ_QUESTIONS.length) * 100;

  return (
    <div className="flex-1 flex flex-col p-6 animate-fadeIn">
      {/* Header */}
      <div className="mb-6">
        <div className="flex justify-between items-center mb-4">
          <button onClick={onBack} className="text-slate-400 font-bold">← Quit</button>
          <span className="text-sm font-bold text-slate-500 uppercase tracking-wider">
            Question {currentIdx + 1} of {QUIZ_QUESTIONS.length}
          </span>
        </div>
        <div className="h-2 w-full bg-slate-100 rounded-full overflow-hidden">
          <div 
            className="h-full bg-yellow-400 transition-all duration-500" 
            style={{ width: `${progressPercent}%` }}
          ></div>
        </div>
      </div>

      <div className="flex-1 space-y-8">
        <h2 className="text-xl font-bold text-slate-800 leading-tight">
          {currentQuestion.question}
        </h2>

        <div className="space-y-3">
          {currentQuestion.options.map((option, i) => {
            let bgColor = "bg-white border-slate-200 hover:border-green-500";
            let textColor = "text-slate-700";

            if (showFeedback) {
              if (i === currentQuestion.correctIndex) {
                bgColor = "bg-green-100 border-green-500 ring-2 ring-green-200";
                textColor = "text-green-800";
              } else if (i === selectedOption) {
                bgColor = "bg-red-100 border-red-500 ring-2 ring-red-200";
                textColor = "text-red-800";
              }
            }

            return (
              <button
                key={i}
                disabled={showFeedback}
                onClick={() => handleOptionClick(i)}
                className={`w-full p-4 text-left border-2 rounded-2xl font-medium transition-all transform active:scale-[0.98] ${bgColor} ${textColor}`}
              >
                <div className="flex items-center gap-3">
                  <span className="w-8 h-8 rounded-full bg-slate-50 flex items-center justify-center text-xs border border-slate-200 font-bold text-slate-400">
                    {String.fromCharCode(65 + i)}
                  </span>
                  {option}
                </div>
              </button>
            );
          })}
        </div>
      </div>

      {showFeedback && (
        <div className="mt-6 text-center animate-bounce">
          {selectedOption === currentQuestion.correctIndex ? (
            <span className="text-green-600 font-bold text-lg">Well done! ⭐</span>
          ) : (
            <span className="text-red-500 font-bold text-lg">Not quite right!</span>
          )}
        </div>
      )}
    </div>
  );
};

export default QuizScreen;
