import React from 'react';
import { Plus, Search, FileText, CheckCircle2, AlertCircle, Clock } from 'lucide-react';

const mockAssignments = [
  { id: 1, title: 'Build a Portfolio with React', course: 'Advanced React Patterns', dueDate: 'Oct 24, 2026', submissions: 45, toGrade: 12, status: 'Active' },
  { id: 2, title: 'Wireframe a Landing Page', course: 'Introduction to UI/UX Design', dueDate: 'Oct 28, 2026', submissions: 110, toGrade: 5, status: 'Active' },
  { id: 3, title: 'CSS Grid Challenge', course: 'Advanced React Patterns', dueDate: 'Nov 02, 2026', submissions: 0, toGrade: 0, status: 'Upcoming' },
];

export default function Assignments() {
  return (
    <div className="p-8 max-w-7xl mx-auto space-y-8 animate-fade-in-up">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h1 className="text-2xl font-semibold text-[var(--lf-text)]">Assignments</h1>
          <p className="text-[var(--lf-text-secondary)] mt-1">Review student submissions and create new assignments.</p>
        </div>
        <button className="inline-flex items-center gap-2 bg-[var(--lf-primary)] hover:bg-[var(--lf-primary-hover)] text-white px-4 py-2 rounded-xl font-medium transition-colors cursor-pointer">
          <Plus size={18} />
          <span>New Assignment</span>
        </button>
      </div>

      <div className="bg-[var(--lf-card)] border border-[var(--lf-border)] rounded-2xl overflow-hidden shadow-[var(--lf-shadow)]">
        <div className="p-4 border-b border-[var(--lf-border)] flex items-center gap-4">
          <div className="relative flex-1 max-w-md">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-[var(--lf-text-tertiary)]" size={18} />
            <input 
              type="text" 
              placeholder="Search assignments..." 
              className="w-full bg-[var(--lf-input-bg)] border border-[var(--lf-border)] rounded-xl pl-10 pr-4 py-2 text-sm focus:outline-none focus:border-[var(--lf-primary)] text-[var(--lf-text)] transition-colors"
            />
          </div>
        </div>
        
        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm whitespace-nowrap">
            <thead className="bg-[var(--lf-hover)] text-[var(--lf-text-secondary)]">
              <tr>
                <th className="px-6 py-4 font-medium">Assignment</th>
                <th className="px-6 py-4 font-medium">Course</th>
                <th className="px-6 py-4 font-medium">Due Date</th>
                <th className="px-6 py-4 font-medium">Submissions</th>
                <th className="px-6 py-4 font-medium">Needs Grading</th>
                <th className="px-6 py-4 font-medium">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[var(--lf-border-subtle)] text-[var(--lf-text)]">
              {mockAssignments.map((assignment) => (
                <tr key={assignment.id} className="hover:bg-[var(--lf-hover)]/50 transition-colors cursor-pointer group">
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-3">
                      <div className="w-8 h-8 rounded-lg bg-[var(--lf-primary-subtle)] text-[var(--lf-primary)] flex items-center justify-center">
                        <FileText size={16} />
                      </div>
                      <span className="font-medium group-hover:text-[var(--lf-primary)] transition-colors">{assignment.title}</span>
                    </div>
                  </td>
                  <td className="px-6 py-4 text-[var(--lf-text-secondary)]">{assignment.course}</td>
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-1.5 text-[var(--lf-text-secondary)]">
                      <Clock size={14} />
                      <span>{assignment.dueDate}</span>
                    </div>
                  </td>
                  <td className="px-6 py-4 font-medium">{assignment.submissions}</td>
                  <td className="px-6 py-4">
                    {assignment.toGrade > 0 ? (
                      <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-medium bg-[var(--lf-warning)]/10 text-[var(--lf-warning)]">
                        <AlertCircle size={14} />
                        {assignment.toGrade} to grade
                      </span>
                    ) : (
                      <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-medium bg-[var(--lf-success)]/10 text-[var(--lf-success)]">
                        <CheckCircle2 size={14} />
                        All graded
                      </span>
                    )}
                  </td>
                  <td className="px-6 py-4">
                    <span className={`px-2.5 py-1 text-xs font-medium rounded-full ${assignment.status === 'Active' ? 'bg-[var(--lf-success)]/10 text-[var(--lf-success)]' : 'bg-[var(--lf-text-tertiary)]/10 text-[var(--lf-text-secondary)]'}`}>
                      {assignment.status}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
