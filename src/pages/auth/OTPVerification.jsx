import { useState, useRef, useEffect, useCallback } from 'react';
import { Link, useNavigate } from 'react-router';
import { ShieldCheck, ArrowLeft } from 'lucide-react';
import AuthLayout from '../../components/layout/AuthLayout';

const CODE_LENGTH = 6;
const RESEND_DELAY = 60; // seconds

export default function OTPVerification() {
  const navigate = useNavigate();
  const [code, setCode] = useState(Array(CODE_LENGTH).fill(''));
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState('');
  const [countdown, setCountdown] = useState(RESEND_DELAY);
  const [canResend, setCanResend] = useState(false);
  const inputRefs = useRef([]);

  // Countdown timer
  useEffect(() => {
    if (countdown <= 0) {
      setCanResend(true);
      return;
    }
    const timer = setTimeout(() => setCountdown((c) => c - 1), 1000);
    return () => clearTimeout(timer);
  }, [countdown]);

  // Focus first input on mount
  useEffect(() => {
    inputRefs.current[0]?.focus();
  }, []);

  const handleVerify = useCallback(
    async (finalCode) => {
      const pin = finalCode || code.join('');
      if (pin.length !== CODE_LENGTH) return;

      setIsLoading(true);
      setError('');
      // Simulate API verification
      await new Promise((r) => setTimeout(r, 1000));

      // For demo, accept any 6-digit code
      setIsLoading(false);
      navigate('/');
    },
    [code, navigate]
  );

  const handleChange = (index, value) => {
    // Only allow digits
    if (value && !/^\d$/.test(value)) return;

    const newCode = [...code];
    newCode[index] = value;
    setCode(newCode);
    setError('');

    if (value && index < CODE_LENGTH - 1) {
      // Auto-focus next
      inputRefs.current[index + 1]?.focus();
    }

    // Auto-submit when all filled
    if (value && index === CODE_LENGTH - 1 && newCode.every((d) => d !== '')) {
      handleVerify(newCode.join(''));
    }
  };

  const handleKeyDown = (index, e) => {
    if (e.key === 'Backspace') {
      if (!code[index] && index > 0) {
        // Move focus to previous input and clear it
        const newCode = [...code];
        newCode[index - 1] = '';
        setCode(newCode);
        inputRefs.current[index - 1]?.focus();
      }
    }
    if (e.key === 'ArrowLeft' && index > 0) {
      inputRefs.current[index - 1]?.focus();
    }
    if (e.key === 'ArrowRight' && index < CODE_LENGTH - 1) {
      inputRefs.current[index + 1]?.focus();
    }
  };

  const handlePaste = (e) => {
    e.preventDefault();
    const pasted = e.clipboardData.getData('text').replace(/\D/g, '').slice(0, CODE_LENGTH);
    if (!pasted) return;

    const newCode = [...code];
    for (let i = 0; i < pasted.length; i++) {
      newCode[i] = pasted[i];
    }
    setCode(newCode);

    // Focus the next empty input or the last
    const nextEmpty = newCode.findIndex((d) => d === '');
    inputRefs.current[nextEmpty !== -1 ? nextEmpty : CODE_LENGTH - 1]?.focus();

    // Auto-submit if complete
    if (newCode.every((d) => d !== '')) {
      handleVerify(newCode.join(''));
    }
  };

  const handleResend = async () => {
    setCanResend(false);
    setCountdown(RESEND_DELAY);
    setCode(Array(CODE_LENGTH).fill(''));
    setError('');
    inputRefs.current[0]?.focus();
    // Simulate resend
    await new Promise((r) => setTimeout(r, 500));
  };

  const formatCountdown = (s) => {
    const mins = Math.floor(s / 60);
    const secs = s % 60;
    return `${mins}:${secs.toString().padStart(2, '0')}`;
  };

  const isFilled = code.every((d) => d !== '');

  return (
    <AuthLayout>
      <div className="text-center mb-8">
        <div className="flex items-center justify-center w-14 h-14 rounded-2xl bg-[var(--lf-primary-subtle)] mx-auto mb-5">
          <ShieldCheck className="w-7 h-7 text-[var(--lf-primary)]" />
        </div>
        <h2 className="text-2xl font-bold text-[var(--lf-text)] mb-1.5">Verify your identity</h2>
        <p className="text-[var(--lf-text-secondary)] text-sm">
          We sent a 6-digit code to your email
        </p>
      </div>

      {error && (
        <div className="mb-6 px-4 py-3 rounded-xl bg-[var(--lf-danger-subtle)] border border-[var(--lf-danger)]/20 text-[var(--lf-danger)] text-sm text-center">
          {error}
        </div>
      )}

      {/* OTP Inputs */}
      <div className="flex justify-center gap-3 mb-8" onPaste={handlePaste}>
        {code.map((digit, i) => (
          <input
            key={i}
            ref={(el) => (inputRefs.current[i] = el)}
            type="text"
            inputMode="numeric"
            maxLength={1}
            value={digit}
            onChange={(e) => handleChange(i, e.target.value)}
            onKeyDown={(e) => handleKeyDown(i, e)}
            className={`w-12 h-14 text-center text-xl font-semibold bg-[var(--lf-input-bg)] border rounded-xl text-[var(--lf-text)] focus:outline-none transition-all duration-150 ${
              digit
                ? 'border-[var(--lf-primary)] shadow-[0_0_0_1px_var(--lf-primary)]'
                : 'border-[var(--lf-border)] focus:border-[var(--lf-primary)]'
            }`}
            aria-label={`Digit ${i + 1}`}
          />
        ))}
      </div>

      {/* Verify Button */}
      <button
        onClick={() => handleVerify()}
        disabled={!isFilled || isLoading}
        className="w-full bg-[var(--lf-primary)] hover:bg-[var(--lf-primary-hover)] text-white rounded-xl py-3 font-semibold text-sm transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
      >
        {isLoading ? (
          <span className="flex items-center justify-center gap-2">
            <span className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
            Verifying…
          </span>
        ) : (
          'Verify'
        )}
      </button>

      {/* Resend */}
      <div className="text-center mt-6">
        {canResend ? (
          <button
            onClick={handleResend}
            className="text-sm text-[var(--lf-primary)] hover:text-[var(--lf-primary-hover)] font-medium transition-colors"
          >
            Resend code
          </button>
        ) : (
          <p className="text-sm text-[var(--lf-text-tertiary)]">
            Resend code in{' '}
            <span className="text-[var(--lf-text-secondary)] font-medium">{formatCountdown(countdown)}</span>
          </p>
        )}
      </div>

      {/* Back to login */}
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
