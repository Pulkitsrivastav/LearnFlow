import React, { useState } from 'react';
import { Trophy, Medal, Star, ChevronUp, ChevronDown, Minus } from 'lucide-react';

const LeaderboardRow = ({ rank, user, points, change, isCurrentUser }) => (
  <tr className={`border-b border-[var(--lf-border-subtle)] transition-colors ${isCurrentUser ? 'bg-[var(--lf-primary-subtle)]/30' : 'hover:bg-[var(--lf-hover)]/50'}`}>
    <td className="py-4 px-6">
      <div className={`flex items-center justify-center w-8 h-8 rounded-full font-semibold text-sm
        ${rank === 1 ? 'bg-yellow-100 text-yellow-700' : 
          rank === 2 ? 'bg-gray-100 text-gray-700' : 
          rank === 3 ? 'bg-orange-100 text-orange-800' : 
          'text-[var(--lf-text-secondary)]'}`}>
        {rank}
      </div>
    </td>
    <td className="py-4 px-6">
      <div className="flex items-center gap-3">
        <img src={user.avatar} alt={user.name} className="w-10 h-10 rounded-full border border-[var(--lf-border)]" />
        <div>
          <div className="font-medium text-[var(--lf-text)] flex items-center gap-2">
            {user.name}
            {isCurrentUser && <span className="text-[10px] px-1.5 py-0.5 rounded bg-[var(--lf-primary)] text-white font-medium">YOU</span>}
          </div>
          <div className="text-xs text-[var(--lf-text-secondary)]">{user.department}</div>
        </div>
      </div>
    </td>
    <td className="py-4 px-6 text-right">
      <div className="font-semibold text-[var(--lf-text)]">{points.toLocaleString()} pts</div>
    </td>
    <td className="py-4 px-6">
      <div className="flex items-center justify-end gap-1 text-sm font-medium">
        {change > 0 ? (
          <span className="text-[var(--lf-success)] flex items-center"><ChevronUp size={16} />{change}</span>
        ) : change < 0 ? (
          <span className="text-[var(--lf-danger)] flex items-center"><ChevronDown size={16} />{Math.abs(change)}</span>
        ) : (
          <span className="text-[var(--lf-text-tertiary)] flex items-center"><Minus size={16} /></span>
        )}
      </div>
    </td>
  </tr>
);

