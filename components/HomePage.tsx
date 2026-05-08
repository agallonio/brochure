
import React from 'react';
import type { StudentProfile, SavedItem, TabId } from '../types';
import Matches from './Matches';

interface Props {
  profile: StudentProfile;
  savedItems: SavedItem[];
  setActiveTab: (tab: TabId) => void;
  saveItem: (type: SavedItem['type'], id: string) => void;
  unsaveItem: (type: SavedItem['type'], id: string) => void;
}

const HomePage: React.FC<Props> = ({ profile, savedItems, setActiveTab, saveItem, unsaveItem }) => {
  const savedColleges = savedItems.filter(i => i.type === 'college').length;
  const savedScholarships = savedItems.filter(i => i.type === 'scholarship').length;
  const savedInternships = savedItems.filter(i => i.type === 'internship').length;

  const profileComplete = !!(profile.gpa || profile.satScore || profile.intendedMajor);
  const gradeLabel: Record<string, string> = {
    '9': '9th Grade', '10': '10th Grade', '11': '11th Grade',
    '12': '12th Grade', 'gap': 'Gap Year',
  };

  const quickActions = [
    { icon: '🏫', label: 'Browse Colleges', tab: 'search' as TabId, color: 'from-indigo-600 to-violet-600' },
    { icon: '🎓', label: 'Find Scholarships', tab: 'search' as TabId, color: 'from-emerald-600 to-teal-600' },
    { icon: '💼', label: 'Explore Internships', tab: 'search' as TabId, color: 'from-amber-600 to-orange-600' },
    { icon: '💬', label: 'Ask AI Advisor', tab: 'chat' as TabId, color: 'from-violet-600 to-purple-600' },
    { icon: '✏️', label: 'Essay Review', tab: 'essay' as TabId, color: 'from-rose-600 to-pink-600' },
    { icon: '👤', label: 'Update Profile', tab: 'profile' as TabId, color: 'from-slate-600 to-slate-700' },
  ];

  return (
    <div className="max-w-6xl mx-auto px-4 py-6 space-y-8">
      {/* Hero / Welcome */}
      <div className="relative bg-gradient-to-br from-indigo-900/50 via-violet-900/30 to-slate-900 border border-indigo-800/30 rounded-3xl p-6 md:p-8 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-indigo-500/5 to-violet-500/5 pointer-events-none" />
        <div className="relative">
          <div className="flex items-start justify-between gap-4 flex-wrap">
            <div>
              <h1 className="text-2xl md:text-3xl font-bold text-white">
                {profile.name ? `Welcome back, ${profile.name}! 👋` : 'Welcome to CollegeHub 🎓'}
              </h1>
              <p className="text-slate-300 mt-2 text-sm md:text-base">
                {profile.name
                  ? `${gradeLabel[profile.grade] || 'Student'} • Your college journey starts here`
                  : 'Your all-in-one platform for college search, scholarships, and more'}
              </p>
            </div>
            {!profileComplete && (
              <button
                onClick={() => setActiveTab('profile')}
                className="flex-shrink-0 bg-white/10 hover:bg-white/20 border border-white/20 text-white text-sm font-medium px-4 py-2 rounded-xl transition-colors"
              >
                Complete Profile →
              </button>
            )}
          </div>

          {/* Stats */}
          <div className="grid grid-cols-3 gap-3 mt-6">
            <div
              className="bg-white/5 border border-white/10 rounded-2xl p-4 cursor-pointer hover:bg-white/10 transition-colors"
              onClick={() => setActiveTab('hub')}
            >
              <p className="text-3xl font-bold text-white">{savedColleges}</p>
              <p className="text-slate-400 text-xs mt-1">Saved Colleges</p>
            </div>
            <div
              className="bg-white/5 border border-white/10 rounded-2xl p-4 cursor-pointer hover:bg-white/10 transition-colors"
              onClick={() => setActiveTab('hub')}
            >
              <p className="text-3xl font-bold text-emerald-400">{savedScholarships}</p>
              <p className="text-slate-400 text-xs mt-1">Scholarships</p>
            </div>
            <div
              className="bg-white/5 border border-white/10 rounded-2xl p-4 cursor-pointer hover:bg-white/10 transition-colors"
              onClick={() => setActiveTab('hub')}
            >
              <p className="text-3xl font-bold text-amber-400">{savedInternships}</p>
              <p className="text-slate-400 text-xs mt-1">Internships</p>
            </div>
          </div>

          {/* Profile summary */}
          {profileComplete && (
            <div className="flex flex-wrap gap-2 mt-4">
              {profile.gpa && (
                <span className="bg-white/10 border border-white/10 text-slate-300 text-xs px-3 py-1 rounded-full">
                  GPA: {profile.gpa}
                </span>
              )}
              {profile.satScore && (
                <span className="bg-white/10 border border-white/10 text-slate-300 text-xs px-3 py-1 rounded-full">
                  SAT: {profile.satScore}
                </span>
              )}
              {profile.intendedMajor && (
                <span className="bg-white/10 border border-white/10 text-slate-300 text-xs px-3 py-1 rounded-full">
                  {profile.intendedMajor}
                </span>
              )}
              {profile.homeState && (
                <span className="bg-white/10 border border-white/10 text-slate-300 text-xs px-3 py-1 rounded-full">
                  📍 {profile.homeState}
                </span>
              )}
            </div>
          )}
        </div>
      </div>

      {/* Quick Actions */}
      <div>
        <h2 className="text-lg font-bold text-white mb-4">Quick Access</h2>
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3">
          {quickActions.map(action => (
            <button
              key={action.label}
              onClick={() => setActiveTab(action.tab)}
              className="flex flex-col items-center gap-2.5 p-4 bg-slate-900 border border-slate-800 hover:border-slate-700 rounded-2xl transition-all duration-200 hover:shadow-lg hover:shadow-slate-950/50 group"
            >
              <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${action.color} flex items-center justify-center text-2xl shadow-lg group-hover:scale-110 transition-transform duration-200`}>
                {action.icon}
              </div>
              <span className="text-xs font-medium text-slate-400 group-hover:text-white transition-colors text-center leading-tight">
                {action.label}
              </span>
            </button>
          ))}
        </div>
      </div>

      {/* AI Matches section */}
      <div>
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-lg font-bold text-white flex items-center gap-2">
            <span>🤖</span> AI-Matched For You
          </h2>
        </div>
        <Matches
          profile={profile}
          savedItems={savedItems}
          saveItem={saveItem}
          unsaveItem={unsaveItem}
        />
      </div>

      {/* Upcoming Deadlines tip */}
      <div className="bg-amber-900/20 border border-amber-800/30 rounded-2xl p-5">
        <div className="flex items-start gap-3">
          <span className="text-2xl flex-shrink-0">📅</span>
          <div>
            <h3 className="font-semibold text-amber-300 text-sm">Application Timeline Tips</h3>
            <ul className="mt-2 space-y-1.5 text-xs text-amber-400/80">
              <li>• <strong>Fall of Junior Year</strong> — Start researching colleges, take PSAT, visit campuses</li>
              <li>• <strong>Spring of Junior Year</strong> — Take SAT/ACT, narrow college list, request recommendations</li>
              <li>• <strong>Summer Before Senior Year</strong> — Draft essays, finalize college list, prepare applications</li>
              <li>• <strong>Fall of Senior Year</strong> — Submit Early Decision/Action apps (Nov 1–15), apply for scholarships</li>
              <li>• <strong>Regular Decision Deadline</strong> — January 1–15 for most schools</li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
};

export default HomePage;
