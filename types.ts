
export type TabId = 'home' | 'search' | 'hub' | 'profile' | 'chat' | 'essay';
export type SearchCategory = 'colleges' | 'scholarships' | 'internships';
export type CollegeType = 'Public' | 'Private';
export type CollegeSize = 'Small' | 'Medium' | 'Large';

export interface StudentProfile {
  name: string;
  grade: string;
  gpa: string;
  satScore: string;
  actScore: string;
  intendedMajor: string;
  interests: string[];
  homeState: string;
  budgetRange: string;
  collegeType: CollegeType[];
  collegeSize: CollegeSize;
  preferredRegions: string[];
  extracurriculars: string;
  firstGeneration: boolean;
  financialNeed: boolean;
}

export const DEFAULT_PROFILE: StudentProfile = {
  name: '',
  grade: '11',
  gpa: '',
  satScore: '',
  actScore: '',
  intendedMajor: '',
  interests: [],
  homeState: '',
  budgetRange: '40k-60k',
  collegeType: ['Public', 'Private'],
  collegeSize: 'Medium',
  preferredRegions: [],
  extracurriculars: '',
  firstGeneration: false,
  financialNeed: false,
};

export interface College {
  id: string;
  name: string;
  location: string;
  state: string;
  type: CollegeType;
  size: CollegeSize;
  acceptanceRate: number;
  avgGPA: number;
  avgSAT: number;
  avgACT: number;
  tuitionInState: number;
  tuitionOutState: number;
  programs: string[];
  description: string;
  ranking: number;
  popularMajors: string[];
  gradRate: number;
  colors: [string, string];
}

export interface Scholarship {
  id: string;
  name: string;
  organization: string;
  amount: string;
  deadline: string;
  eligibility: string[];
  description: string;
  renewable: boolean;
  gpaRequirement: number | null;
  categories: string[];
  merit: boolean;
  needBased: boolean;
}

export interface Internship {
  id: string;
  company: string;
  role: string;
  location: string;
  remote: boolean;
  duration: string;
  pay: string;
  requirements: string[];
  description: string;
  industry: string;
  deadline: string;
}

export type SavedItemType = 'college' | 'scholarship' | 'internship';

export interface SavedItem {
  type: SavedItemType;
  id: string;
  savedAt: string;
}

export interface ChatMessage {
  id: string;
  role: 'user' | 'assistant';
  content: string;
  timestamp: Date;
}
