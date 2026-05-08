
import React from 'react';
import type { TabId } from '../types';

interface Props {
  activeTab: TabId;
  setActiveTab: (tab: TabId) => void;
  savedCount: number;
}

const tabs: { id: TabId; label: string; icon: string }[] = [
  { id: 'home', label: 'Home', icon: '🏠' },
  { id: 'search', label: 'Search', icon: '🔍' },
  { id: 'hub', label: 'My Hub', icon: '❤️' },
  { id: 'profile', label: 'Profile', icon: '👤' },
  { id: 'chat', label: 'AI Chat', icon: '💬' },
  { id: 'essay', label: 'Essays', icon: '✏️' },
];

const Navigation: React.FC<Props> = ({ activeTab, setActiveTab, savedCount }) => {
  return (
    <>
      {/* Top nav – desktop */}
      <nav className="hidden md:flex fixed top-0 left-0 right-0 z-50 bg-slate-900/95 backdrop-blur-md border-b border-slate-800 h-16 items-center px-6 gap-2">
        <div className="flex items-center gap-2 mr-8 flex-shrink-0">
          <span className="text-2xl">🎓</span>
          <span className="font-bold text-lg bg-gradient-to-r from-indigo-400 to-violet-400 bg-clip-text text-transparent">
            CollegeHub
          </span>
        </div>
        <div className="flex items-center gap-1 flex-1">
          {tabs.map(tab => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium transition-all duration-200 ${
                activeTab === tab.id
                  ? 'bg-indigo-600 text-white shadow-lg shadow-indigo-500/20'
                  : 'text-slate-400 hover:text-white hover:bg-slate-800'
              }`}
            >
              <span>{tab.icon}</span>
              <span>{tab.label}</span>
              {tab.id === 'hub' && savedCount > 0 && (
                <span className="bg-indigo-500 text-white text-xs rounded-full w-5 h-5 flex items-center justify-center font-bold">
                  {savedCount > 99 ? '99+' : savedCount}
                </span>
              )}
            </button>
          ))}
        </div>
      </nav>

      {/* Bottom nav – mobile */}
      <nav className="md:hidden fixed bottom-0 left-0 right-0 z-50 bg-slate-900/95 backdrop-blur-md border-t border-slate-800">
        <div className="flex items-center justify-around py-2 px-1">
          {tabs.map(tab => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`flex flex-col items-center gap-0.5 px-2 py-1.5 rounded-lg transition-all duration-200 min-w-0 ${
                activeTab === tab.id ? 'text-indigo-400' : 'text-slate-500'
              }`}
            >
              <div className="relative">
                <span className="text-xl">{tab.icon}</span>
                {tab.id === 'hub' && savedCount > 0 && (
                  <span className="absolute -top-1 -right-1 bg-indigo-500 text-white text-xs rounded-full w-4 h-4 flex items-center justify-center font-bold leading-none">
                    {savedCount > 9 ? '9+' : savedCount}
                  </span>
                )}
              </div>
              <span className="text-xs font-medium truncate">{tab.label}</span>
            </button>
          ))}
        </div>
      </nav>
    </>
  );
};

export default Navigation;
