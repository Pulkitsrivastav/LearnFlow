import React, { useState } from 'react';
import { User, Palette, Bell, Shield, Key, Moon, Sun, Monitor, Check } from 'lucide-react';
import { useTheme } from '../../contexts/ThemeContext';

export default function Settings() {
  const [activeTab, setActiveTab] = useState('Appearance');
  const { theme, setTheme } = useTheme();

  const tabs = [
    { id: 'Account', icon: User, desc: 'Profile details & identity' },
    { id: 'Appearance', icon: Palette, desc: 'Theme & UI preferences' },
    { id: 'Notifications', icon: Bell, desc: 'Emails & push alerts' },
    { id: 'Privacy', icon: Shield, desc: 'Data sharing & visibility' },
    { id: 'Security', icon: Key, desc: 'Passwords & 2FA' },
  ];

  return (
    <div className="p-8 max-w-5xl mx-auto animate-fade-in">
      <div className="mb-8">
        <h1 className="text-2xl font-semibold text-[var(--lf-text)] mb-2">Settings</h1>
        <p className="text-[var(--lf-text-secondary)]">Manage your account preferences and application settings.</p>
      </div>

      <div className="flex flex-col md:flex-row gap-8">
        {/* Sidebar */}
        <div className="w-full md:w-64 flex-shrink-0 space-y-1">
          {tabs.map((tab) => {
            const isActive = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`w-full flex items-start gap-3 p-3 rounded-xl transition-colors text-left
                  ${isActive 
                    ? 'bg-[var(--lf-primary-subtle)]/20 text-[var(--lf-primary)]' 
                    : 'text-[var(--lf-text-secondary)] hover:bg-[var(--lf-hover)] hover:text-[var(--lf-text)]'
                  }`}
              >
                <div className={`mt-0.5 ${isActive ? 'text-[var(--lf-primary)]' : 'text-[var(--lf-text-tertiary)]'}`}>
                  <tab.icon size={18} />
                </div>
                <div>
                  <div className={`text-sm font-medium ${isActive ? 'text-[var(--lf-primary)]' : 'text-[var(--lf-text)]'}`}>
                    {tab.id}
                  </div>
                  <div className={`text-xs mt-0.5 ${isActive ? 'text-[var(--lf-primary)]/70' : 'text-[var(--lf-text-tertiary)]'}`}>
                    {tab.desc}
                  </div>
                </div>
              </button>
            );
          })}
        </div>

        {/* Content Area */}
        <div className="flex-1 bg-[var(--lf-card)] border border-[var(--lf-border)] rounded-2xl p-8 min-h-[500px]">
          {activeTab === 'Appearance' && (
            <div className="space-y-8 animate-fade-in">
              <div>
                <h2 className="text-lg font-semibold text-[var(--lf-text)] mb-1">Theme Preferences</h2>
                <p className="text-[var(--lf-text-secondary)] text-sm mb-6">Customize the look and feel of LearnFlow.</p>
                
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
                  {/* System Theme Card */}
                  <div 
                    onClick={() => setTheme('system')}
                    className={`cursor-pointer rounded-2xl border-2 p-1 transition-all ${theme === 'system' ? 'border-[var(--lf-primary)]' : 'border-transparent hover:border-[var(--lf-border)]'}`}
                  >
                    <div className="bg-gradient-to-br from-gray-100 to-gray-800 rounded-xl p-4 h-32 flex flex-col items-center justify-center relative overflow-hidden border border-[var(--lf-border)]">
                      <Monitor size={32} className="text-white drop-shadow-md z-10" />
                      {theme === 'system' && (
                        <div className="absolute top-2 right-2 w-6 h-6 bg-[var(--lf-primary)] rounded-full flex items-center justify-center text-white z-10">
                          <Check size={14} />
                        </div>
                      )}
                    </div>
                    <div className="text-center mt-3 font-medium text-sm text-[var(--lf-text)]">System</div>
                  </div>

                  {/* Cloud (Light) Theme Card */}
                  <div 
                    onClick={() => setTheme('light')}
                    className={`cursor-pointer rounded-2xl border-2 p-1 transition-all ${theme === 'light' ? 'border-[var(--lf-primary)]' : 'border-transparent hover:border-[var(--lf-border)]'}`}
                  >
                    <div className="bg-[#f8fafc] rounded-xl p-4 h-32 flex flex-col items-center justify-center relative border border-slate-200 shadow-sm">
                      <Sun size={32} className="text-amber-500 drop-shadow-sm z-10" />
                      <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSI0IiBoZWlnaHQ9IjQiPgo8cmVjdCB3aWR0aD0iNCIgaGVpZ2h0PSI0IiBmaWxsPSIjZmZmIi8+CjxyZWN0IHdpZHRoPSIxIiBoZWlnaHQ9IjEiIGZpbGw9IiNjY2MiLz4KPC9zdmc+')] opacity-50"></div>
                      {theme === 'light' && (
                        <div className="absolute top-2 right-2 w-6 h-6 bg-[var(--lf-primary)] rounded-full flex items-center justify-center text-white z-10 shadow-sm">
                          <Check size={14} />
                        </div>
                      )}
                    </div>
                    <div className="text-center mt-3 font-medium text-sm text-[var(--lf-text)]">Cloud (Light)</div>
                  </div>

                  {/* Midnight (Dark) Theme Card */}
                  <div 
                    onClick={() => setTheme('dark')}
                    className={`cursor-pointer rounded-2xl border-2 p-1 transition-all ${theme === 'dark' ? 'border-[var(--lf-primary)]' : 'border-transparent hover:border-[var(--lf-border)]'}`}
                  >
                    <div className="bg-[#0f172a] rounded-xl p-4 h-32 flex flex-col items-center justify-center relative border border-slate-800 shadow-inner">
                      <Moon size={32} className="text-indigo-400 drop-shadow-md z-10" />
                      {theme === 'dark' && (
                        <div className="absolute top-2 right-2 w-6 h-6 bg-[var(--lf-primary)] rounded-full flex items-center justify-center text-white z-10">
                          <Check size={14} />
                        </div>
                      )}
                    </div>
                    <div className="text-center mt-3 font-medium text-sm text-[var(--lf-text)]">Midnight (Dark)</div>
                  </div>
                </div>
              </div>

              <div className="pt-8 border-t border-[var(--lf-border-subtle)]">
                <h3 className="text-sm font-semibold text-[var(--lf-text)] mb-4">Interface Options</h3>
                <div className="space-y-4">
                  {[
                    { label: 'Reduced Motion', desc: 'Minimize animations across the application' },
                    { label: 'High Contrast', desc: 'Increase text and border contrast for better readability' },
                    { label: 'Compact Mode', desc: 'Reduce padding and spacing to show more content' }
                  ].map((option, i) => (
                    <div key={i} className="flex items-center justify-between">
                      <div>
                        <div className="text-sm font-medium text-[var(--lf-text)]">{option.label}</div>
                        <div className="text-xs text-[var(--lf-text-secondary)] mt-0.5">{option.desc}</div>
                      </div>
                      <div className="w-11 h-6 bg-[var(--lf-hover)] rounded-full border border-[var(--lf-border-subtle)] relative cursor-pointer transition-colors hover:bg-[var(--lf-border)]">
                        <div className="w-4 h-4 bg-[var(--lf-text-tertiary)] rounded-full absolute left-1 top-0.5 shadow-sm"></div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}

          {activeTab !== 'Appearance' && (
            <div className="h-full flex flex-col items-center justify-center text-center animate-fade-in opacity-60">
              <div className="bg-[var(--lf-hover)] p-4 rounded-full text-[var(--lf-text-tertiary)] mb-4">
                {tabs.find(t => t.id === activeTab)?.icon({ size: 32 })}
              </div>
              <h2 className="text-lg font-medium text-[var(--lf-text)] mb-2">{activeTab} Settings</h2>
              <p className="text-[var(--lf-text-secondary)] text-sm max-w-xs">
                This section is currently under development. Please check back later.
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
