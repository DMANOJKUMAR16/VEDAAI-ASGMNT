export type Difficulty = "Easy" | "Moderate" | "Hard";
export type QuestionType = "MCQ" | "Short Answer" | "Long Answer" | "True/False" | "Fill in the Blanks";

export interface Question {
  id?: string;
  text: string;
  difficulty: Difficulty;
  marks: number;
  options?: string[]; // Used for MCQs
  answer?: string; // Correct answer or guideline
}

export interface Section {
  id: string;
  title: string;
  instruction: string;
  questions: Question[];
}

export interface Assignment {
  _id?: string;
  id?: string;
  title: string;
  subject: string;
  dueDate: string;
  questionTypes: QuestionType[];
  numQuestions: number;
  totalMarks: number;
  additionalInstructions?: string;
  status: "PENDING" | "COMPLETED" | "FAILED";
  progress: number;
  createdAt: string;
  sections?: Section[];
  materialText?: string;
  materialFileName?: string;
}

export interface StudentInfo {
  name: string;
  rollNumber: string;
  section: string;
}
