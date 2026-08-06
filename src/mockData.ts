import {
  User,
  Department,
  Course,
  Assignment,
  AssignmentSubmission,
  DailyWork,
  AttendanceRecord,
  Quiz,
  Announcement,
  DirectMessage,
  CalendarEvent,
  StudentRiskAssessment,
  Flashcard,
  StudyPlanItem
} from './types';

export const INITIAL_USERS: User[] = [
  {
    id: 'u-admin-1',
    name: 'Dr. Sarah Jenkins',
    email: 'admin@mentormind.edu',
    role: 'admin',
    status: 'approved',
    avatar: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=150&auto=format&fit=crop&q=80',
    createdAt: '2026-01-10',
    department: 'Administration'
  },
  {
    id: 'u-teach-1',
    name: 'Prof. Alan Turing',
    email: 'alan.turing@mentormind.edu',
    role: 'teacher',
    status: 'approved',
    avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&auto=format&fit=crop&q=80',
    employeeId: 'EMP-CS-101',
    department: 'Computer Science & Engineering',
    subjects: ['Data Structures & Algorithms', 'Machine Learning', 'Python Programming'],
    createdAt: '2026-01-12'
  },
  {
    id: 'u-teach-2',
    name: 'Dr. Grace Hopper',
    email: 'grace.hopper@mentormind.edu',
    role: 'teacher',
    status: 'approved',
    avatar: 'https://images.unsplash.com/photo-1580489944761-15a19d654956?w=150&auto=format&fit=crop&q=80',
    employeeId: 'EMP-CS-102',
    department: 'Computer Science & Engineering',
    subjects: ['Database Systems', 'Software Engineering'],
    createdAt: '2026-01-15'
  },
  {
    id: 'u-teach-3',
    name: 'Prof. Nikola Tesla',
    email: 'nikola.tesla@mentormind.edu',
    role: 'teacher',
    status: 'approved',
    avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&auto=format&fit=crop&q=80',
    employeeId: 'EMP-ECE-201',
    department: 'Electronics & Communication',
    subjects: ['Digital Signal Processing', 'Microprocessors'],
    createdAt: '2026-01-18'
  },
  {
    id: 'u-stud-1',
    name: 'Alex Rivera',
    email: 'alex.rivera@student.mentormind.edu',
    role: 'student',
    status: 'approved',
    avatar: 'https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?w=150&auto=format&fit=crop&q=80',
    registerNumber: 'REG-2024-001',
    department: 'Computer Science & Engineering',
    year: '3rd Year',
    section: 'Section A',
    productivityScore: 88,
    streakDays: 7,
    createdAt: '2026-01-20'
  },
  {
    id: 'u-stud-2',
    name: 'Sophia Chen',
    email: 'sophia.chen@student.mentormind.edu',
    role: 'student',
    status: 'approved',
    avatar: 'https://images.unsplash.com/photo-1517841905240-472988babdf9?w=150&auto=format&fit=crop&q=80',
    registerNumber: 'REG-2024-002',
    department: 'Computer Science & Engineering',
    year: '3rd Year',
    section: 'Section A',
    productivityScore: 94,
    streakDays: 12,
    createdAt: '2026-01-21'
  },
  {
    id: 'u-stud-3',
    name: 'Marcus Vance',
    email: 'marcus.vance@student.mentormind.edu',
    role: 'student',
    status: 'approved',
    avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=150&auto=format&fit=crop&q=80',
    registerNumber: 'REG-2024-003',
    department: 'Computer Science & Engineering',
    year: '3rd Year',
    section: 'Section B',
    productivityScore: 62,
    streakDays: 2,
    createdAt: '2026-01-22'
  },
  // Pending approvals
  {
    id: 'u-stud-pending-1',
    name: 'David Kim',
    email: 'david.kim@student.mentormind.edu',
    role: 'student',
    status: 'pending',
    avatar: 'https://images.unsplash.com/photo-1492562080023-ab3db95bfbce?w=150&auto=format&fit=crop&q=80',
    registerNumber: 'REG-2026-089',
    department: 'Information Technology',
    year: '1st Year',
    section: 'Section C',
    createdAt: '2026-08-05'
  },
  {
    id: 'u-stud-pending-2',
    name: 'Emily Watson',
    email: 'emily.watson@student.mentormind.edu',
    role: 'student',
    status: 'pending',
    avatar: 'https://images.unsplash.com/photo-1524504388940-b1c1722653e1?w=150&auto=format&fit=crop&q=80',
    registerNumber: 'REG-2026-090',
    department: 'Computer Science & Engineering',
    year: '2nd Year',
    section: 'Section A',
    createdAt: '2026-08-05'
  },
  {
    id: 'u-teach-pending-1',
    name: 'Dr. Michael Scott',
    email: 'michael.scott@mentormind.edu',
    role: 'teacher',
    status: 'pending',
    employeeId: 'EMP-MGT-301',
    department: 'Mechanical Engineering',
    subjects: ['Thermodynamics', 'Fluid Mechanics'],
    createdAt: '2026-08-05'
  }
];

