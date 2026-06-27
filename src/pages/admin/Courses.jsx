import React, { useState } from 'react';
import { BookOpen, Search, Plus, Star, Clock, MoreHorizontal, Users } from 'lucide-react';

const mockCourses = [
  { id: 1, title: 'Advanced React Patterns', instructor: 'Bob Dylan', category: 'Development', status: 'Published', students: 1240, rating: 4.8 },
  { id: 2, title: 'UI/UX Masterclass', instructor: 'Alice Cooper', category: 'Design', status: 'Draft', students: 0, rating: 0 },
  { id: 3, title: 'Data Science with Python', instructor: 'Charlie Watts', category: 'Data Science', status: 'Published', students: 856, rating: 4.6 },
  { id: 4, title: 'Digital Marketing 101', instructor: 'Diana Ross', category: 'Marketing', status: 'Archived', students: 450, rating: 4.2 },
];

export default function Courses() {
  const [activeTab, setActiveTab] = useState('All');
  const tabs = ['All', 'Published', 'Draft', 'Archived'];

  return (
    <div className="space-y-6 animate-fade-in">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h1 className="text-2xl font-semibold text-[var(--lf-text)]">Course Catalog</h1>
          <p className="text-[var(--lf-text-secondary)] mt-1">Manage platform courses, categories, and reviews</p>
        </div>
        <button className="flex items-center gap-2 bg-[var(--lf-primary)] hover:bg-[var(--lf-primary-hover)] text-white px-4 py-2 rounded-xl font-medium transition-colors">
          <Plus className="w-4 h-4" />
          <span>Create Course</span>
        </button>
      </div>

      <div className="bg-[var(--lf-card)] border border-[var(--lf-border)] rounded-2xl p-2 flex gap-2 w-fit">
        {tabs.map(tab => (
          <button
            key={tab}
            onClick={() => setActiveTab(tab)}
            className={`px-4 py-2 rounded-xl text-sm font-medium transition-all ${
              activeTab === tab 
                ? 'bg-[var(--lf-bg)] text-[var(--lf-text)] shadow-[var(--lf-shadow)]' 
                : 'text-[var(--lf-text-secondary)] hover:text-[var(--lf-text)] hover:bg-[var(--lf-hover)]'
            }`}
          >
            {tab}
          </button>
        ))}
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {mockCourses.filter(c => activeTab === 'All' || c.status === activeTab).map((course) => (
          <div key={course.id} className="bg-[var(--lf-card)] border border-[var(--lf-border)] rounded-2xl overflow-hidden hover:border-[var(--lf-primary-subtle)] transition-all group flex flex-col">
            <div className="h-40 bg-[var(--lf-bg)] relative border-b border-[var(--lf-border)] flex items-center justify-center">
              <BookOpen className="w-12 h-12 text-[var(--lf-border)]" />
              <div className="absolute top-4 right-4">
                <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium border ${
                  course.status === 'Published' ? 'bg-[var(--lf-success)]/10 text-[var(--lf-success)] border-[var(--lf-success)]/20' :
                  course.status === 'Draft' ? 'bg-[var(--lf-warning)]/10 text-[var(--lf-warning)] border-[var(--lf-warning)]/20' :
                  'bg-[var(--lf-text-tertiary)]/10 text-[var(--lf-text-secondary)] border-[var(--lf-border)]'
                }`}>
                  {course.status}
                </span>
              </div>
            </div>
            <div className="p-5 flex flex-col flex-grow">
              <div className="flex justify-between items-start mb-2">
                <span className="text-xs font-medium text-[var(--lf-primary)]">{course.category}</span>
                <button className="text-[var(--lf-text-tertiary)] hover:text-[var(--lf-text)] opacity-0 group-hover:opacity-100 transition-opacity">
                  <MoreHorizontal className="w-4 h-4" />
                </button>
              </div>
              <h3 className="text-lg font-semibold text-[var(--lf-text)] mb-1 truncate">{course.title}</h3>
              <p className="text-sm text-[var(--lf-text-secondary)] mb-4">by {course.instructor}</p>
              
              <div className="flex items-center justify-between mt-auto pt-4 border-t border-[var(--lf-border)]">
                <div className="flex items-center gap-4 text-sm text-[var(--lf-text-secondary)]">
                  <span className="flex items-center gap-1">
                    <Users className="w-4 h-4 text-[var(--lf-text-tertiary)]" />
                    {course.students}
                  </span>
                  <span className="flex items-center gap-1">
                    <Star className="w-4 h-4 text-yellow-500" />
                    {course.rating || 'N/A'}
                  </span>
                </div>
              </div>
            </div>
          </div>
        ))}
        
        {/* Helper add button at end */}
        <div className="bg-[var(--lf-bg)] border-2 border-dashed border-[var(--lf-border)] rounded-2xl flex flex-col items-center justify-center min-h-[300px] hover:bg-[var(--lf-hover)] hover:border-[var(--lf-primary-subtle)] cursor-pointer transition-all text-[var(--lf-text-secondary)] hover:text-[var(--lf-primary)] group">
          <div className="p-4 bg-[var(--lf-card)] rounded-full mb-3 group-hover:scale-110 transition-transform shadow-sm">
            <Plus className="w-6 h-6" />
          </div>
          <span className="font-medium">Create New Course</span>
        </div>
      </div>
    </div>
  );
}
