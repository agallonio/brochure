
import React from 'react';
import type { College } from '../types';

interface Props {
  college: College;
  saved: boolean;
  onSave: () => void;
  matchScore?: number;
  matchReasons?: string[];
}

const CollegeCard: React.FC<Props> = ({ college, saved, onSave, matchScore, matchReasons }) => {
  const formatCurrency = (n: number) =>
    new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD', maximumFractionDigits: 0 }).format(n);

  const acceptanceColor =
    college.acceptanceRate < 10 ? 'text-red-400' :
    college.acceptanceRate < 30 ? 'text-amber-400' :
    'text-emerald-400';

  return (
    <div className="bg-slate-900 border border-slate-800 rounded-2xl overflow-hidden hover:border-slate-700 transition-all duration-300 hover:shadow-xl hover:shadow-slate-950/50 flex flex-col">
      {/* Header gradient */}
      <div
        className="h-24 relative flex items-end p-4"
        style={{ background: `linear-gradient(135deg, ${college.colors[0]}, ${college.colors[1]})` }}
      >
        {matchScore !== undefined && (
          <div className="absolute top-3 left-3 bg-black/40 backdrop-blur-sm rounded-full px-3 py-1 text-xs font-bold text-white">
            {matchScore}% match
          </div>
        )}
        <button
          onClick={onSave}
          className={`absolute top-3 right-3 w-8 h-8 rounded-full flex items-center justify-center transition-all duration-200 ${
            saved
              ? 'bg-red-500 text-white shadow-lg shadow-red-500/30'
              : 'bg-black/40 backdrop-blur-sm text-white hover:bg-red-500/80'
          }`}
        >
          {saved ? '♥' : '♡'}
        </button>
        <div>
          <span className="text-xs font-medium bg-black/30 backdrop-blur-sm rounded px-2 py-0.5 text-white/90">
            #{college.ranking} National
          </span>
        </div>
      </div>

      {/* Body */}
      <div className="p-4 flex flex-col gap-3 flex-1">
        <div>
          <h3 className="font-bold text-white text-lg leading-tight">{college.name}</h3>
          <p className="text-slate-400 text-sm mt-0.5">{college.location}</p>
        </div>

        {/* Stats row */}
        <div className="grid grid-cols-3 gap-2">
          <div className="bg-slate-800/60 rounded-lg p-2 text-center">
            <p className={`text-sm font-bold ${acceptanceColor}`}>{college.acceptanceRate}%</p>
            <p className="text-slate-500 text-xs mt-0.5">Acceptance</p>
          </div>
          <div className="bg-slate-800/60 rounded-lg p-2 text-center">
            <p className="text-sm font-bold text-white">{college.avgGPA.toFixed(2)}</p>
            <p className="text-slate-500 text-xs mt-0.5">Avg GPA</p>
          </div>
          <div className="bg-slate-800/60 rounded-lg p-2 text-center">
            <p className="text-sm font-bold text-white">{college.avgSAT}</p>
            <p className="text-slate-500 text-xs mt-0.5">Avg SAT</p>
          </div>
        </div>

        {/* Tuition */}
        <div className="flex items-center justify-between text-sm">
          <span className="text-slate-400">In-state tuition</span>
          <span className="font-semibold text-white">{formatCurrency(college.tuitionInState)}/yr</span>
        </div>

        {/* Tags */}
        <div className="flex flex-wrap gap-1.5">
          <span className="bg-indigo-500/15 text-indigo-300 border border-indigo-500/20 text-xs px-2 py-0.5 rounded-full">
            {college.type}
          </span>
          <span className="bg-violet-500/15 text-violet-300 border border-violet-500/20 text-xs px-2 py-0.5 rounded-full">
            {college.size}
          </span>
          <span className="bg-slate-700/60 text-slate-300 text-xs px-2 py-0.5 rounded-full">
            {college.gradRate}% grad rate
          </span>
        </div>

        {/* Popular majors */}
        <div>
          <p className="text-slate-500 text-xs mb-1.5">Top Majors</p>
          <div className="flex flex-wrap gap-1">
            {college.popularMajors.slice(0, 3).map(m => (
              <span key={m} className="text-xs bg-slate-800 text-slate-300 rounded px-2 py-0.5">{m}</span>
            ))}
          </div>
        </div>

        {/* Match reasons */}
        {matchReasons && matchReasons.length > 0 && (
          <div className="mt-auto pt-3 border-t border-slate-800">
            <p className="text-xs font-medium text-indigo-400 mb-1.5">Why it matches you</p>
            <ul className="space-y-1">
              {matchReasons.map((r, i) => (
                <li key={i} className="text-xs text-slate-400 flex items-start gap-1.5">
                  <span className="text-emerald-400 mt-0.5">✓</span>
                  <span>{r}</span>
                </li>
              ))}
            </ul>
          </div>
        )}
      </div>
    </div>
  );
};

export default CollegeCard;
