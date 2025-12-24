
import React from 'react';
import { Activity, LayoutDashboard, Utensils, Info } from 'lucide-react';

interface NavigationProps {
  activeTab: 'today' | 'progress' | 'diet' | 'tips';
  setActiveTab: (tab: 'today' | 'progress' | 'diet' | 'tips') => void;
}

const Navigation: React.FC<NavigationProps> = ({ activeTab, setActiveTab }) => {
  const tabs = [
    { id: 'today', icon: Activity, label: 'Today' },
    { id: 'diet', icon: Utensils, label: 'Diet' },
    { id: 'progress', icon: LayoutDashboard, label: 'Progress' },
    { id: 'tips', icon: Info, label: 'Tips' },
  ];

  return (
    <nav className="fixed bottom-0 left-0 right-0 bg-zinc-950 border-t border-zinc-800 px-4 py-2 flex justify-around items-center z-50">
      {tabs.map((tab) => {
        const Icon = tab.icon;
        const isActive = activeTab === tab.id;
        return (
          <button
            key={tab.id}
            onClick={() => setActiveTab(tab.id as any)}
            className={`flex flex-col items-center p-2 transition-colors ${
              isActive ? 'text-orange-500' : 'text-zinc-500 hover:text-zinc-300'
            }`}
          >
            <Icon size={24} strokeWidth={isActive ? 2.5 : 2} />
            <span className="text-[10px] mt-1 font-semibold uppercase">{tab.label}</span>
          </button>
        );
      })}
    </nav>
  );
};

export default Navigation;
