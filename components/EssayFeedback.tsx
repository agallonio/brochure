
import React, { useState } from 'react';
import { getEssayFeedback } from '../services/geminiService';

const ESSAY_PROMPTS = [
  'Common App: Share your story – background, identity, interest, or talent',
  'Common App: A challenge, setback, or failure you\'ve faced',
  'Common App: A belief or idea you questioned',
  'Common App: An accomplishment, event, or realization',
  'Common App: What topic captivates you and why',
  'Common App: Topic of your choice',
  'Why [College Name]? What draws you to this school?',
  'Describe a problem you\'ve solved or would like to solve',
  'Describe your academic interests and how you plan to pursue them',
  'What do you bring to our campus community?',
];

const EssayFeedback: React.FC = () => {
  const [essay, setEssay] = useState('');
  const [selectedPrompt, setSelectedPrompt] = useState(ESSAY_PROMPTS[0]);
  const [customPrompt, setCustomPrompt] = useState('');
  const [feedback, setFeedback] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState('');

  const wordCount = essay.trim() ? essay.trim().split(/\s+/).length : 0;
  const charCount = essay.length;

  const handleSubmit = async () => {
    if (!essay.trim()) {
      setError('Please paste your essay before requesting feedback.');
      return;
    }
    if (essay.trim().split(/\s+/).length < 50) {
      setError('Please enter at least 50 words for meaningful feedback.');
      return;
    }
    setError('');
    setFeedback('');
    setIsLoading(true);

    try {
      const prompt = customPrompt.trim() || selectedPrompt;
      const result = await getEssayFeedback(essay, prompt);
      setFeedback(result);
    } catch (err) {
      setError('Failed to get feedback. Please check your API key and try again.');
    } finally {
      setIsLoading(false);
    }
  };

  const renderFeedback = (text: string) => {
    const lines = text.split('\n');
    return lines.map((line, i) => {
      if (line.startsWith('## ')) {
        return (
          <h3 key={i} className="text-lg font-bold text-white mt-6 mb-3 first:mt-0 flex items-center gap-2">
            {line.slice(3)}
          </h3>
        );
      }
      if (line.startsWith('**') && line.endsWith('**')) {
        return <p key={i} className="font-semibold text-white mb-1">{line.slice(2, -2)}</p>;
      }
      if (line.startsWith('- ')) {
        return (
          <li key={i} className="ml-4 text-slate-300 mb-1 flex items-start gap-2 list-none">
            <span className="text-indigo-400 mt-1 flex-shrink-0">•</span>
            <span>{line.slice(2)}</span>
          </li>
        );
      }
      if (line.trim() === '') return <div key={i} className="h-2" />;
      return <p key={i} className="text-slate-300 mb-1 leading-relaxed">{line}</p>;
    });
  };

  return (
    <div className="max-w-4xl mx-auto px-4 py-6">
      <div className="mb-6">
        <h1 className="text-2xl font-bold text-white">Essay Review</h1>
        <p className="text-slate-400 mt-1 text-sm">Get AI-powered feedback on your college essays from our expert advisor.</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Input panel */}
        <div className="space-y-4">
          {/* Prompt selection */}
          <div className="bg-slate-900 border border-slate-800 rounded-2xl p-5">
            <h2 className="text-base font-semibold text-white mb-3">Essay Prompt</h2>
            <select
              value={selectedPrompt}
              onChange={e => setSelectedPrompt(e.target.value)}
              className="w-full bg-slate-800 border border-slate-700 rounded-xl px-4 py-2.5 text-white text-sm focus:outline-none focus:border-indigo-500 transition-colors"
            >
              {ESSAY_PROMPTS.map(p => (
                <option key={p} value={p}>{p.length > 60 ? p.slice(0, 60) + '...' : p}</option>
              ))}
            </select>
            <div className="mt-3">
              <input
                type="text"
                value={customPrompt}
                onChange={e => setCustomPrompt(e.target.value)}
                placeholder="Or type a custom prompt..."
                className="w-full bg-slate-800 border border-slate-700 rounded-xl px-4 py-2.5 text-white text-sm placeholder-slate-500 focus:outline-none focus:border-indigo-500 transition-colors"
              />
            </div>
          </div>

          {/* Essay input */}
          <div className="bg-slate-900 border border-slate-800 rounded-2xl p-5">
            <div className="flex items-center justify-between mb-3">
              <h2 className="text-base font-semibold text-white">Your Essay</h2>
              <div className="flex gap-3 text-xs text-slate-500">
                <span className={wordCount > 650 ? 'text-red-400' : wordCount > 500 ? 'text-amber-400' : 'text-slate-500'}>
                  {wordCount} words
                </span>
                <span>{charCount} chars</span>
              </div>
            </div>
            <textarea
              value={essay}
              onChange={e => setEssay(e.target.value)}
              placeholder="Paste your essay here... (recommended: 250–650 words)"
              rows={16}
              className="w-full bg-slate-800 border border-slate-700 rounded-xl px-4 py-3 text-white text-sm placeholder-slate-500 focus:outline-none focus:border-indigo-500 transition-colors resize-none"
            />

            {wordCount > 0 && (
              <div className="mt-2">
                <div className="flex justify-between text-xs text-slate-500 mb-1">
                  <span>Word count</span>
                  <span className="font-medium">{wordCount} / 650</span>
                </div>
                <div className="h-1.5 bg-slate-800 rounded-full overflow-hidden">
                  <div
                    className={`h-full rounded-full transition-all duration-300 ${
                      wordCount > 650 ? 'bg-red-500' : wordCount > 500 ? 'bg-amber-500' : 'bg-indigo-500'
                    }`}
                    style={{ width: `${Math.min((wordCount / 650) * 100, 100)}%` }}
                  />
                </div>
              </div>
            )}

            {error && (
              <div className="mt-3 p-3 bg-red-900/20 border border-red-800/50 rounded-xl text-sm text-red-400">
                {error}
              </div>
            )}

            <button
              onClick={handleSubmit}
              disabled={isLoading || !essay.trim()}
              className="mt-4 w-full py-3 bg-indigo-600 hover:bg-indigo-500 disabled:bg-slate-800 disabled:text-slate-500 text-white font-semibold rounded-xl transition-all duration-200 flex items-center justify-center gap-2"
            >
              {isLoading ? (
                <>
                  <span className="w-4 h-4 border-2 border-indigo-400 border-t-white rounded-full animate-spin" />
                  Analyzing your essay...
                </>
              ) : (
                <>✨ Get AI Feedback</>
              )}
            </button>
          </div>

          {/* Tips */}
          <div className="bg-slate-900/50 border border-slate-800/50 rounded-2xl p-4">
            <p className="text-sm font-medium text-slate-400 mb-2">Writing Tips</p>
            <ul className="space-y-1.5 text-xs text-slate-500">
              <li className="flex items-start gap-2"><span className="text-indigo-400">→</span> Common App essays: 250–650 words</li>
              <li className="flex items-start gap-2"><span className="text-indigo-400">→</span> Show, don't tell — use specific stories and details</li>
              <li className="flex items-start gap-2"><span className="text-indigo-400">→</span> Your voice matters — avoid sounding like a resume</li>
              <li className="flex items-start gap-2"><span className="text-indigo-400">→</span> Start with a hook — avoid generic openings</li>
              <li className="flex items-start gap-2"><span className="text-indigo-400">→</span> Proofread for grammar — typos hurt first impressions</li>
            </ul>
          </div>
        </div>

        {/* Feedback panel */}
        <div className="bg-slate-900 border border-slate-800 rounded-2xl p-5">
          <div className="flex items-center gap-3 mb-4">
            <div className="w-9 h-9 bg-gradient-to-br from-indigo-500 to-violet-600 rounded-xl flex items-center justify-center text-lg">
              🎯
            </div>
            <div>
              <h2 className="text-base font-semibold text-white">AI Feedback</h2>
              <p className="text-xs text-slate-500">Expert college admissions analysis</p>
            </div>
          </div>

          {!feedback && !isLoading && (
            <div className="flex flex-col items-center justify-center h-80 text-center">
              <div className="text-5xl mb-4">📝</div>
              <p className="text-slate-400 font-medium">Your feedback will appear here</p>
              <p className="text-slate-600 text-sm mt-1">Paste your essay and click "Get AI Feedback"</p>
            </div>
          )}

          {isLoading && (
            <div className="flex flex-col items-center justify-center h-80 text-center">
              <div className="relative w-16 h-16 mb-4">
                <div className="absolute inset-0 border-4 border-indigo-500/20 rounded-full" />
                <div className="absolute inset-0 border-4 border-transparent border-t-indigo-500 rounded-full animate-spin" />
                <span className="absolute inset-0 flex items-center justify-center text-2xl">✨</span>
              </div>
              <p className="text-slate-300 font-medium">Analyzing your essay...</p>
              <p className="text-slate-500 text-sm mt-1">This usually takes 15–30 seconds</p>
            </div>
          )}

          {feedback && (
            <div className="prose prose-invert max-w-none overflow-y-auto max-h-[calc(100vh-20rem)]">
              {renderFeedback(feedback)}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default EssayFeedback;
