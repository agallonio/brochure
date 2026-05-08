
import React, { useState } from 'react';
import type { StudentProfile, SavedItem, College, Scholarship } from '../types';
import { COLLEGES } from '../data/colleges';
import { SCHOLARSHIPS } from '../data/scholarships';
import { getMatchedColleges, getMatchedScholarships } from '../services/geminiService';
import CollegeCard from './CollegeCard';
import ScholarshipCard from './ScholarshipCard';

interface Props {
  profile: StudentProfile;
  savedItems: SavedItem[];
  saveItem: (type: SavedItem['type'], id: string) => void;
  unsaveItem: (type: SavedItem['type'], id: string) => void;
}

interface CollegeMatch { college: College; score: number; reasons: string[] }
interface ScholarshipMatch { scholarship: Scholarship; score: number; reasons: string[] }

const Matches: React.FC<Props> = ({ profile, savedItems, saveItem, unsaveItem }) => {
  const [collegeMatches, setCollegeMatches] = useState<CollegeMatch[]>([]);
  const [scholarshipMatches, setScholarshipMatches] = useState<ScholarshipMatch[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [hasRun, setHasRun] = useState(false);

  const profileIsComplete = !!(profile.gpa || profile.satScore || profile.intendedMajor);

  const runMatching = async () => {
    setLoading(true);
    setError('');
    try {
      const [colleges, scholarships] = await Promise.all([
        getMatchedColleges(profile, COLLEGES),
        getMatchedScholarships(profile, SCHOLARSHIPS),
      ]);
      setCollegeMatches(colleges);
      setScholarshipMatches(scholarships);
      setHasRun(true);
    } catch (err) {
      setError('Unable to generate matches. Please check your API key and try again.');
    } finally {
      setLoading(false);
    }
  };

  const isCollegeSaved = (id: string) => savedItems.some(i => i.type === 'college' && i.id === id);
  const isScholarshipSaved = (id: string) => savedItems.some(i => i.type === 'scholarship' && i.id === id);

  return (
    <div>
      {!profileIsComplete && (
        <div className="bg-amber-900/20 border border-amber-800/40 rounded-2xl p-5 mb-6 flex items-start gap-3">
          <span className="text-2xl flex-shrink-0">💡</span>
          <div>
            <p className="text-amber-300 font-medium text-sm">Complete your profile for better matches</p>
            <p className="text-amber-400/70 text-xs mt-1">Add your GPA, test scores, and intended major in the Profile tab to get personalized AI matches.</p>
          </div>
        </div>
      )}

      {!hasRun && !loading && (
        <div className="flex flex-col items-center justify-center py-16 text-center">
          <div className="w-20 h-20 bg-gradient-to-br from-indigo-500/20 to-violet-500/20 rounded-2xl flex items-center justify-center text-4xl mb-4">
            🎯
          </div>
          <h3 className="text-xl font-bold text-white mb-2">Get Your AI Matches</h3>
          <p className="text-slate-400 text-sm max-w-sm mb-6">
            Our AI analyzes your profile to find the best college and scholarship fits for you.
          </p>
          <button
            onClick={runMatching}
            className="px-8 py-3.5 bg-indigo-600 hover:bg-indigo-500 text-white font-semibold rounded-2xl shadow-lg shadow-indigo-500/20 transition-all duration-200"
          >
            ✨ Find My Matches
          </button>
        </div>
      )}

      {loading && (
        <div className="flex flex-col items-center justify-center py-16 text-center">
          <div className="relative w-20 h-20 mb-6">
            <div className="absolute inset-0 border-4 border-indigo-500/20 rounded-full" />
            <div className="absolute inset-0 border-4 border-transparent border-t-indigo-500 rounded-full animate-spin" />
            <span className="absolute inset-0 flex items-center justify-center text-3xl">🤖</span>
          </div>
          <p className="text-white font-semibold text-lg">Finding your best matches...</p>
          <p className="text-slate-400 text-sm mt-2">Our AI is analyzing colleges and scholarships for you</p>
        </div>
      )}

      {error && (
        <div className="bg-red-900/20 border border-red-800/40 rounded-2xl p-5 text-red-400 text-sm mb-4">
          {error}
        </div>
      )}

      {hasRun && !loading && (
        <div className="space-y-8">
          <div className="flex items-center justify-between">
            <p className="text-slate-400 text-sm">Matches based on your profile</p>
            <button
              onClick={runMatching}
              className="text-xs text-indigo-400 hover:text-indigo-300 transition-colors"
            >
              ↻ Refresh
            </button>
          </div>

          {/* College Matches */}
          {collegeMatches.length > 0 && (
            <div>
              <h3 className="text-lg font-bold text-white mb-4 flex items-center gap-2">
                <span>🏫</span> Top College Matches
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                {collegeMatches.map(({ college, score, reasons }) => (
                  <CollegeCard
                    key={college.id}
                    college={college}
                    saved={isCollegeSaved(college.id)}
                    onSave={() => isCollegeSaved(college.id) ? unsaveItem('college', college.id) : saveItem('college', college.id)}
                    matchScore={score}
                    matchReasons={reasons}
                  />
                ))}
              </div>
            </div>
          )}

          {/* Scholarship Matches */}
          {scholarshipMatches.length > 0 && (
            <div>
              <h3 className="text-lg font-bold text-white mb-4 flex items-center gap-2">
                <span>🎓</span> Top Scholarship Matches
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                {scholarshipMatches.map(({ scholarship, score, reasons }) => (
                  <ScholarshipCard
                    key={scholarship.id}
                    scholarship={scholarship}
                    saved={isScholarshipSaved(scholarship.id)}
                    onSave={() => isScholarshipSaved(scholarship.id) ? unsaveItem('scholarship', scholarship.id) : saveItem('scholarship', scholarship.id)}
                    matchScore={score}
                    matchReasons={reasons}
                  />
                ))}
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  );
};

export default Matches;
