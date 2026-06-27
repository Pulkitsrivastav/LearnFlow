import React from 'react';
import { MapPin, Link as LinkIcon, Calendar, Edit3, Award, Zap, Target, BookOpen, Github, Twitter, Linkedin } from 'lucide-react';

export default function Profile() {
  return (
    <div className="p-8 max-w-4xl mx-auto animate-fade-in pb-20">
      {/* Cover & Avatar Header */}
      <div className="bg-[var(--lf-card)] border border-[var(--lf-border)] rounded-3xl overflow-hidden mb-8 shadow-sm">
        <div className="h-48 bg-gradient-to-r from-blue-600 to-indigo-600 relative">
          <button className="absolute top-4 right-4 bg-black/20 hover:bg-black/40 text-white backdrop-blur-sm p-2 rounded-xl transition-colors text-sm font-medium flex items-center gap-2">
            <Edit3 size={16} /> Edit Cover
          </button>
        </div>
        <div className="px-8 pb-8 relative">
          <div className="flex justify-between items-end -mt-16 mb-4">
            <div className="relative">
              <img src="https://i.pravatar.cc/150?u=alex" alt="Alex Rodriguez" className="w-32 h-32 rounded-2xl border-4 border-[var(--lf-card)] shadow-md object-cover bg-[var(--lf-bg)]" />
              <div className="absolute bottom-2 right-2 w-4 h-4 bg-[var(--lf-success)] rounded-full border-2 border-[var(--lf-card)] shadow-sm"></div>
            </div>
            <button className="px-5 py-2.5 bg-[var(--lf-primary)] text-white rounded-xl font-medium text-sm shadow-sm hover:opacity-90 transition-opacity flex items-center gap-2">
              <Edit3 size={16} /> Edit Profile
            </button>
          </div>
          
          <div>
            <h1 className="text-2xl font-bold text-[var(--lf-text)]">Alex Rodriguez</h1>
            <p className="text-[var(--lf-text-secondary)] font-medium mb-4">Frontend Developer & UI/UX Enthusiast</p>
            
            <p className="text-[var(--lf-text)] text-sm max-w-2xl leading-relaxed mb-6">
              Passionate engineering student focused on building beautiful, interactive web experiences. 
              Always learning new technologies and exploring modern design patterns. Currently deep-diving into React Server Components and Framer Motion.
            </p>
            
            <div className="flex flex-wrap gap-4 text-sm text-[var(--lf-text-secondary)]">
              <div className="flex items-center gap-1.5"><MapPin size={16} /> San Francisco, CA</div>
              <div className="flex items-center gap-1.5"><LinkIcon size={16} /> <a href="#" className="text-[var(--lf-primary)] hover:underline">alexrod.dev</a></div>
              <div className="flex items-center gap-1.5"><Calendar size={16} /> Joined September 2022</div>
            </div>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        <div className="md:col-span-2 space-y-8">
          {/* Stats */}
          <div className="grid grid-cols-3 gap-4">
            <div className="bg-[var(--lf-card)] border border-[var(--lf-border)] p-5 rounded-2xl flex flex-col items-center justify-center text-center">
              <div className="p-2 bg-[var(--lf-primary-subtle)] text-[var(--lf-primary)] rounded-lg mb-2"><BookOpen size={20} /></div>
              <div className="text-2xl font-bold text-[var(--lf-text)]">14</div>
              <div className="text-xs text-[var(--lf-text-secondary)] font-medium uppercase tracking-wider">Courses</div>
            </div>
            <div className="bg-[var(--lf-card)] border border-[var(--lf-border)] p-5 rounded-2xl flex flex-col items-center justify-center text-center">
              <div className="p-2 bg-yellow-100 text-yellow-700 rounded-lg mb-2"><Zap size={20} /></div>
              <div className="text-2xl font-bold text-[var(--lf-text)]">42</div>
              <div className="text-xs text-[var(--lf-text-secondary)] font-medium uppercase tracking-wider">Day Streak</div>
            </div>
            <div className="bg-[var(--lf-card)] border border-[var(--lf-border)] p-5 rounded-2xl flex flex-col items-center justify-center text-center">
              <div className="p-2 bg-green-100 text-green-700 rounded-lg mb-2"><Target size={20} /></div>
              <div className="text-2xl font-bold text-[var(--lf-text)]">A-</div>
              <div className="text-xs text-[var(--lf-text-secondary)] font-medium uppercase tracking-wider">Avg Grade</div>
            </div>
          </div>

          {/* Achievements */}
          <div className="bg-[var(--lf-card)] border border-[var(--lf-border)] rounded-2xl p-6">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-lg font-semibold text-[var(--lf-text)] flex items-center gap-2">
                <Award size={20} className="text-[var(--lf-primary)]" />
                Recent Achievements
              </h2>
              <button className="text-sm font-medium text-[var(--lf-primary)] hover:underline">View All</button>
            </div>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
              {[
                { title: 'Fast Learner', desc: 'Completed 5 modules in a day', icon: Zap, color: 'text-yellow-500', bg: 'bg-yellow-500/10' },
                { title: 'Perfect Score', desc: '100% on React Midterm', icon: Target, color: 'text-green-500', bg: 'bg-green-500/10' },
                { title: 'Top 10%', desc: 'Leaderboard ranking', icon: Award, color: 'text-purple-500', bg: 'bg-purple-500/10' },
                { title: 'Early Bird', desc: 'Submitted 3 days early', icon: Calendar, color: 'text-blue-500', bg: 'bg-blue-500/10' },
              ].map((badge, i) => (
                <div key={i} className="flex flex-col items-center text-center p-4 border border-[var(--lf-border-subtle)] rounded-xl hover:bg-[var(--lf-hover)] transition-colors">
                  <div className={`w-12 h-12 rounded-full flex items-center justify-center ${badge.bg} ${badge.color} mb-3`}>
                    <badge.icon size={24} />
                  </div>
                  <div className="font-semibold text-sm text-[var(--lf-text)] mb-1">{badge.title}</div>
                  <div className="text-[10px] text-[var(--lf-text-tertiary)]">{badge.desc}</div>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="space-y-8">
          {/* Skills */}
          <div className="bg-[var(--lf-card)] border border-[var(--lf-border)] rounded-2xl p-6">
            <h2 className="text-lg font-semibold text-[var(--lf-text)] mb-4">Skills</h2>
            <div className="flex flex-wrap gap-2">
              {['React', 'TypeScript', 'Tailwind CSS', 'Node.js', 'Figma', 'Next.js', 'GraphQL', 'Git'].map(skill => (
                <span key={skill} className="px-3 py-1.5 rounded-lg bg-[var(--lf-bg)] border border-[var(--lf-border-subtle)] text-sm font-medium text-[var(--lf-text-secondary)]">
                  {skill}
                </span>
              ))}
            </div>
          </div>

          {/* Social Links */}
          <div className="bg-[var(--lf-card)] border border-[var(--lf-border)] rounded-2xl p-6">
            <h2 className="text-lg font-semibold text-[var(--lf-text)] mb-4">Connect</h2>
            <div className="space-y-3">
              <a href="#" className="flex items-center gap-3 p-2 rounded-xl hover:bg-[var(--lf-hover)] transition-colors text-[var(--lf-text-secondary)] hover:text-[var(--lf-text)]">
                <Github size={20} /> <span className="font-medium text-sm">github.com/alexrod</span>
              </a>
              <a href="#" className="flex items-center gap-3 p-2 rounded-xl hover:bg-[var(--lf-hover)] transition-colors text-[var(--lf-text-secondary)] hover:text-[var(--lf-text)]">
                <Twitter size={20} /> <span className="font-medium text-sm">@alexrod_dev</span>
              </a>
              <a href="#" className="flex items-center gap-3 p-2 rounded-xl hover:bg-[var(--lf-hover)] transition-colors text-[var(--lf-text-secondary)] hover:text-[var(--lf-text)]">
                <Linkedin size={20} /> <span className="font-medium text-sm">in/alexrodriguez</span>
              </a>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
