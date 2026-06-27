import React from 'react';
import { FileText, Download, Calendar, Filter, FileSpreadsheet, ChevronRight } from 'lucide-react';

const mockReports = [
  { id: 1, name: 'Monthly Financial Summary', type: 'Financial', date: '2026-06-01', size: '2.4 MB' },
  { id: 2, name: 'Q2 User Engagement Metrics', type: 'Engagement', date: '2026-06-15', size: '1.1 MB' },
  { id: 3, name: 'Course Completion Rates H1', type: 'Academic', date: '2026-06-20', size: '3.8 MB' },
  { id: 4, name: 'Instructor Payouts June', type: 'Financial', date: '2026-06-25', size: '945 KB' },
];

export default function Reports() {
  return (
    <div className="space-y-6 animate-fade-in">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h1 className="text-2xl font-semibold text-[var(--lf-text)]">Reports</h1>
          <p className="text-[var(--lf-text-secondary)] mt-1">Generate and download system reports</p>
        </div>
        <button className="flex items-center gap-2 bg-[var(--lf-primary)] hover:bg-[var(--lf-primary-hover)] text-white px-4 py-2 rounded-xl font-medium transition-colors">
          <FileSpreadsheet className="w-4 h-4" />
          <span>Generate New Report</span>
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {['Financial & Sales', 'User Engagement', 'Academic Performance'].map((type, i) => (
          <div key={i} className="bg-[var(--lf-card)] border border-[var(--lf-border)] rounded-2xl p-6 hover:border-[var(--lf-primary-subtle)] transition-colors cursor-pointer group flex flex-col justify-between h-40">
            <div className="flex justify-between items-start">
              <div className="p-3 bg-[var(--lf-bg)] rounded-xl text-[var(--lf-primary)] w-fit">
                <FileText className="w-5 h-5" />
              </div>
              <ChevronRight className="w-5 h-5 text-[var(--lf-text-tertiary)] group-hover:text-[var(--lf-primary)] transition-colors" />
            </div>
            <div>
              <h3 className="text-lg font-semibold text-[var(--lf-text)]">{type}</h3>
              <p className="text-sm text-[var(--lf-text-secondary)] mt-1">Generate custom {type.toLowerCase()} reports</p>
            </div>
          </div>
        ))}
      </div>

      <div className="bg-[var(--lf-card)] border border-[var(--lf-border)] rounded-2xl overflow-hidden mt-8">
        <div className="p-6 border-b border-[var(--lf-border)] flex justify-between items-center bg-[var(--lf-bg)]/50">
          <h3 className="text-lg font-semibold text-[var(--lf-text)]">Recent Reports</h3>
          <div className="flex gap-2">
            <button className="p-2 border border-[var(--lf-border)] rounded-lg hover:bg-[var(--lf-hover)] text-[var(--lf-text-secondary)] transition-colors">
              <Calendar className="w-4 h-4" />
            </button>
            <button className="p-2 border border-[var(--lf-border)] rounded-lg hover:bg-[var(--lf-hover)] text-[var(--lf-text-secondary)] transition-colors">
              <Filter className="w-4 h-4" />
            </button>
          </div>
        </div>
        
        <div className="divide-y divide-[var(--lf-border)]">
          {mockReports.map(report => (
            <div key={report.id} className="p-4 sm:p-6 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 hover:bg-[var(--lf-hover)] transition-colors">
              <div className="flex items-center gap-4">
                <div className="p-3 bg-[var(--lf-bg)] border border-[var(--lf-border-subtle)] rounded-xl text-[var(--lf-text-secondary)] hidden sm:block">
                  <FileText className="w-6 h-6" />
                </div>
                <div>
                  <h4 className="text-[var(--lf-text)] font-medium">{report.name}</h4>
                  <div className="flex items-center gap-3 mt-1 text-sm text-[var(--lf-text-tertiary)]">
                    <span className="bg-[var(--lf-bg)] px-2 py-0.5 rounded border border-[var(--lf-border)]">{report.type}</span>
                    <span>{new Date(report.date).toLocaleDateString()}</span>
                    <span>{report.size}</span>
                  </div>
                </div>
              </div>
              <button className="flex items-center gap-2 px-4 py-2 border border-[var(--lf-border)] rounded-xl hover:bg-[var(--lf-bg)] text-[var(--lf-text-secondary)] hover:text-[var(--lf-text)] transition-colors w-full sm:w-auto justify-center">
                <Download className="w-4 h-4" />
                <span className="text-sm font-medium">Download</span>
              </button>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
