
import React from 'react';
import { QuizResult } from '../types';

interface Props {
  result: QuizResult;
  onRestart: () => void;
  onTryChatAgain: () => void;
}

const ResultsScreen: React.FC<Props> = ({ result, onRestart, onTryChatAgain }) => {
  const percentage = Math.round((result.score / result.total) * 100);
  
  let message = "Keep trying!";
  let emoji = "💪";
  if (percentage === 100) {
    message = "Brilliant! You are an AI expert!";
    emoji = "🏆";
  } else if (percentage >= 60) {
    message = "Great work! You learned a lot.";
    emoji = "🌟";
  }

  return (
    <div className="flex-1 flex flex-col items-center justify-center p-8 text-center animate-fadeIn">
      <div className="space-y-6 w-full">
        <div className="text-6xl mb-4">{emoji}</div>
        
        <h2 className="text-3xl font-bold text-slate-800">Quiz Finished!</h2>
        
        <div className="bg-slate-50 border border-slate-100 rounded-3xl p-8 shadow-inner">
          <div className="text-5xl font-black text-green-600 mb-2">
            {result.score}/{result.total}
          </div>
          <p className="text-slate-500 font-medium uppercase tracking-widest text-xs">
            Final Score
          </p>
        </div>

        <p className="text-lg text-slate-600 font-medium px-4">
          {message}
        </p>

        <div className="space-y-3 pt-4">
          <button 
            onClick={onTryChatAgain}
            className="w-full py-4 bg-green-600 hover:bg-green-700 text-white font-bold rounded-2xl transition-all shadow-md"
          >
            Ask Kwame More Questions
          </button>
          <button 
            onClick={onRestart}
            className="w-full py-4 bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold rounded-2xl transition-all"
          >
            Back to Home
          </button>
        </div>
      </div>
    </div>
  );
};

export default ResultsScreen;
