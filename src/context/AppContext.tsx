import React, { createContext, useContext, useState, useEffect } from 'react';
import {
  User,
  UserRole,
  Department,
  Course,
  Assignment,
  AssignmentSubmission,
  DailyWork,
  AttendanceRecord,
  Quiz,
  QuizSubmission,
  Announcement,
  DirectMessage,
  CalendarEvent,
  StudentRiskAssessment,
  Flashcard,
  StudyPlanItem,
  GdprSettings
} from '../types';
import {
  INITIAL_USERS,
  INITIAL_DEPARTMENTS,
  INITIAL_COURSES,
  INITIAL_ASSIGNMENTS,
  INITIAL_SUBMISSIONS,
  INITIAL_DAILY_WORK,
  INITIAL_ATTENDANCE,
  INITIAL_QUIZZES,
  INITIAL_ANNOUNCEMENTS,
  INITIAL_MESSAGES,
  INITIAL_EVENTS,
  INITIAL_RISK_ASSESSMENTS,
  INITIAL_FLASHCARDS,
  INITIAL_STUDY_PLAN
} from '../mockData';

interface AppContextType {
  currentUser: User | null;
  theme: 'light' | 'dark';
  toggleTheme: () => void;
  login: (email: string) => { success: boolean; message: string; user?: User };
  logout: () => void;
  switchDemoUser: (role: UserRole | 'pending_student') => void;

  // Data Collections
  users: User[];
  departments: Department[];
  courses: Course[];
  assignments: Assignment[];
  submissions: AssignmentSubmission[];
  dailyWorkList: DailyWork[];
  attendanceRecords: AttendanceRecord[];
  quizzes: Quiz[];
  quizSubmissions: QuizSubmission[];
  announcements: Announcement[];
  messages: DirectMessage[];
  calendarEvents: CalendarEvent[];
  riskAssessments: StudentRiskAssessment[];
  flashcards: Flashcard[];
  studyPlan: StudyPlanItem[];
  gdprSettings: GdprSettings;

  // Actions
  registerUser: (data: Partial<User>) => { success: boolean; message: string };
  approveUser: (userId: string) => void;
  rejectUser: (userId: string) => void;
  toggleUserDisabled: (userId: string) => void;
  deleteUser: (userId: string) => void;

  createDepartment: (dept: Partial<Department>) => void;
  createCourse: (course: Partial<Course>) => void;
  createAssignment: (assignment: Partial<Assignment>) => void;
  submitAssignment: (sub: Partial<AssignmentSubmission>) => void;
  gradeSubmission: (subId: string, score: number, feedback: string) => void;

  addDailyWork: (work: Partial<DailyWork>) => Promise<DailyWork>;
  markAttendanceBatch: (courseId: string, subjectName: string, date: string, recordMap: Record<string, 'present' | 'absent' | 'late'>) => void;

  createQuiz: (quiz: Partial<Quiz>) => void;
  submitQuiz: (sub: Partial<QuizSubmission>) => void;

  postAnnouncement: (ann: Partial<Announcement>) => void;
  sendMessage: (receiverId: string, content: string) => void;
  addCalendarEvent: (event: Partial<CalendarEvent>) => void;

  toggleStudyPlanItem: (itemId: string) => void;
  updateGdprSettings: (settings: Partial<GdprSettings>) => void;
  exportStudentData: (studentId: string) => string;

  // Global Search / Command Palette
  isCommandPaletteOpen: boolean;
  setIsCommandPaletteOpen: (open: boolean) => void;
}

const AppContext = createContext<AppContextType | undefined>(undefined);

