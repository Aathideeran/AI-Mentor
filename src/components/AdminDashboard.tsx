import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import {
  Shield,
  Users,
  UserCheck,
  Building,
  BookOpen,
  PieChart,
  Megaphone,
  FileText,
  ShieldCheck,
  CheckCircle2,
  XCircle,
  Lock,
  Trash2,
  Plus,
  Sparkles,
  Download,
  Search,
  CheckSquare
} from 'lucide-react';

export const AdminDashboard: React.FC<{ activeSubTab?: string }> = () => {
  const {
    users,
    departments,
    courses,
    announcements,
    approveUser,
    rejectUser,
    toggleUserDisabled,
    deleteUser,
    createDepartment,
    createCourse,
    postAnnouncement,
    gdprSettings,
    updateGdprSettings,
    exportStudentData
  } = useApp();

  const [activeTab, setActiveTab] = useState<'overview' | 'approvals' | 'users' | 'institution' | 'announcements' | 'gdpr'>('overview');
  const [searchQuery, setSearchQuery] = useState('');

  // Department creation state
  const [deptName, setDeptName] = useState('');
  const [deptCode, setDeptCode] = useState('');
  const [deptHead, setDeptHead] = useState('');

  // Announcement state
  const [annTitle, setAnnTitle] = useState('');
  const [annContent, setAnnContent] = useState('');
  const [annTarget, setAnnTarget] = useState<'all' | 'students' | 'teachers'>('all');

  const pendingUsers = users.filter(u => u.status === 'pending');
  const approvedUsers = users.filter(u => u.status !== 'pending');

  const filteredUsers = approvedUsers.filter(u =>
    u.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    u.email.toLowerCase().includes(searchQuery.toLowerCase()) ||
    u.role.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const handleDeptSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!deptName) return;
    createDepartment({ name: deptName, code: deptCode || 'DEPT', headName: deptHead || 'Faculty Head' });
    setDeptName('');
    setDeptCode('');
    setDeptHead('');
  };

  const handleAnnSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!annTitle) return;
    postAnnouncement({ title: annTitle, content: annContent, targetRole: annTarget, priority: 'normal' });
    setAnnTitle('');
    setAnnContent('');
  };

  const handleExportJson = (studentId: string) => {
    const jsonStr = exportStudentData(studentId);
    const blob = new Blob([jsonStr], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `MentorMind_GDPR_Export_${studentId}.json`;
    a.click();
  };

  return (
    <div className="space-y-6">
      {/* Admin Subnav */}
      <div className="flex flex-wrap items-center justify-between gap-4 rounded-3xl border border-slate-200 bg-white p-4 shadow-sm dark:border-slate-800 dark:bg-slate-900">
        <div className="flex items-center space-x-2">
          <Shield className="h-6 w-6 text-indigo-600" />
          <h1 className="text-lg font-bold text-slate-900 dark:text-white">Institution Administration Portal</h1>
        </div>

        <div className="flex flex-wrap gap-1 rounded-2xl bg-slate-100 p-1 dark:bg-slate-800">
          <button
            onClick={() => setActiveTab('overview')}
            className={`rounded-xl px-3.5 py-1.5 text-xs font-semibold transition-all ${
              activeTab === 'overview' ? 'bg-white text-indigo-600 shadow-sm dark:bg-slate-700 dark:text-indigo-400' : 'text-slate-600 dark:text-slate-400'
            }`}
          >
            Overview & Stats
          </button>
          <button
            onClick={() => setActiveTab('approvals')}
            className={`flex items-center space-x-1 rounded-xl px-3.5 py-1.5 text-xs font-semibold transition-all ${
              activeTab === 'approvals' ? 'bg-white text-indigo-600 shadow-sm dark:bg-slate-700 dark:text-indigo-400' : 'text-slate-600 dark:text-slate-400'
            }`}
          >
            <span>Pending Approvals</span>
            {pendingUsers.length > 0 && (
              <span className="rounded-full bg-amber-500 px-1.5 py-0.2 text-[10px] text-white font-bold">{pendingUsers.length}</span>
            )}
          </button>
          <button
            onClick={() => setActiveTab('users')}
            className={`rounded-xl px-3.5 py-1.5 text-xs font-semibold transition-all ${
              activeTab === 'users' ? 'bg-white text-indigo-600 shadow-sm dark:bg-slate-700 dark:text-indigo-400' : 'text-slate-600 dark:text-slate-400'
            }`}
          >
            User Accounts ({approvedUsers.length})
          </button>
          <button
            onClick={() => setActiveTab('institution')}
            className={`rounded-xl px-3.5 py-1.5 text-xs font-semibold transition-all ${
              activeTab === 'institution' ? 'bg-white text-indigo-600 shadow-sm dark:bg-slate-700 dark:text-indigo-400' : 'text-slate-600 dark:text-slate-400'
            }`}
          >
            Departments & Courses
          </button>
          <button
            onClick={() => setActiveTab('announcements')}
            className={`rounded-xl px-3.5 py-1.5 text-xs font-semibold transition-all ${
              activeTab === 'announcements' ? 'bg-white text-indigo-600 shadow-sm dark:bg-slate-700 dark:text-indigo-400' : 'text-slate-600 dark:text-slate-400'
            }`}
          >
            Announcements
          </button>
          <button
            onClick={() => setActiveTab('gdpr')}
            className={`rounded-xl px-3.5 py-1.5 text-xs font-semibold transition-all ${
              activeTab === 'gdpr' ? 'bg-white text-indigo-600 shadow-sm dark:bg-slate-700 dark:text-indigo-400' : 'text-slate-600 dark:text-slate-400'
            }`}
          >
            GDPR & Compliance
          </button>
        </div>
      </div>

      {activeTab === 'overview' && (
        <div className="space-y-6">
          {/* Key Metric Cards */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            <div className="rounded-3xl border border-slate-200 bg-white p-5 shadow-sm dark:border-slate-800 dark:bg-slate-900">
              <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400">Total Registered Students</span>
              <p className="mt-1 text-2xl font-black text-slate-900 dark:text-white">
                {users.filter(u => u.role === 'student' && u.status === 'approved').length + 1240}
              </p>
              <span className="text-[11px] text-emerald-600 font-semibold mt-1 block">↑ +14% this semester</span>
            </div>

            <div className="rounded-3xl border border-slate-200 bg-white p-5 shadow-sm dark:border-slate-800 dark:bg-slate-900">
              <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400">Faculty Members</span>
              <p className="mt-1 text-2xl font-black text-slate-900 dark:text-white">
                {users.filter(u => u.role === 'teacher' && u.status === 'approved').length + 42}
              </p>
              <span className="text-[11px] text-slate-500 mt-1 block">Across 4 Departments</span>
            </div>

            <div className="rounded-3xl border border-slate-200 bg-white p-5 shadow-sm dark:border-slate-800 dark:bg-slate-900">
              <span className="text-[10px] font-bold uppercase tracking-wider text-amber-500">Pending Registrations</span>
              <p className="mt-1 text-2xl font-black text-amber-600">{pendingUsers.length}</p>
              <span className="text-[11px] text-amber-600 font-semibold mt-1 block">Requires Admin Verification</span>
            </div>

            <div className="rounded-3xl border border-slate-200 bg-white p-5 shadow-sm dark:border-slate-800 dark:bg-slate-900">
              <span className="text-[10px] font-bold uppercase tracking-wider text-purple-500">Gemini AI Tutor Queries</span>
              <p className="mt-1 text-2xl font-black text-purple-600">8,420</p>
              <span className="text-[11px] text-purple-600 font-semibold mt-1 block">99.4% Resolution Rate</span>
            </div>
          </div>
        </div>
      )}

      {activeTab === 'approvals' && (
        <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm dark:border-slate-800 dark:bg-slate-900 space-y-4">
          <div className="flex items-center justify-between border-b border-slate-100 pb-4 dark:border-slate-800">
            <div>
              <h3 className="text-sm font-bold text-slate-900 dark:text-white flex items-center gap-2">
                <UserCheck className="h-5 w-5 text-amber-500" />
                <span>Pending Registration Requests ({pendingUsers.length})</span>
              </h3>
              <p className="text-xs text-slate-500 dark:text-slate-400">
                Only Administrator approved accounts can access the MentorMind portal.
              </p>
            </div>
          </div>

          {pendingUsers.length === 0 ? (
            <p className="text-xs text-slate-500 py-6 text-center">No pending account registrations at this moment.</p>
          ) : (
            <div className="space-y-3">
              {pendingUsers.map(u => (
                <div key={u.id} className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 p-4 rounded-2xl bg-amber-50/50 border border-amber-200/60 dark:bg-amber-950/20 dark:border-amber-900/60">
                  <div className="flex items-center space-x-3">
                    <img src={u.avatar || 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&auto=format&fit=crop&q=80'} alt="" className="h-10 w-10 rounded-xl object-cover" />
                    <div>
                      <div className="flex items-center space-x-2">
                        <span className="font-bold text-xs text-slate-900 dark:text-white">{u.name}</span>
                        <span className="rounded bg-amber-200 px-2 py-0.5 text-[9px] font-bold text-amber-800 capitalize dark:bg-amber-900 dark:text-amber-200">{u.role}</span>
                      </div>
                      <p className="text-xs text-slate-600 dark:text-slate-400">{u.email} • {u.department}</p>
                      {u.registerNumber && <p className="text-[10px] text-slate-500">Reg: {u.registerNumber} • {u.year} ({u.section})</p>}
                    </div>
                  </div>

                  <div className="flex items-center space-x-2">
                    <button
                      onClick={() => rejectUser(u.id)}
                      className="rounded-xl border border-rose-300 px-3 py-1.5 text-xs font-bold text-rose-700 hover:bg-rose-100 dark:border-rose-800 dark:text-rose-400"
                    >
                      Reject
                    </button>
                    <button
                      onClick={() => approveUser(u.id)}
                      className="rounded-xl bg-emerald-600 px-4 py-1.5 text-xs font-bold text-white hover:bg-emerald-500 shadow-md shadow-emerald-500/20"
                    >
                      Approve & Activate
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      )}

      {activeTab === 'users' && (
        <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm dark:border-slate-800 dark:bg-slate-900 space-y-4">
          <div className="flex items-center justify-between gap-4">
            <div className="relative flex-1 max-w-md">
              <Search className="absolute left-3 top-2.5 h-4 w-4 text-slate-400" />
              <input
                type="text"
                placeholder="Search user accounts by name, email, role..."
                value={searchQuery}
                onChange={e => setSearchQuery(e.target.value)}
                className="w-full rounded-2xl border border-slate-200 bg-slate-50 pl-9 pr-4 py-2 text-xs dark:border-slate-800 dark:bg-slate-800 dark:text-white"
              />
            </div>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead className="border-b border-slate-200 bg-slate-50 text-[10px] uppercase font-bold text-slate-400 dark:border-slate-800 dark:bg-slate-800/50">
                <tr>
                  <th className="p-3">User</th>
                  <th className="p-3">Role</th>
                  <th className="p-3">Department</th>
                  <th className="p-3">Status</th>
                  <th className="p-3 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
                {filteredUsers.map(u => (
                  <tr key={u.id} className="hover:bg-slate-50/50 dark:hover:bg-slate-800/40">
                    <td className="p-3">
                      <p className="font-bold text-slate-900 dark:text-white">{u.name}</p>
                      <p className="text-[10px] text-slate-500">{u.email}</p>
                    </td>
                    <td className="p-3 capitalize font-semibold">{u.role}</td>
                    <td className="p-3 text-slate-600 dark:text-slate-300">{u.department || 'N/A'}</td>
                    <td className="p-3">
                      <span className={`rounded-full px-2 py-0.5 text-[10px] font-bold capitalize ${
                        u.status === 'approved' ? 'bg-emerald-100 text-emerald-700' : 'bg-rose-100 text-rose-700'
                      }`}>
                        {u.status}
                      </span>
                    </td>
                    <td className="p-3 text-right space-x-2">
                      <button
                        onClick={() => toggleUserDisabled(u.id)}
                        className="text-slate-600 hover:text-indigo-600 dark:text-slate-400"
                        title="Toggle Disable"
                      >
                        <Lock className="h-4 w-4 inline" />
                      </button>
                      <button
                        onClick={() => deleteUser(u.id)}
                        className="text-slate-600 hover:text-rose-600 dark:text-slate-400"
                        title="Delete User"
                      >
                        <Trash2 className="h-4 w-4 inline" />
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {activeTab === 'institution' && (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm dark:border-slate-800 dark:bg-slate-900 space-y-4">
            <h3 className="text-sm font-bold text-slate-900 dark:text-white">Add Institution Department</h3>
            <form onSubmit={handleDeptSubmit} className="space-y-3 text-xs">
              <input
                type="text"
                required
                placeholder="Department Name (e.g. Civil Engineering)"
                value={deptName}
                onChange={e => setDeptName(e.target.value)}
                className="w-full rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 dark:border-slate-800 dark:bg-slate-800 dark:text-white"
              />
              <input
                type="text"
                placeholder="Department Code (e.g. CE)"
                value={deptCode}
                onChange={e => setDeptCode(e.target.value)}
                className="w-full rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 dark:border-slate-800 dark:bg-slate-800 dark:text-white"
              />
              <button
                type="submit"
                className="w-full rounded-xl bg-indigo-600 py-2.5 text-xs font-bold text-white hover:bg-indigo-500"
              >
                Create Department
              </button>
            </form>

            <div className="pt-4 border-t border-slate-100 dark:border-slate-800 space-y-2">
              <h4 className="font-bold text-xs text-slate-900 dark:text-white">Active Departments ({departments.length})</h4>
              {departments.map(d => (
                <div key={d.id} className="p-3 rounded-2xl bg-slate-50 dark:bg-slate-800 text-xs flex justify-between">
                  <span>{d.name} ({d.code})</span>
                  <span className="font-bold text-indigo-600">{d.studentCount} Students</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {activeTab === 'gdpr' && (
        <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm dark:border-slate-800 dark:bg-slate-900 space-y-6">
          <div className="flex items-center space-x-2 text-indigo-600 dark:text-indigo-400 font-bold text-sm">
            <ShieldCheck className="h-5 w-5" />
            <span>GDPR & Data Privacy Regulation Compliance</span>
          </div>

          <p className="text-xs text-slate-600 dark:text-slate-300">
            MentorMind AI complies with international student data protection guidelines, including standard data export, explicit consent management, and data retention policies.
          </p>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs">
            <div className="p-4 rounded-2xl bg-slate-50 dark:bg-slate-800 space-y-2">
              <span className="font-bold text-slate-900 dark:text-white block">Student Export Rights:</span>
              <p className="text-slate-500 dark:text-slate-400 text-[11px]">Download complete JSON package of student daily work, attendance logs, and quiz submissions.</p>
              <button
                onClick={() => handleExportJson('u-stud-1')}
                className="flex items-center space-x-1.5 rounded-xl bg-indigo-600 px-3 py-1.5 text-white font-bold text-[11px]"
              >
                <Download className="h-3.5 w-3.5" />
                <span>Export Alex Rivera's Student Package</span>
              </button>
            </div>

            <div className="p-4 rounded-2xl bg-slate-50 dark:bg-slate-800 space-y-2">
              <span className="font-bold text-slate-900 dark:text-white block">Retention & Consent:</span>
              <div className="space-y-1">
                <label className="flex items-center space-x-2">
                  <input
                    type="checkbox"
                    checked={gdprSettings.allowAiDataProcessing}
                    onChange={e => updateGdprSettings({ allowAiDataProcessing: e.target.checked })}
                    className="accent-indigo-600"
                  />
                  <span>Allow Gemini AI Data Processing for Summaries</span>
                </label>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
