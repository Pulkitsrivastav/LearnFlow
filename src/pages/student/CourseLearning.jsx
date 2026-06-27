import { useState } from 'react';
import { Play, CheckCircle, Circle, FileText, Download, MessageSquare, ChevronDown } from 'lucide-react';

const mockCourse = {
  title: 'Advanced React Patterns',
  instructor: 'Sarah Drasner',
  progress: 68,
  modules: [
    {
      id: 1,
      title: 'Introduction to Patterns',
      lessons: [
        { id: 101, title: 'What are React Patterns?', duration: '5:30', completed: true, current: false },
        { id: 102, title: 'The Evolution of React', duration: '12:45', completed: true, current: false },
      ],
    },
    {
      id: 2,
      title: 'Component Composition',
      lessons: [
        { id: 201, title: 'Container & Presentational Components', duration: '15:20', completed: true, current: false },
        { id: 202, title: 'Higher Order Components', duration: '18:10', completed: false, current: true },
        { id: 203, title: 'Render Props', duration: '22:15', completed: false, current: false },
      ],
    },
    {
      id: 3,
      title: 'Hooks in Depth',
      lessons: [
        { id: 301, title: 'Custom Hooks', duration: '25:00', completed: false, current: false },
        { id: 302, title: 'useReducer for Complex State', duration: '20:45', completed: false, current: false },
      ],
    }
  ]
};

