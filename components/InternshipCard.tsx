
import React from 'react';
import type { Internship } from '../types';

interface Props {
  internship: Internship;
  saved: boolean;
  onSave: () => void;
}

const industryColors: Record<string, [string, string]> = {
  'Technology': ['#1d4ed8', '#7c3aed'],
  'Finance': ['#065f46', '#1d4ed8'],
  'Government / Aerospace': ['#1e3a8a', '#1d4ed8'],
  'Biomedical Research / Government': ['#065f46', '#047857'],
  'Entertainment / Hospitality': ['#b45309', '#d97706'],
  'Government / Public Policy': ['#1e3a8a', '#3730a3'],
  'Consulting / Professional Services': ['#4c1d95', '#6d28d9'],
  'Arts / Education / Research': ['#7c2d12', '#92400e'],
};

const InternshipCard: React.FC<Props> = ({ internship, saved, onSave }) => {
  const colors = industryColors[internship.industry] ?? ['#334155', '#475569'];

  return (
    <div className="bg-slate-900 border border-slate-800 rounded-2xl overflow-hidden hover:border-slate-700 transition-all duration-300 hover:shadow-xl hover:shadow-slate-950/50 flex flex-col">
      {/* Header */}
      <div
        className="h-20 relative flex items-end p-4"
        style={{ background: `linear-gradient(135deg, ${colors[0]}, ${colors[1]})` }}
      >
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
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 bg-white/10 backdrop-blur-sm rounded-lg flex items-center justify-center text-base">
            💼
          </div>
          <div>
            <p className="text-white/60 text-xs">{internship.industry}</p>
          </div>
        </div>
      </div>

      {/* Body */}
      <div className="p-4 flex flex-col gap-3 flex-1">
        <div>
          <h3 className="font-bold text-white text-base leading-tight">{internship.role}</h3>
          <p className="text-indigo-400 font-medium text-sm mt-0.5">{internship.company}</p>
        </div>

        {/* Key details grid */}
        <div className="grid grid-cols-2 gap-2">
          <div className="bg-slate-800/60 rounded-lg p-2">
            <p className="text-slate-500 text-xs">Location</p>
            <p className="text-white text-xs font-medium mt-0.5 leading-tight">
              {internship.remote ? '🌐 Remote' : internship.location.split(',')[0]}
            </p>
          </div>
          <div className="bg-slate-800/60 rounded-lg p-2">
            <p className="text-slate-500 text-xs">Duration</p>
            <p className="text-white text-xs font-medium mt-0.5 leading-tight">{internship.duration.split('(')[0].trim()}</p>
          </div>
        </div>

        {/* Pay */}
        <div className="flex items-center justify-between bg-slate-800/40 rounded-lg px-3 py-2">
          <span className="text-slate-400 text-sm">Compensation</span>
          <span className="font-semibold text-emerald-400 text-sm">{internship.pay}</span>
        </div>

        {/* Tags */}
        <div className="flex flex-wrap gap-1.5">
          {internship.remote && (
            <span className="bg-teal-500/15 text-teal-300 border border-teal-500/20 text-xs px-2 py-0.5 rounded-full">Remote</span>
          )}
          <span className="bg-slate-700/60 text-slate-300 text-xs px-2 py-0.5 rounded-full">
            Apply by {internship.deadline}
          </span>
        </div>

        {/* Description */}
        <p className="text-slate-400 text-sm line-clamp-3">{internship.description}</p>

        {/* Requirements */}
        <div>
          <p className="text-slate-500 text-xs mb-1.5">Requirements</p>
          <ul className="space-y-1">
            {internship.requirements.slice(0, 3).map((req, i) => (
              <li key={i} className="text-xs text-slate-400 flex items-start gap-1.5">
                <span className="text-violet-400 mt-0.5">•</span>
                <span>{req}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
};

export default InternshipCard;