export const INITIAL_DEPARTMENTS: Department[] = [
  {
    id: 'dept-1',
    name: 'Computer Science & Engineering',
    code: 'CSE',
    headName: 'Dr. Grace Hopper',
    studentCount: 420,
    teacherCount: 18
  },
  {
    id: 'dept-2',
    name: 'Electronics & Communication',
    code: 'ECE',
    headName: 'Prof. Nikola Tesla',
    studentCount: 350,
    teacherCount: 15
  },
  {
    id: 'dept-3',
    name: 'Information Technology',
    code: 'IT',
    headName: 'Dr. Claude Shannon',
    studentCount: 290,
    teacherCount: 12
  },
  {
    id: 'dept-4',
    name: 'Mechanical Engineering',
    code: 'MECH',
    headName: 'Dr. James Watt',
    studentCount: 210,
    teacherCount: 10
  }
];

export const INITIAL_COURSES: Course[] = [
  {
    id: 'course-1',
    title: 'Advanced Data Structures & Algorithms',
    code: 'CS301',
    department: 'Computer Science & Engineering',
    semester: 'Semester 5',
    teacherId: 'u-teach-1',
    teacherName: 'Prof. Alan Turing',
    description: 'Comprehensive study of balanced trees, graph algorithms, dynamic programming, and complexity bounds.',
    syllabus: 'Unit 1: Trees & Heaps. Unit 2: Graph Theory & BFS/DFS. Unit 3: Dynamic Programming. Unit 4: NP-Completeness.',
    enrolledStudentsCount: 65,
    materials: [
      {
        id: 'mat-1',
        title: 'Lecture 01 - Big O Notation & Recurrences',
        type: 'pdf',
        url: 'https://www.w3.org/WAI/ER/tests/xhtml/testfiles/resources/pdf/dummy.pdf',
        fileSize: '2.4 MB',
        uploadedAt: '2026-02-01',
        moduleName: 'Module 1: Complexity'
      },
      {
        id: 'mat-2',
        title: 'AVL & Red-Black Trees Reference Manual',
        type: 'pdf',
        url: 'https://www.w3.org/WAI/ER/tests/xhtml/testfiles/resources/pdf/dummy.pdf',
        fileSize: '1.8 MB',
        uploadedAt: '2026-02-10',
        moduleName: 'Module 2: Advanced Trees'
      },
      {
        id: 'mat-3',
        title: 'Dijkstra and Bellman-Ford Live Implementation',
        type: 'video',
        url: 'https://www.youtube.com/watch?v=dQw4w9WgXcQ',
        fileSize: '45 MB',
        uploadedAt: '2026-02-18',
        moduleName: 'Module 3: Graph Algorithms'
      }
    ]
  },
  {
    id: 'course-2',
    title: 'Relational & Distributed Database Systems',
    code: 'CS302',
    department: 'Computer Science & Engineering',
    semester: 'Semester 5',
    teacherId: 'u-teach-2',
    teacherName: 'Dr. Grace Hopper',
    description: 'PostgreSQL architecture, indexing strategies, ACID compliance, query optimization, and NoSQL fundamentals.',
    syllabus: 'Unit 1: ER Modeling & Normalization. Unit 2: SQL & Indexing. Unit 3: Transactions & Concurrency. Unit 4: Distributed DBs.',
    enrolledStudentsCount: 60,
    materials: [
      {
        id: 'mat-4',
        title: 'Database Normalization & BCNF Guide',
        type: 'ppt',
        url: '#',
        fileSize: '4.2 MB',
        uploadedAt: '2026-02-05',
        moduleName: 'Module 1: Relational Schema'
      },
      {
        id: 'mat-5',
        title: 'SQL Indexing Benchmarks & Lab Manual',
        type: 'lab',
        url: '#',
        fileSize: '3.1 MB',
        uploadedAt: '2026-02-15',
        moduleName: 'Module 2: Query Optimization'
      }
    ]
  },
  {
    id: 'course-3',
    title: 'Digital Signal Processing',
    code: 'EC304',
    department: 'Electronics & Communication',
    semester: 'Semester 5',
    teacherId: 'u-teach-3',
    teacherName: 'Prof. Nikola Tesla',
    description: 'Discrete Fourier Transform, FFT algorithms, FIR/IIR filter design, and spectral analysis.',
    syllabus: 'Unit 1: Discrete Signals. Unit 2: Z-Transforms. Unit 3: DFT & FFT. Unit 4: Filter Design.',
    enrolledStudentsCount: 52,
    materials: []
  }
];

