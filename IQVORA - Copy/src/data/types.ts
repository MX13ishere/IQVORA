export interface Chapter {
  id: string;
  title: string;
  description: string;
  order: number;
  topics: string[];
}

export interface Subject {
  id: string;
  name: string;
  description: string;
  icon: string;
  chapters: Chapter[];
}

export interface ClassCurriculum {
  id: string;
  name: string;
  board: string;
  subjects: Subject[];
}

export interface StudyNote {
  id: string;
  title: string;
  content: string;
  keyPoints: string[];
}

export interface StudyQuestion {
  id: string;
  question: string;
  answer: string;
  explanation?: string;
  marks: number;
  type: "MCQ" | "Short Answer" | "Long Answer" | "Case Based";
}

export interface ChapterContent {
  id: string;
  title: string;
  introduction: string;
  notes: StudyNote[];
  questions: StudyQuestion[];
}