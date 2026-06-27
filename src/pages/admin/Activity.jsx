import React from 'react';
import { Activity as ActivityIcon, User, BookOpen, Settings, Shield, Clock } from 'lucide-react';

const mockActivities = [
  { id: 1, user: 'Diana Ross', action: 'changed system settings', entity: 'Security Policies', time: '10 mins ago', type: 'system', icon: Settings },
  { id: 2, user: 'Bob Dylan', action: 'published a new course', entity: 'Advanced React Patterns', time: '1 hour ago', type: 'course', icon: BookOpen },
  { id: 3, user: 'Alice Cooper', action: 'updated their profile', entity: 'Profile Details', time: '3 hours ago', type: 'user', icon: User },
  { id: 4, user: 'System', action: 'completed automated backup', entity: 'Database Snapshot', time: '5 hours ago', type: 'system', icon: Shield },
  { id: 5, user: 'Diana Ross', action: 'assigned Admin role to', entity: 'Charlie Watts', time: '1 day ago', type: 'user', icon: Shield },
  { id: 6, user: 'Alice Cooper', action: 'enrolled in course', entity: 'Data Science with Python', time: '1 day ago', type: 'course', icon: BookOpen },
  { id: 7, user: 'System', action: 'sent weekly newsletter to', entity: '12,450 subscribers', time: '2 days ago', type: 'system', icon: ActivityIcon },
];

export default function Activity() {
  return (
    <div className="space-y-6 animate-fade-in max-w-4xl">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h1 className="text-2xl font-semibold text-[var(--lf-text)]">Activity Log</h1>
          <p className="text-[var(--lf-text-secondary)] mt-1">Audit trail of system and user events</p>
        </div>
      </div>

      <div className="bg-[var(--lf-card)] border border-[var(--lf-border)] rounded-2xl overflow-hidden">
        <div className="p-4 border-b border-[var(--lf-border)] bg-[var(--lf-bg)]/50 flex gap-2 overflow-x-auto hide-scrollbar">
          {['All Activity', 'System', 'Users', 'Courses', 'Security'].map((filter, i) => (
            <button key={i} className={`whitespace-nowrap px-4 py-2 rounded-xl text-sm font-medium transition-all ${
              i === 0 
                ? 'bg-[var(--lf-card)] text-[var(--lf-text)] shadow-sm border border-[var(--lf-border)]' 
                : 'text-[var(--lf-text-secondary)] hover:bg-[var(--lf-hover)] border border-transparent'
            }`}>
              {filter}
            </button>
          ))}
        </div>

        <div className="p-6">
          <div className="relative border-l-2 border-[var(--lf-border-subtle)] ml-4 sm:ml-6 space-y-8 pb-4">
            {mockActivities.map((activity, index) => {
              const Icon = activity.icon;
              return (
                <div key={activity.id} className="relative pl-6 sm:pl-8 group">
                  <div className={`absolute -left-[17px] top-1 w-8 h-8 rounded-full flex items-center justify-center border-[3px] border-[var(--lf-card)] bg-[var(--lf-bg)] group-hover:scale-110 transition-transform ${
                    activity.type === 'system' ? 'text-[var(--lf-primary)]' :
                    activity.type === 'course' ? 'text-[var(--lf-success)]' :
                    'text-[var(--lf-warning)]'
                  }`}>
                    <Icon className="w-3.5 h-3.5" />
                  </div>
                  
                  <div className="bg-[var(--lf-bg)] border border-[var(--lf-border)] rounded-xl p-4 hover:border-[var(--lf-primary-subtle)] transition-colors">
                    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-1">
                      <p className="text-[var(--lf-text)] text-sm">
                        <span className="font-semibold">{activity.user}</span>{' '}
                        <span className="text-[var(--lf-text-secondary)]">{activity.action}</span>{' '}
                        <span className="font-medium">{activity.entity}</span>
                      </p>
                      <div className="flex items-center gap-1.5 text-[var(--lf-text-tertiary)] text-xs whitespace-nowrap">
                        <Clock className="w-3.5 h-3.5" />
                        <span>{activity.time}</span>
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
        
        <div className="p-4 border-t border-[var(--lf-border)] bg-[var(--lf-bg)]/50 text-center">
          <button className="text-sm font-medium text-[var(--lf-primary)] hover:text-[var(--lf-primary-hover)] transition-colors">
            Load More Activity
          </button>
        </div>
      </div>
    </div>
  );
}
