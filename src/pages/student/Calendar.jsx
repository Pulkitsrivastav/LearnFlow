import React, { useState } from 'react';
import { ChevronLeft, ChevronRight, Calendar as CalendarIcon, Clock, FileText, CheckCircle, Video } from 'lucide-react';
import { startOfMonth, endOfMonth, startOfWeek, endOfWeek, eachDayOfInterval, format, isSameDay, isSameMonth, isToday, addMonths, subMonths } from 'date-fns';

const MOCK_EVENTS = [
  { id: 1, date: new Date(2023, 9, 15), title: 'React Fundamentals Quiz', type: 'quiz', time: '10:00 AM' },
  { id: 2, date: new Date(2023, 9, 15), title: 'Weekly Q&A Session', type: 'meeting', time: '2:00 PM' },
  { id: 3, date: new Date(2023, 9, 18), title: 'Portfolio Project Due', type: 'assignment', time: '11:59 PM' },
  { id: 4, date: new Date(2023, 9, 25), title: 'Midterm Evaluation', type: 'quiz', time: '9:00 AM' },
];

export default function Calendar() {
  const [currentDate, setCurrentDate] = useState(new Date(2023, 9, 15)); // Mocked to Oct 2023 for demo
  const [selectedDate, setSelectedDate] = useState(new Date(2023, 9, 15));

  const monthStart = startOfMonth(currentDate);
  const monthEnd = endOfMonth(currentDate);
  const startDate = startOfWeek(monthStart);
  const endDate = endOfWeek(monthEnd);

  const days = eachDayOfInterval({ start: startDate, end: endDate });

  const nextMonth = () => setCurrentDate(addMonths(currentDate, 1));
  const prevMonth = () => setCurrentDate(subMonths(currentDate, 1));

  const getEventsForDay = (date) => MOCK_EVENTS.filter(event => isSameDay(event.date, date));
  const selectedDayEvents = getEventsForDay(selectedDate);

  const getEventIcon = (type) => {
    switch (type) {
      case 'quiz': return <FileText size={16} className="text-[var(--lf-warning)]" />;
      case 'assignment': return <CheckCircle size={16} className="text-[var(--lf-success)]" />;
      case 'meeting': return <Video size={16} className="text-[var(--lf-primary)]" />;
      default: return <Clock size={16} className="text-[var(--lf-text-secondary)]" />;
    }
  };

  return (
    <div className="p-8 max-w-7xl mx-auto h-[calc(100vh-80px)] flex flex-col animate-fade-in">
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="text-2xl font-semibold text-[var(--lf-text)] mb-2">Schedule</h1>
          <p className="text-[var(--lf-text-secondary)]">Manage your classes, assignments, and quizzes.</p>
        </div>
        <div className="flex items-center gap-4">
          <button 
            onClick={() => {
              setCurrentDate(new Date());
              setSelectedDate(new Date());
            }}
            className="px-4 py-2 rounded-xl bg-[var(--lf-card)] border border-[var(--lf-border)] text-[var(--lf-text)] hover:bg-[var(--lf-hover)] transition-colors font-medium text-sm"
          >
            Today
          </button>
          <div className="flex items-center gap-2 bg-[var(--lf-card)] border border-[var(--lf-border)] rounded-xl p-1">
            <button onClick={prevMonth} className="p-1.5 rounded-lg hover:bg-[var(--lf-hover)] text-[var(--lf-text-secondary)] hover:text-[var(--lf-text)] transition-colors">
              <ChevronLeft size={20} />
            </button>
            <span className="w-32 text-center font-medium text-[var(--lf-text)]">
              {format(currentDate, 'MMMM yyyy')}
            </span>
            <button onClick={nextMonth} className="p-1.5 rounded-lg hover:bg-[var(--lf-hover)] text-[var(--lf-text-secondary)] hover:text-[var(--lf-text)] transition-colors">
              <ChevronRight size={20} />
            </button>
          </div>
        </div>
      </div>

      <div className="flex gap-8 flex-1 min-h-0">
        <div className="flex-1 bg-[var(--lf-card)] border border-[var(--lf-border)] rounded-2xl flex flex-col overflow-hidden">
          <div className="grid grid-cols-7 border-b border-[var(--lf-border)]">
            {['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].map(day => (
              <div key={day} className="py-4 text-center text-sm font-medium text-[var(--lf-text-secondary)]">
                {day}
              </div>
            ))}
          </div>
          <div className="grid grid-cols-7 flex-1">
            {days.map((day, i) => {
              const dayEvents = getEventsForDay(day);
              const isSelected = isSameDay(day, selectedDate);
              const isCurrentMonth = isSameMonth(day, currentDate);
              const isCurrentToday = isToday(day);

              return (
                <div 
                  key={day.toString()}
                  onClick={() => setSelectedDate(day)}
                  className={`border-b border-r border-[var(--lf-border-subtle)] p-2 transition-colors cursor-pointer relative min-h-[100px]
                    ${!isCurrentMonth ? 'bg-[var(--lf-hover)]/30 text-[var(--lf-text-tertiary)]' : 'bg-[var(--lf-card)] text-[var(--lf-text)]'}
                    ${isSelected ? 'ring-2 ring-inset ring-[var(--lf-primary)] bg-[var(--lf-primary-subtle)]/20' : 'hover:bg-[var(--lf-hover)]'}
                    ${(i + 1) % 7 === 0 ? 'border-r-0' : ''}
                  `}
                >
                  <div className="flex justify-between items-start">
                    <span className={`w-7 h-7 flex items-center justify-center rounded-full text-sm font-medium
                      ${isCurrentToday ? 'bg-[var(--lf-primary)] text-white' : ''}
                    `}>
                      {format(day, 'd')}
                    </span>
                  </div>
                  
                  <div className="mt-2 space-y-1">
                    {dayEvents.slice(0, 3).map(event => (
                      <div key={event.id} className="text-xs truncate px-1.5 py-1 rounded bg-[var(--lf-hover)] text-[var(--lf-text-secondary)] font-medium flex items-center gap-1">
                        <span className={`w-1.5 h-1.5 rounded-full 
                          ${event.type === 'quiz' ? 'bg-[var(--lf-warning)]' : event.type === 'assignment' ? 'bg-[var(--lf-success)]' : 'bg-[var(--lf-primary)]'}
                        `}></span>
                        {event.title}
                      </div>
                    ))}
                    {dayEvents.length > 3 && (
                      <div className="text-xs text-[var(--lf-text-tertiary)] px-1.5 font-medium">
                        +{dayEvents.length - 3} more
                      </div>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        <div className="w-80 flex-shrink-0 bg-[var(--lf-card)] border border-[var(--lf-border)] rounded-2xl p-6 flex flex-col">
          <h2 className="text-lg font-semibold text-[var(--lf-text)] mb-1">
            {format(selectedDate, 'EEEE')}
          </h2>
          <p className="text-[var(--lf-text-secondary)] text-sm mb-6 pb-6 border-b border-[var(--lf-border-subtle)]">
            {format(selectedDate, 'MMMM d, yyyy')}
          </p>

          <div className="flex-1 overflow-y-auto pr-2 space-y-4">
            {selectedDayEvents.length > 0 ? (
              selectedDayEvents.map(event => (
                <div key={event.id} className="p-4 rounded-xl border border-[var(--lf-border-subtle)] bg-[var(--lf-bg)] hover:border-[var(--lf-border)] transition-colors">
                  <div className="flex items-start gap-3">
                    <div className="mt-0.5 bg-[var(--lf-card)] p-2 rounded-lg border border-[var(--lf-border)] shadow-sm">
                      {getEventIcon(event.type)}
                    </div>
                    <div>
                      <h4 className="text-[var(--lf-text)] font-medium text-sm mb-1">{event.title}</h4>
                      <div className="flex items-center gap-2 text-xs text-[var(--lf-text-secondary)]">
                        <Clock size={12} />
                        <span>{event.time}</span>
                      </div>
                    </div>
                  </div>
                </div>
              ))
            ) : (
              <div className="flex flex-col items-center justify-center h-40 text-center">
                <CalendarIcon size={32} className="text-[var(--lf-text-tertiary)] mb-3" />
                <p className="text-[var(--lf-text-secondary)] text-sm">No events scheduled for this day.</p>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
