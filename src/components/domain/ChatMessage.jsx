import { Bot, User } from 'lucide-react';

function formatTime(timestamp) {
  if (!timestamp) return '';
  const date = new Date(timestamp);
  return date.toLocaleTimeString('en-US', { hour: 'numeric', minute: '2-digit', hour12: true });
}

function renderContent(content) {
  // Split content by code blocks (```...```)
  const parts = content.split(/(```[\s\S]*?```)/g);

  return parts.map((part, index) => {
    if (part.startsWith('```') && part.endsWith('```')) {
      // Extract language and code
      const lines = part.slice(3, -3).split('\n');
      const language = lines[0]?.trim() || '';
      const code = language ? lines.slice(1).join('\n') : lines.join('\n');

      return (
        <pre
          key={index}
          className="my-2 p-3 rounded-xl bg-[var(--lf-bg)] border border-[var(--lf-border-subtle)] overflow-x-auto"
        >
          {language && (
            <div className="text-[10px] text-[var(--lf-text-tertiary)] uppercase tracking-wider mb-1.5 font-medium">
              {language}
            </div>
          )}
          <code className="text-xs font-mono text-[var(--lf-text)] leading-relaxed whitespace-pre">
            {code}
          </code>
        </pre>
      );
    }

    // Regular text — handle inline code with backticks
    const inlineParts = part.split(/(`[^`]+`)/g);
    return (
      <span key={index}>
        {inlineParts.map((inline, i) => {
          if (inline.startsWith('`') && inline.endsWith('`')) {
            return (
              <code
                key={i}
                className="px-1.5 py-0.5 rounded-md bg-[var(--lf-hover)] text-[var(--lf-primary)] text-xs font-mono"
              >
                {inline.slice(1, -1)}
              </code>
            );
          }
          return <span key={i}>{inline}</span>;
        })}
      </span>
    );
  });
}

export default function ChatMessage({ message }) {
  const isUser = message.role === 'user';

  return (
    <div className={`flex gap-3 ${isUser ? 'flex-row-reverse' : 'flex-row'}`}>
      {/* Avatar */}
      <div className="flex-shrink-0">
        {isUser ? (
          <div className="w-8 h-8 rounded-full bg-[var(--lf-primary)] flex items-center justify-center">
            <User className="w-4 h-4 text-white" />
          </div>
        ) : (
          <div className="w-8 h-8 rounded-full bg-[var(--lf-accent-subtle)] flex items-center justify-center">
            <Bot className="w-4 h-4 text-[var(--lf-accent)]" />
          </div>
        )}
      </div>

      {/* Bubble */}
      <div className={`max-w-[80%] ${isUser ? 'items-end' : 'items-start'}`}>
        <div
          className={`px-4 py-3 text-sm leading-relaxed ${
            isUser
              ? 'bg-[var(--lf-primary)] text-white rounded-2xl rounded-br-sm'
              : 'bg-[var(--lf-card)] border border-[var(--lf-border)] text-[var(--lf-text)] rounded-2xl rounded-bl-sm'
          }`}
        >
          {renderContent(message.content)}
        </div>

        {/* Timestamp */}
        {message.timestamp && (
          <p className={`text-[10px] text-[var(--lf-text-tertiary)] mt-1 ${isUser ? 'text-right' : 'text-left'}`}>
            {formatTime(message.timestamp)}
          </p>
        )}
      </div>
    </div>
  );
}
