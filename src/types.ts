export type UserRole = 'admin' | 'teacher' | 'student';

export type AccountStatus = 'pending' | 'approved' | 'rejected' | 'disabled';

export interface User {
  id: string;
  name: string;
  email: string;
  role: UserRole;
  status: AccountStatus;
  avatar?: string;
  createdAt: string;
  department?: string;
  
  // Student Specific
  registerNumber?: string;
  year?: string; // e.g., '3rd Year'
  section?: string; // e.g., 'Section A'
  productivityScore?: number; // 0-100
  streakDays?: number;

  // Teacher Specific
  employeeId?: string;
  subjects?: string[];
}

export interface Department {
  id: string;
  name: string;
  code: string;
  headName: string;
  studentCount: number;
  teacherCount: number;
}

export interface Subject {
  id: string;
  name: string;
  code: string;
  departmentId: string;
  semester: string;
}

export interface CourseMaterial {
  id: string;
  title: string;
  type: 'pdf' | 'ppt' | 'notes' | 'video' | 'lab' | 'code';
  url: string;
  fileSize?: string;
  uploadedAt: string;
  moduleName: string;
}

export interface Course {
  id: string;
  title: string;
  code: string;
  department: string;
  semester: string;
  teacherId: string;
  teacherName: string;
  description: string;
  syllabus: string;
  materials: CourseMaterial[];
  enrolledStudentsCount: number;
}

export interface Assignment {
  id: string;
  courseId: string;
  subjectName: string;
  title: string;
  description: string;
  dueDate: string;
  maxScore: number;
  assignedByTeacherId: string;
  assignedByTeacherName: string;
  createdAt: string;
}

export interface AssignmentSubmission {
  id: string;
  assignmentId: string;
  studentId: string;
  studentName: string;
  submittedAt: string;
  fileUrl?: string;
  fileName?: string;
  fileType?: string;
  textSubmission?: string;
  score?: number;
  teacherFeedback?: string;
  aiReview?: {
    completenessScore: number;
    grammarScore: number;
    formattingScore: number;
    summary: string;
    suggestions: string[];
  };
  status: 'submitted' | 'graded' | 'late';
}

export interface DailyWork {
  id: string;
  studentId: string;
  studentName: string;
  date: string;
  subject: string;
  topic: string;
  description: string;
  timeSpentMinutes: number;
  remarks?: string;
  fileName?: string;
  fileType?: string;
  fileUrl?: string;
  aiAnalysis?: {
    summary: string;
    keyConcepts: string[];
    importantTopics: string[];
    keywords: string[];
    revisionNotes: string;
    detectedGaps: string[];
    suggestedImprovements: string[];
  };
}

export interface AttendanceRecord {
  id: string;
  studentId: string;
  courseId: string;
  subjectName: string;
  date: string;
  status: 'present' | 'absent' | 'late';
}

export interface QuizQuestion {
  id: string;
  question: string;
  type: 'mcq' | 'true_false' | 'short_answer' | 'coding';
  options?: string[];
  correctAnswer: string;
  explanation?: string;
}

export interface Quiz {
  id: string;
  title: string;
  subjectName: string;
  teacherId: string;
  durationMinutes: number;
  totalMarks: number;
  questions: QuizQuestion[];
  createdAt: string;
  isAiGenerated?: boolean;
}

export interface QuizSubmission {
  id: string;
  quizId: string;
  studentId: string;
  score: number;
  totalMarks: number;
  submittedAt: string;
  answers: Record<string, string>;
}

export interface AiChatMessage {
  id: string;
  sender: 'user' | 'ai';
  text: string;
  timestamp: string;
  codeSnippet?: {
    language: string;
    code: string;
  };
  flashcards?: { front: string; back: string }[];
}

export interface Flashcard {
  id: string;
  subject: string;
  topic: string;
  front: string;
  back: string;
  lastReviewed?: string;
  nextReviewDate?: string;
  intervalDays?: number;
  easeFactor?: number;
}

export interface StudyPlanItem {
  id: string;
  timeSlot: string;
  subject: string;
  taskType: 'assignment' | 'revision' | 'quiz_prep' | 'lab_work' | 'reading';
  description: string;
  durationMinutes: number;
  priority: 'high' | 'medium' | 'low';
  completed: boolean;
}

export interface Announcement {
  id: string;
  title: string;
  content: string;
  authorName: string;
  authorRole: UserRole;
  targetRole: 'all' | 'students' | 'teachers';
  createdAt: string;
  priority: 'normal' | 'urgent';
}

export interface DirectMessage {
  id: string;
  senderId: string;
  senderName: string;
  receiverId: string;
  receiverName: string;
  content: string;
  timestamp: string;
  read: boolean;
}

export interface CalendarEvent {
  id: string;
  title: string;
  date: string;
  type: 'assignment' | 'exam' | 'event' | 'revision';
  subject?: string;
  description?: string;
}

export interface StudentRiskAssessment {
  studentId: string;
  studentName: string;
  registerNumber: string;
  department: string;
  riskLevel: 'high' | 'medium' | 'low';
  attendanceRate: number;
  assignmentCompletionRate: number;
  averageQuizScore: number;
  recentActivityDays: number;
  riskFactors: string[];
  aiRecommendations: string[];
}

export interface GdprSettings {
  dataRetentionMonths: number;
  consentRecorded: boolean;
  allowAnalytics: boolean;
  allowAiDataProcessing: boolean;
  exportRequestedDate?: string;
}
