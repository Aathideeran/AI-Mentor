import React, { useState } from 'react';
import { AppProvider, useApp } from './context/AppContext';
import { HeaderBar } from './components/HeaderBar';
import { Sidebar } from './components/Sidebar';
import { CommandPalette } from './components/CommandPalette';
import { AuthModal } from './components/AuthModal';

import { AiTutorView } from './components/AiTutorView';
import { DailyWorkView } from './components/DailyWorkView';
import { AiRevisionView } from './components/AiRevisionView';
import { AiStudyPlannerView } from './components/AiStudyPlannerView';
import { AssignmentsView } from './components/AssignmentsView';
import { QuizView } from './components/QuizView';
import { StudentAnalyticsView } from './components/StudentAnalyticsView';
import { AdminDashboard } from './components/AdminDashboard';
import { TeacherDashboard } from './components/TeacherDashboard';

import {
  Brain,
  Sparkles,
  Clock,
  BookOpen,
  CheckCircle2,
  AlertTriangle,
  Award,
  Users,
  ArrowRight,
  TrendingUp,
  CalendarCheck,
  Zap,
  HelpCircle
} from 'lucide-react';

const MainContent: React.FC = () => {
  const { currentUser, activeTab, setActiveTab, announcements, dailyWorkList, assignments } = useApp();
  const [isAuthModalOpen, setIsAuthModalOpen] = useState(false);

  const renderDashboard = () => {
    if (currentUser?.role === 'admin') {
      return <AdminDashboard />;
    }
    if (currentUser?.role === 'teacher') {
      return <TeacherDashboard />;
    }

    // Default Student Home Dashboard
    return (
      <div className="space-y-6">
        {/* Hero Welcome Banner */}
        <div className="relative overflow-hidden rounded-3xl bg-gradient-to-r from-indigo-900 via-indigo-800 to-purple-900 p-8 text-white shadow-xl">
          <div className="relative z-10 max-w-2xl">
            <div className="flex items-center space-x-2">
              <span className="rounded-full bg-white/20 px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-indigo-200 backdrop-blur-md">
                Smart LMS Student Portal
              </span>
              <span className="flex items-center space-x-1 text-xs text-indigo-300">
                <Sparkles className="h-3.5 w-3.5 text-purple-300 animate-pulse" />
                <span>AI Tutor Active</span>
              </span>
            </div>

            <h1 className="mt-3 text-3xl font-black tracking-tight">
              Welcome back, {currentUser?.name || 'Alex'}!
            </h1>
            <p className="mt-2 text-xs text-indigo-200 leading-relaxed">
              Your <b>{currentUser?.streakDays || 7}-day study streak</b> is on fire. You have 2 assignments due this week and 1 AI study plan item scheduled for today.
            </p>

            <div className="mt-6 flex flex-wrap gap-3">
              <button
                onClick={() => setActiveTab('ai_tutor')}
                className="flex items-center space-x-2 rounded-2xl bg-white px-5 py-2.5 text-xs font-bold text-indigo-900 shadow-lg hover:bg-indigo-50 transition-all"
              >
                <Brain className="h-4 w-4 text-indigo-600" />
                <span>Launch 24/7 AI Tutor</span>
              </button>
              <button
                onClick={() => setActiveTab('daily_work')}
                className="flex items-center space-x-2 rounded-2xl bg-indigo-700/60 border border-indigo-500/40 px-5 py-2.5 text-xs font-bold text-white hover:bg-indigo-700 backdrop-blur-md transition-all"
              >
                <Clock className="h-4 w-4 text-purple-300" />
                <span>Log Daily Academic Work</span>
              </button>
            </div>
          </div>
        </div>

        {/* Quick Stats Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          <div className="rounded-3xl border border-slate-200 bg-white p-5 shadow-sm dark:border-slate-800 dark:bg-slate-900">
            <div className="flex items-center justify-between text-slate-400">
              <span className="text-[10px] font-bold uppercase tracking-wider">Attendance Rate</span>
              <CalendarCheck className="h-5 w-5 text-emerald-500" />
            </div>
            <p className="mt-2 text-2xl font-black text-slate-900 dark:text-white">88.5%</p>
            <span className="text-[11px] text-emerald-600 font-semibold mt-1 block">Safe Attendance</span>
          </div>

          <div className="rounded-3xl border border-slate-200 bg-white p-5 shadow-sm dark:border-slate-800 dark:bg-slate-900">
            <div className="flex items-center justify-between text-slate-400">
              <span className="text-[10px] font-bold uppercase tracking-wider">Learning Streak</span>
              <Award className="h-5 w-5 text-amber-500" />
            </div>
            <p className="mt-2 text-2xl font-black text-slate-900 dark:text-white">{currentUser?.streakDays || 7} Days 🔥</p>
            <span className="text-[11px] text-amber-600 font-semibold mt-1 block">+1 Day After Today's Log</span>
          </div>

          <div className="rounded-3xl border border-slate-200 bg-white p-5 shadow-sm dark:border-slate-800 dark:bg-slate-900">
            <div className="flex items-center justify-between text-slate-400">
              <span className="text-[10px] font-bold uppercase tracking-wider">Pending Assignments</span>
              <BookOpen className="h-5 w-5 text-indigo-500" />
            </div>
            <p className="mt-2 text-2xl font-black text-slate-900 dark:text-white">{assignments.length}</p>
            <span className="text-[11px] text-indigo-600 font-semibold mt-1 block">Due this week</span>
          </div>

          <div className="rounded-3xl border border-slate-200 bg-white p-5 shadow-sm dark:border-slate-800 dark:bg-slate-900">
            <div className="flex items-center justify-between text-slate-400">
              <span className="text-[10px] font-bold uppercase tracking-wider">Productivity Score</span>
              <TrendingUp className="h-5 w-5 text-purple-500" />
            </div>
            <p className="mt-2 text-2xl font-black text-slate-900 dark:text-white">92%</p>
            <span className="text-[11px] text-purple-600 font-semibold mt-1 block">Top 5% Cohort</span>
          </div>
        </div>

        {/* Two Column Section */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Recent Work Logs */}
          <div className="lg:col-span-2 rounded-3xl border border-slate-200 bg-white p-6 shadow-sm dark:border-slate-800 dark:bg-slate-900 space-y-4">
            <div className="flex items-center justify-between border-b border-slate-100 pb-4 dark:border-slate-800">
              <h3 className="text-sm font-bold text-slate-900 dark:text-white flex items-center gap-2">
                <Clock className="h-4 w-4 text-indigo-600" />
                <span>Recent Daily Academic Logs</span>
              </h3>
              <button
                onClick={() => setActiveTab('daily_work')}
                className="text-xs font-bold text-indigo-600 hover:underline dark:text-indigo-400"
              >
                View All →
              </button>
            </div>

            <div className="space-y-3">
              {dailyWorkList.slice(0, 2).map(w => (
                <div key={w.id} className="p-4 rounded-2xl bg-slate-50 dark:bg-slate-800 text-xs space-y-2">
                  <div className="flex items-center justify-between">
                    <span className="font-bold text-slate-900 dark:text-white">{w.subject}: {w.topic}</span>
                    <span className="text-[10px] text-slate-400">{w.date} • {w.timeSpentMinutes} mins</span>
                  </div>
                  <p className="text-slate-600 dark:text-slate-300">{w.description}</p>
                  {w.aiAnalysis && (
                    <div className="p-2.5 rounded-xl bg-purple-50 dark:bg-purple-950/40 border border-purple-100 dark:border-purple-900 text-[11px] text-purple-900 dark:text-purple-200 flex items-start space-x-2">
                      <Sparkles className="h-4 w-4 shrink-0 text-purple-600 mt-0.5" />
                      <span><b>AI Summary:</b> {w.aiAnalysis.summary}</span>
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>

          {/* Institution Announcements */}
          <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm dark:border-slate-800 dark:bg-slate-900 space-y-4">
            <h3 className="text-sm font-bold text-slate-900 dark:text-white">Institution Notices</h3>
            <div className="space-y-3">
              {announcements.map(ann => (
                <div key={ann.id} className="p-3.5 rounded-2xl bg-indigo-50/50 dark:bg-indigo-950/20 border border-indigo-100 dark:border-indigo-900/40 text-xs">
                  <div className="flex items-center justify-between">
                    <span className="font-bold text-indigo-900 dark:text-indigo-200">{ann.title}</span>
                    <span className="text-[9px] text-slate-400">{ann.date}</span>
                  </div>
                  <p className="mt-1 text-slate-600 dark:text-slate-300">{ann.content}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    );
  };

  const renderActiveView = () => {
    switch (activeTab) {
      case 'dashboard':
        return renderDashboard();
      case 'ai_tutor':
        return <AiTutorView />;
      case 'daily_work':
        return <DailyWorkView />;
      case 'revision':
        return <AiRevisionView />;
      case 'study_plan':
        return <AiStudyPlannerView />;
      case 'assignments':
        return <AssignmentsView />;
      case 'quizzes':
        return <QuizView />;
      case 'analytics':
        return <StudentAnalyticsView />;
      case 'admin':
        return <AdminDashboard />;
      case 'teacher_tools':
        return <TeacherDashboard />;
      default:
        return renderDashboard();
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 dark:bg-slate-950 dark:text-slate-100 transition-colors">
      <HeaderBar onOpenAuthModal={() => setIsAuthModalOpen(true)} />

      <div className="flex">
        <Sidebar activeTab={activeTab} onSelectTab={setActiveTab} />

        <main className="flex-1 p-4 sm:p-6 lg:p-8 max-w-7xl mx-auto overflow-x-hidden">
          {renderActiveView()}
        </main>
      </div>

      <CommandPalette onSelectTab={setActiveTab} />
      <AuthModal isOpen={isAuthModalOpen} onClose={() => setIsAuthModalOpen(false)} />
    </div>
  );
};

export default function App() {
  return (
    <AppProvider>
      <MainContent />
    </AppProvider>
  );
}
