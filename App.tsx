
import React, { useState, useEffect, useCallback } from 'react';
import { UserProfile, DailyLog, AppState } from './types';
import Onboarding from './components/Onboarding';
import TodayView from './components/TodayView';
import ProgressView from './components/ProgressView';
import DietView from './components/DietView';
import Navigation from './components/Navigation';
import { Activity, LayoutDashboard, Utensils, Info } from 'lucide-react';
import TipsView from './components/TipsView';

const STORAGE_KEY = '60_day_coach_data';

const App: React.FC = () => {
  const [state, setState] = useState<AppState>(() => {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved) {
      return JSON.parse(saved);
    }
    return {
      profile: null,
      logs: [],
      currentDay: 1,
      onboarded: false
    };
  });

  const [activeTab, setActiveTab] = useState<'today' | 'progress' | 'diet' | 'tips'>('today');

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  }, [state]);

  const handleOnboardingComplete = (profile: UserProfile) => {
    setState(prev => ({
      ...prev,
      profile,
      onboarded: true,
      currentDay: 1
    }));
  };

  const updateLog = (log: DailyLog) => {
    setState(prev => {
      const existingIdx = prev.logs.findIndex(l => l.date === log.date);
      let newLogs = [...prev.logs];
      if (existingIdx >= 0) {
        newLogs[existingIdx] = log;
      } else {
        newLogs.push(log);
      }
      return { ...prev, logs: newLogs };
    });
  };

  if (!state.onboarded || !state.profile) {
    return <Onboarding onComplete={handleOnboardingComplete} />;
  }

  const renderContent = () => {
    switch (activeTab) {
      case 'today':
        return <TodayView state={state} updateLog={updateLog} />;
      case 'progress':
        return <ProgressView state={state} />;
      case 'diet':
        return <DietView state={state} />;
      case 'tips':
        return <TipsView />;
      default:
        return <TodayView state={state} updateLog={updateLog} />;
    }
  };

  return (
    <div className="min-h-screen bg-black text-white pb-24 overflow-x-hidden">
      {/* Header */}
      <header className="p-4 bg-zinc-900 border-b border-zinc-800 flex justify-between items-center sticky top-0 z-50">
        <div>
          <h1 className="text-xl font-oswald font-bold text-orange-500 uppercase tracking-tighter">60 DAY COACH</h1>
          <p className="text-xs text-zinc-400">CHAMPION'S MINDSET</p>
        </div>
        <div className="bg-orange-500 text-black px-3 py-1 rounded font-bold text-sm">
          DAY {state.currentDay}
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-md mx-auto p-4">
        {renderContent()}
      </main>

      {/* Bottom Navigation */}
      <Navigation activeTab={activeTab} setActiveTab={setActiveTab} />
    </div>
  );
};

export default App;