export default function Leaderboard() {
  const [activeTab, setActiveTab] = useState('Weekly');
  
  const mockData = [
    { id: 1, rank: 1, user: { name: 'Sarah Jenkins', department: 'Computer Science', avatar: 'https://i.pravatar.cc/150?u=sarah' }, points: 12450, change: 0 },
    { id: 2, rank: 2, user: { name: 'Michael Chen', department: 'Engineering', avatar: 'https://i.pravatar.cc/150?u=michael' }, points: 11820, change: 2 },
    { id: 3, rank: 3, user: { name: 'Emma Wilson', department: 'Design', avatar: 'https://i.pravatar.cc/150?u=emma' }, points: 11500, change: -1 },
    { id: 4, rank: 4, user: { name: 'Alex Rodriguez', department: 'Business', avatar: 'https://i.pravatar.cc/150?u=alex' }, points: 10940, change: 3, isCurrentUser: true },
    { id: 5, rank: 5, user: { name: 'Jessica Taylor', department: 'Computer Science', avatar: 'https://i.pravatar.cc/150?u=jessica' }, points: 10200, change: 0 },
    { id: 6, rank: 6, user: { name: 'David Kim', department: 'Mathematics', avatar: 'https://i.pravatar.cc/150?u=david' }, points: 9800, change: -2 },
  ];

  const topThree = mockData.slice(0, 3);
  const rest = mockData.slice(3);

  return (
    <div className="p-8 max-w-5xl mx-auto animate-fade-in">
      <div className="flex flex-col md:flex-row md:items-center justify-between mb-12 gap-6">
        <div>
          <h1 className="text-2xl font-semibold text-[var(--lf-text)] mb-2">Leaderboard</h1>
          <p className="text-[var(--lf-text-secondary)]">See how you rank among your peers.</p>
        </div>
        
        <div className="flex bg-[var(--lf-card)] border border-[var(--lf-border)] rounded-xl p-1 shadow-sm">
          {['Weekly', 'Monthly', 'All Time'].map(tab => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`px-6 py-2 rounded-lg text-sm font-medium transition-colors ${
                activeTab === tab 
                  ? 'bg-[var(--lf-bg)] shadow text-[var(--lf-text)]' 
                  : 'text-[var(--lf-text-secondary)] hover:text-[var(--lf-text)] hover:bg-[var(--lf-hover)]'
              }`}
            >
              {tab}
            </button>
          ))}
        </div>
      </div>

      {/* Podium */}
      <div className="flex items-end justify-center gap-4 mb-16 pt-8">
        {/* Rank 2 */}
        <div className="flex flex-col items-center animate-fade-in-up" style={{ animationDelay: '100ms' }}>
          <div className="relative mb-4">
            <img src={topThree[1].user.avatar} alt={topThree[1].user.name} className="w-20 h-20 rounded-full border-4 border-[var(--lf-bg)] shadow-md" />
            <div className="absolute -bottom-3 left-1/2 -translate-x-1/2 w-8 h-8 bg-gray-200 rounded-full flex items-center justify-center border-2 border-[var(--lf-bg)] shadow-sm">
              <span className="text-gray-700 font-bold text-sm">2</span>
            </div>
          </div>
          <div className="text-center mb-4">
            <div className="font-semibold text-[var(--lf-text)]">{topThree[1].user.name}</div>
            <div className="text-xs text-[var(--lf-text-secondary)]">{topThree[1].points} pts</div>
          </div>
          <div className="w-28 h-24 bg-[var(--lf-card)] border border-b-0 border-[var(--lf-border)] rounded-t-2xl shadow-sm relative overflow-hidden">
            <div className="absolute inset-0 opacity-5 bg-gray-500"></div>
          </div>
        </div>

        {/* Rank 1 */}
        <div className="flex flex-col items-center animate-fade-in-up z-10" style={{ animationDelay: '0ms' }}>
          <Trophy size={32} className="text-yellow-500 mb-2 drop-shadow-sm" />
          <div className="relative mb-4">
            <img src={topThree[0].user.avatar} alt={topThree[0].user.name} className="w-24 h-24 rounded-full border-4 border-yellow-400 shadow-md" />
            <div className="absolute -bottom-3 left-1/2 -translate-x-1/2 w-8 h-8 bg-yellow-400 rounded-full flex items-center justify-center border-2 border-[var(--lf-bg)] shadow-sm">
              <span className="text-yellow-900 font-bold text-sm">1</span>
            </div>
          </div>
          <div className="text-center mb-4">
            <div className="font-bold text-[var(--lf-text)] text-lg">{topThree[0].user.name}</div>
            <div className="text-sm font-medium text-[var(--lf-primary)]">{topThree[0].points} pts</div>
          </div>
          <div className="w-32 h-32 bg-[var(--lf-card)] border border-b-0 border-yellow-400/30 rounded-t-2xl shadow-sm relative overflow-hidden">
            <div className="absolute inset-0 opacity-10 bg-yellow-500"></div>
          </div>
        </div>

        {/* Rank 3 */}
        <div className="flex flex-col items-center animate-fade-in-up" style={{ animationDelay: '200ms' }}>
          <div className="relative mb-4">
            <img src={topThree[2].user.avatar} alt={topThree[2].user.name} className="w-20 h-20 rounded-full border-4 border-[var(--lf-bg)] shadow-md" />
            <div className="absolute -bottom-3 left-1/2 -translate-x-1/2 w-8 h-8 bg-orange-200 rounded-full flex items-center justify-center border-2 border-[var(--lf-bg)] shadow-sm">
              <span className="text-orange-800 font-bold text-sm">3</span>
            </div>
          </div>
          <div className="text-center mb-4">
            <div className="font-semibold text-[var(--lf-text)]">{topThree[2].user.name}</div>
            <div className="text-xs text-[var(--lf-text-secondary)]">{topThree[2].points} pts</div>
          </div>
          <div className="w-28 h-20 bg-[var(--lf-card)] border border-b-0 border-[var(--lf-border)] rounded-t-2xl shadow-sm relative overflow-hidden">
            <div className="absolute inset-0 opacity-5 bg-orange-600"></div>
          </div>
        </div>
      </div>

      {/* Table */}
      <div className="bg-[var(--lf-card)] border border-[var(--lf-border)] rounded-2xl overflow-hidden shadow-sm">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="border-b border-[var(--lf-border)] bg-[var(--lf-bg)]">
              <th className="py-4 px-6 text-xs font-semibold text-[var(--lf-text-tertiary)] uppercase tracking-wider w-20 text-center">Rank</th>
              <th className="py-4 px-6 text-xs font-semibold text-[var(--lf-text-tertiary)] uppercase tracking-wider">Student</th>
              <th className="py-4 px-6 text-xs font-semibold text-[var(--lf-text-tertiary)] uppercase tracking-wider text-right">Score</th>
              <th className="py-4 px-6 text-xs font-semibold text-[var(--lf-text-tertiary)] uppercase tracking-wider text-right w-24">Trend</th>
            </tr>
          </thead>
          <tbody>
            {rest.map((row) => (
              <LeaderboardRow key={row.id} {...row} />
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
