
import React, { useState } from 'react';
import { AppScreen, QuizResult } from './types';
import WelcomeScreen from './components/WelcomeScreen';
import ChatbotScreen from './components/ChatbotScreen';
import QuizScreen from './components/QuizScreen';
import ResultsScreen from './components/ResultsScreen';

const App: React.FC = () => {
  const [screen, setScreen] = useState<AppScreen>('welcome');
  const [lastQuizResult, setLastQuizResult] = useState<QuizResult | null>(null);

  const navigateTo = (newScreen: AppScreen) => {
    setScreen(newScreen);
  };

  const handleQuizFinish = (result: QuizResult) => {
    setLastQuizResult(result);
    setScreen('results');
  };

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col items-center justify-center p-4">
      <div className="w-full max-w-md bg-white rounded-3xl shadow-xl overflow-hidden min-h-[600px] flex flex-col border border-slate-100">
        {screen === 'welcome' && (
          <WelcomeScreen onStart={() => navigateTo('chatbot')} />
        )}
        
        {screen === 'chatbot' && (
          <ChatbotScreen 
            onNext={() => navigateTo('quiz')} 
            onBack={() => navigateTo('welcome')} 
          />
        )}
        
        {screen === 'quiz' && (
          <QuizScreen 
            onFinish={handleQuizFinish} 
            onBack={() => navigateTo('chatbot')} 
          />
        )}
        
        {screen === 'results' && lastQuizResult && (
          <ResultsScreen 
            result={lastQuizResult} 
            onRestart={() => navigateTo('welcome')} 
            onTryChatAgain={() => navigateTo('chatbot')}
          />
        )}
      </div>
      
      <footer className="mt-8 text-slate-400 text-sm font-medium flex gap-2">
        <span className="w-4 h-4 rounded-full bg-red-600"></span>
        <span className="w-4 h-4 rounded-full bg-yellow-400"></span>
        <span className="w-4 h-4 rounded-full bg-green-600"></span>
        Learning AI in Ghana
      </footer>
    </div>
  );
};

export default App;
