
import React from 'react';
import type { Scholarship } from '../types';

interface Props {
  scholarship: Scholarship;
  saved: boolean;
  onSave: () => void;
  matchScore?: number;
  matchReasons?: string[];
}

const ScholarshipCard: React.FC<Props> = ({ scholarship, saved, onSave, matchScore, matchReasons }) => {
  return (
    <div className="bg-slate-900 border border-slate-800 rounded-2xl overflow-hidden hover:border-slate-700 transition-all duration-300 hover:shadow-xl hover:shadow-slate-950/50 flex flex-col">
      {/* Header */}
      <div className="bg-gradient-to-r from-emerald-900/50 to-teal-900/50 border-b border-slate-800 p-4 relative">
        {matchScore !== undefined && (
          <div className="absolute top-3 right-12 bg-emerald-500/20 border border-emerald-500/30 rounded-full px-2.5 py-0.5 text-xs font-bold text-emerald-300">
            {matchScore}% match
          </div>
        )}
        <button
          onClick={onSave}
          className={`absolute top-3 right-3 w-8 h-8 rounded-full flex items-center justify-center transition-all duration-200 ${
            saved
              ? 'bg-red-500 text-white shadow-lg shadow-red-500/30'
              : 'bg-slate-800 text-slate-400 hover:bg-red-500/80 hover:text-white'
          }`}
        >
          {saved ? '♥' : '♡'}
        </button>

        <div className="flex items-start gap-3 pr-8">
          <div className="w-10 h-10 rounded-xl bg-emerald-500/20 border border-emerald-500/30 flex items-center justify-center text-xl flex-shrink-0">
            🎓
          </div>
          <div>
            <h3 className="font-bold text-white text-base leading-tight">{scholarship.name}</h3>
            <p className="text-slate-400 text-sm mt-0.5">{scholarship.organization}</p>
          </div>
        </div>
      </div>

      {/* Body */}
      <div className="p-4 flex flex-col gap-3 flex-1">
        {/* Amount prominent */}
        <div className="flex items-center justify-between">
          <div>
            <p className="text-2xl font-bold text-emerald-400">{scholarship.amount}</p>
            {scholarship.renewable && (
              <span className="text-xs text-emerald-300/70">Renewable annually</span>
            )}
          </div>
          <div className="text-right">
            <p className="text-xs text-slate-500">Deadline</p>
            <p className="text-sm font-semibold text-amber-400">{scholarship.deadline}</p>
          </div>
        </div>

        {/* GPA requirement */}
        {scholarship.gpaRequirement && (
          <div className="flex items-center justify-between text-sm bg-slate-800/40 rounded-lg px-3 py-2">
            <span className="text-slate-400">Min GPA Required</span>
            <span className="font-semibold text-white">{scholarship.gpaRequirement.toFixed(1)}</span>
          </div>
        )}

        {/* Categories */}
        <div className="flex flex-wrap gap-1.5">
          {scholarship.merit && (
            <span className="bg-indigo-500/15 text-indigo-300 border border-indigo-500/20 text-xs px-2 py-0.5 rounded-full">Merit-Based</span>
          )}
          {scholarship.needBased && (
            <span className="bg-amber-500/15 text-amber-300 border border-amber-500/20 text-xs px-2 py-0.5 rounded-full">Need-Based</span>
          )}
          {scholarship.categories.filter(c => c !== 'Merit' && c !== 'Need-Based').slice(0, 2).map(c => (
            <span key={c} className="bg-slate-700/60 text-slate-300 text-xs px-2 py-0.5 rounded-full">{c}</span>
          ))}
        </div>

        {/* Description */}
        <p className="text-slate-400 text-sm line-clamp-3">{scholarship.description}</p>

        {/* Eligibility */}
        <div>
          <p className="text-slate-500 text-xs mb-1.5">Key Requirements</p>
          <ul className="space-y-1">
            {scholarship.eligibility.slice(0, 3).map((req, i) => (
              <li key={i} className="text-xs text-slate-400 flex items-start gap-1.5">
                <span className="text-indigo-400 mt-0.5">•</span>
                <span>{req}</span>
              </li>
            ))}
          </ul>
        </div>

        {/* Match reasons */}
        {matchReasons && matchReasons.length > 0 && (
          <div className="mt-auto pt-3 border-t border-slate-800">
            <p className="text-xs font-medium text-emerald-400 mb-1.5">Why it matches you</p>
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

export default ScholarshipCard;
