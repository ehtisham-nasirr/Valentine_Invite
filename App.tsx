
import React, { useState, useCallback } from 'react';
import { Step } from './types';
import { HeartBackground } from './components/HeartBackground';
import { RunawayButton } from './components/RunawayButton';
import loveImage from './assets/love.jpg';
import readyImage from './assets/ready.jpg';
import dateImage from './assets/date.jpg';
import finalImage from './assets/final.jpg';

const App: React.FC = () => {
  const [currentStep, setCurrentStep] = useState<Step>(Step.VALENTINE_QUESTION);

  const handleYes = useCallback(() => {
    if (currentStep === Step.VALENTINE_QUESTION) {
      setCurrentStep(Step.READY_QUESTION);
    } else if (currentStep === Step.READY_QUESTION) {
      setCurrentStep(Step.DATE_QUESTION);
    } else if (currentStep === Step.DATE_QUESTION) {
      setCurrentStep(Step.FINAL);
    }
  }, [currentStep]);

  const renderContent = () => {
    switch (currentStep) {
      case Step.VALENTINE_QUESTION:
        return (
          <div className="flex flex-col items-center justify-center animate-in fade-in duration-700">
            <div className="mb-8 text-center">
              <img
                src={loveImage}
                alt="Love"
                className="w-64 h-64 rounded-2xl shadow-2xl object-cover mb-10 border-4 border-white mx-auto"
              />
              <h1 className="text-4xl md:text-6xl font-pacifico text-rose-600 mb-8">
                Will you be my valentine?
              </h1>
              <p className="text-slate-500 italic text-lg">I promise to love you forever...</p>
            </div>
            <div className="flex gap-6 items-center mt-4">
              <button
                onClick={handleYes}
                className="px-10 py-3 bg-rose-500 hover:bg-rose-600 text-white rounded-full font-bold text-lg shadow-lg hover:shadow-rose-300 transform hover:scale-110 transition-all duration-200"
              >
                Yes! ❤️
              </button>
              <RunawayButton key={`btn-no-${currentStep}`} label="No" />
            </div>
          </div>
        );

      case Step.READY_QUESTION:
        return (
          <div className="flex flex-col items-center justify-center animate-in slide-in-from-right duration-700">
            <div className="mb-8 text-center">
              <img
                src={readyImage}
                alt="Excitement"
                className="w-64 h-64 rounded-2xl shadow-2xl object-cover mb-10 border-4 border-white mx-auto"
              />
              <h1 className="text-4xl md:text-6xl font-pacifico text-rose-600 mb-8">
                Love! Let's make this day full of love, happiness and Quality time?
              </h1>
              <p className="text-slate-500 italic text-lg"> Please be with me this time to make countless memories...</p>
            </div>
            <div className="flex gap-6 items-center mt-4">
              <button
                onClick={handleYes}
                className="px-10 py-3 bg-rose-500 hover:bg-rose-600 text-white rounded-full font-bold text-lg shadow-lg hover:shadow-rose-300 transform hover:scale-110 transition-all duration-200"
              >
                Yes, I am! ✨
              </button>
              <RunawayButton key={`btn-no-${currentStep}`} label="No" />
            </div>
          </div>
        );

      case Step.DATE_QUESTION:
        return (
          <div className="flex flex-col items-center justify-center animate-in slide-in-from-right duration-700">
            <div className="mb-8 text-center">
              <img
                src={dateImage}
                alt="Calendar"
                className="w-64 h-64 rounded-2xl shadow-2xl object-cover mb-10 border-4 border-white mx-auto"
              />
              <h1 className="text-3xl md:text-5xl font-pacifico text-rose-600 mb-8 px-4 leading-relaxed">
                Let's meet between 11th to 13th Feb 2026!
              </h1>
              <div className="bg-rose-100 p-4 rounded-xl inline-block mt-4 mb-2 shadow-inner">
                <p className="text-rose-700 font-bold text-lg">Mark your calendar! 📅</p>
              </div>
            </div>
            <div className="flex flex-col sm:flex-row gap-6 items-center mt-6">
              <button
                onClick={handleYes}
                className="px-10 py-3 bg-rose-500 hover:bg-rose-600 text-white rounded-full font-bold text-lg shadow-lg hover:shadow-rose-300 transform hover:scale-110 transition-all duration-200 order-1 sm:order-2"
              >
                Ok, I'm very excited! 😍
              </button>
              <div className="order-2 sm:order-1">
                <RunawayButton key={`btn-no-${currentStep}`} label="Ok" />
              </div>
            </div>
          </div>
        );

      case Step.FINAL:
        return (
          <div className="flex flex-col items-center justify-center animate-in zoom-in duration-1000 p-2 text-center">
            <div className="relative mb-6">
              <div className="absolute inset-0 bg-rose-400 blur-3xl opacity-20 rounded-full animate-pulse"></div>
              <img
                src={finalImage}
                alt="Together Forever"
                className="w-48 h-48 md:w-64 md:h-64 rounded-full shadow-[0_0_40px_rgba(244,63,94,0.3)] object-cover border-4 md:border-8 border-white relative z-10 mx-auto"
              />
            </div>
            <h1 className="text-3xl md:text-5xl font-pacifico text-rose-600 mb-6 drop-shadow-md leading-tight px-4">
              Love you alot Janah mery Paru bachy ❤️
            </h1>
            <p className="text-rose-400 text-xl font-medium animate-bounce mt-2">
              Forever and Always.
            </p>
            <div className="mt-8 flex gap-3">
              {Array.from({ length: 5 }).map((_, i) => (
                <span key={i} className="text-3xl animate-pulse" style={{ animationDelay: `${i * 0.2}s` }}>❤️</span>
              ))}
            </div>
          </div>
        );
    }
  };

  return (
    <div className="min-h-screen w-full flex items-center justify-center p-4 relative overflow-hidden">
      <HeartBackground />
      <main className="z-10 max-w-2xl w-full">
        {renderContent()}
      </main>

      {/* Footer Branding */}
      <footer className="fixed bottom-4 left-0 right-0 text-center text-rose-300 text-sm opacity-50 pointer-events-none">
        from one Daddu to another Daddu 🐸🌹
      </footer>
    </div>
  );
};

export default App;
