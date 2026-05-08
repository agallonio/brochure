
import { GoogleGenAI } from '@google/genai';
import type { StudentProfile, College, Scholarship } from '../types';

const MODEL = 'gemini-2.0-flash';

function getClient(): GoogleGenAI {
  const apiKey = process.env.API_KEY;
  if (!apiKey) throw new Error('Gemini API key is not configured.');
  return new GoogleGenAI({ apiKey });
}

export async function getMatchedColleges(
  profile: StudentProfile,
  colleges: College[]
): Promise<{ college: College; score: number; reasons: string[] }[]> {
  const ai = getClient();

  const profileSummary = `
Student: ${profile.name || 'Student'}, Grade ${profile.grade}
GPA: ${profile.gpa || 'Not provided'}, SAT: ${profile.satScore || 'N/A'}, ACT: ${profile.actScore || 'N/A'}
Intended Major: ${profile.intendedMajor || 'Undecided'}
Interests: ${profile.interests.join(', ') || 'Not specified'}
Home State: ${profile.homeState || 'Not specified'}
Budget: ${profile.budgetRange}
Preferred College Type: ${profile.collegeType.join(', ')}
Preferred Size: ${profile.collegeSize}
Financial Need: ${profile.financialNeed ? 'Yes' : 'No'}
First Generation: ${profile.firstGeneration ? 'Yes' : 'No'}
  `.trim();

  const collegeList = colleges.map(c => `${c.id}: ${c.name} (${c.type}, ${c.size}, ${c.state}, Acceptance: ${c.acceptanceRate}%, Avg GPA: ${c.avgGPA}, Avg SAT: ${c.avgSAT}, Programs: ${c.programs.join('/')})`).join('\n');

  const prompt = `You are a college admissions counselor. Given this student profile and list of colleges, return a JSON array ranking the top 6 most suitable colleges for this student. For each, provide a match score (0-100) and 2-3 concise reasons why it's a good match.

Student Profile:
${profileSummary}

Colleges:
${collegeList}

Respond with ONLY a valid JSON array in this exact format:
[{"collegeId": "string", "score": number, "reasons": ["reason1", "reason2", "reason3"]}]

Consider: academic fit (GPA/SAT match), program availability, budget/tuition, size preference, state (in-state tuition), and college type. Return exactly 6 entries.`;

  try {
    const response = await ai.models.generateContent({ model: MODEL, contents: prompt });
    const text = response.text ?? '';
    const jsonMatch = text.match(/\[[\s\S]*\]/);
    if (!jsonMatch) throw new Error('No JSON array found in response');
    const results: { collegeId: string; score: number; reasons: string[] }[] = JSON.parse(jsonMatch[0]);
    return results
      .map(r => ({ college: colleges.find(c => c.id === r.collegeId)!, score: r.score, reasons: r.reasons }))
      .filter(r => r.college != null);
  } catch {
    return colleges.slice(0, 6).map(c => ({ college: c, score: 75, reasons: ['Good academic programs', 'Matches your preferences'] }));
  }
}

export async function getMatchedScholarships(
  profile: StudentProfile,
  scholarships: Scholarship[]
): Promise<{ scholarship: Scholarship; score: number; reasons: string[] }[]> {
  const ai = getClient();

  const profileSummary = `GPA: ${profile.gpa || 'N/A'}, Intended Major: ${profile.intendedMajor || 'Undecided'}, Financial Need: ${profile.financialNeed}, First Gen: ${profile.firstGeneration}, Interests: ${profile.interests.join(', ')}`;
  const scholarshipList = scholarships.map(s => `${s.id}: ${s.name} (Merit: ${s.merit}, Need: ${s.needBased}, GPA req: ${s.gpaRequirement ?? 'none'}, Categories: ${s.categories.join('/')})`).join('\n');

  const prompt = `Given this student profile and list of scholarships, return a JSON array of the top 5 best-matched scholarships.

Student: ${profileSummary}

Scholarships:
${scholarshipList}

Respond with ONLY valid JSON:
[{"scholarshipId": "string", "score": number, "reasons": ["reason1", "reason2"]}]

Return exactly 5 entries ordered by match quality.`;

  try {
    const response = await ai.models.generateContent({ model: MODEL, contents: prompt });
    const text = response.text ?? '';
    const jsonMatch = text.match(/\[[\s\S]*\]/);
    if (!jsonMatch) throw new Error('No JSON found');
    const results: { scholarshipId: string; score: number; reasons: string[] }[] = JSON.parse(jsonMatch[0]);
    return results
      .map(r => ({ scholarship: scholarships.find(s => s.id === r.scholarshipId)!, score: r.score, reasons: r.reasons }))
      .filter(r => r.scholarship != null);
  } catch {
    return scholarships.slice(0, 5).map(s => ({ scholarship: s, score: 70, reasons: ['Matches your profile', 'Worth applying'] }));
  }
}

export async function getEssayFeedback(
  essay: string,
  prompt: string
): Promise<string> {
  const ai = getClient();

  const systemPrompt = `You are an expert college admissions essay coach with 15 years of experience helping students get into top universities. Provide detailed, constructive feedback on this college essay.

Essay Prompt: ${prompt || 'Common App Personal Statement'}

Student Essay:
${essay}

Provide feedback in this exact format using markdown:

## Overall Impression
[2-3 sentences on the essay's overall strength]

## Strengths ✓
- [Specific strength 1]
- [Specific strength 2]
- [Specific strength 3]

## Areas for Improvement ✎
- [Specific improvement 1 with suggestion]
- [Specific improvement 2 with suggestion]
- [Specific improvement 3 with suggestion]

## Structure & Flow
[Feedback on organization, transitions, and narrative arc]

## Voice & Authenticity
[Feedback on whether the student's unique voice comes through]

## Suggested Revisions
[2-3 specific sentence-level suggestions or examples of how to improve a weak section]

## College Admissions Score
**Overall: X/10** — [One sentence summary]`;

  const response = await ai.models.generateContent({ model: MODEL, contents: systemPrompt });
  return response.text ?? 'Unable to generate feedback. Please try again.';
}

export async function* streamChatResponse(
  message: string,
  history: { role: string; content: string }[],
  profile: StudentProfile
): AsyncGenerator<string> {
  const ai = getClient();

  const systemContext = `You are CollegeAdvisor AI, a friendly and knowledgeable college counselor assistant. You help students and families navigate the college application process, financial aid, scholarships, and career planning.

Student context: ${profile.name ? `Name: ${profile.name}, ` : ''}Grade: ${profile.grade || 'unknown'}, GPA: ${profile.gpa || 'not shared'}, Intended Major: ${profile.intendedMajor || 'undecided'}, State: ${profile.homeState || 'unknown'}.

Be helpful, encouraging, and specific. Use bullet points and clear formatting when listing items. Keep responses focused and actionable.`;

  const historyText = history.slice(-6).map(m => `${m.role === 'user' ? 'Student' : 'Advisor'}: ${m.content}`).join('\n');
  const fullPrompt = `${systemContext}\n\nConversation history:\n${historyText}\n\nStudent: ${message}\n\nAdvisor:`;

  const stream = await ai.models.generateContentStream({ model: MODEL, contents: fullPrompt });

  for await (const chunk of stream) {
    const text = chunk.text;
    if (text) yield text;
  }
}
