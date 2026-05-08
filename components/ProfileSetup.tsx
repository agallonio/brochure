
import React, { useState } from 'react';
import type { StudentProfile, CollegeType, CollegeSize } from '../types';

interface Props {
  profile: StudentProfile;
  setProfile: (p: StudentProfile) => void;
}

const MAJORS = [
  'Computer Science', 'Business Administration', 'Engineering', 'Biology', 'Psychology',
  'Economics', 'Political Science', 'Communications', 'Nursing', 'Education',
  'Mathematics', 'Chemistry', 'English', 'History', 'Sociology',
  'Mechanical Engineering', 'Electrical Engineering', 'Pre-Med', 'Law', 'Undecided',
];

const INTERESTS = [
  'Technology', 'Research', 'Entrepreneurship', 'Arts & Design', 'Sports & Athletics',
  'Music', 'Community Service', 'Politics & Government', 'Environment', 'Healthcare',
  'Business & Finance', 'Education', 'Science', 'Writing', 'International Studies',
];

const US_STATES = [
  'AL','AK','AZ','AR','CA','CO','CT','DE','FL','GA','HI','ID','IL','IN','IA',
  'KS','KY','LA','ME','MD','MA','MI','MN','MS','MO','MT','NE','NV','NH','NJ',
  'NM','NY','NC','ND','OH','OK','OR','PA','RI','SC','SD','TN','TX','UT','VT',
  'VA','WA','WV','WI','WY',
];

const REGIONS = ['Northeast', 'Southeast', 'Midwest', 'Southwest', 'West', 'Pacific Northwest'];

