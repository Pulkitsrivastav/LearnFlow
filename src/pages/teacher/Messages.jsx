import React from 'react';
import { Search, Edit, Send, Paperclip, MoreVertical, CheckCircle2 } from 'lucide-react';

const contacts = [
  { id: 1, name: 'Alice Freeman', course: 'Advanced React', lastMessage: 'Thank you for the clarification!', time: '10:42 AM', unread: 0, avatar: 'https://i.pravatar.cc/150?u=1' },
  { id: 2, name: 'Bob Smith', course: 'UI/UX Design', lastMessage: 'When is the next assignment due?', time: 'Yesterday', unread: 2, avatar: 'https://i.pravatar.cc/150?u=2' },
  { id: 3, name: 'Course Announcement', course: 'All Students', lastMessage: 'Mid-term grades are now published.', time: 'Mon', unread: 0, avatar: null, isGroup: true },
];

export default function Messages() {
  return (
    <div className="h-[calc(100vh-4rem)] p-4 sm:p-6 lg:p-8 animate-fade-in flex flex-col max-w-7xl mx-auto">
      <div className="flex justify-between items-center mb-6">
        <div>
          <h1 className="text-2xl font-semibold text-[var(--lf-text)]">Messages</h1>
          <p className="text-[var(--lf-text-secondary)] mt-1">Communicate with your students and cohorts.</p>
        </div>
      </div>

      <div className="flex-1 bg-[var(--lf-card)] border border-[var(--lf-border)] rounded-2xl overflow-hidden flex min-h-0 shadow-[var(--lf-shadow)]">
        {/* Sidebar */}
        <div className="w-80 border-r border-[var(--lf-border)] flex flex-col bg-[var(--lf-card)]">
          <div className="p-4 border-b border-[var(--lf-border)] flex items-center justify-between">
            <div className="relative flex-1 mr-2">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-[var(--lf-text-tertiary)]" size={16} />
              <input 
                type="text" 
                placeholder="Search..." 
                className="w-full bg-[var(--lf-input-bg)] border border-[var(--lf-border-subtle)] rounded-lg pl-9 pr-3 py-1.5 text-sm focus:outline-none focus:border-[var(--lf-primary)] text-[var(--lf-text)] transition-colors"
              />
            </div>
            <button className="p-2 bg-[var(--lf-primary)] text-white rounded-lg hover:bg-[var(--lf-primary-hover)] transition-colors cursor-pointer shadow-sm">
              <Edit size={16} />
            </button>
          </div>
          
          <div className="flex-1 overflow-y-auto overflow-x-hidden">
            {contacts.map((contact) => (
              <div key={contact.id} className="p-4 border-b border-[var(--lf-border-subtle)] hover:bg-[var(--lf-hover)] cursor-pointer transition-colors flex gap-3 group">
                <div className="relative shrink-0">
                  {contact.avatar ? (
                    <img src={contact.avatar} alt={contact.name} className="w-10 h-10 rounded-full object-cover bg-[var(--lf-hover)]" />
                  ) : (
                    <div className="w-10 h-10 rounded-full bg-[var(--lf-primary-subtle)] text-[var(--lf-primary)] flex items-center justify-center font-semibold text-lg">
                      {contact.name.charAt(0)}
                    </div>
                  )}
                  {contact.unread > 0 && (
                    <span className="absolute -top-1 -right-1 w-4 h-4 bg-[var(--lf-primary)] text-white text-[10px] font-bold flex items-center justify-center rounded-full border-2 border-[var(--lf-card)]">
                      {contact.unread}
                    </span>
                  )}
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex justify-between items-baseline mb-0.5">
                    <h4 className="font-medium text-[var(--lf-text)] text-sm truncate group-hover:text-[var(--lf-primary)] transition-colors">{contact.name}</h4>
                    <span className="text-xs text-[var(--lf-text-tertiary)] shrink-0">{contact.time}</span>
                  </div>
                  <p className="text-xs text-[var(--lf-text-secondary)] truncate">{contact.course}</p>
                  <p className={`text-sm truncate mt-0.5 ${contact.unread > 0 ? 'font-medium text-[var(--lf-text)]' : 'text-[var(--lf-text-secondary)]'}`}>
                    {contact.lastMessage}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Main Chat Area */}
        <div className="flex-1 flex flex-col bg-[var(--lf-bg)] relative">
          {/* Header */}
          <div className="h-16 px-6 border-b border-[var(--lf-border)] flex items-center justify-between bg-[var(--lf-card)] shrink-0">
            <div className="flex items-center gap-3">
              <img src="https://i.pravatar.cc/150?u=1" alt="Alice" className="w-9 h-9 rounded-full" />
              <div>
                <h3 className="font-medium text-[var(--lf-text)] leading-none">Alice Freeman</h3>
                <span className="text-xs text-[var(--lf-success)]">Online</span>
              </div>
            </div>
            <button className="p-2 text-[var(--lf-text-secondary)] hover:text-[var(--lf-text)] hover:bg-[var(--lf-hover)] rounded-lg transition-colors cursor-pointer">
              <MoreVertical size={20} />
            </button>
          </div>
          
          {/* Messages */}
          <div className="flex-1 overflow-y-auto p-6 space-y-6">
            <div className="flex justify-center">
              <span className="text-xs font-medium text-[var(--lf-text-tertiary)] bg-[var(--lf-hover)] px-3 py-1 rounded-full border border-[var(--lf-border-subtle)]">Today</span>
            </div>
            
            <div className="flex gap-3 max-w-[80%]">
              <img src="https://i.pravatar.cc/150?u=1" alt="Alice" className="w-8 h-8 rounded-full self-end" />
              <div>
                <div className="bg-[var(--lf-card)] border border-[var(--lf-border)] p-3 rounded-2xl rounded-bl-none text-sm text-[var(--lf-text)] shadow-sm">
                  Hi Professor, I was wondering if you could clarify the requirement for the second part of the React assignment?
                </div>
                <span className="text-[10px] text-[var(--lf-text-tertiary)] mt-1 ml-1 block">10:30 AM</span>
              </div>
            </div>
            
            <div className="flex gap-3 max-w-[80%] ml-auto justify-end">
              <div>
                <div className="bg-[var(--lf-primary)] text-white p-3 rounded-2xl rounded-br-none text-sm shadow-sm">
                  Hello Alice, sure. For part 2, you just need to implement the custom hook we discussed in lecture 4 and use it to fetch the mock data.
                </div>
                <div className="flex items-center justify-end gap-1 mt-1 mr-1">
                  <span className="text-[10px] text-[var(--lf-text-tertiary)]">10:40 AM</span>
                  <CheckCircle2 size={12} className="text-[var(--lf-primary)]" />
                </div>
              </div>
            </div>
            
            <div className="flex gap-3 max-w-[80%]">
              <img src="https://i.pravatar.cc/150?u=1" alt="Alice" className="w-8 h-8 rounded-full self-end" />
              <div>
                <div className="bg-[var(--lf-card)] border border-[var(--lf-border)] p-3 rounded-2xl rounded-bl-none text-sm text-[var(--lf-text)] shadow-sm">
                  Ah, understood! Thank you for the clarification!
                </div>
                <span className="text-[10px] text-[var(--lf-text-tertiary)] mt-1 ml-1 block">10:42 AM</span>
              </div>
            </div>
          </div>
          
          {/* Input */}
          <div className="p-4 bg-[var(--lf-card)] border-t border-[var(--lf-border)] shrink-0">
            <div className="flex items-center gap-2">
              <button className="p-2 text-[var(--lf-text-secondary)] hover:text-[var(--lf-text)] hover:bg-[var(--lf-hover)] rounded-xl transition-colors cursor-pointer">
                <Paperclip size={20} />
              </button>
              <input 
                type="text" 
                placeholder="Type your message..." 
                className="flex-1 bg-[var(--lf-input-bg)] border border-[var(--lf-border)] rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:border-[var(--lf-primary)] text-[var(--lf-text)] transition-colors"
              />
              <button className="p-2.5 bg-[var(--lf-primary)] hover:bg-[var(--lf-primary-hover)] text-white rounded-xl transition-colors flex items-center justify-center cursor-pointer shadow-sm">
                <Send size={18} className="ml-0.5" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
