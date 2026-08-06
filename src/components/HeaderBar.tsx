import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import {
  Brain,
  Search,
  Sun,
  Moon,
  Bell,
  UserCheck,
  Shield,
  GraduationCap,
  BookOpen,
  LogOut,
  ChevronDown,
  Lock,
  Sparkles
} from 'lucide-react';

interface HeaderBarProps {
  onOpenAuth: () => void;
}

export const HeaderBar: React.FC<HeaderBarProps> = ({ onOpenAuth }) => {
  const {
    currentUser,
    theme,
    toggleTheme,
    logout,
    switchDemoUser,
    setIsCommandPaletteOpen,
    announcements,
    users
  } = useApp();

  const [showProfileMenu, setShowProfileMenu] = useState(false);
  const [showNotifMenu, setShowNotifMenu] = useState(false);

  const pendingCount = users.filter(u => u.status === 'pending').length;

  return (
    <header className="sticky top-0 z-30 flex h-16 items-center justify-between border-b border-slate-200 bg-white/90 px-4 backdrop-blur-md dark:border-slate-800 dark:bg-slate-900/90 sm:px-6">
      {/* Brand Logo & Demo Role Switcher */}
      <div className="flex items-center space-x-3">
        <div className="flex items-center space-x-2">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-tr from-indigo-600 via-indigo-500 to-purple-500 text-white shadow-md shadow-indigo-500/20">
            <Brain className="h-6 w-6" />
          </div>
          <div>
            <span className="text-lg font-bold tracking-tight text-slate-900 dark:text-white">
              MentorMind <span className="bg-gradient-to-r from-indigo-600 to-purple-600 bg-clip-text text-transparent dark:from-indigo-400 dark:to-purple-400">AI</span>
            </span>
            <span className="hidden text-xs text-slate-500 dark:text-slate-400 sm:inline-block sm:ml-2">
              Next-Gen LMS
            </span>
          </div>
        </div>

        {/* Demo Switcher Quick Pill Bar */}
        <div className="hidden items-center rounded-lg border border-slate-200 bg-slate-100/80 p-1 dark:border-slate-800 dark:bg-slate-800/80 md:flex">
          <span className="px-2 text-[10px] font-semibold uppercase tracking-wider text-slate-400">
            Demo Mode:
          </span>
          <button
            onClick={() => switchDemoUser('student')}
            className={`flex items-center space-x-1 rounded-md px-2.5 py-1 text-xs font-medium transition-all ${
              currentUser?.role === 'student' && currentUser?.status === 'approved'
                ? 'bg-white text-indigo-600 shadow-sm dark:bg-slate-700 dark:text-indigo-400'
                : 'text-slate-600 hover:text-slate-900 dark:text-slate-400 dark:hover:text-white'
            }`}
          >
            <GraduationCap className="h-3.5 w-3.5" />
            <span>Student</span>
          </button>
          <button
            onClick={() => switchDemoUser('teacher')}
            className={`flex items-center space-x-1 rounded-md px-2.5 py-1 text-xs font-medium transition-all ${
              currentUser?.role === 'teacher' && currentUser?.status === 'approved'
                ? 'bg-white text-indigo-600 shadow-sm dark:bg-slate-700 dark:text-indigo-400'
                : 'text-slate-600 hover:text-slate-900 dark:text-slate-400 dark:hover:text-white'
            }`}
          >
            <BookOpen className="h-3.5 w-3.5" />
            <span>Teacher</span>
          </button>
          <button
            onClick={() => switchDemoUser('admin')}
            className={`flex items-center space-x-1 rounded-md px-2.5 py-1 text-xs font-medium transition-all ${
              currentUser?.role === 'admin'
                ? 'bg-white text-indigo-600 shadow-sm dark:bg-slate-700 dark:text-indigo-400'
                : 'text-slate-600 hover:text-slate-900 dark:text-slate-400 dark:hover:text-white'
            }`}
          >
            <Shield className="h-3.5 w-3.5" />
            <span>Admin {pendingCount > 0 && <span className="ml-1 rounded-full bg-amber-500 px-1.5 py-0.2 text-[10px] text-white">{pendingCount}</span>}</span>
          </button>
          <button
            onClick={() => switchDemoUser('pending_student')}
            className={`flex items-center space-x-1 rounded-md px-2.5 py-1 text-xs font-medium transition-all ${
              currentUser?.status === 'pending'
                ? 'bg-amber-100 text-amber-700 shadow-sm dark:bg-amber-950 dark:text-amber-300'
                : 'text-amber-600 hover:text-amber-800 dark:text-amber-400'
            }`}
          >
            <Lock className="h-3.5 w-3.5" />
            <span>Pending Test</span>
          </button>
        </div>
      </div>

      {/* Center Search / Command Palette Trigger */}
      <div className="flex flex-1 max-w-xs mx-4">
        <button
          onClick={() => setIsCommandPaletteOpen(true)}
          className="flex w-full items-center justify-between rounded-xl border border-slate-200 bg-slate-50 px-3 py-1.5 text-xs text-slate-500 transition-colors hover:border-slate-300 hover:bg-slate-100 dark:border-slate-800 dark:bg-slate-800/60 dark:text-slate-400 dark:hover:bg-slate-800"
        >
          <span className="flex items-center space-x-2">
            <Search className="h-3.5 w-3.5 text-slate-400" />
            <span>Search students, courses, AI...</span>
          </span>
          <kbd className="hidden rounded bg-slate-200 px-1.5 py-0.5 text-[10px] font-semibold text-slate-600 dark:bg-slate-700 dark:text-slate-300 sm:inline-block">
            ⌘K
          </kbd>
        </button>
      </div>

      {/* Right Tools & User Profile */}
      <div className="flex items-center space-x-2 sm:space-x-3">
        {/* Theme Toggle */}
        <button
          onClick={toggleTheme}
          aria-label="Toggle theme"
          className="rounded-xl border border-slate-200 p-2 text-slate-600 transition-colors hover:bg-slate-100 dark:border-slate-800 dark:text-slate-300 dark:hover:bg-slate-800"
        >
          {theme === 'light' ? <Moon className="h-4 w-4" /> : <Sun className="h-4 w-4" />}
        </button>

        {/* Notifications */}
        <div className="relative">
          <button
            onClick={() => setShowNotifMenu(!showNotifMenu)}
            className="relative rounded-xl border border-slate-200 p-2 text-slate-600 transition-colors hover:bg-slate-100 dark:border-slate-800 dark:text-slate-300 dark:hover:bg-slate-800"
          >
            <Bell className="h-4 w-4" />
            {announcements.length > 0 && (
              <span className="absolute -top-1 -right-1 flex h-4 w-4 items-center justify-center rounded-full bg-rose-500 text-[10px] font-bold text-white">
                {announcements.length}
              </span>
            )}
          </button>

          {showNotifMenu && (
            <div className="absolute right-0 mt-2 w-80 rounded-2xl border border-slate-200 bg-white p-4 shadow-xl dark:border-slate-800 dark:bg-slate-900 z-50">
              <div className="flex items-center justify-between pb-3 border-b border-slate-100 dark:border-slate-800">
                <h4 className="text-xs font-semibold text-slate-900 dark:text-white uppercase tracking-wider">
                  Announcements & Alerts
                </h4>
                <span className="text-[10px] bg-indigo-100 text-indigo-700 px-2 py-0.5 rounded-full dark:bg-indigo-950 dark:text-indigo-300 font-semibold">
                  {announcements.length} New
                </span>
              </div>
              <div className="mt-3 space-y-3 max-h-64 overflow-y-auto">
                {announcements.map(a => (
                  <div key={a.id} className="p-2.5 rounded-xl bg-slate-50 dark:bg-slate-800/60 border border-slate-100 dark:border-slate-800">
                    <div className="flex items-center justify-between">
                      <span className="text-xs font-semibold text-slate-900 dark:text-white">{a.title}</span>
                      {a.priority === 'urgent' && (
                        <span className="text-[9px] bg-rose-100 text-rose-600 px-1.5 py-0.5 rounded font-bold">URGENT</span>
                      )}
                    </div>
                    <p className="text-xs text-slate-600 dark:text-slate-300 mt-1 line-clamp-2">{a.content}</p>
                    <span className="text-[10px] text-slate-400 mt-1 block">{a.createdAt} by {a.authorName}</span>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* User Account / Login */}
        {currentUser ? (
          <div className="relative">
            <button
              onClick={() => setShowProfileMenu(!showProfileMenu)}
              className="flex items-center space-x-2 rounded-xl border border-slate-200 p-1.5 transition-colors hover:bg-slate-100 dark:border-slate-800 dark:hover:bg-slate-800"
            >
              <img
                src={currentUser.avatar || 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&auto=format&fit=crop&q=80'}
                alt={currentUser.name}
                className="h-7 w-7 rounded-lg object-cover"
              />
              <div className="hidden text-left sm:block">
                <p className="text-xs font-semibold leading-tight text-slate-900 dark:text-white">
                  {currentUser.name}
                </p>
                <p className="text-[10px] capitalize text-slate-500 dark:text-slate-400">
                  {currentUser.role} • {currentUser.status}
                </p>
              </div>
              <ChevronDown className="h-3.5 w-3.5 text-slate-400" />
            </button>

            {showProfileMenu && (
              <div className="absolute right-0 mt-2 w-56 rounded-2xl border border-slate-200 bg-white p-2 shadow-xl dark:border-slate-800 dark:bg-slate-900 z-50">
                <div className="p-2 border-b border-slate-100 dark:border-slate-800">
                  <p className="text-xs font-semibold text-slate-900 dark:text-white">{currentUser.name}</p>
                  <p className="text-xs text-slate-500 dark:text-slate-400 truncate">{currentUser.email}</p>
                  <span className="inline-block mt-1 text-[10px] font-bold px-2 py-0.5 rounded-full bg-indigo-100 text-indigo-700 dark:bg-indigo-950 dark:text-indigo-300 capitalize">
                    {currentUser.role}
                  </span>
                </div>
                <div className="py-1">
                  <button
                    onClick={onOpenAuth}
                    className="flex w-full items-center space-x-2 rounded-xl px-3 py-2 text-xs text-slate-700 hover:bg-slate-100 dark:text-slate-300 dark:hover:bg-slate-800"
                  >
                    <UserCheck className="h-4 w-4" />
                    <span>Switch or Register Account</span>
                  </button>
                  <button
                    onClick={logout}
                    className="flex w-full items-center space-x-2 rounded-xl px-3 py-2 text-xs text-rose-600 hover:bg-rose-50 dark:text-rose-400 dark:hover:bg-rose-950/40"
                  >
                    <LogOut className="h-4 w-4" />
                    <span>Sign Out</span>
                  </button>
                </div>
              </div>
            )}
          </div>
        ) : (
          <button
            onClick={onOpenAuth}
            className="flex items-center space-x-1.5 rounded-xl bg-indigo-600 px-3.5 py-2 text-xs font-semibold text-white shadow-md shadow-indigo-500/20 hover:bg-indigo-500"
          >
            <Sparkles className="h-3.5 w-3.5" />
            <span>Login / Register</span>
          </button>
        )}
      </div>
    </header>
  );
};
