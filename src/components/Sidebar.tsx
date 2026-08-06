import React from 'react';
import { useApp } from '../context/AppContext';
import {
  LayoutDashboard,
  Brain,
  Sparkles,
  BookOpen,
  FileCheck2,
  CalendarDays,
  UserCheck,
  Users,
  ShieldCheck,
  CheckCircle2,
  GraduationCap,
  PieChart,
  MessageSquare,
  FileText,
  Clock,
  HelpCircle,
  Megaphone,
  HardDrive,
  CheckSquare
} from 'lucide-react';

interface SidebarProps {
  activeTab: string;
  setActiveTab: (tab: string) => void;
}

export const Sidebar: React.FC<SidebarProps> = ({ activeTab, setActiveTab }) => {
  const { currentUser, users } = useApp();

  const role = currentUser?.role || 'student';
  const pendingCount = users.filter(u => u.status === 'pending').length;

  const renderNavItems = () => {
    if (role === 'admin') {
      return [
        { id: 'dashboard', label: 'Overview', icon: LayoutDashboard },
        { id: 'approvals', label: 'Pending Approvals', icon: UserCheck, badge: pendingCount > 0 ? pendingCount : undefined },
        { id: 'users', label: 'Manage Accounts', icon: Users },
        { id: 'institution', label: 'Departments & Courses', icon: BookOpen },
        { id: 'announcements', label: 'Announcements', icon: Megaphone },
        { id: 'reports', label: 'Reports & Export', icon: FileText },
        { id: 'gdpr', label: 'GDPR & Privacy', icon: ShieldCheck }
      ];
    } else if (role === 'teacher') {
      return [
        { id: 'dashboard', label: 'Teacher Dashboard', icon: LayoutDashboard },
        { id: 'courses', label: 'My Courses & Syllabus', icon: BookOpen },
        { id: 'assignments', label: 'Assignments & Grading', icon: FileCheck2 },
        { id: 'attendance', label: 'Mark Attendance', icon: CheckSquare },
        { id: 'quizzes', label: 'Quiz Builder & AI', icon: HelpCircle },
        { id: 'student_monitor', label: 'Student Risk Alerts', icon: PieChart },
        { id: 'messages', label: 'Messages', icon: MessageSquare },
        { id: 'calendar', label: 'Calendar', icon: CalendarDays }
      ];
    } else {
      // Student
      return [
        { id: 'home', label: 'Student Home', icon: LayoutDashboard },
        { id: 'daily_work', label: 'Daily Work & AI Analyzer', icon: Clock, highlight: true },
        { id: 'ai_tutor', label: '24/7 AI Tutor', icon: Brain, highlight: true },
        { id: 'ai_revision', label: 'AI Revision & Flashcards', icon: Sparkles },
        { id: 'study_plan', label: 'AI Study Planner', icon: CalendarDays },
        { id: 'assignments', label: 'Assignments & Work', icon: FileCheck2 },
        { id: 'quizzes', label: 'Quizzes & Practice', icon: HelpCircle },
        { id: 'attendance', label: 'Attendance View', icon: CheckCircle2 },
        { id: 'analytics', label: 'Performance Analytics', icon: PieChart },
        { id: 'messages', label: 'Messages', icon: MessageSquare }
      ];
    }
  };

  const navItems = renderNavItems();

  return (
    <aside className="w-64 shrink-0 border-r border-slate-200 bg-slate-50/50 p-4 dark:border-slate-800 dark:bg-slate-900/50">
      {/* Role Badge Indicator */}
      <div className="mb-6 rounded-2xl border border-indigo-100 bg-gradient-to-br from-indigo-50 to-purple-50 p-3.5 dark:border-indigo-950 dark:from-indigo-950/40 dark:to-purple-950/30">
        <div className="flex items-center space-x-2">
          {role === 'admin' ? (
            <ShieldCheck className="h-5 w-5 text-indigo-600 dark:text-indigo-400" />
          ) : role === 'teacher' ? (
            <GraduationCap className="h-5 w-5 text-indigo-600 dark:text-indigo-400" />
          ) : (
            <Brain className="h-5 w-5 text-indigo-600 dark:text-indigo-400" />
          )}
          <div>
            <h3 className="text-xs font-bold uppercase tracking-wider text-indigo-900 dark:text-indigo-200">
              {role === 'admin' ? 'Administrator' : role === 'teacher' ? 'Faculty Portal' : 'Student Workspace'}
            </h3>
            <p className="text-[11px] text-indigo-700 dark:text-indigo-300 truncate">
              {currentUser?.name || 'Guest User'}
            </p>
          </div>
        </div>
      </div>

      {/* Nav Menu */}
      <nav className="space-y-1">
        {navItems.map(item => {
          const Icon = item.icon;
          const isActive = activeTab === item.id;

          return (
            <button
              key={item.id}
              onClick={() => setActiveTab(item.id)}
              className={`flex w-full items-center justify-between rounded-xl px-3.5 py-2.5 text-xs font-medium transition-all ${
                isActive
                  ? 'bg-indigo-600 text-white shadow-md shadow-indigo-500/20'
                  : 'text-slate-600 hover:bg-slate-200/60 hover:text-slate-900 dark:text-slate-400 dark:hover:bg-slate-800 dark:hover:text-white'
              }`}
            >
              <div className="flex items-center space-x-2.5">
                <Icon className={`h-4 w-4 ${isActive ? 'text-white' : item.highlight ? 'text-indigo-500' : 'text-slate-500 dark:text-slate-400'}`} />
                <span>{item.label}</span>
              </div>
              {item.badge !== undefined && (
                <span className={`rounded-full px-2 py-0.5 text-[10px] font-bold ${isActive ? 'bg-white text-indigo-700' : 'bg-amber-500 text-white'}`}>
                  {item.badge}
                </span>
              )}
            </button>
          );
        })}
      </nav>

      {/* AI Assistant Quick Pill */}
      {role === 'student' && (
        <div className="mt-8 rounded-2xl border border-purple-200 bg-gradient-to-r from-purple-50 via-indigo-50 to-blue-50 p-3.5 dark:border-purple-900 dark:from-purple-950/40 dark:to-indigo-950/40">
          <div className="flex items-center space-x-2">
            <Sparkles className="h-4 w-4 text-purple-600 dark:text-purple-400 animate-pulse" />
            <span className="text-xs font-bold text-slate-900 dark:text-white">AI Mentor Status</span>
          </div>
          <p className="mt-1 text-[11px] text-slate-600 dark:text-slate-300">
            24/7 Gemini API Active. Ready to analyze daily work & solve code.
          </p>
          <button
            onClick={() => setActiveTab('ai_tutor')}
            className="mt-2.5 w-full rounded-xl bg-purple-600 py-1.5 text-center text-[11px] font-semibold text-white transition-hover hover:bg-purple-500"
          >
            Launch AI Tutor
          </button>
        </div>
      )}
    </aside>
  );
};