export const INITIAL_ASSIGNMENTS: Assignment[] = [
  {
    id: 'assign-1',
    courseId: 'course-1',
    subjectName: 'Advanced Data Structures & Algorithms',
    title: 'Implementation of Red-Black Tree & Self-Balancing Tests',
    description: 'Implement a complete Red-Black Tree in C++ or Python including insertions, left/right rotations, and deletion balancing. Include time complexity analysis.',
    dueDate: '2026-08-12',
    maxScore: 100,
    assignedByTeacherId: 'u-teach-1',
    assignedByTeacherName: 'Prof. Alan Turing',
    createdAt: '2026-08-01'
  },
  {
    id: 'assign-2',
    courseId: 'course-2',
    subjectName: 'Relational & Distributed Database Systems',
    title: 'B-Tree vs Hash Indexing Performance Lab Report',
    description: 'Benchmark 1,000,000 row queries in PostgreSQL comparing sequential scan, B-Tree index, and Hash index for equality vs range queries.',
    dueDate: '2026-08-15',
    maxScore: 50,
    assignedByTeacherId: 'u-teach-2',
    assignedByTeacherName: 'Dr. Grace Hopper',
    createdAt: '2026-08-02'
  }
];

export const INITIAL_SUBMISSIONS: AssignmentSubmission[] = [
  {
    id: 'sub-1',
    assignmentId: 'assign-1',
    studentId: 'u-stud-1',
    studentName: 'Alex Rivera',
    submittedAt: '2026-08-04 14:30',
    fileName: 'RedBlackTree_AlexRivera.py',
    fileType: 'code',
    textSubmission: 'Implemented RedBlackTree class with root coloring, insertion fixups, and unit tests checking black height invariant.',
    status: 'graded',
    score: 95,
    teacherFeedback: 'Excellent implementation and clear complexity notes! Clean code structure.',
    aiReview: {
      completenessScore: 98,
      grammarScore: 95,
      formattingScore: 92,
      summary: 'All required methods (insert, rotateLeft, rotateRight, balance) are fully covered.',
      suggestions: ['Add docstrings for edge-case deletion handling']
    }
  },
  {
    id: 'sub-2',
    assignmentId: 'assign-1',
    studentId: 'u-stud-2',
    studentName: 'Sophia Chen',
    submittedAt: '2026-08-05 09:15',
    fileName: 'RedBlackTree_Sophia.cpp',
    fileType: 'code',
    textSubmission: 'Complete C++ templated Red-Black Tree with memory leak checks.',
    status: 'submitted',
    aiReview: {
      completenessScore: 100,
      grammarScore: 96,
      formattingScore: 98,
      summary: 'Includes comprehensive unit testing and memory cleanup.',
      suggestions: ['Consider adding a visualization utility']
    }
  }
];