export const AppProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [theme, setTheme] = useState<'light' | 'dark'>(() => {
    return (localStorage.getItem('mm_theme') as 'light' | 'dark') || 'light';
  });

  const [users, setUsers] = useState<User[]>(() => {
    const saved = localStorage.getItem('mm_users');
    return saved ? JSON.parse(saved) : INITIAL_USERS;
  });

  const [currentUser, setCurrentUser] = useState<User | null>(() => {
    const saved = localStorage.getItem('mm_current_user');
    if (saved) return JSON.parse(saved);
    // Default to Alex Rivera (Student) for instant immersive experience
    return INITIAL_USERS.find(u => u.id === 'u-stud-1') || INITIAL_USERS[0];
  });

  const [departments, setDepartments] = useState<Department[]>(() => {
    const saved = localStorage.getItem('mm_departments');
    return saved ? JSON.parse(saved) : INITIAL_DEPARTMENTS;
  });

  const [courses, setCourses] = useState<Course[]>(() => {
    const saved = localStorage.getItem('mm_courses');
    return saved ? JSON.parse(saved) : INITIAL_COURSES;
  });

  const [assignments, setAssignments] = useState<Assignment[]>(() => {
    const saved = localStorage.getItem('mm_assignments');
    return saved ? JSON.parse(saved) : INITIAL_ASSIGNMENTS;
  });

  const [submissions, setSubmissions] = useState<AssignmentSubmission[]>(() => {
    const saved = localStorage.getItem('mm_submissions');
    return saved ? JSON.parse(saved) : INITIAL_SUBMISSIONS;
  });

  const [dailyWorkList, setDailyWorkList] = useState<DailyWork[]>(() => {
    const saved = localStorage.getItem('mm_daily_work');
    return saved ? JSON.parse(saved) : INITIAL_DAILY_WORK;
  });

  const [attendanceRecords, setAttendanceRecords] = useState<AttendanceRecord[]>(() => {
    const saved = localStorage.getItem('mm_attendance');
    return saved ? JSON.parse(saved) : INITIAL_ATTENDANCE;
  });

  const [quizzes, setQuizzes] = useState<Quiz[]>(() => {
    const saved = localStorage.getItem('mm_quizzes');
    return saved ? JSON.parse(saved) : INITIAL_QUIZZES;
  });

  const [quizSubmissions, setQuizSubmissions] = useState<QuizSubmission[]>([]);

  const [announcements, setAnnouncements] = useState<Announcement[]>(() => {
    const saved = localStorage.getItem('mm_announcements');
    return saved ? JSON.parse(saved) : INITIAL_ANNOUNCEMENTS;
  });

  const [messages, setMessages] = useState<DirectMessage[]>(() => {
    const saved = localStorage.getItem('mm_messages');
    return saved ? JSON.parse(saved) : INITIAL_MESSAGES;
  });

  const [calendarEvents, setCalendarEvents] = useState<CalendarEvent[]>(() => {
    const saved = localStorage.getItem('mm_events');
    return saved ? JSON.parse(saved) : INITIAL_EVENTS;
  });

  const [riskAssessments] = useState<StudentRiskAssessment[]>(INITIAL_RISK_ASSESSMENTS);
  const [flashcards] = useState<Flashcard[]>(INITIAL_FLASHCARDS);

  const [studyPlan, setStudyPlan] = useState<StudyPlanItem[]>(() => {
    const saved = localStorage.getItem('mm_study_plan');
    return saved ? JSON.parse(saved) : INITIAL_STUDY_PLAN;
  });

  const [gdprSettings, setGdprSettings] = useState<GdprSettings>({
    dataRetentionMonths: 24,
    consentRecorded: true,
    allowAnalytics: true,
    allowAiDataProcessing: true
  });

  const [isCommandPaletteOpen, setIsCommandPaletteOpen] = useState(false);

  // Sync state to local storage
  useEffect(() => {
    localStorage.setItem('mm_theme', theme);
    if (theme === 'dark') {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [theme]);

  useEffect(() => { localStorage.setItem('mm_users', JSON.stringify(users)); }, [users]);
  useEffect(() => { localStorage.setItem('mm_current_user', JSON.stringify(currentUser)); }, [currentUser]);
  useEffect(() => { localStorage.setItem('mm_departments', JSON.stringify(departments)); }, [departments]);
  useEffect(() => { localStorage.setItem('mm_courses', JSON.stringify(courses)); }, [courses]);
  useEffect(() => { localStorage.setItem('mm_assignments', JSON.stringify(assignments)); }, [assignments]);
  useEffect(() => { localStorage.setItem('mm_submissions', JSON.stringify(submissions)); }, [submissions]);
  useEffect(() => { localStorage.setItem('mm_daily_work', JSON.stringify(dailyWorkList)); }, [dailyWorkList]);
  useEffect(() => { localStorage.setItem('mm_attendance', JSON.stringify(attendanceRecords)); }, [attendanceRecords]);
  useEffect(() => { localStorage.setItem('mm_quizzes', JSON.stringify(quizzes)); }, [quizzes]);
  useEffect(() => { localStorage.setItem('mm_announcements', JSON.stringify(announcements)); }, [announcements]);
  useEffect(() => { localStorage.setItem('mm_messages', JSON.stringify(messages)); }, [messages]);
  useEffect(() => { localStorage.setItem('mm_events', JSON.stringify(calendarEvents)); }, [calendarEvents]);
  useEffect(() => { localStorage.setItem('mm_study_plan', JSON.stringify(studyPlan)); }, [studyPlan]);

  const toggleTheme = () => {
    setTheme(prev => prev === 'light' ? 'dark' : 'light');
  };

  const login = (email: string) => {
    const found = users.find(u => u.email.toLowerCase() === email.toLowerCase());
    if (!found) {
      return { success: false, message: 'User with this email not found.' };
    }
    if (found.status === 'pending') {
      return { success: false, message: 'Your account registration is PENDING ADMINISTRATOR APPROVAL. You will be notified once activated.' };
    }
    if (found.status === 'disabled' || found.status === 'rejected') {
      return { success: false, message: 'Your account is currently disabled or rejected. Contact the Administrator.' };
    }
    setCurrentUser(found);
    return { success: true, message: `Welcome back, ${found.name}!`, user: found };
  };

  const logout = () => {
    setCurrentUser(null);
  };

  const switchDemoUser = (role: UserRole | 'pending_student') => {
    if (role === 'admin') {
      const u = users.find(x => x.role === 'admin' && x.status === 'approved');
      if (u) setCurrentUser(u);
    } else if (role === 'teacher') {
      const u = users.find(x => x.role === 'teacher' && x.status === 'approved');
      if (u) setCurrentUser(u);
    } else if (role === 'student') {
      const u = users.find(x => x.role === 'student' && x.status === 'approved');
      if (u) setCurrentUser(u);
    } else if (role === 'pending_student') {
      const u = users.find(x => x.role === 'student' && x.status === 'pending');
      if (u) setCurrentUser(u);
    }
  };

  const registerUser = (data: Partial<User>) => {
    const existing = users.find(u => u.email.toLowerCase() === (data.email || '').toLowerCase());
    if (existing) {
      return { success: false, message: 'Email address already registered in the system.' };
    }
    const newUser: User = {
      id: `u-${Date.now()}`,
      name: data.name || 'New User',
      email: data.email || 'user@mentormind.edu',
      role: data.role || 'student',
      status: 'pending', // Pending Admin approval
      createdAt: new Date().toISOString().split('T')[0],
      department: data.department || 'Computer Science & Engineering',
      registerNumber: data.registerNumber,
      year: data.year,
      section: data.section,
      employeeId: data.employeeId,
      subjects: data.subjects || [],
      productivityScore: 70,
      streakDays: 1
    };
    setUsers(prev => [newUser, ...prev]);
    return {
      success: true,
      message: 'Registration submitted successfully! Status: PENDING APPROVAL. An Administrator must activate your account before you can log in.'
    };
  };

  const approveUser = (userId: string) => {
    setUsers(prev => prev.map(u => u.id === userId ? { ...u, status: 'approved' } : u));
  };

  const rejectUser = (userId: string) => {
    setUsers(prev => prev.map(u => u.id === userId ? { ...u, status: 'rejected' } : u));
  };

  const toggleUserDisabled = (userId: string) => {
    setUsers(prev => prev.map(u => u.id === userId ? { ...u, status: u.status === 'disabled' ? 'approved' : 'disabled' } : u));
  };

  const deleteUser = (userId: string) => {
    setUsers(prev => prev.filter(u => u.id !== userId));
  };

  const createDepartment = (dept: Partial<Department>) => {
    const newDept: Department = {
      id: `dept-${Date.now()}`,
      name: dept.name || 'New Department',
      code: dept.code || 'DEPT',
      headName: dept.headName || 'Faculty Head',
      studentCount: 0,
      teacherCount: 0
    };
    setDepartments(prev => [...prev, newDept]);
  };

  const createCourse = (course: Partial<Course>) => {
    const newCourse: Course = {
      id: `course-${Date.now()}`,
      title: course.title || 'Untitled Course',
      code: course.code || 'CS100',
      department: course.department || 'Computer Science & Engineering',
      semester: course.semester || 'Semester 1',
      teacherId: currentUser?.id || 'u-teach-1',
      teacherName: currentUser?.name || 'Faculty Member',
      description: course.description || '',
      syllabus: course.syllabus || '',
      enrolledStudentsCount: 0,
      materials: []
    };
    setCourses(prev => [newCourse, ...prev]);
  };

  const createAssignment = (assignment: Partial<Assignment>) => {
    const newAssignment: Assignment = {
      id: `assign-${Date.now()}`,
      courseId: assignment.courseId || courses[0]?.id || 'course-1',
      subjectName: assignment.subjectName || 'Academic Subject',
      title: assignment.title || 'New Assignment',
      description: assignment.description || '',
      dueDate: assignment.dueDate || new Date(Date.now() + 7*86400000).toISOString().split('T')[0],
      maxScore: assignment.maxScore || 100,
      assignedByTeacherId: currentUser?.id || 'u-teach-1',
      assignedByTeacherName: currentUser?.name || 'Prof. Alan Turing',
      createdAt: new Date().toISOString().split('T')[0]
    };
    setAssignments(prev => [newAssignment, ...prev]);

    // Add calendar event automatically
    addCalendarEvent({
      title: `Assignment: ${newAssignment.title}`,
      date: newAssignment.dueDate,
      type: 'assignment',
      subject: newAssignment.subjectName
    });
  };

  const submitAssignment = (sub: Partial<AssignmentSubmission>) => {
    const newSubmission: AssignmentSubmission = {
      id: `sub-${Date.now()}`,
      assignmentId: sub.assignmentId || assignments[0]?.id || 'assign-1',
      studentId: currentUser?.id || 'u-stud-1',
      studentName: currentUser?.name || 'Alex Rivera',
      submittedAt: new Date().toISOString().replace('T', ' ').substring(0, 16),
      fileName: sub.fileName,
      fileType: sub.fileType,
      textSubmission: sub.textSubmission,
      status: 'submitted',
      aiReview: {
        completenessScore: 92,
        grammarScore: 95,
        formattingScore: 90,
        summary: 'Submission thoroughly addresses assignment prompt.',
        suggestions: ['Double check formatting of references']
      }
    };
    setSubmissions(prev => [newSubmission, ...prev]);
  };

  const gradeSubmission = (subId: string, score: number, feedback: string) => {
    setSubmissions(prev => prev.map(s => s.id === subId ? {
      ...s,
      score,
      teacherFeedback: feedback,
      status: 'graded'
    } : s));
  };

  const addDailyWork = async (work: Partial<DailyWork>): Promise<DailyWork> => {
    const newWork: DailyWork = {
      id: `dw-${Date.now()}`,
      studentId: currentUser?.id || 'u-stud-1',
      studentName: currentUser?.name || 'Alex Rivera',
      date: work.date || new Date().toISOString().split('T')[0],
      subject: work.subject || 'Computer Science',
      topic: work.topic || 'General Practice',
      description: work.description || '',
      timeSpentMinutes: work.timeSpentMinutes || 60,
      remarks: work.remarks,
      fileName: work.fileName,
      fileType: work.fileType,
      aiAnalysis: undefined
    };

    // Call server AI Analyzer API
    try {
      const resp = await fetch('/api/ai/analyze-work', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          subject: newWork.subject,
          topic: newWork.topic,
          description: newWork.description,
          timeSpentMinutes: newWork.timeSpentMinutes,
          fileName: newWork.fileName
        })
      });
      const data = await resp.json();
      if (data.success && data.analysis) {
        newWork.aiAnalysis = data.analysis;
      } else if (data.fallback) {
        newWork.aiAnalysis = data.fallback;
      }
    } catch (e) {
      console.warn('Backend AI call error, using local analysis fallback', e);
      newWork.aiAnalysis = {
        summary: `Synthesized key learnings for ${newWork.topic} in ${newWork.subject}.`,
        keyConcepts: [newWork.topic, 'Practical Execution', 'Core Definitions'],
        importantTopics: ['Key Equations', 'Implementation Guidelines'],
        keywords: [newWork.subject, 'Study', 'Daily Work', 'Learning'],
        revisionNotes: 'Re-read foundational section and solve 2 practice problems.',
        detectedGaps: ['Review edge cases'],
        suggestedImprovements: ['Create flashcards for rapid formula recall']
      };
    }

    setDailyWorkList(prev => [newWork, ...prev]);

    // Increment student streak & productivity score
    if (currentUser && currentUser.role === 'student') {
      const updatedScore = Math.min(100, (currentUser.productivityScore || 80) + 2);
      const updatedStreak = (currentUser.streakDays || 0) + 1;
      const updatedUser = { ...currentUser, productivityScore: updatedScore, streakDays: updatedStreak };
      setCurrentUser(updatedUser);
      setUsers(prev => prev.map(u => u.id === currentUser.id ? updatedUser : u));
    }

    return newWork;
  };

  const markAttendanceBatch = (courseId: string, subjectName: string, date: string, recordMap: Record<string, 'present' | 'absent' | 'late'>) => {
    const newRecords: AttendanceRecord[] = Object.entries(recordMap).map(([studentId, status]) => ({
      id: `att-${Date.now()}-${studentId}`,
      studentId,
      courseId,
      subjectName,
      date,
      status
    }));

    setAttendanceRecords(prev => {
      // replace existing for same course/date/student
      const filtered = prev.filter(r => !(r.courseId === courseId && r.date === date && recordMap[r.studentId]));
      return [...newRecords, ...filtered];
    });
  };

  const createQuiz = (quiz: Partial<Quiz>) => {
    const newQuiz: Quiz = {
      id: `quiz-${Date.now()}`,
      title: quiz.title || 'Subject Quiz',
      subjectName: quiz.subjectName || 'General',
      teacherId: currentUser?.id || 'u-teach-1',
      durationMinutes: quiz.durationMinutes || 15,
      totalMarks: quiz.totalMarks || 20,
      questions: quiz.questions || [],
      createdAt: new Date().toISOString().split('T')[0],
      isAiGenerated: quiz.isAiGenerated || false
    };
    setQuizzes(prev => [newQuiz, ...prev]);
  };

  const submitQuiz = (sub: Partial<QuizSubmission>) => {
    const newSub: QuizSubmission = {
      id: `qsub-${Date.now()}`,
      quizId: sub.quizId || quizzes[0]?.id || 'quiz-1',
      studentId: currentUser?.id || 'u-stud-1',
      score: sub.score || 0,
      totalMarks: sub.totalMarks || 20,
      submittedAt: new Date().toISOString().replace('T', ' ').substring(0, 16),
      answers: sub.answers || {}
    };
    setQuizSubmissions(prev => [newSub, ...prev]);
  };

  const postAnnouncement = (ann: Partial<Announcement>) => {
    const newAnn: Announcement = {
      id: `anc-${Date.now()}`,
      title: ann.title || 'Announcement',
      content: ann.content || '',
      authorName: currentUser?.name || 'Administrator',
      authorRole: currentUser?.role || 'admin',
      targetRole: ann.targetRole || 'all',
      createdAt: new Date().toISOString().split('T')[0],
      priority: ann.priority || 'normal'
    };
    setAnnouncements(prev => [newAnn, ...prev]);
  };

  const sendMessage = (receiverId: string, content: string) => {
    const receiver = users.find(u => u.id === receiverId);
    const newMsg: DirectMessage = {
      id: `msg-${Date.now()}`,
      senderId: currentUser?.id || 'u-admin-1',
      senderName: currentUser?.name || 'User',
      receiverId,
      receiverName: receiver?.name || 'Recipient',
      content,
      timestamp: new Date().toISOString().replace('T', ' ').substring(0, 16),
      read: false
    };
    setMessages(prev => [newMsg, ...prev]);
  };

  const addCalendarEvent = (event: Partial<CalendarEvent>) => {
    const newEv: CalendarEvent = {
      id: `ev-${Date.now()}`,
      title: event.title || 'Event',
      date: event.date || new Date().toISOString().split('T')[0],
      type: event.type || 'event',
      subject: event.subject,
      description: event.description
    };
    setCalendarEvents(prev => [...prev, newEv]);
  };

  const toggleStudyPlanItem = (itemId: string) => {
    setStudyPlan(prev => prev.map(item => item.id === itemId ? { ...item, completed: !item.completed } : item));
  };

  const updateGdprSettings = (settings: Partial<GdprSettings>) => {
    setGdprSettings(prev => ({ ...prev, ...settings }));
  };

  const exportStudentData = (studentId: string) => {
    const student = users.find(u => u.id === studentId);
    const work = dailyWorkList.filter(w => w.studentId === studentId);
    const att = attendanceRecords.filter(a => a.studentId === studentId);
    const subs = submissions.filter(s => s.studentId === studentId);

    const exportObject = {
      exportDate: new Date().toISOString(),
      gdprComplianceNotice: 'MentorMind AI GDPR Student Data Export',
      studentProfile: student,
      dailyWorkHistory: work,
      attendanceRecords: att,
      assignmentSubmissions: subs
    };

    return JSON.stringify(exportObject, null, 2);
  };

  return (
    <AppContext.Provider
      value={{
        currentUser,
        theme,
        toggleTheme,
        login,
        logout,
        switchDemoUser,
        users,
        departments,
        courses,
        assignments,
        submissions,
        dailyWorkList,
        attendanceRecords,
        quizzes,
        quizSubmissions,
        announcements,
        messages,
        calendarEvents,
        riskAssessments,
        flashcards,
        studyPlan,
        gdprSettings,
        registerUser,
        approveUser,
        rejectUser,
        toggleUserDisabled,
        deleteUser,
        createDepartment,
        createCourse,
        createAssignment,
        submitAssignment,
        gradeSubmission,
        addDailyWork,
        markAttendanceBatch,
        createQuiz,
        submitQuiz,
        postAnnouncement,
        sendMessage,
        addCalendarEvent,
        toggleStudyPlanItem,
        updateGdprSettings,
        exportStudentData,
        isCommandPaletteOpen,
        setIsCommandPaletteOpen
      }}
    >
      {children}
    </AppContext.Provider>
  );
};

export const useApp = () => {
  const context = useContext(AppContext);
  if (!context) throw new Error('useApp must be used within AppProvider');
  return context;
};
