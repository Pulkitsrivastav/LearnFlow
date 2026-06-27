import React, { useState } from 'react';
import { Search, Edit, Phone, Video, Info, Send, Paperclip, Smile } from 'lucide-react';

const MOCK_CHATS = [
  { id: 1, name: 'Dr. Emily Chen', role: 'Instructor', avatar: 'https://i.pravatar.cc/150?u=emily', lastMessage: 'The assignment grades have been updated.', time: '10:42 AM', unread: 2, online: true },
  { id: 2, name: 'Design Study Group', role: 'Group • 4 members', avatar: 'https://i.pravatar.cc/150?u=group', lastMessage: 'Alex: Does anyone have notes from yesterday?', time: 'Yesterday', unread: 0, online: false },
  { id: 3, name: 'Michael Johnson', role: 'Student', avatar: 'https://i.pravatar.cc/150?u=michaelj', lastMessage: 'Thanks for the help with the React project!', time: 'Tuesday', unread: 0, online: true },
  { id: 4, name: 'Prof. Davis', role: 'Instructor', avatar: 'https://i.pravatar.cc/150?u=davis', lastMessage: 'Please review the syllabus for next week.', time: 'Oct 12', unread: 0, online: false },
];

const MOCK_MESSAGES = [
  { id: 1, senderId: 1, text: 'Hello! I noticed you had some questions about the final project.', time: '10:30 AM' },
  { id: 2, senderId: 'me', text: 'Yes, Dr. Chen. I was wondering if we can use Next.js instead of plain React?', time: '10:35 AM' },
  { id: 3, senderId: 1, text: 'That is perfectly fine. Actually, I encourage it!', time: '10:40 AM' },
  { id: 4, senderId: 1, text: 'The assignment grades have been updated.', time: '10:42 AM' },
];

