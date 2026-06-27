import { useState } from 'react';
import { Calendar, Clock, FileText, CheckCircle, AlertCircle, UploadCloud, X } from 'lucide-react';

const mockAssignments = [
  { id: 1, title: 'Build a React Dashboard', course: 'Advanced React Patterns', status: 'upcoming', dueDate: 'Tomorrow, 11:59 PM', points: 100 },
  { id: 2, title: 'Implement Redux Store', course: 'State Management', status: 'overdue', dueDate: 'Yesterday, 11:59 PM', points: 50 },
  { id: 3, title: 'CSS Grid Layouts', course: 'Advanced CSS', status: 'completed', dueDate: 'Last Week', points: 80, score: 75 },
  { id: 4, title: 'React Hooks Refactoring', course: 'Advanced React Patterns', status: 'upcoming', dueDate: 'Next Week, 11:59 PM', points: 150 },
];

function AssignmentCard({ assignment, onUpload }) {
  const isOverdue = assignment.status === 'overdue';
  const isCompleted = assignment.status === 'completed';

  return (
    <div className="bg-[var(--lf-card)] border border-[var(--lf-border)] rounded-2xl p-5 hover:border-[var(--lf-primary-subtle)] transition-colors shadow-sm animate-fade-in-up">
      <div className="flex flex-col sm:flex-row justify-between items-start gap-4">
        <div>
          <div className="flex items-center gap-2 mb-2">
            <span className={`text-xs font-medium px-2.5 py-0.5 rounded-full ${
              isCompleted ? 'bg-[var(--lf-success)]/10 text-[var(--lf-success)]' :
              isOverdue ? 'bg-[var(--lf-danger)]/10 text-[var(--lf-danger)]' :
              'bg-[var(--lf-primary)]/10 text-[var(--lf-primary)]'
            }`}>
              {assignment.status.charAt(0).toUpperCase() + assignment.status.slice(1)}
            </span>
            <span className="text-xs text-[var(--lf-text-tertiary)]">{assignment.course}</span>
          </div>
          <h3 className="text-lg font-semibold text-[var(--lf-text)] mb-1">{assignment.title}</h3>
          
          <div className="flex items-center gap-4 mt-4">
            <div className="flex items-center text-sm text-[var(--lf-text-secondary)]">
              <Calendar size={16} className="mr-1.5 text-[var(--lf-text-tertiary)]" />
              {assignment.dueDate}
            </div>
            <div className="flex items-center text-sm text-[var(--lf-text-secondary)]">
              <FileText size={16} className="mr-1.5 text-[var(--lf-text-tertiary)]" />
              {assignment.points} Points
            </div>
          </div>
        </div>

        <div className="flex flex-col items-end gap-3 w-full sm:w-auto">
          {isCompleted ? (
            <div className="text-center sm:text-right">
              <span className="block text-2xl font-bold text-[var(--lf-text)]">{assignment.score}</span>
              <span className="text-xs text-[var(--lf-text-tertiary)]">Score / {assignment.points}</span>
            </div>
          ) : (
            <button 
              onClick={() => onUpload(assignment)}
              className="w-full sm:w-auto bg-[var(--lf-primary)] text-white px-5 py-2.5 rounded-xl text-sm font-medium hover:bg-[var(--lf-primary-hover)] transition-colors flex items-center justify-center"
            >
              <UploadCloud size={18} className="mr-2" />
              Submit
            </button>
          )}
        </div>
      </div>
    </div>
  );
}