export default function CourseLearning() {
  const [activeTab, setActiveTab] = useState('overview');
  
  return (
    <div className="flex flex-col lg:flex-row gap-6 h-full animate-fade-in">
      {/* Main Content Area - Video & Tabs */}
      <div className="flex-1 flex flex-col gap-6">
        
        {/* Video Player Placeholder */}
        <div className="relative w-full aspect-video bg-[var(--lf-card)] border border-[var(--lf-border)] rounded-2xl overflow-hidden shadow-sm flex items-center justify-center group cursor-pointer hover:border-[var(--lf-primary-subtle)] transition-colors">
          <div className="absolute inset-0 bg-black/5 opacity-0 group-hover:opacity-100 transition-opacity"></div>
          <div className="w-16 h-16 rounded-full bg-[var(--lf-primary)] text-white flex items-center justify-center shadow-lg group-hover:scale-110 transition-transform duration-300">
            <Play className="w-8 h-8 ml-1" fill="currentColor" />
          </div>
          <div className="absolute bottom-4 left-4 right-4 text-white">
            <div className="flex justify-between items-end">
              <div>
                <span className="text-sm font-medium bg-black/60 px-2 py-1 rounded-md backdrop-blur-sm">15:20</span>
              </div>
            </div>
          </div>
        </div>

        {/* Content Tabs */}
        <div className="bg-[var(--lf-card)] border border-[var(--lf-border)] rounded-2xl p-2 sm:p-6 shadow-sm flex-1">
          <div className="flex space-x-6 border-b border-[var(--lf-border-subtle)] px-4 sm:px-0 mb-6 overflow-x-auto">
            {['overview', 'notes', 'resources'].map(tab => (
              <button
                key={tab}
                onClick={() => setActiveTab(tab)}
                className={`pb-4 text-sm font-medium transition-colors whitespace-nowrap capitalize ${
                  activeTab === tab 
                  ? 'text-[var(--lf-primary)] border-b-2 border-[var(--lf-primary)]' 
                  : 'text-[var(--lf-text-secondary)] hover:text-[var(--lf-text)]'
                }`}
              >
                {tab}
              </button>
            ))}
          </div>

          <div className="px-4 sm:px-0 pb-4">
            {activeTab === 'overview' && (
              <div className="space-y-4 animate-fade-in-up">
                <h2 className="text-xl font-semibold text-[var(--lf-text)]">Higher Order Components</h2>
                <p className="text-[var(--lf-text-secondary)] leading-relaxed">
                  In this lesson, we explore Higher-Order Components (HOCs). A higher-order component is an advanced technique in React for reusing component logic. HOCs are not part of the React API, per se. They are a pattern that emerges from React's compositional nature.
                </p>
                <div className="flex items-center gap-3 mt-6 pt-6 border-t border-[var(--lf-border-subtle)]">
                  <div className="w-10 h-10 rounded-full bg-[var(--lf-primary-subtle)] flex items-center justify-center text-[var(--lf-primary)] font-bold">
                    SD
                  </div>
                  <div>
                    <p className="text-sm font-medium text-[var(--lf-text)]">{mockCourse.instructor}</p>
                    <p className="text-xs text-[var(--lf-text-tertiary)]">Lead Instructor</p>
                  </div>
                </div>
              </div>
            )}
            
            {activeTab === 'notes' && (
              <div className="flex flex-col h-64 animate-fade-in-up">
                <textarea 
                  className="flex-1 w-full bg-[var(--lf-input-bg)] border border-[var(--lf-border)] rounded-xl p-4 text-sm text-[var(--lf-text)] resize-none focus:outline-none focus:ring-1 focus:ring-[var(--lf-primary)] focus:border-[var(--lf-primary)]"
                  placeholder="Take your notes here... They will be saved automatically at this timestamp."
                ></textarea>
                <div className="flex justify-end mt-4">
                  <button className="bg-[var(--lf-primary)] text-white px-4 py-2 rounded-lg text-sm font-medium hover:bg-[var(--lf-primary-hover)] transition-colors">
                    Save Note
                  </button>
                </div>
              </div>
            )}
            
            {activeTab === 'resources' && (
              <div className="space-y-3 animate-fade-in-up">
                {[
                  { name: 'HOC Examples Code', type: 'ZIP', size: '2.4 MB' },
                  { name: 'React Patterns Cheatsheet', type: 'PDF', size: '1.1 MB' },
                  { name: 'Component Composition Slides', type: 'PDF', size: '5.6 MB' },
                ].map((res, i) => (
                  <div key={i} className="flex items-center justify-between p-3 border border-[var(--lf-border-subtle)] rounded-xl hover:bg-[var(--lf-hover)] transition-colors group cursor-pointer">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-lg bg-[var(--lf-bg)] flex items-center justify-center text-[var(--lf-text-secondary)]">
                        <FileText size={20} />
                      </div>
                      <div>
                        <p className="text-sm font-medium text-[var(--lf-text)]">{res.name}</p>
                        <p className="text-xs text-[var(--lf-text-tertiary)]">{res.type} • {res.size}</p>
                      </div>
                    </div>
                    <button className="text-[var(--lf-text-tertiary)] group-hover:text-[var(--lf-primary)] p-2 transition-colors">
                      <Download size={18} />
                    </button>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Sidebar - Lesson List */}
      <div className="w-full lg:w-80 xl:w-96 flex flex-col gap-4">
        <div className="bg-[var(--lf-card)] border border-[var(--lf-border)] rounded-2xl p-5 shadow-sm">
          <h3 className="font-semibold text-[var(--lf-text)] mb-2">{mockCourse.title}</h3>
          <div className="flex items-center justify-between mb-2">
            <span className="text-xs text-[var(--lf-text-secondary)] font-medium">{mockCourse.progress}% Completed</span>
          </div>
          <div className="h-2 w-full bg-[var(--lf-border-subtle)] rounded-full overflow-hidden">
            <div className="h-full bg-[var(--lf-primary)] rounded-full transition-all duration-1000" style={{ width: `${mockCourse.progress}%` }}></div>
          </div>
        </div>

        <div className="bg-[var(--lf-card)] border border-[var(--lf-border)] rounded-2xl overflow-hidden shadow-sm flex-1 flex flex-col max-h-[800px]">
          <div className="p-4 border-b border-[var(--lf-border-subtle)] bg-[var(--lf-bg)]">
            <h3 className="font-medium text-[var(--lf-text)]">Course Content</h3>
          </div>
          
          <div className="overflow-y-auto flex-1 p-2 custom-scrollbar">
            {mockCourse.modules.map((module) => (
              <div key={module.id} className="mb-2">
                <button className="w-full flex items-center justify-between p-3 rounded-xl hover:bg-[var(--lf-hover)] text-left transition-colors">
                  <span className="text-sm font-medium text-[var(--lf-text)]">{module.title}</span>
                  <ChevronDown size={16} className="text-[var(--lf-text-tertiary)]" />
                </button>
                <div className="mt-1 space-y-1 pl-2">
                  {module.lessons.map(lesson => (
                    <button 
                      key={lesson.id} 
                      className={`w-full flex items-start gap-3 p-3 rounded-xl text-left transition-colors ${
                        lesson.current 
                        ? 'bg-[var(--lf-primary-subtle)] border border-[var(--lf-primary)]/20' 
                        : 'hover:bg-[var(--lf-hover)] border border-transparent'
                      }`}
                    >
                      <div className="mt-0.5 flex-shrink-0">
                        {lesson.completed ? (
                          <CheckCircle size={16} className="text-[var(--lf-success)]" />
                        ) : lesson.current ? (
                          <div className="w-4 h-4 rounded-full border-2 border-[var(--lf-primary)] flex items-center justify-center">
                            <div className="w-1.5 h-1.5 rounded-full bg-[var(--lf-primary)]"></div>
                          </div>
                        ) : (
                          <Circle size={16} className="text-[var(--lf-border)]" />
                        )}
                      </div>
                      <div className="flex-1 min-w-0">
                        <p className={`text-sm truncate ${lesson.current ? 'font-medium text-[var(--lf-primary)]' : 'text-[var(--lf-text-secondary)]'}`}>
                          {lesson.title}
                        </p>
                        <p className="text-xs text-[var(--lf-text-tertiary)] mt-1">{lesson.duration}</p>
                      </div>
                    </button>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