export const INITIAL_DAILY_WORK: DailyWork[] = [
  {
    id: 'dw-1',
    studentId: 'u-stud-1',
    studentName: 'Alex Rivera',
    date: '2026-08-05',
    subject: 'Data Structures & Algorithms',
    topic: 'Dynamic Programming - Knapsack & Edit Distance',
    description: 'Studied top-down memoization and bottom-up DP tabulation for 0/1 Knapsack problem. Solved 3 LeetCode problems on Edit Distance.',
    timeSpentMinutes: 120,
    remarks: 'Grasped state transition equations clearly.',
    fileName: 'DP_Knapsack_Notes.pdf',
    fileType: 'pdf',
    aiAnalysis: {
      summary: 'Alex spent 2 hours reviewing Dynamic Programming fundamentals, specifically 0/1 Knapsack memoization vs tabulation and string edit distance state transitions.',
      keyConcepts: ['0/1 Knapsack Problem', 'Memoization vs Tabulation', 'Edit Distance (Levenshtein)', 'Subproblem Overlap'],
      importantTopics: ['State Transition Formulas', 'Space Optimization Tricks'],
      keywords: ['DP', 'Knapsack', 'Memoization', 'Complexity', 'Optimization'],
      revisionNotes: 'Remember: Knapsack base case dp[0][w] = 0. Edit distance cost calculation: 1 + min(insert, delete, replace).',
      detectedGaps: ['Space reduction from O(N*W) to O(W) array'],
      suggestedImprovements: ['Practice space-optimized 1D array trick for Knapsack', 'Try Unbounded Knapsack variant next']
    }
  },
  {
    id: 'dw-2',
    studentId: 'u-stud-1',
    studentName: 'Alex Rivera',
    date: '2026-08-04',
    subject: 'Database Systems',
    topic: 'PostgreSQL Query Execution Plans & EXPLAIN ANALYZE',
    description: 'Executed query benchmarks with EXPLAIN ANALYZE to observe Seq Scan vs Index Scan cost estimation in PostgreSQL.',
    timeSpentMinutes: 90,
    remarks: 'Understood cost formulas (seq_page_cost vs random_page_cost).',
    aiAnalysis: {
      summary: 'Solid progress in database query profiling and index evaluation.',
      keyConcepts: ['EXPLAIN ANALYZE', 'Cost Estimation', 'Random Page Cost', 'B-Tree Index Scan'],
      importantTopics: ['Buffer Hit Cache Ratio', 'Bitmap Index Scan'],
      keywords: ['PostgreSQL', 'Query Optimization', 'Index', 'Explain'],
      revisionNotes: 'Random page read cost defaults to 4.0 in PG; lowering for SSDs encourages index usage.',
      detectedGaps: ['Covering index (INCLUDE clause) understanding'],
      suggestedImprovements: ['Benchmark queries with multi-column composite indexes']
    }
  }
];

export const INITIAL_ATTENDANCE: AttendanceRecord[] = [
  { id: 'att-1', studentId: 'u-stud-1', courseId: 'course-1', subjectName: 'Advanced Data Structures & Algorithms', date: '2026-08-01', status: 'present' },
  { id: 'att-2', studentId: 'u-stud-1', courseId: 'course-1', subjectName: 'Advanced Data Structures & Algorithms', date: '2026-08-02', status: 'present' },
  { id: 'att-3', studentId: 'u-stud-1', courseId: 'course-1', subjectName: 'Advanced Data Structures & Algorithms', date: '2026-08-03', status: 'present' },
  { id: 'att-4', studentId: 'u-stud-1', courseId: 'course-1', subjectName: 'Advanced Data Structures & Algorithms', date: '2026-08-04', status: 'absent' },
  { id: 'att-5', studentId: 'u-stud-1', courseId: 'course-1', subjectName: 'Advanced Data Structures & Algorithms', date: '2026-08-05', status: 'present' },

  { id: 'att-6', studentId: 'u-stud-1', courseId: 'course-2', subjectName: 'Relational & Distributed Database Systems', date: '2026-08-01', status: 'present' },
  { id: 'att-7', studentId: 'u-stud-1', courseId: 'course-2', subjectName: 'Relational & Distributed Database Systems', date: '2026-08-03', status: 'present' },
  { id: 'att-8', studentId: 'u-stud-1', courseId: 'course-2', subjectName: 'Relational & Distributed Database Systems', date: '2026-08-05', status: 'present' },

  { id: 'att-9', studentId: 'u-stud-3', courseId: 'course-1', subjectName: 'Advanced Data Structures & Algorithms', date: '2026-08-01', status: 'absent' },
  { id: 'att-10', studentId: 'u-stud-3', courseId: 'course-1', subjectName: 'Advanced Data Structures & Algorithms', date: '2026-08-02', status: 'absent' },
  { id: 'att-11', studentId: 'u-stud-3', courseId: 'course-1', subjectName: 'Advanced Data Structures & Algorithms', date: '2026-08-03', status: 'present' },
  { id: 'att-12', studentId: 'u-stud-3', courseId: 'course-1', subjectName: 'Advanced Data Structures & Algorithms', date: '2026-08-04', status: 'absent' }
];

