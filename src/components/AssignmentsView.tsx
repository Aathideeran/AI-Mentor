import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import {
  FileCheck2,
  Plus,
  Clock,
  CheckCircle2,
  AlertCircle,
  FileText,
  Upload,
  Sparkles,
  Award,
  Send,
  UserCheck
} from 'lucide-react';

export const AssignmentsView: React.FC = () => {
  const {
    currentUser,
    assignments,
    submissions,
    createAssignment,
    submitAssignment,
    gradeSubmission
  } = useApp();

  const isTeacher = currentUser?.role === 'teacher' || currentUser?.role === 'admin';

  const [showCreateModal, setShowCreateModal] = useState(false);
  const [newTitle, setNewTitle] = useState('');
  const [newSubject, setNewSubject] = useState('Data Structures & Algorithms');
  const [newDesc, setNewDesc] = useState('');
  const [newDueDate, setNewDueDate] = useState('');
  const [newMaxScore, setNewMaxScore] = useState(100);

  // Student submission modal state
  const [selectedAssignForSubmit, setSelectedAssignForSubmit] = useState<string | null>(null);
  const [submitText, setSubmitText] = useState('');
  const [submitFileName, setSubmitFileName] = useState('');

  // Teacher grading modal state
  const [selectedSubForGrade, setSelectedSubForGrade] = useState<string | null>(null);
  const [gradeScore, setGradeScore] = useState(90);
  const [gradeFeedback, setGradeFeedback] = useState('');

  const handleCreateSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newTitle.trim()) return;

    createAssignment({
      title: newTitle,
      subjectName: newSubject,
      description: newDesc,
      dueDate: newDueDate || new Date(Date.now() + 7*86400000).toISOString().split('T')[0],
      maxScore: Number(newMaxScore)
    });

    setNewTitle('');
    setNewDesc('');
    setShowCreateModal(false);
  };

  const handleStudentSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedAssignForSubmit) return;

    submitAssignment({
      assignmentId: selectedAssignForSubmit,
      textSubmission: submitText,
      fileName: submitFileName || 'Assignment_Submission.pdf',
      fileType: submitFileName?.endsWith('.py') ? 'code' : 'pdf'
    });

    setSelectedAssignForSubmit(null);
    setSubmitText('');
    setSubmitFileName('');
  };

  const handleGradeSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedSubForGrade) return;

    gradeSubmission(selectedSubForGrade, Number(gradeScore), gradeFeedback);
    setSelectedSubForGrade(null);
  };

  return (
    <div className="space-y-6">
      {/* Top Banner */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 rounded-3xl border border-slate-200 bg-white p-6 shadow-sm dark:border-slate-800 dark:bg-slate-900">
        <div>
          <div className="flex items-center space-x-2 text-indigo-600 dark:text-indigo-400 font-bold text-xs uppercase tracking-wider">
            <FileCheck2 className="h-4 w-4" />
            <span>Academic Evaluation System</span>
          </div>
          <h1 className="mt-1 text-2xl font-black text-slate-900 dark:text-white">Assignments & Coursework</h1>
          <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
            {isTeacher ? 'Create coursework assignments, review student submissions, and grade with AI completeness checks.' : 'View upcoming deadlines, submit assignments, and view AI grammar & formatting reviews.'}
          </p>
        </div>

        {isTeacher && (
          <button
            onClick={() => setShowCreateModal(true)}
            className="flex items-center space-x-2 rounded-2xl bg-indigo-600 px-4 py-2.5 text-xs font-bold text-white shadow-lg shadow-indigo-500/20 hover:bg-indigo-500"
          >
            <Plus className="h-4 w-4" />
            <span>Create Assignment</span>
          </button>
        )}
      </div>

      {/* Assignment List */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {assignments.map(a => {
          const mySub = submissions.find(s => s.assignmentId === a.id && s.studentId === currentUser?.id);
          const allSubsForThis = submissions.filter(s => s.assignmentId === a.id);

          return (
            <div
              key={a.id}
              className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm dark:border-slate-800 dark:bg-slate-900 flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between">
                  <span className="rounded-full bg-indigo-100 px-3 py-1 text-[10px] font-bold text-indigo-700 dark:bg-indigo-950 dark:text-indigo-300">
                    {a.subjectName}
                  </span>
                  <span className="flex items-center space-x-1 text-xs font-semibold text-rose-600 dark:text-rose-400">
                    <Clock className="h-3.5 w-3.5" />
                    <span>Due: {a.dueDate}</span>
                  </span>
                </div>

                <h3 className="mt-3 text-base font-bold text-slate-900 dark:text-white">{a.title}</h3>
                <p className="mt-2 text-xs text-slate-600 dark:text-slate-300 leading-relaxed">{a.description}</p>

                <div className="mt-4 flex items-center justify-between text-xs text-slate-500 border-t border-slate-100 pt-3 dark:border-slate-800">
                  <span>Teacher: {a.assignedByTeacherName}</span>
                  <span className="font-bold text-slate-900 dark:text-white">Max Score: {a.maxScore} pts</span>
                </div>
              </div>

              {/* Action / Submission Status Footer */}
              <div className="mt-6 pt-4 border-t border-slate-100 dark:border-slate-800">
                {!isTeacher ? (
                  mySub ? (
                    <div className="rounded-2xl bg-emerald-50 border border-emerald-200 p-3.5 dark:bg-emerald-950/40 dark:border-emerald-900 text-xs">
                      <div className="flex items-center justify-between font-bold text-emerald-800 dark:text-emerald-300">
                        <span className="flex items-center gap-1.5">
                          <CheckCircle2 className="h-4 w-4 text-emerald-600" />
                          Submitted on {mySub.submittedAt}
                        </span>
                        {mySub.status === 'graded' && (
                          <span className="rounded-lg bg-emerald-600 px-2 py-0.5 text-white">
                            Score: {mySub.score} / {a.maxScore}
                          </span>
                        )}
                      </div>

                      {mySub.teacherFeedback && (
                        <p className="mt-2 text-emerald-700 dark:text-emerald-200 text-[11px]">
                          <b>Teacher Feedback:</b> "{mySub.teacherFeedback}"
                        </p>
                      )}

                      {mySub.aiReview && (
                        <div className="mt-2 text-[10px] bg-white dark:bg-slate-800 p-2 rounded-xl text-slate-600 dark:text-slate-300">
                          <span className="font-bold text-purple-600 flex items-center gap-1 mb-1">
                            <Sparkles className="h-3 w-3" /> AI Completeness Score: {mySub.aiReview.completenessScore}%
                          </span>
                          <p>{mySub.aiReview.summary}</p>
                        </div>
                      )}
                    </div>
                  ) : (
                    <button
                      onClick={() => setSelectedAssignForSubmit(a.id)}
                      className="w-full rounded-2xl bg-indigo-600 py-2.5 text-xs font-bold text-white hover:bg-indigo-500 shadow-md shadow-indigo-500/20"
                    >
                      Submit Assignment
                    </button>
                  )
                ) : (
                  <div>
                    <div className="flex items-center justify-between text-xs mb-2">
                      <span className="font-bold text-slate-700 dark:text-slate-300">Submissions ({allSubsForThis.length})</span>
                    </div>

                    <div className="space-y-2 max-h-40 overflow-y-auto">
                      {allSubsForThis.map(sub => (
                        <div key={sub.id} className="flex items-center justify-between p-2 rounded-xl bg-slate-50 dark:bg-slate-800 text-xs">
                          <div>
                            <span className="font-bold text-slate-900 dark:text-white">{sub.studentName}</span>
                            <span className="text-[10px] text-slate-400 block">{sub.submittedAt}</span>
                          </div>

                          {sub.status === 'graded' ? (
                            <span className="text-xs font-bold text-emerald-600 dark:text-emerald-400">
                              {sub.score} / {a.maxScore} pts
                            </span>
                          ) : (
                            <button
                              onClick={() => { setSelectedSubForGrade(sub.id); setGradeScore(sub.score || 90); }}
                              className="rounded-lg bg-indigo-600 px-2.5 py-1 text-[11px] font-bold text-white hover:bg-indigo-500"
                            >
                              Grade
                            </button>
                          )}
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            </div>
          );
        })}
      </div>

      {/* Create Assignment Modal */}
      {showCreateModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/60 backdrop-blur-sm p-4">
          <div className="w-full max-w-lg rounded-3xl border border-slate-200 bg-white p-6 shadow-2xl dark:border-slate-800 dark:bg-slate-900">
            <h3 className="text-base font-bold text-slate-900 dark:text-white mb-4">Create New Coursework Assignment</h3>

            <form onSubmit={handleCreateSubmit} className="space-y-3 text-xs">
              <div>
                <label className="block font-semibold text-slate-700 dark:text-slate-300 mb-1">Subject</label>
                <select
                  value={newSubject}
                  onChange={e => setNewSubject(e.target.value)}
                  className="w-full rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 dark:border-slate-800 dark:bg-slate-800 dark:text-white"
                >
                  <option>Data Structures & Algorithms</option>
                  <option>Relational & Distributed Databases</option>
                  <option>Digital Signal Processing</option>
                </select>
              </div>

              <div>
                <label className="block font-semibold text-slate-700 dark:text-slate-300 mb-1">Assignment Title</label>
                <input
                  type="text"
                  required
                  placeholder="e.g. Implementation of Red-Black Tree & Rotation Tests"
                  value={newTitle}
                  onChange={e => setNewTitle(e.target.value)}
                  className="w-full rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 dark:border-slate-800 dark:bg-slate-800 dark:text-white"
                />
              </div>

              <div>
                <label className="block font-semibold text-slate-700 dark:text-slate-300 mb-1">Description & Instructions</label>
                <textarea
                  rows={3}
                  required
                  value={newDesc}
                  onChange={e => setNewDesc(e.target.value)}
                  className="w-full rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 dark:border-slate-800 dark:bg-slate-800 dark:text-white"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block font-semibold text-slate-700 dark:text-slate-300 mb-1">Due Date</label>
                  <input
                    type="date"
                    required
                    value={newDueDate}
                    onChange={e => setNewDueDate(e.target.value)}
                    className="w-full rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 dark:border-slate-800 dark:bg-slate-800 dark:text-white"
                  />
                </div>
                <div>
                  <label className="block font-semibold text-slate-700 dark:text-slate-300 mb-1">Max Score Points</label>
                  <input
                    type="number"
                    value={newMaxScore}
                    onChange={e => setNewMaxScore(Number(e.target.value))}
                    className="w-full rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 dark:border-slate-800 dark:bg-slate-800 dark:text-white"
                  />
                </div>
              </div>

              <div className="flex justify-end space-x-2 pt-3">
                <button
                  type="button"
                  onClick={() => setShowCreateModal(false)}
                  className="rounded-xl px-4 py-2 text-slate-600 hover:bg-slate-100 dark:text-slate-300"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="rounded-xl bg-indigo-600 px-4 py-2 font-bold text-white hover:bg-indigo-500"
                >
                  Publish Assignment
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Student Submit Modal */}
      {selectedAssignForSubmit && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/60 backdrop-blur-sm p-4">
          <div className="w-full max-w-lg rounded-3xl border border-slate-200 bg-white p-6 shadow-2xl dark:border-slate-800 dark:bg-slate-900">
            <h3 className="text-base font-bold text-slate-900 dark:text-white mb-4">Submit Assignment Work</h3>

            <form onSubmit={handleStudentSubmit} className="space-y-3 text-xs">
              <div>
                <label className="block font-semibold text-slate-700 dark:text-slate-300 mb-1">Text Notes / Explanation</label>
                <textarea
                  rows={4}
                  required
                  placeholder="Describe your implementation, algorithms used, and execution steps..."
                  value={submitText}
                  onChange={e => setSubmitText(e.target.value)}
                  className="w-full rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 dark:border-slate-800 dark:bg-slate-800 dark:text-white"
                />
              </div>

              <div>
                <label className="block font-semibold text-slate-700 dark:text-slate-300 mb-1">File Name Attachment (Optional)</label>
                <input
                  type="text"
                  placeholder="e.g. RedBlackTree_Alex.py"
                  value={submitFileName}
                  onChange={e => setSubmitFileName(e.target.value)}
                  className="w-full rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 dark:border-slate-800 dark:bg-slate-800 dark:text-white"
                />
              </div>

              <div className="flex justify-end space-x-2 pt-3">
                <button
                  type="button"
                  onClick={() => setSelectedAssignForSubmit(null)}
                  className="rounded-xl px-4 py-2 text-slate-600 hover:bg-slate-100 dark:text-slate-300"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="rounded-xl bg-indigo-600 px-4 py-2 font-bold text-white hover:bg-indigo-500"
                >
                  Submit & Trigger AI Review
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Teacher Grade Modal */}
      {selectedSubForGrade && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/60 backdrop-blur-sm p-4">
          <div className="w-full max-w-md rounded-3xl border border-slate-200 bg-white p-6 shadow-2xl dark:border-slate-800 dark:bg-slate-900">
            <h3 className="text-base font-bold text-slate-900 dark:text-white mb-4">Grade Student Submission</h3>

            <form onSubmit={handleGradeSubmit} className="space-y-3 text-xs">
              <div>
                <label className="block font-semibold text-slate-700 dark:text-slate-300 mb-1">Assign Score Points</label>
                <input
                  type="number"
                  min="0"
                  max="100"
                  value={gradeScore}
                  onChange={e => setGradeScore(Number(e.target.value))}
                  className="w-full rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 dark:border-slate-800 dark:bg-slate-800 dark:text-white font-bold text-indigo-600"
                />
              </div>

              <div>
                <label className="block font-semibold text-slate-700 dark:text-slate-300 mb-1">Teacher Feedback Notes</label>
                <textarea
                  rows={3}
                  value={gradeFeedback}
                  onChange={e => setGradeFeedback(e.target.value)}
                  className="w-full rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 dark:border-slate-800 dark:bg-slate-800 dark:text-white"
                />
              </div>

              <div className="flex justify-end space-x-2 pt-3">
                <button
                  type="button"
                  onClick={() => setSelectedSubForGrade(null)}
                  className="rounded-xl px-4 py-2 text-slate-600 hover:bg-slate-100 dark:text-slate-300"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="rounded-xl bg-emerald-600 px-4 py-2 font-bold text-white hover:bg-emerald-500"
                >
                  Save Grade
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