const ProfileSetup: React.FC<Props> = ({ profile, setProfile }) => {
  const [saved, setSaved] = useState(false);

  const update = <K extends keyof StudentProfile>(key: K, value: StudentProfile[K]) => {
    setProfile({ ...profile, [key]: value });
  };

  const toggleInterest = (interest: string) => {
    const updated = profile.interests.includes(interest)
      ? profile.interests.filter(i => i !== interest)
      : [...profile.interests, interest];
    update('interests', updated);
  };

  const toggleCollegeType = (type: CollegeType) => {
    const current = profile.collegeType;
    const updated = current.includes(type)
      ? current.filter(t => t !== type)
      : [...current, type];
    if (updated.length === 0) return;
    update('collegeType', updated);
  };

  const toggleRegion = (region: string) => {
    const current = profile.preferredRegions;
    const updated = current.includes(region)
      ? current.filter(r => r !== region)
      : [...current, region];
    update('preferredRegions', updated);
  };

  const handleSave = () => {
    localStorage.setItem('collegehub_profile', JSON.stringify(profile));
    setSaved(true);
    setTimeout(() => setSaved(false), 2000);
  };

  const inputClass = 'w-full bg-slate-800 border border-slate-700 rounded-xl px-4 py-2.5 text-white placeholder-slate-500 focus:outline-none focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500/50 transition-colors';
  const labelClass = 'block text-sm font-medium text-slate-300 mb-1.5';

  return (
    <div className="max-w-2xl mx-auto px-4 py-6">
      <div className="mb-6">
        <h1 className="text-2xl font-bold text-white">My Profile</h1>
        <p className="text-slate-400 mt-1 text-sm">Your profile helps us match you with the best colleges and scholarships.</p>
      </div>

      <div className="space-y-6">
        {/* Personal Info */}
        <section className="bg-slate-900 border border-slate-800 rounded-2xl p-5">
          <h2 className="text-lg font-semibold text-white mb-4 flex items-center gap-2">
            <span>👤</span> Personal Info
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className={labelClass}>Your Name</label>
              <input
                type="text"
                value={profile.name}
                onChange={e => update('name', e.target.value)}
                placeholder="First name"
                className={inputClass}
              />
            </div>
            <div>
              <label className={labelClass}>Current Grade</label>
              <select
                value={profile.grade}
                onChange={e => update('grade', e.target.value)}
                className={inputClass}
              >
                <option value="9">9th Grade</option>
                <option value="10">10th Grade</option>
                <option value="11">11th Grade (Junior)</option>
                <option value="12">12th Grade (Senior)</option>
                <option value="gap">Gap Year</option>
              </select>
            </div>
            <div>
              <label className={labelClass}>Home State</label>
              <select
                value={profile.homeState}
                onChange={e => update('homeState', e.target.value)}
                className={inputClass}
              >
                <option value="">Select state</option>
                {US_STATES.map(s => <option key={s} value={s}>{s}</option>)}
              </select>
            </div>
          </div>
        </section>

        {/* Academics */}
        <section className="bg-slate-900 border border-slate-800 rounded-2xl p-5">
          <h2 className="text-lg font-semibold text-white mb-4 flex items-center gap-2">
            <span>📚</span> Academics
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div>
              <label className={labelClass}>GPA (Unweighted)</label>
              <input
                type="number"
                step="0.01"
                min="0"
                max="4.0"
                value={profile.gpa}
                onChange={e => update('gpa', e.target.value)}
                placeholder="e.g. 3.8"
                className={inputClass}
              />
            </div>
            <div>
              <label className={labelClass}>SAT Score</label>
              <input
                type="number"
                min="400"
                max="1600"
                value={profile.satScore}
                onChange={e => update('satScore', e.target.value)}
                placeholder="e.g. 1350"
                className={inputClass}
              />
            </div>
            <div>
              <label className={labelClass}>ACT Score</label>
              <input
                type="number"
                min="1"
                max="36"
                value={profile.actScore}
                onChange={e => update('actScore', e.target.value)}
                placeholder="e.g. 30"
                className={inputClass}
              />
            </div>
          </div>

          <div className="mt-4">
            <label className={labelClass}>Intended Major</label>
            <select
              value={profile.intendedMajor}
              onChange={e => update('intendedMajor', e.target.value)}
              className={inputClass}
            >
              <option value="">Select a major</option>
              {MAJORS.map(m => <option key={m} value={m}>{m}</option>)}
            </select>
          </div>

          <div className="mt-4">
            <label className={labelClass}>Interests & Activities</label>
            <div className="flex flex-wrap gap-2 mt-1">
              {INTERESTS.map(interest => (
                <button
                  key={interest}
                  onClick={() => toggleInterest(interest)}
                  className={`text-xs px-3 py-1.5 rounded-full border transition-all duration-200 ${
                    profile.interests.includes(interest)
                      ? 'bg-indigo-600 border-indigo-500 text-white'
                      : 'bg-slate-800 border-slate-700 text-slate-300 hover:border-slate-600'
                  }`}
                >
                  {interest}
                </button>
              ))}
            </div>
          </div>
        </section>

        {/* College Preferences */}
        <section className="bg-slate-900 border border-slate-800 rounded-2xl p-5">
          <h2 className="text-lg font-semibold text-white mb-4 flex items-center gap-2">
            <span>🏫</span> College Preferences
          </h2>

          <div className="space-y-4">
            <div>
              <label className={labelClass}>Annual Budget Range</label>
              <select
                value={profile.budgetRange}
                onChange={e => update('budgetRange', e.target.value)}
                className={inputClass}
              >
                <option value="under-20k">Under $20,000/year</option>
                <option value="20k-40k">$20,000 – $40,000/year</option>
                <option value="40k-60k">$40,000 – $60,000/year</option>
                <option value="60k+">$60,000+/year</option>
                <option value="any">Financial aid dependent</option>
              </select>
            </div>

            <div>
              <label className={labelClass}>College Type</label>
              <div className="flex gap-3">
                {(['Public', 'Private'] as CollegeType[]).map(type => (
                  <button
                    key={type}
                    onClick={() => toggleCollegeType(type)}
                    className={`flex-1 py-2.5 rounded-xl border text-sm font-medium transition-all duration-200 ${
                      profile.collegeType.includes(type)
                        ? 'bg-indigo-600 border-indigo-500 text-white'
                        : 'bg-slate-800 border-slate-700 text-slate-300 hover:border-slate-600'
                    }`}
                  >
                    {type}
                  </button>
                ))}
              </div>
            </div>

            <div>
              <label className={labelClass}>Campus Size</label>
              <div className="flex gap-3">
                {(['Small', 'Medium', 'Large'] as CollegeSize[]).map(size => (
                  <button
                    key={size}
                    onClick={() => update('collegeSize', size)}
                    className={`flex-1 py-2.5 rounded-xl border text-sm font-medium transition-all duration-200 ${
                      profile.collegeSize === size
                        ? 'bg-indigo-600 border-indigo-500 text-white'
                        : 'bg-slate-800 border-slate-700 text-slate-300 hover:border-slate-600'
                    }`}
                  >
                    {size}
                  </button>
                ))}
              </div>
            </div>

            <div>
              <label className={labelClass}>Preferred Regions</label>
              <div className="flex flex-wrap gap-2">
                {REGIONS.map(r => (
                  <button
                    key={r}
                    onClick={() => toggleRegion(r)}
                    className={`text-sm px-3 py-1.5 rounded-full border transition-all duration-200 ${
                      profile.preferredRegions.includes(r)
                        ? 'bg-violet-600 border-violet-500 text-white'
                        : 'bg-slate-800 border-slate-700 text-slate-300 hover:border-slate-600'
                    }`}
                  >
                    {r}
                  </button>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Background */}
        <section className="bg-slate-900 border border-slate-800 rounded-2xl p-5">
          <h2 className="text-lg font-semibold text-white mb-4 flex items-center gap-2">
            <span>🌟</span> Background
          </h2>

          <div className="space-y-4">
            <div className="flex items-center justify-between py-3 px-4 bg-slate-800/50 rounded-xl">
              <div>
                <p className="text-sm font-medium text-white">First-Generation College Student</p>
                <p className="text-xs text-slate-500 mt-0.5">Neither parent attended a 4-year college</p>
              </div>
              <button
                onClick={() => update('firstGeneration', !profile.firstGeneration)}
                className={`w-12 h-6 rounded-full transition-all duration-300 relative flex-shrink-0 ${
                  profile.firstGeneration ? 'bg-indigo-600' : 'bg-slate-700'
                }`}
              >
                <span className={`absolute top-1 w-4 h-4 bg-white rounded-full transition-all duration-300 ${
                  profile.firstGeneration ? 'left-7' : 'left-1'
                }`} />
              </button>
            </div>

            <div className="flex items-center justify-between py-3 px-4 bg-slate-800/50 rounded-xl">
              <div>
                <p className="text-sm font-medium text-white">Demonstrated Financial Need</p>
                <p className="text-xs text-slate-500 mt-0.5">Helps match need-based scholarships</p>
              </div>
              <button
                onClick={() => update('financialNeed', !profile.financialNeed)}
                className={`w-12 h-6 rounded-full transition-all duration-300 relative flex-shrink-0 ${
                  profile.financialNeed ? 'bg-indigo-600' : 'bg-slate-700'
                }`}
              >
                <span className={`absolute top-1 w-4 h-4 bg-white rounded-full transition-all duration-300 ${
                  profile.financialNeed ? 'left-7' : 'left-1'
                }`} />
              </button>
            </div>

            <div>
              <label className={labelClass}>Extracurricular Activities</label>
              <textarea
                value={profile.extracurriculars}
                onChange={e => update('extracurriculars', e.target.value)}
                placeholder="e.g. Student government president, varsity soccer captain, robotics club, part-time job..."
                rows={3}
                className={`${inputClass} resize-none`}
              />
            </div>
          </div>
        </section>

        <button
          onClick={handleSave}
          className={`w-full py-4 rounded-2xl font-bold text-base transition-all duration-300 ${
            saved
              ? 'bg-emerald-600 text-white'
              : 'bg-indigo-600 hover:bg-indigo-500 text-white shadow-lg shadow-indigo-500/20'
          }`}
        >
          {saved ? '✓ Profile Saved!' : 'Save Profile'}
        </button>
      </div>
    </div>
  );
};

export default ProfileSetup;
