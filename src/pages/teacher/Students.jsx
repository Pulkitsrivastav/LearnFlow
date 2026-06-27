import React from 'react';
import { Search, Filter, Mail, MoreVertical } from 'lucide-react';

const mockStudents = [
  { id: 1, name: 'Alice Freeman', email: 'alice.f@example.com', course: 'Advanced React Patterns', progress: 85, lastActive: '2 hours ago', avatar: 'https://i.pravatar.cc/150?u=1' },
  { id: 2, name: 'Bob Smith', email: 'bsmith@example.com', course: 'Introduction to UI/UX Design', progress: 42, lastActive: '1 day ago', avatar: 'https://i.pravatar.cc/150?u=2' },
  { id: 3, name: 'Charlie Davis', email: 'cdavis@example.com', course: 'Advanced React Patterns', progress: 100, lastActive: '3 days ago', avatar: 'https://i.pravatar.cc/150?u=3' },
  { id: 4, name: 'Diana Prince', email: 'diana@example.com', course: 'Introduction to UI/UX Design', progress: 12, lastActive: 'Just now', avatar: 'https://i.pravatar.cc/150?u=4' },
];

export default function Students() {
  return (
    <div className="p-8 max-w-7xl mx-auto space-y-8 animate-fade-in-up">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h1 className="text-2xl font-semibold text-[var(--lf-text)]">Students</h1>
          <p className="text-[var(--lf-text-secondary)] mt-1">Manage and track student progress across your courses.</p>
        </div>
        <div className="flex items-center gap-3">
          <button className="p-2 border border-[var(--lf-border)] rounded-xl text-[var(--lf-text-secondary)] hover:text-[var(--lf-text)] hover:bg-[var(--lf-hover)] transition-colors cursor-pointer shadow-sm">
            <Filter size={20} />
          </button>
        </div>
      </div>

      <div className="bg-[var(--lf-card)] border border-[var(--lf-border)] rounded-2xl overflow-hidden shadow-[var(--lf-shadow)]">
        <div className="p-4 border-b border-[var(--lf-border)]">
          <div className="relative max-w-md">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-[var(--lf-text-tertiary)]" size={18} />
            <input 
              type="text" 
              placeholder="Search by name or email..." 
              className="w-full bg-[var(--lf-input-bg)] border border-[var(--lf-border)] rounded-xl pl-10 pr-4 py-2 text-sm focus:outline-none focus:border-[var(--lf-primary)] text-[var(--lf-text)] transition-colors"
            />
          </div>
        </div>
        
        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm whitespace-nowrap">
            <thead className="bg-[var(--lf-hover)] text-[var(--lf-text-secondary)]">
              <tr>
                <th className="px-6 py-4 font-medium">Student</th>
                <th className="px-6 py-4 font-medium">Course Enrolled</th>
                <th className="px-6 py-4 font-medium">Progress</th>
                <th className="px-6 py-4 font-medium">Last Active</th>
                <th className="px-6 py-4 font-medium text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[var(--lf-border-subtle)] text-[var(--lf-text)]">
              {mockStudents.map((student) => (
                <tr key={student.id} className="hover:bg-[var(--lf-hover)]/50 transition-colors group">
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-3">
                      <img src={student.avatar} alt={student.name} className="w-9 h-9 rounded-full bg-[var(--lf-hover)] object-cover ring-2 ring-transparent group-hover:ring-[var(--lf-primary-subtle)] transition-all" />
                      <div>
                        <p className="font-medium text-[var(--lf-text)] group-hover:text-[var(--lf-primary)] transition-colors">{student.name}</p>
                        <p className="text-xs text-[var(--lf-text-secondary)]">{student.email}</p>
                      </div>
                    </div>
                  </td>
                  <td className="px-6 py-4 text-[var(--lf-text-secondary)]">{student.course}</td>
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-3 w-48">
                      <div className="flex-1 h-2 bg-[var(--lf-hover)] rounded-full overflow-hidden">
                        <div 
                          className={`h-full rounded-full ${student.progress === 100 ? 'bg-[var(--lf-success)]' : 'bg-[var(--lf-primary)]'}`}
                          style={{ width: `${student.progress}%` }}
                        />
                      </div>
                      <span className="text-xs font-medium w-8 text-right">{student.progress}%</span>
                    </div>
                  </td>
                  <td className="px-6 py-4 text-[var(--lf-text-secondary)]">{student.lastActive}</td>
                  <td className="px-6 py-4">
                    <div className="flex items-center justify-end gap-2">
                      <button className="p-2 text-[var(--lf-text-tertiary)] hover:text-[var(--lf-primary)] hover:bg-[var(--lf-primary-subtle)] rounded-lg transition-colors cursor-pointer" title="Message Student">
                        <Mail size={16} />
                      </button>
                      <button className="p-2 text-[var(--lf-text-tertiary)] hover:text-[var(--lf-text)] hover:bg-[var(--lf-hover)] rounded-lg transition-colors cursor-pointer">
                        <MoreVertical size={16} />
                      </button>
                    </div>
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
