import { useState } from 'react';
import { Link } from 'react-router';
import { Mail, ArrowLeft, CheckCircle2 } from 'lucide-react';
import AuthLayout from '../../components/layout/AuthLayout';

export default function ForgotPassword() {
  const [email, setEmail] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [sent, setSent] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsLoading(true);
    // Simulate API call
    await new Promise((r) => setTimeout(r, 1200));
    setIsLoading(false);
    setSent(true);
  };

  if (sent) {
    return (
      <AuthLayout>
        <div className="text-center">
          <div className="flex items-center justify-center w-16 h-16 rounded-2xl bg-[var(--lf-success-subtle)] mx-auto mb-6">
            <CheckCircle2 className="w-8 h-8 text-[var(--lf-success)]" />
          </div>
          <h2 className="text-2xl font-bold text-[var(--lf-text)] mb-2">Check your email</h2>
          <p className="text-[var(--lf-text-secondary)] text-sm mb-2 leading-relaxed">
            We've sent a password reset link to
          </p>
          <p className="text-[var(--lf-text)] font-medium text-sm mb-8">{email}</p>

          <p className="text-xs text-[var(--lf-text-tertiary)] mb-6">
            Didn't receive the email? Check your spam folder or{' '}
            <button
              onClick={() => setSent(false)}
              className="text-[var(--lf-primary)] hover:text-[var(--lf-primary-hover)] font-medium transition-colors"
            >
              try again
            </button>
          </p>

          <Link
            to="/login"
            className="inline-flex items-center gap-2 text-sm text-[var(--lf-primary)] hover:text-[var(--lf-primary-hover)] font-medium transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
            Back to login
          </Link>
        </div>
      </AuthLayout>
    );
  }

  return (
    <AuthLayout>
      <h2 className="text-2xl font-bold text-[var(--lf-text)] mb-1.5">Reset your password</h2>
      <p className="text-[var(--lf-text-secondary)] text-sm mb-8">
        Enter your email and we'll send you a link to reset your password.
      </p>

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

        {/* Submit */}
        <button
          type="submit"
          disabled={isLoading}
          className="w-full bg-[var(--lf-primary)] hover:bg-[var(--lf-primary-hover)] text-white rounded-xl py-3 font-semibold text-sm transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
        >
          {isLoading ? (
            <span className="flex items-center justify-center gap-2">
              <span className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
              Sending…
            </span>
          ) : (
            'Send Reset Link'
          )}
        </button>
      </form>

      <div className="mt-8 text-center">
        <Link
          to="/login"
          className="inline-flex items-center gap-2 text-sm text-[var(--lf-text-secondary)] hover:text-[var(--lf-text)] font-medium transition-colors"
        >
          <ArrowLeft className="w-4 h-4" />
          Back to login
        </Link>
      </div>
    </AuthLayout>
  );
}