export default function Messages() {
  const [activeChat, setActiveChat] = useState(MOCK_CHATS[0]);
  const [message, setMessage] = useState('');

  return (
    <div className="h-[calc(100vh-80px)] flex bg-[var(--lf-bg)]">
      {/* Sidebar */}
      <div className="w-80 border-r border-[var(--lf-border)] flex flex-col bg-[var(--lf-card)] z-10">
        <div className="p-4 border-b border-[var(--lf-border)]">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-xl font-semibold text-[var(--lf-text)]">Messages</h2>
            <button className="p-2 rounded-lg bg-[var(--lf-hover)] text-[var(--lf-text)] hover:bg-[var(--lf-border-subtle)] transition-colors">
              <Edit size={18} />
            </button>
          </div>
          <div className="relative">
            <Search size={18} className="absolute left-3 top-1/2 -translate-y-1/2 text-[var(--lf-text-tertiary)]" />
            <input 
              type="text" 
              placeholder="Search messages..." 
              className="w-full pl-10 pr-4 py-2 rounded-xl bg-[var(--lf-input-bg)] border border-[var(--lf-border)] text-[var(--lf-text)] focus:outline-none focus:border-[var(--lf-primary)] transition-colors text-sm"
            />
          </div>
        </div>

        <div className="flex-1 overflow-y-auto">
          {MOCK_CHATS.map((chat) => (
            <div 
              key={chat.id}
              onClick={() => setActiveChat(chat)}
              className={`flex items-center gap-3 p-4 cursor-pointer transition-colors border-b border-[var(--lf-border-subtle)]
                ${activeChat.id === chat.id ? 'bg-[var(--lf-primary-subtle)]/20 relative' : 'hover:bg-[var(--lf-hover)]'}
              `}
            >
              {activeChat.id === chat.id && (
                <div className="absolute left-0 top-0 bottom-0 w-1 bg-[var(--lf-primary)] rounded-r-md"></div>
              )}
              <div className="relative">
                <img src={chat.avatar} alt={chat.name} className="w-12 h-12 rounded-full border border-[var(--lf-border)]" />
                {chat.online && (
                  <div className="absolute bottom-0 right-0 w-3 h-3 bg-[var(--lf-success)] rounded-full border-2 border-[var(--lf-card)]"></div>
                )}
              </div>
              <div className="flex-1 min-w-0">
                <div className="flex items-center justify-between mb-1">
                  <h3 className={`text-sm truncate ${activeChat.id === chat.id ? 'font-semibold text-[var(--lf-text)]' : 'font-medium text-[var(--lf-text)]'}`}>
                    {chat.name}
                  </h3>
                  <span className="text-xs text-[var(--lf-text-tertiary)] whitespace-nowrap">{chat.time}</span>
                </div>
                <div className="flex items-center justify-between">
                  <p className={`text-xs truncate ${chat.unread > 0 ? 'font-medium text-[var(--lf-text)]' : 'text-[var(--lf-text-secondary)]'}`}>
                    {chat.lastMessage}
                  </p>
                  {chat.unread > 0 && (
                    <span className="flex-shrink-0 w-4 h-4 rounded-full bg-[var(--lf-primary)] text-white text-[10px] font-medium flex items-center justify-center ml-2">
                      {chat.unread}
                    </span>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Main Chat Area */}
      <div className="flex-1 flex flex-col bg-[var(--lf-bg)] min-w-0">
        {/* Chat Header */}
        <div className="h-16 border-b border-[var(--lf-border)] bg-[var(--lf-card)] flex items-center justify-between px-6 flex-shrink-0">
          <div className="flex items-center gap-3">
            <img src={activeChat.avatar} alt={activeChat.name} className="w-10 h-10 rounded-full border border-[var(--lf-border)]" />
            <div>
              <h2 className="text-sm font-semibold text-[var(--lf-text)]">{activeChat.name}</h2>
              <p className="text-xs text-[var(--lf-text-secondary)]">{activeChat.role}</p>
            </div>
          </div>
          <div className="flex items-center gap-2 text-[var(--lf-text-secondary)]">
            <button className="p-2 rounded-lg hover:bg-[var(--lf-hover)] hover:text-[var(--lf-text)] transition-colors"><Phone size={18} /></button>
            <button className="p-2 rounded-lg hover:bg-[var(--lf-hover)] hover:text-[var(--lf-text)] transition-colors"><Video size={18} /></button>
            <div className="w-px h-6 bg-[var(--lf-border)] mx-1"></div>
            <button className="p-2 rounded-lg hover:bg-[var(--lf-hover)] hover:text-[var(--lf-text)] transition-colors"><Info size={18} /></button>
          </div>
        </div>

        {/* Messages */}
        <div className="flex-1 overflow-y-auto p-6 space-y-6">
          <div className="text-center">
            <span className="text-xs font-medium text-[var(--lf-text-tertiary)] bg-[var(--lf-card)] border border-[var(--lf-border-subtle)] px-3 py-1 rounded-full">
              Today
            </span>
          </div>
          
          {MOCK_MESSAGES.map((msg) => {
            const isMe = msg.senderId === 'me';
            return (
              <div key={msg.id} className={`flex ${isMe ? 'justify-end' : 'justify-start'}`}>
                <div className={`flex gap-3 max-w-[70%] ${isMe ? 'flex-row-reverse' : 'flex-row'}`}>
                  {!isMe && (
                    <img src={activeChat.avatar} alt="Avatar" className="w-8 h-8 rounded-full border border-[var(--lf-border)] mt-auto" />
                  )}
                  <div className={`flex flex-col ${isMe ? 'items-end' : 'items-start'}`}>
                    <div 
                      className={`px-4 py-2.5 rounded-2xl ${
                        isMe 
                          ? 'bg-[var(--lf-primary)] text-white rounded-br-sm' 
                          : 'bg-[var(--lf-card)] border border-[var(--lf-border)] text-[var(--lf-text)] rounded-bl-sm'
                      }`}
                    >
                      <p className="text-sm">{msg.text}</p>
                    </div>
                    <span className="text-[10px] text-[var(--lf-text-tertiary)] mt-1.5 px-1">{msg.time}</span>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Input Area */}
        <div className="p-4 bg-[var(--lf-card)] border-t border-[var(--lf-border)]">
          <div className="flex items-end gap-2 bg-[var(--lf-input-bg)] border border-[var(--lf-border)] rounded-2xl p-2 focus-within:border-[var(--lf-primary)] focus-within:ring-1 focus-within:ring-[var(--lf-primary)] transition-all">
            <button className="p-2 text-[var(--lf-text-tertiary)] hover:text-[var(--lf-text)] transition-colors rounded-xl hover:bg-[var(--lf-hover)]">
              <Paperclip size={20} />
            </button>
            <textarea 
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              placeholder="Type a message..."
              className="flex-1 max-h-32 bg-transparent text-[var(--lf-text)] text-sm resize-none focus:outline-none py-2 px-1"
              rows={1}
            />
            <button className="p-2 text-[var(--lf-text-tertiary)] hover:text-[var(--lf-text)] transition-colors rounded-xl hover:bg-[var(--lf-hover)] mb-0.5">
              <Smile size={20} />
            </button>
            <button 
              className={`p-2 rounded-xl flex items-center justify-center transition-colors mb-0.5 ${
                message.trim() ? 'bg-[var(--lf-primary)] text-white shadow-sm' : 'bg-[var(--lf-hover)] text-[var(--lf-text-tertiary)]'
              }`}
            >
              <Send size={18} className={message.trim() ? 'translate-x-[-1px] translate-y-[1px]' : ''} />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
