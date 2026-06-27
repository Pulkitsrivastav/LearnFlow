import React from 'react';
import { Plus, BookOpen, Users, MoreHorizontal, Clock, Star } from 'lucide-react';

const mockCourses = [
  { id: 1, title: 'Introduction to UI/UX Design', students: 124, rating: 4.8, status: 'Published', lastUpdated: '2 days ago' },
  { id: 2, title: 'Advanced React Patterns', students: 89, rating: 4.9, status: 'Published', lastUpdated: '1 week ago' },
  { id: 3, title: 'Figma for Beginners', students: 0, rating: 0, status: 'Draft', lastUpdated: 'Just now' },
];

export default function MyCourses() {
  return (
    <div className="p-8 max-w-7xl mx-auto space-y-8 animate-fade-in-up">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h1 className="text-2xl font-semibold text-[var(--lf-text)]">My Courses</h1>
          <p className="text-[var(--lf-text-secondary)] mt-1">Manage and create your courses.</p>
        </div>
        <button className="inline-flex items-center gap-2 bg-[var(--lf-primary)] hover:bg-[var(--lf-primary-hover)] text-white px-4 py-2 rounded-xl font-medium transition-colors cursor-pointer">
          <Plus size={18} />
          <span>New Course</span>
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {mockCourses.map((course) => (
          <div key={course.id} className="bg-[var(--lf-card)] border border-[var(--lf-border)] rounded-2xl overflow-hidden hover:border-[var(--lf-primary)] transition-colors group cursor-pointer shadow-[var(--lf-shadow)] hover:shadow-[var(--lf-shadow-lg)]">
            <div className="h-40 bg-[var(--lf-hover)] relative flex items-center justify-center">
              <BookOpen size={48} className="text-[var(--lf-text-tertiary)] group-hover:text-[var(--lf-primary-subtle)] transition-colors" />
              <div className="absolute top-4 right-4">
                <span className={`px-2.5 py-1 text-xs font-medium rounded-full ${course.status === 'Published' ? 'bg-[var(--lf-success)]/10 text-[var(--lf-success)]' : 'bg-[var(--lf-warning)]/10 text-[var(--lf-warning)]'}`}>
                  {course.status}
                </span>
              </div>
            </div>
            
            <div className="p-6 space-y-4">
              <div className="space-y-1">
                <h3 className="font-medium text-[var(--lf-text)] leading-tight group-hover:text-[var(--lf-primary)] transition-colors">{course.title}</h3>
                <div className="flex items-center gap-4 text-sm text-[var(--lf-text-secondary)]">
                  <div className="flex items-center gap-1"><Clock size={14} /> <span>{course.lastUpdated}</span></div>
                </div>
              </div>
              
              <div className="pt-4 border-t border-[var(--lf-border-subtle)] flex items-center justify-between">
                <div className="flex items-center gap-4 text-sm text-[var(--lf-text-secondary)]">
                  <div className="flex items-center gap-1">
                    <Users size={16} />
                    <span>{course.students}</span>
                  </div>
                  <div className="flex items-center gap-1 text-[var(--lf-warning)]">
                    <Star size={16} className="fill-current" />
                    <span className="text-[var(--lf-text-secondary)]">{course.rating > 0 ? course.rating : 'N/A'}</span>
                  </div>
                </div>
                <button className="p-2 text-[var(--lf-text-tertiary)] hover:text-[var(--lf-text)] hover:bg-[var(--lf-hover)] rounded-lg transition-colors cursor-pointer">
                  <MoreHorizontal size={18} />
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
