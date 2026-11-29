// Types untuk TensiCare Frontend

export interface ResearchParticipant {
  respondentCode: string; // RO-001, RO-002, etc.
  age: number;
  gender: 'M' | 'F';
  education: string;
  occupation: string;
  bpMedication: boolean;
  bpMedicationDuration: string; // "1-6_months" | "6-12_months" | "1-3_years" | "3_plus_years"
  comorbidity: string; // "none" | "diabetes" | "kidney" | "other"
}

export interface QuestionnaireResponse {
  questionId: string;
  answer: number; // 1-5 for Likert scale
  timestamp: string;
}

export interface PreTest {
  respondentCode: string;
  responses: QuestionnaireResponse[];
  startTime: string;
  endTime: string;
}

export interface PostTest {
  respondentCode: string;
  responses: QuestionnaireResponse[];
  startTime: string;
  endTime: string;
}

export interface SUSResponse {
  respondentCode: string;
  responses: number[]; // 10 items, 1-5 scale
  startTime: string;
  endTime: string;
}

export interface ChatMessage {
  role: 'user' | 'assistant';
  content: string;
  sources?: Array<{
    title: string;
    source: string;
    relevanceSnippet: string;
  }>;
  timestamp: string;
}

export interface ChatLog {
  respondentCode: string;
  messages: ChatMessage[];
  startTime: string;
  endTime: string;
  totalMessages: number;
}

export interface ResearchData {
  participant: ResearchParticipant;
  preTest: PreTest;
  postTest: PostTest;
  sus: SUSResponse;
  chatLog: ChatLog;
}

export interface EducationModule {
  id: string;
  title: string;
  icon: string;
  description: string;
  duration: string;
  sections: ModuleSection[];
  quiz: QuizItem[];
}

export interface ModuleSection {
  title: string;
  content: ContentItem[];
}

export interface ContentItem {
  type: 'text' | 'list' | 'table' | 'highlight' | 'warning' | 'foods' | 'exercises' | 'medications' | 'steps' | 'cta';
  value?: string;
  items?: string[];
  headers?: string[];
  rows?: string[][];
  [key: string]: unknown;
}

export interface QuizItem {
  question: string;
  options: string[];
  correctAnswer: number;
  explanation: string;
}

export interface ApiResponse<T> {
  success: boolean;
  data?: T;
  error?: string;
  message?: string;
}

export interface ChatbotResponse {
  answer: string;
  sources: Array<{
    title: string;
    source: string;
    relevanceSnippet: string;
  }>;
  metadata: {
    documentsUsed: number;
    tokensEstimate?: number;
  };
}

export interface KnowledgeBaseStats {
  documentCount: number;
  totalCharacters: number;
  initialized: boolean;
  documents?: Array<{
    id: string;
    title: string;
    source: string;
    pages?: number;
  }>;
}
