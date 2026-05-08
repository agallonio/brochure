
import React, { useState } from 'react';
import type { SavedItem } from '../types';
import { COLLEGES } from '../data/colleges';
import { SCHOLARSHIPS } from '../data/scholarships';
import { INTERNSHIPS } from '../data/internships';
import CollegeCard from './CollegeCard';
import ScholarshipCard from './ScholarshipCard';
import InternshipCard from './InternshipCard';

interface Props {
  savedItems: SavedItem[];
  unsaveItem: (type: SavedItem['type'], id: string) => void;
}

type HubTab = 'colleges' | 'scholarships' | 'internships';

const Hub: React.FC<Props> = ({ savedItems, unsaveItem }) => {
  const [activeTab, setActiveTab] = useState<HubTab>('colleges');

  const savedCollegeIds = savedItems.filter(i => i.type === 'college').map(i => i.id);
  const savedScholarshipIds = savedItems.filter(i => i.type === 'scholarship').map(i => i.id);
  const savedInternshipIds = savedItems.filter(i => i.type === 'internship').map(i => i.id);

  const savedColleges = COLLEGES.filter(c => savedCollegeIds.includes(c.id));
  const savedScholarships = SCHOLARSHIPS.filter(s => savedScholarshipIds.includes(s.id));
  const savedInternships = INTERNSHIPS.filter(i => savedInternshipIds.includes(i.id));

  const tabs: { id: HubTab; label: string; count: number; icon: string }[] = [
    { id: 'colleges', label: 'Colleges', count: savedColleges.length, icon: '🏫' },
    { id: 'scholarships', label: 'Scholarships', count: savedScholarships.length, icon: '🎓' },
    { id: 'internships', label: 'Internships', count: savedInternships.length, icon: '💼' },
  ];

  const EmptyState = ({ message }: { message: string }) => (
    <div className="flex flex-col items-center justify-center py-20 text-center">
      <div className="text-5xl mb-4">🔍</div>
      <p className="text-slate-400 text-lg font-medium">{message}</p>
      <p className="text-slate-600 text-sm mt-2">Go to Search to discover and save items</p>
    </div>
  );

  return (
    <div className="max-w-6xl mx-auto px-4 py-6">
      <div className="mb-6">
        <h1 className="text-2xl font-bold text-white">My Hub</h1>
        <p className="text-slate-400 mt-1 text-sm">
          {savedItems.length === 0
            ? 'Save colleges, scholarships, and internships here'
            : `${savedItems.length} saved item${savedItems.length !== 1 ? 's' : ''}`}
        </p>
      </div>

      {/* Tab bar */}
      <div className="flex gap-2 mb-6 bg-slate-900 border border-slate-800 rounded-xl p-1">
        {tabs.map(tab => (
          <button
            key={tab.id}
            onClick={() => setActiveTab(tab.id)}
            className={`flex-1 flex items-center justify-center gap-2 py-2.5 rounded-lg text-sm font-medium transition-all duration-200 ${
              activeTab === tab.id
                ? 'bg-indigo-600 text-white shadow-sm'
                : 'text-slate-400 hover:text-white'
            }`}
          >
            <span>{tab.icon}</span>
            <span>{tab.label}</span>
            <span className={`text-xs rounded-full px-1.5 py-0.5 font-bold ${
              activeTab === tab.id ? 'bg-white/20 text-white' : 'bg-slate-800 text-slate-400'
            }`}>
              {tab.count}
            </span>
          </button>
        ))}
      </div>

      {/* Content */}
      {activeTab === 'colleges' && (
        savedColleges.length === 0
          ? <EmptyState message="No colleges saved yet" />
          : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {savedColleges.map(college => (
                <CollegeCard
                  key={college.id}
                  college={college}
                  saved={true}
                  onSave={() => unsaveItem('college', college.id)}
                />
              ))}
            </div>
          )
      )}

      {activeTab === 'scholarships' && (
        savedScholarships.length === 0
          ? <EmptyState message="No scholarships saved yet" />
          : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {savedScholarships.map(scholarship => (
                <ScholarshipCard
                  key={scholarship.id}
                  scholarship={scholarship}
                  saved={true}
                  onSave={() => unsaveItem('scholarship', scholarship.id)}
                />
              ))}
            </div>
          )
      )}

      {activeTab === 'internships' && (
        savedInternships.length === 0
          ? <EmptyState message="No internships saved yet" />
          : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {savedInternships.map(internship => (
                <InternshipCard
                  key={internship.id}
                  internship={internship}
                  saved={true}
                  onSave={() => unsaveItem('internship', internship.id)}
                />
              ))}
            </div>
          )
      )}
    </div>
  );
};

export default Hub;
