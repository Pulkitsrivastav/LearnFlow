import React from 'react';
import { Users, BookOpen, Star, FileText, Clock } from 'lucide-react';

const STATS = [
  { label: 'Total Students', value: '1,248', icon: Users, trend: '+12%', trendUp: true },
  { label: 'Active Courses', value: '4', icon: BookOpen, trend: '0%', trendUp: true },
  { label: 'Avg Rating', value: '4.8', icon: Star, trend: '+0.2', trendUp: true }
];

const ACTIVE_COURSES = [
  { id: 1, title: 'Advanced React Patterns', students: 420, progress: 65, status: 'Active' },
  { id: 2, title: 'UI/UX Fundamentals', students: 315, progress: 82, status: 'Active' },
  { id: 3, title: 'Next.js for Beginners', students: 513, progress: 40, status: 'Active' },
];

const RECENT_SUBMISSIONS = [
  { id: 1, student: 'Alice Johnson', assignment: 'React Custom Hooks', time: '2 hours ago', status: 'pending' },
  { id: 2, student: 'Bob Smith', assignment: 'Figma Prototype', time: '4 hours ago', status: 'pending' },
  { id: 3, student: 'Charlie Davis', assignment: 'Next.js App Router', time: '5 hours ago', status: 'pending' },
];

export default function TeacherDashboard() {
  return (
    <div className="p-8 max-w-7xl mx-auto animate-fade-in">
      <div className="mb-8">
        <h1 className="text-2xl font-semibold text-[var(--lf-text)]">Welcome back, Professor</h1>
        <p className="text-[var(--lf-text-secondary)] mt-1">Here is what's happening with your courses today.</p>
      </div>
      
      {/* Stats */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
        {STATS.map((stat, idx) => (
          <div key={idx} className="bg-[var(--lf-card)] border border-[var(--lf-border)] rounded-2xl p-6 hover:border-[var(--lf-primary)] transition-colors duration-200">
            <div className="flex justify-between items-start mb-4">
              <div className="p-2 rounded-lg bg-[var(--lf-primary-subtle)] text-[var(--lf-primary)]">
                <stat.icon size={20} />
              </div>
              <span className={`text-sm font-medium ${stat.trendUp ? 'text-[var(--lf-success)]' : 'text-[var(--lf-danger)]'}`}>
                {stat.trend}
              </span>
            </div>
            <div>
              <p className="text-[var(--lf-text-secondary)] text-sm mb-1">{stat.label}</p>
              <h3 className="text-2xl font-semibold text-[var(--lf-text)]">{stat.value}</h3>
            </div>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Active Courses */}
        <div className="lg:col-span-2 space-y-6">
          <div className="bg-[var(--lf-card)] border border-[var(--lf-border)] rounded-2xl p-6">
            <div className="flex justify-between items-center mb-6">
              <h2 className="text-lg font-semibold text-[var(--lf-text)]">Active Courses</h2>
              <button className="text-sm text-[var(--lf-primary)] hover:text-[var(--lf-primary-hover)] font-medium transition-colors">
                View All
              </button>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full text-left">
                <thead>
                  <tr className="border-b border-[var(--lf-border)]">
                    <th className="pb-3 text-sm font-medium text-[var(--lf-text-secondary)]">Course</th>
                    <th className="pb-3 text-sm font-medium text-[var(--lf-text-secondary)]">Students</th>
                    <th className="pb-3 text-sm font-medium text-[var(--lf-text-secondary)]">Avg. Progress</th>
                    <th className="pb-3 text-sm font-medium text-[var(--lf-text-secondary)]">Status</th>
                  </tr>
                </thead>
                <tbody>
                  {ACTIVE_COURSES.map((course) => (
                    <tr key={course.id} className="border-b border-[var(--lf-border-subtle)] last:border-0 hover:bg-[var(--lf-hover)] transition-colors">
                      <td className="py-4 text-[var(--lf-text)] font-medium">{course.title}</td>
                      <td className="py-4 text-[var(--lf-text-secondary)]">{course.students}</td>
                      <td className="py-4">
                        <div className="flex items-center gap-3">
                          <div className="w-full bg-[var(--lf-border-subtle)] rounded-full h-1.5 max-w-[100px]">
                            <div className="bg-[var(--lf-primary)] h-1.5 rounded-full" style={{ width: `${course.progress}%` }}></div>
                          </div>
                          <span className="text-sm text-[var(--lf-text-secondary)]">{course.progress}%</span>
                        </div>
                      </td>
                      <td className="py-4">
                        <span className="px-2.5 py-1 text-xs font-medium bg-[var(--lf-success)]/10 text-[var(--lf-success)] rounded-full border border-[var(--lf-success)]/20">
                          {course.status}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>

        {/* Needs Grading */}
        <div className="space-y-6">
          <div className="bg-[var(--lf-card)] border border-[var(--lf-border)] rounded-2xl p-6">
            <div className="flex justify-between items-center mb-6">
              <h2 className="text-lg font-semibold text-[var(--lf-text)]">Needs Grading</h2>
              <span className="flex h-6 w-6 items-center justify-center rounded-full bg-[var(--lf-warning)]/10 text-[var(--lf-warning)] text-xs font-medium border border-[var(--lf-warning)]/20">
                {RECENT_SUBMISSIONS.length}
              </span>
            </div>
            <div className="space-y-4">
              {RECENT_SUBMISSIONS.map((sub) => (
                <div key={sub.id} className="p-4 border border-[var(--lf-border-subtle)] rounded-xl hover:border-[var(--lf-border)] bg-[var(--lf-bg)] transition-colors">
                  <div className="flex justify-between items-start mb-2">
                    <p className="font-medium text-[var(--lf-text)] text-sm">{sub.student}</p>
                    <span className="flex items-center text-xs text-[var(--lf-text-tertiary)] gap-1">
                      <Clock size={12} /> {sub.time}
                    </span>
                  </div>
                  <p className="text-[var(--lf-text-secondary)] text-sm mb-4">{sub.assignment}</p>
                  <button className="w-full py-2.5 flex items-center justify-center gap-2 text-sm font-medium text-[var(--lf-primary)] bg-[var(--lf-primary-subtle)] hover:bg-[var(--lf-primary)] hover:text-white rounded-lg transition-colors">
                    <FileText size={16} /> Grade Submission
                  </button>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