export const INITIAL_QUIZZES: Quiz[] = [
  {
    id: 'quiz-1',
    title: 'Mid-Term Assessment: Graph Theory & Shortest Paths',
    subjectName: 'Advanced Data Structures & Algorithms',
    teacherId: 'u-teach-1',
    durationMinutes: 20,
    totalMarks: 20,
    createdAt: '2026-08-02',
    isAiGenerated: false,
    questions: [
      {
        id: 'q1',
        type: 'mcq',
        question: 'What is the time complexity of Dijkstra algorithm using a Binary Min-Heap?',
        options: ['O(V^2)', 'O((V + E) log V)', 'O(V * E)', 'O(E log E)'],
        correctAnswer: 'O((V + E) log V)',
        explanation: 'Each vertex extraction takes log V and each edge relaxation updates heap in log V.'
      },
      {
        id: 'q2',
        type: 'true_false',
        question: 'Bellman-Ford algorithm can detect negative weight cycles in a graph.',
        options: ['True', 'False'],
        correctAnswer: 'True',
        explanation: 'If a relaxation step still reduces distances after V-1 iterations, a negative cycle exists.'
      },
      {
        id: 'q3',
        type: 'short_answer',
        question: 'Which algorithm is used for finding All-Pairs Shortest Paths in O(V^3) time?',
        correctAnswer: 'Floyd-Warshall',
        explanation: 'Floyd-Warshall algorithm uses dynamic programming over intermediate vertices.'
      }
    ]
  }
];

export const INITIAL_ANNOUNCEMENTS: Announcement[] = [
  {
    id: 'anc-1',
    title: 'Mid-Semester Examinations Schedule Released',
    content: 'The Mid-Semester examinations for 3rd and 4th Year students will begin on August 20th, 2026. Hall tickets will be available next week.',
    authorName: 'Dr. Sarah Jenkins',
    authorRole: 'admin',
    targetRole: 'all',
    createdAt: '2026-08-04',
    priority: 'urgent'
  },
  {
    id: 'anc-2',
    title: 'AI Lab Hackathon Registration Open',
    content: 'Participate in the annual MentorMind AI Hackathon! Create innovative AI tutoring agents and win cash prizes.',
    authorName: 'Prof. Alan Turing',
    authorRole: 'teacher',
    targetRole: 'students',
    createdAt: '2026-08-03',
    priority: 'normal'
  }
];

export const INITIAL_MESSAGES: DirectMessage[] = [
  {
    id: 'msg-1',
    senderId: 'u-teach-1',
    senderName: 'Prof. Alan Turing',
    receiverId: 'u-stud-1',
    receiverName: 'Alex Rivera',
    content: 'Hi Alex, great work on the Red-Black tree assignment! Let me know if you need any pointers for the DP module.',
    timestamp: '2026-08-05 16:45',
    read: true
  },
  {
    id: 'msg-2',
    senderId: 'u-stud-1',
    senderName: 'Alex Rivera',
    receiverId: 'u-teach-1',
    receiverName: 'Prof. Alan Turing',
    content: 'Thank you Professor! I am practicing space optimization on Knapsack using the AI Tutor today.',
    timestamp: '2026-08-05 17:02',
    read: true
  }
];

