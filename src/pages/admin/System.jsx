import React from 'react';
import { Settings, Server, Database, Shield, Zap, Globe, Cpu } from 'lucide-react';

export default function System() {
  return (
    <div className="space-y-6 animate-fade-in">
      <div>
        <h1 className="text-2xl font-semibold text-[var(--lf-text)]">System Settings</h1>
        <p className="text-[var(--lf-text-secondary)] mt-1">Platform configuration and health monitoring</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 space-y-6">
          <div className="bg-[var(--lf-card)] border border-[var(--lf-border)] rounded-2xl p-6">
            <h3 className="text-lg font-semibold text-[var(--lf-text)] mb-4">General Configuration</h3>
            
            <div className="space-y-5">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                <div>
                  <label className="block text-sm font-medium text-[var(--lf-text-secondary)] mb-1.5">Platform Name</label>
                  <input type="text" defaultValue="LearnFlow LMS" className="w-full bg-[var(--lf-input-bg)] border border-[var(--lf-border)] rounded-xl px-4 py-2 text-[var(--lf-text)] focus:outline-none focus:border-[var(--lf-primary)] focus:ring-1 focus:ring-[var(--lf-primary)]" />
                </div>
                <div>
                  <label className="block text-sm font-medium text-[var(--lf-text-secondary)] mb-1.5">Support Email</label>
                  <input type="email" defaultValue="support@learnflow.com" className="w-full bg-[var(--lf-input-bg)] border border-[var(--lf-border)] rounded-xl px-4 py-2 text-[var(--lf-text)] focus:outline-none focus:border-[var(--lf-primary)] focus:ring-1 focus:ring-[var(--lf-primary)]" />
                </div>
              </div>
              
              <div>
                <label className="block text-sm font-medium text-[var(--lf-text-secondary)] mb-1.5">Default Timezone</label>
                <select className="w-full bg-[var(--lf-input-bg)] border border-[var(--lf-border)] rounded-xl px-4 py-2 text-[var(--lf-text)] focus:outline-none focus:border-[var(--lf-primary)] focus:ring-1 focus:ring-[var(--lf-primary)]">
                  <option>UTC (Coordinated Universal Time)</option>
                  <option>America/New_York (EST/EDT)</option>
                  <option>America/Los_Angeles (PST/PDT)</option>
                  <option>Europe/London (GMT/BST)</option>
                </select>
              </div>

              <div className="pt-4 border-t border-[var(--lf-border)] flex justify-end">
                <button className="bg-[var(--lf-primary)] hover:bg-[var(--lf-primary-hover)] text-white px-5 py-2 rounded-xl font-medium transition-colors">
                  Save Changes
                </button>
              </div>
            </div>
          </div>

          <div className="bg-[var(--lf-card)] border border-[var(--lf-border)] rounded-2xl p-6">
            <h3 className="text-lg font-semibold text-[var(--lf-text)] mb-4">Security Settings</h3>
            
            <div className="space-y-4">
              {[
                { title: 'Two-Factor Authentication', desc: 'Require 2FA for all administrative accounts', enabled: true },
                { title: 'New Device Login Alerts', desc: 'Send email when an account is accessed from a new device', enabled: true },
                { title: 'Session Timeout', desc: 'Automatically log out inactive users after 30 minutes', enabled: false },
                { title: 'Strict Password Policy', desc: 'Require complex passwords (uppercase, lowercase, numbers, symbols)', enabled: true },
              ].map((setting, i) => (
                <div key={i} className="flex items-center justify-between p-4 border border-[var(--lf-border)] rounded-xl bg-[var(--lf-bg)]">
                  <div>
                    <h4 className="text-[var(--lf-text)] font-medium text-sm">{setting.title}</h4>
                    <p className="text-[var(--lf-text-tertiary)] text-xs mt-1">{setting.desc}</p>
                  </div>
                  <button className={`w-11 h-6 rounded-full flex items-center transition-colors px-1 ${setting.enabled ? 'bg-[var(--lf-primary)] justify-end' : 'bg-[var(--lf-border)] justify-start'}`}>
                    <div className="w-4 h-4 bg-white rounded-full shadow-sm" />
                  </button>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="space-y-6">
          <div className="bg-[var(--lf-card)] border border-[var(--lf-border)] rounded-2xl p-6">
            <h3 className="text-lg font-semibold text-[var(--lf-text)] mb-4">System Health</h3>
            
            <div className="space-y-5">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <Server className="w-5 h-5 text-[var(--lf-primary)]" />
                  <span className="text-[var(--lf-text)] font-medium text-sm">Main API Server</span>
                </div>
                <span className="px-2.5 py-1 bg-[var(--lf-success)]/10 text-[var(--lf-success)] text-xs font-medium rounded-full">Operational</span>
              </div>
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <Database className="w-5 h-5 text-[var(--lf-primary)]" />
                  <span className="text-[var(--lf-text)] font-medium text-sm">Primary Database</span>
                </div>
                <span className="px-2.5 py-1 bg-[var(--lf-success)]/10 text-[var(--lf-success)] text-xs font-medium rounded-full">Operational</span>
              </div>
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <Globe className="w-5 h-5 text-[var(--lf-warning)]" />
                  <span className="text-[var(--lf-text)] font-medium text-sm">CDN Edge Network</span>
                </div>
                <span className="px-2.5 py-1 bg-[var(--lf-warning)]/10 text-[var(--lf-warning)] text-xs font-medium rounded-full">Degraded</span>
              </div>
              
              <div className="pt-4 mt-4 border-t border-[var(--lf-border)] space-y-3">
                <div>
                  <div className="flex justify-between text-xs mb-1.5">
                    <span className="text-[var(--lf-text-secondary)]">CPU Usage</span>
                    <span className="text-[var(--lf-text)] font-medium">42%</span>
                  </div>
                  <div className="w-full bg-[var(--lf-bg)] rounded-full h-1.5">
                    <div className="bg-[var(--lf-primary)] h-1.5 rounded-full" style={{ width: '42%' }}></div>
                  </div>
                </div>
                <div>
                  <div className="flex justify-between text-xs mb-1.5">
                    <span className="text-[var(--lf-text-secondary)]">Memory Usage</span>
                    <span className="text-[var(--lf-text)] font-medium">78%</span>
                  </div>
                  <div className="w-full bg-[var(--lf-bg)] rounded-full h-1.5">
                    <div className="bg-[var(--lf-warning)] h-1.5 rounded-full" style={{ width: '78%' }}></div>
                  </div>
                </div>
              </div>
            </div>
          </div>
          
          <div className="bg-[var(--lf-danger)]/5 border border-[var(--lf-danger)]/20 rounded-2xl p-6">
            <div className="flex items-start gap-3">
              <Shield className="w-5 h-5 text-[var(--lf-danger)] shrink-0 mt-0.5" />
              <div>
                <h3 className="text-[var(--lf-danger)] font-medium text-sm mb-1">Maintenance Mode</h3>
                <p className="text-[var(--lf-text-secondary)] text-xs mb-4">Enable this to restrict access to the platform while performing upgrades.</p>
                <button className="bg-[var(--lf-danger)] hover:bg-red-600 text-white text-sm px-4 py-2 rounded-lg font-medium transition-colors w-full">
                  Enable Maintenance Mode
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
