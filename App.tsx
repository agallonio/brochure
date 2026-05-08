
import React, { useState, useCallback } from 'react';
import type { TabId, StudentProfile, SavedItem } from './types';
import { DEFAULT_PROFILE } from './types';
import Navigation from './components/Navigation';
import HomePage from './components/HomePage';
import SearchPage from './components/SearchPage';
import Hub from './components/Hub';
import ProfileSetup from './components/ProfileSetup';
import AIChat from './components/AIChat';
import EssayFeedback from './components/EssayFeedback';

function loadProfile(): StudentProfile {
  try {
    const stored = localStorage.getItem('collegehub_profile');
    return stored ? { ...DEFAULT_PROFILE, ...JSON.parse(stored) } : DEFAULT_PROFILE;
  } catch {
    return DEFAULT_PROFILE;
  }
}

function loadSavedItems(): SavedItem[] {
  try {
    const stored = localStorage.getItem('collegehub_saved');
    return stored ? JSON.parse(stored) : [];
  } catch {
    return [];
  }
}

const App: React.FC = () => {
  const [activeTab, setActiveTab] = useState<TabId>('home');
  const [profile, setProfile] = useState<StudentProfile>(loadProfile);
  const [savedItems, setSavedItems] = useState<SavedItem[]>(loadSavedItems);

  const handleSetProfile = useCallback((p: StudentProfile) => {
    setProfile(p);
    localStorage.setItem('collegehub_profile', JSON.stringify(p));
  }, []);

  const saveItem = useCallback((type: SavedItem['type'], id: string) => {
    setSavedItems(prev => {
      if (prev.some(i => i.type === type && i.id === id)) return prev;
      const updated = [...prev, { type, id, savedAt: new Date().toISOString() }];
      localStorage.setItem('collegehub_saved', JSON.stringify(updated));
      return updated;
    });
  }, []);

  const unsaveItem = useCallback((type: SavedItem['type'], id: string) => {
    setSavedItems(prev => {
      const updated = prev.filter(i => !(i.type === type && i.id === id));
      localStorage.setItem('collegehub_saved', JSON.stringify(updated));
      return updated;
    });
  }, []);

  return (
    <div className="min-h-screen bg-slate-950 text-white">
      <Navigation
        activeTab={activeTab}
        setActiveTab={setActiveTab}
        savedCount={savedItems.length}
      />

      <main className="pt-16 pb-20 md:pb-6 min-h-screen">
        {activeTab === 'home' && (
          <HomePage
            profile={profile}
            savedItems={savedItems}
            setActiveTab={setActiveTab}
            saveItem={saveItem}
            unsaveItem={unsaveItem}
          />
        )}
        {activeTab === 'search' && (
          <SearchPage
            profile={profile}
            savedItems={savedItems}
            saveItem={saveItem}
            unsaveItem={unsaveItem}
          />
        )}
        {activeTab === 'hub' && (
          <Hub
            savedItems={savedItems}
            unsaveItem={unsaveItem}
          />
        )}
        {activeTab === 'profile' && (
          <ProfileSetup
            profile={profile}
            setProfile={handleSetProfile}
          />
        )}
        {activeTab === 'chat' && (
          <AIChat profile={profile} />
        )}
        {activeTab === 'essay' && (
          <EssayFeedback />
        )}
      </main>
    </div>
  );
};

export default App;