export const INITIAL_EVENTS: CalendarEvent[] = [
  {
    id: 'ev-1',
    title: 'Red-Black Tree Assignment Due',
    date: '2026-08-12',
    type: 'assignment',
    subject: 'Data Structures & Algorithms',
    description: 'Submit source code & time complexity analysis.'
  },
  {
    id: 'ev-2',
    title: 'B-Tree Indexing Lab Report Due',
    date: '2026-08-15',
    type: 'assignment',
    subject: 'Database Systems'
  },
  {
    id: 'ev-3',
    title: 'Mid-Semester Examinations Start',
    date: '2026-08-20',
    type: 'exam',
    description: 'Covers Units 1 to 3.'
  }
];

export const INITIAL_RISK_ASSESSMENTS: StudentRiskAssessment[] = [
  {
    studentId: 'u-stud-3',
    studentName: 'Marcus Vance',
    registerNumber: 'REG-2024-003',
    department: 'Computer Science & Engineering',
    riskLevel: 'high',
    attendanceRate: 58.3,
    assignmentCompletionRate: 40.0,
    averageQuizScore: 52.0,
    recentActivityDays: 4,
    riskFactors: [
      'Attendance below minimum 75% threshold (58.3%)',
      '2 missing assignments in DBMS & DSP',
      'Inconsistent daily work submission logs'
    ],
    aiRecommendations: [
      'Issue attendance warning notice via MentorMind email',
      'Schedule mandatory 1-on-1 counseling session with Prof. Alan Turing',
      'Assign AI Tutor remediation module on Graph Algorithms'
    ]
  },
  {
    studentId: 'u-stud-1',
    studentName: 'Alex Rivera',
    registerNumber: 'REG-2024-001',
    department: 'Computer Science & Engineering',
    riskLevel: 'low',
    attendanceRate: 88.5,
    assignmentCompletionRate: 100.0,
    averageQuizScore: 92.0,
    recentActivityDays: 0,
    riskFactors: [],
    aiRecommendations: ['On track for Honors distinction. Encourage participation in AI Hackathon.']
  }
];

export const INITIAL_FLASHCARDS: Flashcard[] = [
  {
    id: 'fc-1',
    subject: 'Data Structures',
    topic: 'Red-Black Trees',
    front: 'What are the 5 core properties of a Red-Black Tree?',
    back: '1. Every node is Red or Black.\n2. Root is always Black.\n3. Every leaf (NIL) is Black.\n4. Red node cannot have Red children.\n5. Simple paths from node to descendant leaves contain same number of Black nodes.',
    intervalDays: 3,
    easeFactor: 2.5
  },
  {
    id: 'fc-2',
    subject: 'Database Systems',
    topic: 'Indexing',
    front: 'Why are B+ Trees preferred over Binary Search Trees for disk-based databases?',
    back: 'B+ Trees have high fan-out (m-way), drastically reducing disk I/O operations (tree height is typically 3-4 for millions of records), and sequential leaf links facilitate efficient range scans.',
    intervalDays: 2,
    easeFactor: 2.4
  }
];

export const INITIAL_STUDY_PLAN: StudyPlanItem[] = [
  {
    id: 'sp-1',
    timeSlot: '09:00 - 10:30 AM',
    subject: 'Data Structures & Algorithms',
    taskType: 'assignment',
    description: 'Work on Red-Black Tree rotation balancing functions in C++/Python',
    durationMinutes: 90,
    priority: 'high',
    completed: true
  },
  {
    id: 'sp-2',
    timeSlot: '11:00 - 12:00 PM',
    subject: 'Database Systems',
    taskType: 'revision',
    description: 'Review B-Tree vs Hash indexing concepts using AI Flashcards',
    durationMinutes: 60,
    priority: 'medium',
    completed: false
  },
  {
    id: 'sp-3',
    timeSlot: '02:00 - 03:30 PM',
    subject: 'Daily Work Log & AI Summary',
    taskType: 'lab_work',
    description: 'Upload today\'s programming practice notes to AI Work Analyzer',
    durationMinutes: 90,
    priority: 'high',
    completed: false
  }
];
