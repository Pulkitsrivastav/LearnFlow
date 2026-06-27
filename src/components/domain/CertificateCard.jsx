import { Award, Download, Share2 } from 'lucide-react';

export default function CertificateCard({ certificate }) {
  const formattedDate = new Date(certificate.completionDate).toLocaleDateString('en-US', {
    month: 'long',
    day: 'numeric',
    year: 'numeric',
  });

  return (
    <div className="bg-[var(--lf-card)] border border-[var(--lf-border)] rounded-2xl overflow-hidden transition-all duration-200 hover:shadow-[var(--lf-shadow-lg)] hover:border-[var(--lf-primary)]">
      {/* Decorative Top Border */}
      <div className="h-1.5 bg-gradient-to-r from-[var(--lf-primary)] via-[var(--lf-accent)] to-[var(--lf-primary)]" />

      <div className="p-6">
        {/* Award Icon */}
        <div className="flex items-center justify-center mb-4">
          <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-amber-400/20 to-amber-600/20 flex items-center justify-center">
            <Award className="w-7 h-7 text-amber-500" />
          </div>
        </div>

        {/* Course Title */}
        <h3 className="font-semibold text-[var(--lf-text)] text-center text-sm mb-1 line-clamp-2">
          {certificate.courseTitle}
        </h3>

        {/* Completion Date */}
        <p className="text-xs text-[var(--lf-text-secondary)] text-center mb-1">
          Completed {formattedDate}
        </p>

        {/* Credential ID */}
        <p className="text-[10px] text-[var(--lf-text-tertiary)] text-center font-mono mb-5">
          ID: {certificate.credentialId}
        </p>

        {/* Divider */}
        <div className="border-t border-[var(--lf-border-subtle)] mb-4" />

        {/* Action Buttons */}
        <div className="flex items-center gap-2">
          <button className="flex-1 flex items-center justify-center gap-2 px-3 py-2 rounded-xl bg-[var(--lf-primary)] text-white text-xs font-medium hover:bg-[var(--lf-primary-hover)] transition-colors">
            <Download className="w-3.5 h-3.5" />
            Download
          </button>
          <button className="flex items-center justify-center w-9 h-9 rounded-xl bg-[var(--lf-hover)] text-[var(--lf-text-secondary)] hover:text-[var(--lf-text)] hover:bg-[var(--lf-active)] transition-colors">
            <Share2 className="w-4 h-4" />
          </button>
        </div>
      </div>
    </div>
  );
}
