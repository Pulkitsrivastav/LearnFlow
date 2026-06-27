import React, { useState } from 'react';
import { Users as UsersIcon, Search, Filter, MoreVertical, Plus, Mail, Shield } from 'lucide-react';

const mockUsers = [
  { id: 1, name: 'Alice Cooper', email: 'alice@example.com', role: 'Student', status: 'Active', joined: '2026-01-15' },
  { id: 2, name: 'Bob Dylan', email: 'bob@example.com', role: 'Instructor', status: 'Active', joined: '2025-11-02' },
  { id: 3, name: 'Charlie Watts', email: 'charlie@example.com', role: 'Student', status: 'Inactive', joined: '2026-03-22' },
  { id: 4, name: 'Diana Ross', email: 'diana@example.com', role: 'Admin', status: 'Active', joined: '2024-05-10' },
  { id: 5, name: 'Elton John', email: 'elton@example.com', role: 'Student', status: 'Suspended', joined: '2026-02-18' },
];

export default function Users() {
  const [searchTerm, setSearchTerm] = useState('');

  return (
    <div className="space-y-6 animate-fade-in">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h1 className="text-2xl font-semibold text-[var(--lf-text)]">User Management</h1>
          <p className="text-[var(--lf-text-secondary)] mt-1">Manage users, roles, and permissions</p>
        </div>
        <button className="flex items-center gap-2 bg-[var(--lf-primary)] hover:bg-[var(--lf-primary-hover)] text-white px-4 py-2 rounded-xl font-medium transition-colors">
          <Plus className="w-4 h-4" />
          <span>Add User</span>
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {[
          { label: 'Total Users', value: '12,450', icon: UsersIcon, change: '+12% this month' },
          { label: 'Active Instructors', value: '342', icon: Shield, change: '+5% this month' },
          { label: 'Pending Approvals', value: '28', icon: Mail, change: '-2% this month' },
        ].map((stat, i) => (
          <div key={i} className="bg-[var(--lf-card)] border border-[var(--lf-border)] rounded-2xl p-6 hover:border-[var(--lf-primary-subtle)] transition-colors">
            <div className="flex items-start justify-between">
              <div>
                <p className="text-sm font-medium text-[var(--lf-text-secondary)]">{stat.label}</p>
                <h3 className="text-2xl font-semibold text-[var(--lf-text)] mt-2">{stat.value}</h3>
              </div>
              <div className="p-3 bg-[var(--lf-bg)] rounded-xl text-[var(--lf-primary)]">
                <stat.icon className="w-5 h-5" />
              </div>
            </div>
            <p className="text-sm text-[var(--lf-text-tertiary)] mt-4">{stat.change}</p>
          </div>
        ))}
      </div>

      <div className="bg-[var(--lf-card)] border border-[var(--lf-border)] rounded-2xl overflow-hidden">
        <div className="p-4 border-b border-[var(--lf-border)] flex flex-col sm:flex-row gap-4 justify-between items-center bg-[var(--lf-bg)]">
          <div className="relative w-full sm:w-96">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-[var(--lf-text-tertiary)]" />
            <input 
              type="text" 
              placeholder="Search users..." 
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full bg-[var(--lf-input-bg)] border border-[var(--lf-border)] rounded-xl pl-10 pr-4 py-2 text-[var(--lf-text)] focus:outline-none focus:border-[var(--lf-primary)] focus:ring-1 focus:ring-[var(--lf-primary)] transition-all"
            />
          </div>
          <button className="flex items-center gap-2 px-4 py-2 border border-[var(--lf-border)] rounded-xl hover:bg-[var(--lf-hover)] text-[var(--lf-text-secondary)] transition-colors">
            <Filter className="w-4 h-4" />
            <span>Filter</span>
          </button>
        </div>
        
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="border-b border-[var(--lf-border)] bg-[var(--lf-bg)]">
                <th className="px-6 py-4 text-sm font-medium text-[var(--lf-text-secondary)]">Name</th>
                <th className="px-6 py-4 text-sm font-medium text-[var(--lf-text-secondary)]">Role</th>
                <th className="px-6 py-4 text-sm font-medium text-[var(--lf-text-secondary)]">Status</th>
                <th className="px-6 py-4 text-sm font-medium text-[var(--lf-text-secondary)]">Joined</th>
                <th className="px-6 py-4 text-sm font-medium text-[var(--lf-text-secondary)] text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[var(--lf-border)]">
              {mockUsers.map(user => (
                <tr key={user.id} className="hover:bg-[var(--lf-hover)] transition-colors">
                  <td className="px-6 py-4">
                    <div className="flex flex-col">
                      <span className="font-medium text-[var(--lf-text)]">{user.name}</span>
                      <span className="text-sm text-[var(--lf-text-tertiary)]">{user.email}</span>
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-[var(--lf-bg)] text-[var(--lf-text-secondary)] border border-[var(--lf-border)]">
                      {user.role}
                    </span>
                  </td>
                  <td className="px-6 py-4">
                    <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${
                      user.status === 'Active' ? 'bg-[var(--lf-success)]/10 text-[var(--lf-success)]' :
                      user.status === 'Inactive' ? 'bg-[var(--lf-text-tertiary)]/10 text-[var(--lf-text-secondary)]' :
                      'bg-[var(--lf-danger)]/10 text-[var(--lf-danger)]'
                    }`}>
                      {user.status}
                    </span>
                  </td>
                  <td className="px-6 py-4 text-sm text-[var(--lf-text-secondary)]">
                    {new Date(user.joined).toLocaleDateString()}
                  </td>
                  <td className="px-6 py-4 text-right">
                    <button className="p-2 hover:bg-[var(--lf-bg)] rounded-lg text-[var(--lf-text-tertiary)] hover:text-[var(--lf-text)] transition-colors">
                      <MoreVertical className="w-4 h-4" />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
