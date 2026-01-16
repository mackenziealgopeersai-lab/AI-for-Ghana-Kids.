
import React from 'react';

interface Props {
  onStart: () => void;
}

const WelcomeScreen: React.FC<Props> = ({ onStart }) => {
  return (
    <div className="flex-1 flex flex-col p-8 text-center animate-fadeIn">
      <div className="flex-1 flex flex-col items-center justify-center space-y-8">
        <div className="w-24 h-24 bg-yellow-400 rounded-full flex items-center justify-center shadow-lg transform hover:scale-105 transition-transform">
          <span className="text-4xl">🤖</span>
        </div>
        
        <div className="space-y-4">
          <h1 className="text-3xl font-bold text-slate-800">Akwaaba!</h1>
          <p className="text-lg text-slate-600 leading-relaxed">
            Welcome to the AI Learning App for Ghanaian Students.
          </p>
          <p className="text-sm text-slate-500 italic">
            "Learn how machines think in a simple way."
          </p>
        </div>

        <div className="grid grid-cols-2 gap-4 w-full">
          <div className="p-4 bg-red-50 rounded-2xl border border-red-100 text-center">
            <span className="block text-2xl mb-1">📝</span>
            <span className="text-xs font-bold text-red-600">QUIZZES</span>
          </div>
          <div className="p-4 bg-green-50 rounded-2xl border border-green-100 text-center">
            <span className="block text-2xl mb-1">💬</span>
            <span className="text-xs font-bold text-green-600">CHATBOT</span>
          </div>
        </div>
      </div>

      <button 
        onClick={onStart}
        className="w-full py-4 bg-green-600 hover:bg-green-700 text-white font-bold rounded-2xl shadow-lg transform active:scale-95 transition-all mt-8 flex items-center justify-center gap-2"
      >
        Start Learning Now
        <span className="text-xl">➔</span>
      </button>
    </div>
  );
};

export default WelcomeScreen;
