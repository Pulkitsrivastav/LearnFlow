import React from 'react';
import { Award, Download, ExternalLink, Calendar, Search } from 'lucide-react';

const CertificateCard = ({ title, course, date, grade }) => (
  <div className="bg-[var(--lf-card)] border border-[var(--lf-border)] rounded-2xl p-6 transition-colors hover:border-[var(--lf-primary)] flex flex-col gap-5 animate-fade-in-up">
    <div className="flex items-start justify-between">
      <div className="bg-[var(--lf-primary-subtle)] p-3 rounded-xl text-[var(--lf-primary)]">
        <Award size={24} />
      </div>
      <div className="flex gap-2">
        <button className="p-2 rounded-lg text-[var(--lf-text-secondary)] hover:bg-[var(--lf-hover)] hover:text-[var(--lf-text)] transition-colors">
          <Download size={18} />
        </button>
        <button className="p-2 rounded-lg text-[var(--lf-text-secondary)] hover:bg-[var(--lf-hover)] hover:text-[var(--lf-text)] transition-colors">
          <ExternalLink size={18} />
        </button>
      </div>
    </div>
    
    <div>
      <h3 className="text-[var(--lf-text)] font-semibold text-lg mb-1">{title}</h3>
      <p className="text-[var(--lf-text-secondary)] text-sm">{course}</p>
    </div>
    
    <div className="flex items-center gap-4 mt-auto pt-4 border-t border-[var(--lf-border-subtle)]">
      <div className="flex items-center gap-1.5 text-xs text-[var(--lf-text-secondary)]">
        <Calendar size={14} />
        <span>{date}</span>
      </div>
      <div className="flex items-center gap-1.5 text-xs text-[var(--lf-text-secondary)]">
        <span className="w-1.5 h-1.5 rounded-full bg-[var(--lf-success)]"></span>
        <span>Grade: {grade}</span>
      </div>
    </div>
  </div>
);

export default function Certificates() {
  const certificates = [
    { id: 1, title: 'Advanced React Patterns', course: 'Frontend Mastery Path', date: 'Oct 12, 2023', grade: '98%' },
    { id: 2, title: 'UI/UX Design Fundamentals', course: 'Product Design Track', date: 'Aug 05, 2023', grade: '95%' },
    { id: 3, title: 'Fullstack Next.js', course: 'Web Development Bootcamp', date: 'Jun 22, 2023', grade: '100%' },
    { id: 4, title: 'TypeScript Deep Dive', course: 'Frontend Mastery Path', date: 'May 10, 2023', grade: '92%' },
  ];

  return (
    <div className="p-8 max-w-7xl mx-auto animate-fade-in">
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="text-2xl font-semibold text-[var(--lf-text)] mb-2">My Certificates</h1>
          <p className="text-[var(--lf-text-secondary)]">Manage and download your course completion certificates.</p>
        </div>
        <div className="relative">
          <Search size={18} className="absolute left-3 top-1/2 -translate-y-1/2 text-[var(--lf-text-tertiary)]" />
          <input 
            type="text" 
            placeholder="Search certificates..." 
            className="pl-10 pr-4 py-2 rounded-xl bg-[var(--lf-input-bg)] border border-[var(--lf-border)] text-[var(--lf-text)] focus:outline-none focus:border-[var(--lf-primary)] transition-colors w-64"
          />
        </div>
      </div>

      {certificates.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {certificates.map((cert) => (
            <CertificateCard key={cert.id} {...cert} />
          ))}
        </div>
      ) : (
        <div className="bg-[var(--lf-card)] border border-[var(--lf-border)] rounded-2xl p-12 flex flex-col items-center justify-center text-center">
          <div className="bg-[var(--lf-hover)] p-4 rounded-full text-[var(--lf-text-tertiary)] mb-4">
            <Award size={48} />
          </div>
          <h2 className="text-[var(--lf-text)] font-semibold text-lg mb-2">No certificates yet</h2>
          <p className="text-[var(--lf-text-secondary)] max-w-md">
            Complete courses and pass the final assessments to earn certificates. Your achievements will appear here.
          </p>
        </div>
      )}
    </div>
  );
}
