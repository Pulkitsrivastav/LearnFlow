import { GraduationCap, Sparkles, Brain, BarChart3, Zap } from 'lucide-react';
import { Outlet } from 'react-router';

const features = [
  { icon: Sparkles, label: 'Personalized Learning Paths' },
  { icon: Brain, label: 'AI-Powered Tutoring' },
  { icon: BarChart3, label: 'Real-time Analytics' },
  { icon: Zap, label: 'Interactive Quizzes' },
];

export default function AuthLayout({ children }) {
  return (
    <div className="flex min-h-screen bg-[var(--lf-bg)]">
      {/* Left Branding Panel */}
      <div className="hidden lg:flex lg:w-[480px] xl:w-[540px] flex-col justify-between bg-[var(--lf-sidebar)] border-r border-[var(--lf-border)] relative overflow-hidden p-10 xl:p-14">
        {/* Decorative gradient orb */}
        <div
          className="absolute -top-32 -right-32 w-[400px] h-[400px] rounded-full opacity-20 blur-[100px] pointer-events-none"
          style={{
            background: 'radial-gradient(circle, rgba(79,70,229,0.6) 0%, rgba(6,182,212,0.4) 50%, transparent 70%)',
          }}
        />
        <div
          className="absolute -bottom-48 -left-32 w-[350px] h-[350px] rounded-full opacity-15 blur-[80px] pointer-events-none"
          style={{
            background: 'radial-gradient(circle, rgba(6,182,212,0.5) 0%, rgba(79,70,229,0.3) 50%, transparent 70%)',
          }}
        />

        {/* Logo */}
        <div className="relative z-10">
          <div className="flex items-center gap-3 mb-16">
            <div className="flex items-center justify-center w-10 h-10 rounded-xl bg-[var(--lf-primary)]">
              <GraduationCap className="w-6 h-6 text-white" />
            </div>
            <span className="text-xl font-bold text-[var(--lf-text)]">
              Learn<span className="text-gradient">Flow</span>
            </span>
          </div>

          {/* Tagline */}
          <h1 className="text-3xl xl:text-4xl font-bold text-[var(--lf-text)] leading-tight mb-4">
            Master any skill with{' '}
            <span className="text-gradient">AI-powered</span>{' '}
            learning
          </h1>
          <p className="text-[var(--lf-text-secondary)] text-base leading-relaxed mb-12">
            Join thousands of learners and educators on the most intelligent learning platform.
          </p>

          {/* Features */}
          <div className="space-y-5">
            {features.map((f) => (
              <div key={f.label} className="flex items-center gap-3.5">
                <div className="flex items-center justify-center w-9 h-9 rounded-lg bg-[var(--lf-primary-subtle)]">
                  <f.icon className="w-[18px] h-[18px] text-[var(--lf-primary)]" />
                </div>
                <span className="text-sm font-medium text-[var(--lf-text-secondary)]">{f.label}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Bottom */}
        <div className="relative z-10">
          <p className="text-xs text-[var(--lf-text-tertiary)]">
            © {new Date().getFullYear()} LearnFlow. Crafted for modern education.
          </p>
        </div>
      </div>

      {/* Right Form Panel */}
      <div className="flex-1 flex items-center justify-center p-6 sm:p-8 lg:p-12">
        <div className="w-full max-w-md animate-fade-in-up">
          {/* Mobile logo */}
          <div className="flex items-center gap-2.5 mb-10 lg:hidden">
            <div className="flex items-center justify-center w-9 h-9 rounded-xl bg-[var(--lf-primary)]">
              <GraduationCap className="w-5 h-5 text-white" />
            </div>
            <span className="text-lg font-bold text-[var(--lf-text)]">
              Learn<span className="text-gradient">Flow</span>
            </span>
          </div>

          {children || <Outlet />}
        </div>
      </div>
    </div>
  );
}