export default function Assignments() {
  const [activeTab, setActiveTab] = useState('all');
  const [selectedAssignment, setSelectedAssignment] = useState(null);

  const tabs = ['all', 'upcoming', 'overdue', 'completed'];

  const filteredAssignments = mockAssignments.filter(a => activeTab === 'all' || a.status === activeTab);

  return (
    <div className="max-w-5xl mx-auto animate-fade-in pb-10">
      <div className="mb-8">
        <h1 className="text-2xl font-bold text-[var(--lf-text)] mb-2">Assignments</h1>
        <p className="text-[var(--lf-text-secondary)]">Track and submit your coursework.</p>
      </div>

      {/* Tabs */}
      <div className="flex space-x-2 border-b border-[var(--lf-border-subtle)] mb-6 overflow-x-auto custom-scrollbar">
        {tabs.map(tab => (
          <button
            key={tab}
            onClick={() => setActiveTab(tab)}
            className={`px-4 py-3 text-sm font-medium transition-colors whitespace-nowrap capitalize ${
              activeTab === tab 
              ? 'text-[var(--lf-primary)] border-b-2 border-[var(--lf-primary)]' 
              : 'text-[var(--lf-text-secondary)] hover:text-[var(--lf-text)]'
            }`}
          >
            {tab}
          </button>
        ))}
      </div>

      {/* Assignment List */}
      <div className="space-y-4">
        {filteredAssignments.length > 0 ? (
          filteredAssignments.map(assignment => (
            <AssignmentCard 
              key={assignment.id} 
              assignment={assignment} 
              onUpload={setSelectedAssignment} 
            />
          ))
        ) : (
          <div className="text-center py-16 bg-[var(--lf-card)] border border-[var(--lf-border-subtle)] rounded-2xl border-dashed">
            <CheckCircle className="mx-auto h-12 w-12 text-[var(--lf-success)]/40 mb-3" />
            <p className="text-[var(--lf-text)] font-medium">All caught up!</p>
            <p className="text-[var(--lf-text-secondary)] text-sm mt-1">No {activeTab} assignments to show.</p>
          </div>
        )}
      </div>

      {/* Upload Modal (UI Only) */}
      {selectedAssignment && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/40 backdrop-blur-sm animate-fade-in">
          <div className="bg-[var(--lf-card)] border border-[var(--lf-border)] rounded-2xl shadow-xl w-full max-w-lg overflow-hidden animate-fade-in-up">
            <div className="flex items-center justify-between p-5 border-b border-[var(--lf-border-subtle)]">
              <h3 className="text-lg font-semibold text-[var(--lf-text)]">Submit Assignment</h3>
              <button 
                onClick={() => setSelectedAssignment(null)}
                className="text-[var(--lf-text-tertiary)] hover:text-[var(--lf-text)] p-1 rounded-lg hover:bg-[var(--lf-hover)] transition-colors"
              >
                <X size={20} />
              </button>
            </div>
            
            <div className="p-5">
              <div className="mb-5">
                <p className="text-sm font-medium text-[var(--lf-text)]">{selectedAssignment.title}</p>
                <p className="text-xs text-[var(--lf-text-secondary)] mt-1">{selectedAssignment.course}</p>
              </div>

              <div className="border-2 border-dashed border-[var(--lf-border)] rounded-xl p-8 text-center bg-[var(--lf-bg)] hover:bg-[var(--lf-hover)] hover:border-[var(--lf-primary-subtle)] transition-all cursor-pointer group">
                <div className="w-12 h-12 rounded-full bg-[var(--lf-primary)]/10 text-[var(--lf-primary)] flex items-center justify-center mx-auto mb-3 group-hover:scale-110 transition-transform">
                  <UploadCloud size={24} />
                </div>
                <p className="text-sm font-medium text-[var(--lf-text)]">Click to upload or drag and drop</p>
                <p className="text-xs text-[var(--lf-text-tertiary)] mt-1">ZIP, PDF, or Source Files (Max 50MB)</p>
              </div>
              
              <div className="mt-4">
                <label className="block text-sm font-medium text-[var(--lf-text)] mb-2">Additional Comments (Optional)</label>
                <textarea 
                  className="w-full bg-[var(--lf-input-bg)] border border-[var(--lf-border)] rounded-xl p-3 text-sm text-[var(--lf-text)] resize-none focus:outline-none focus:ring-1 focus:ring-[var(--lf-primary)] focus:border-[var(--lf-primary)]"
                  rows="3"
                  placeholder="Leave a note for your instructor..."
                ></textarea>
              </div>
            </div>

            <div className="p-5 border-t border-[var(--lf-border-subtle)] bg-[var(--lf-bg)] flex justify-end gap-3">
              <button 
                onClick={() => setSelectedAssignment(null)}
                className="px-4 py-2 text-sm font-medium text-[var(--lf-text-secondary)] hover:text-[var(--lf-text)] hover:bg-[var(--lf-hover)] rounded-xl transition-colors"
              >
                Cancel
              </button>
              <button className="bg-[var(--lf-primary)] text-white px-5 py-2 rounded-xl text-sm font-medium hover:bg-[var(--lf-primary-hover)] transition-colors flex items-center">
                Submit File
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
