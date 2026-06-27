import { useState } from 'react';
import { Link, useNavigate } from 'react-router';
import { Mail, Lock, Eye, EyeOff } from 'lucide-react';
import AuthLayout from '../../components/layout/AuthLayout';
import { useAuth } from '../../contexts/AuthContext';

export default function Login() {
  const { login, isLoading } = useAuth();
  const navigate = useNavigate();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [remember, setRemember] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    try {
      await login(email, password);
      navigate('/');
    } catch {
      setError('Invalid credentials. Please try again.');
    }
  };

  const handleDemoLogin = async (role) => {
    setError('');
    await login(`${role}@learnflow.com`, 'demo', role);
    navigate('/');
  };

  return (
    <AuthLayout>
      {/* Heading */}
      <h2 className="text-2xl font-bold text-[var(--lf-text)] mb-1.5">Welcome back</h2>
      <p className="text-[var(--lf-text-secondary)] text-sm mb-8">Sign in to continue learning</p>

      {error && (
        <div className="mb-6 px-4 py-3 rounded-xl bg-[var(--lf-danger-subtle)] border border-[var(--lf-danger)]/20 text-[var(--lf-danger)] text-sm">
          {error}
        </div>
      )}

      <form onSubmit={handleSubmit} className="space-y-5">
        {/* Email */}
        <div className="relative">
          <Mail className="absolute left-4 top-1/2 -translate-y-1/2 w-[18px] h-[18px] text-[var(--lf-text-tertiary)]" />
          <input
            type="email"
            placeholder="Email address"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="w-full pl-11 pr-4 py-3 bg-[var(--lf-input-bg)] border border-[var(--lf-border)] rounded-xl text-sm text-[var(--lf-text)] placeholder:text-[var(--lf-text-tertiary)] focus:border-[var(--lf-primary)] focus:outline-none transition-colors"
            required
          />
        </div>

        {/* Password */}
        <div className="relative">
          <Lock className="absolute left-4 top-1/2 -translate-y-1/2 w-[18px] h-[18px] text-[var(--lf-text-tertiary)]" />
          <input
            type={showPassword ? 'text' : 'password'}
            placeholder="Password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            className="w-full pl-11 pr-12 py-3 bg-[var(--lf-input-bg)] border border-[var(--lf-border)] rounded-xl text-sm text-[var(--lf-text)] placeholder:text-[var(--lf-text-tertiary)] focus:border-[var(--lf-primary)] focus:outline-none transition-colors"
            required
          />
          <button
            type="button"
            onClick={() => setShowPassword(!showPassword)}
            className="absolute right-4 top-1/2 -translate-y-1/2 text-[var(--lf-text-tertiary)] hover:text-[var(--lf-text-secondary)] transition-colors"
          >
            {showPassword ? <EyeOff className="w-[18px] h-[18px]" /> : <Eye className="w-[18px] h-[18px]" />}
          </button>
        </div>

        {/* Remember + Forgot */}
        <div className="flex items-center justify-between">
          <label className="flex items-center gap-2 cursor-pointer">
            <input
              type="checkbox"
              checked={remember}
              onChange={(e) => setRemember(e.target.checked)}
              className="w-4 h-4 rounded border-[var(--lf-border)] bg-[var(--lf-input-bg)] accent-[var(--lf-primary)]"
            />
            <span className="text-sm text-[var(--lf-text-secondary)]">Remember me</span>
          </label>
          <Link
            to="/forgot-password"
            className="text-sm text-[var(--lf-primary)] hover:text-[var(--lf-primary-hover)] font-medium transition-colors"
          >
            Forgot password?
          </Link>
        </div>

        {/* Submit */}
        <button
          type="submit"
          disabled={isLoading}
          className="w-full bg-[var(--lf-primary)] hover:bg-[var(--lf-primary-hover)] text-white rounded-xl py-3 font-semibold text-sm transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
        >
          {isLoading ? (
            <span className="flex items-center justify-center gap-2">
              <span className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
              Signing in…
            </span>
          ) : (
            'Sign In'
          )}
        </button>
      </form>

      {/* Divider */}
      <div className="flex items-center gap-4 my-7">
        <div className="flex-1 h-px bg-[var(--lf-border)]" />
        <span className="text-xs text-[var(--lf-text-tertiary)] font-medium">or continue with</span>
        <div className="flex-1 h-px bg-[var(--lf-border)]" />
      </div>

      {/* Google */}
      <button className="w-full flex items-center justify-center gap-3 py-3 bg-[var(--lf-card)] border border-[var(--lf-border)] rounded-xl text-sm font-medium text-[var(--lf-text)] hover:bg-[var(--lf-hover)] hover:border-[var(--lf-primary)] transition-colors">
        <svg className="w-5 h-5" viewBox="0 0 24 24">
          <path
            d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92a5.06 5.06 0 0 1-2.2 3.32v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.1z"
            fill="#4285F4"
          />
          <path
            d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
            fill="#34A853"
          />
          <path
            d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"
            fill="#FBBC05"
          />
          <path
            d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"
            fill="#EA4335"
          />
        </svg>
        Continue with Google
      </button>

      {/* Sign up link */}
      <p className="text-center text-sm text-[var(--lf-text-secondary)] mt-7">
        Don't have an account?{' '}
        <Link
          to="/register"
          className="text-[var(--lf-primary)] hover:text-[var(--lf-primary-hover)] font-medium transition-colors"
        >
          Sign up
        </Link>
      </p>

      {/* Demo Quick Login */}
      <div className="mt-8 pt-6 border-t border-[var(--lf-border)]">
        <p className="text-xs text-[var(--lf-text-tertiary)] text-center mb-3 font-medium">Quick demo access</p>
        <div className="flex gap-2">
          {['student', 'teacher', 'admin'].map((role) => (
            <button
              key={role}
              onClick={() => handleDemoLogin(role)}
              disabled={isLoading}
              className="flex-1 py-2.5 bg-[var(--lf-card)] border border-[var(--lf-border)] rounded-lg text-xs font-medium text-[var(--lf-text-secondary)] hover:text-[var(--lf-text)] hover:border-[var(--lf-primary)] hover:bg-[var(--lf-hover)] transition-colors disabled:opacity-50"
            >
              {role.charAt(0).toUpperCase() + role.slice(1)}
            </button>
          ))}
        </div>
      </div>
    </AuthLayout>
  );
}
