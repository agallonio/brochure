
import React, { useState, useMemo } from 'react';
import type { SearchCategory, SavedItem, StudentProfile } from '../types';
import { COLLEGES } from '../data/colleges';
import { SCHOLARSHIPS } from '../data/scholarships';
import { INTERNSHIPS } from '../data/internships';
import CollegeCard from './CollegeCard';
import ScholarshipCard from './ScholarshipCard';
import InternshipCard from './InternshipCard';

interface Props {
  profile: StudentProfile;
  savedItems: SavedItem[];
  saveItem: (type: SavedItem['type'], id: string) => void;
  unsaveItem: (type: SavedItem['type'], id: string) => void;
}

const SearchPage: React.FC<Props> = ({ profile: _profile, savedItems, saveItem, unsaveItem }) => {
  const [category, setCategory] = useState<SearchCategory>('colleges');
  const [query, setQuery] = useState('');
  const [collegeFilter, setCollegeFilter] = useState({ type: 'All', size: 'All', acceptance: 'All' });
  const [scholarshipFilter, setScholarshipFilter] = useState({ type: 'All' });

  const isItemSaved = (type: SavedItem['type'], id: string) =>
    savedItems.some(i => i.type === type && i.id === id);

  const toggleSave = (type: SavedItem['type'], id: string) => {
    if (isItemSaved(type, id)) unsaveItem(type, id);
    else saveItem(type, id);
  };

  const filteredColleges = useMemo(() => {
    return COLLEGES.filter(c => {
      const q = query.toLowerCase();
      const matchesQuery = !q || c.name.toLowerCase().includes(q) || c.location.toLowerCase().includes(q) ||
        c.popularMajors.some(m => m.toLowerCase().includes(q)) || c.programs.some(p => p.toLowerCase().includes(q));
      const matchesType = collegeFilter.type === 'All' || c.type === collegeFilter.type;
      const matchesSize = collegeFilter.size === 'All' || c.size === collegeFilter.size;
      const matchesAcceptance =
        collegeFilter.acceptance === 'All' ||
        (collegeFilter.acceptance === 'Reach' && c.acceptanceRate < 15) ||
        (collegeFilter.acceptance === 'Target' && c.acceptanceRate >= 15 && c.acceptanceRate < 40) ||
        (collegeFilter.acceptance === 'Safety' && c.acceptanceRate >= 40);
      return matchesQuery && matchesType && matchesSize && matchesAcceptance;
    });
  }, [query, collegeFilter]);

  const filteredScholarships = useMemo(() => {
    return SCHOLARSHIPS.filter(s => {
      const q = query.toLowerCase();
      const matchesQuery = !q || s.name.toLowerCase().includes(q) || s.organization.toLowerCase().includes(q) ||
        s.categories.some(c => c.toLowerCase().includes(q));
      const matchesType =
        scholarshipFilter.type === 'All' ||
        (scholarshipFilter.type === 'Merit' && s.merit) ||
        (scholarshipFilter.type === 'Need-Based' && s.needBased) ||
        (scholarshipFilter.type === 'STEM' && s.categories.includes('STEM'));
      return matchesQuery && matchesType;
    });
  }, [query, scholarshipFilter]);

  const filteredInternships = useMemo(() => {
    return INTERNSHIPS.filter(i => {
      const q = query.toLowerCase();
      return !q || i.company.toLowerCase().includes(q) || i.role.toLowerCase().includes(q) ||
        i.industry.toLowerCase().includes(q) || i.location.toLowerCase().includes(q);
    });
  }, [query]);

  const categories = [
    { id: 'colleges' as SearchCategory, label: 'Colleges', icon: '🏫', count: filteredColleges.length },
    { id: 'scholarships' as SearchCategory, label: 'Scholarships', icon: '🎓', count: filteredScholarships.length },
    { id: 'internships' as SearchCategory, label: 'Internships', icon: '💼', count: filteredInternships.length },
  ];

  const selectClass = 'bg-slate-800 border border-slate-700 text-slate-300 text-sm rounded-xl px-3 py-2 focus:outline-none focus:border-indigo-500 transition-colors';

  return (
    <div className="max-w-6xl mx-auto px-4 py-6">
      <div className="mb-6">
        <h1 className="text-2xl font-bold text-white">Search</h1>
        <p className="text-slate-400 mt-1 text-sm">Explore colleges, scholarships, and internships.</p>
      </div>

      {/* Search bar */}
      <div className="relative mb-4">
        <span className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400">🔍</span>
        <input
          type="text"
          value={query}
          onChange={e => setQuery(e.target.value)}
          placeholder={`Search ${category}...`}
          className="w-full bg-slate-900 border border-slate-800 rounded-2xl pl-11 pr-4 py-3.5 text-white placeholder-slate-500 focus:outline-none focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500/30 transition-colors text-sm"
        />
        {query && (
          <button
            onClick={() => setQuery('')}
            className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-500 hover:text-white transition-colors"
          >
            ✕
          </button>
        )}
      </div>

      {/* Category tabs */}
      <div className="flex gap-2 mb-5 bg-slate-900 border border-slate-800 rounded-xl p-1">
        {categories.map(cat => (
          <button
            key={cat.id}
            onClick={() => setCategory(cat.id)}
            className={`flex-1 flex items-center justify-center gap-2 py-2.5 rounded-lg text-sm font-medium transition-all duration-200 ${
              category === cat.id
                ? 'bg-indigo-600 text-white shadow-sm'
                : 'text-slate-400 hover:text-white'
            }`}
          >
            <span>{cat.icon}</span>
            <span className="hidden sm:inline">{cat.label}</span>
            <span className={`text-xs rounded-full px-1.5 py-0.5 font-bold ${
              category === cat.id ? 'bg-white/20 text-white' : 'bg-slate-800 text-slate-500'
            }`}>
              {cat.count}
            </span>
          </button>
        ))}
      </div>

      {/* Filters */}
      {category === 'colleges' && (
        <div className="flex flex-wrap gap-3 mb-5">
          <select value={collegeFilter.type} onChange={e => setCollegeFilter(f => ({ ...f, type: e.target.value }))} className={selectClass}>
            <option value="All">All Types</option>
            <option value="Public">Public</option>
            <option value="Private">Private</option>
          </select>
          <select value={collegeFilter.size} onChange={e => setCollegeFilter(f => ({ ...f, size: e.target.value }))} className={selectClass}>
            <option value="All">All Sizes</option>
            <option value="Small">Small</option>
            <option value="Medium">Medium</option>
            <option value="Large">Large</option>
          </select>
          <select value={collegeFilter.acceptance} onChange={e => setCollegeFilter(f => ({ ...f, acceptance: e.target.value }))} className={selectClass}>
            <option value="All">All Selectivity</option>
            <option value="Reach">Reach (&lt;15%)</option>
            <option value="Target">Target (15–40%)</option>
            <option value="Safety">Safety (&gt;40%)</option>
          </select>
        </div>
      )}

      {category === 'scholarships' && (
        <div className="flex flex-wrap gap-3 mb-5">
          <select value={scholarshipFilter.type} onChange={e => setScholarshipFilter({ type: e.target.value })} className={selectClass}>
            <option value="All">All Types</option>
            <option value="Merit">Merit-Based</option>
            <option value="Need-Based">Need-Based</option>
            <option value="STEM">STEM</option>
          </select>
        </div>
      )}

      {/* Results */}
      {category === 'colleges' && (
        <div>
          {filteredColleges.length === 0 ? (
            <p className="text-slate-500 text-center py-16">No colleges found matching your search.</p>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {filteredColleges.map(college => (
                <CollegeCard
                  key={college.id}
                  college={college}
                  saved={isItemSaved('college', college.id)}
                  onSave={() => toggleSave('college', college.id)}
                />
              ))}
            </div>
          )}
        </div>
      )}

      {category === 'scholarships' && (
        <div>
          {filteredScholarships.length === 0 ? (
            <p className="text-slate-500 text-center py-16">No scholarships found matching your search.</p>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {filteredScholarships.map(scholarship => (
                <ScholarshipCard
                  key={scholarship.id}
                  scholarship={scholarship}
                  saved={isItemSaved('scholarship', scholarship.id)}
                  onSave={() => toggleSave('scholarship', scholarship.id)}
                />
              ))}
            </div>
          )}
        </div>
      )}

      {category === 'internships' && (
        <div>
          {filteredInternships.length === 0 ? (
            <p className="text-slate-500 text-center py-16">No internships found matching your search.</p>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {filteredInternships.map(internship => (
                <InternshipCard
                  key={internship.id}
                  internship={internship}
                  saved={isItemSaved('internship', internship.id)}
                  onSave={() => toggleSave('internship', internship.id)}
                />
              ))}
            </div>
          )}
        </div>
      )}
    </div>
  );
};

export default SearchPage;
