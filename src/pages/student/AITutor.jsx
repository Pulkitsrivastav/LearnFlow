import { useState, useRef, useEffect } from 'react';
import { Bot, Send, Sparkles, Code, FileText, HelpCircle, BookOpen, Lightbulb, Mic, Plus, MessageSquare, Clock, ChevronLeft } from 'lucide-react';
import { useAuth } from '../../contexts/AuthContext';

const SUGGESTED_PROMPTS = [
  { icon: Lightbulb, label: 'Explain a concept', prompt: 'Explain the concept of closures in JavaScript with examples' },
  { icon: HelpCircle, label: 'Generate a quiz', prompt: 'Generate a 5-question quiz on React hooks' },
  { icon: FileText, label: 'Summarize notes', prompt: 'Summarize the key concepts of machine learning algorithms' },
  { icon: Code, label: 'Help with code', prompt: 'Help me debug this Python function that calculates fibonacci numbers' },
  { icon: BookOpen, label: 'Study plan', prompt: 'Create a 4-week study plan for learning TypeScript' },
  { icon: Sparkles, label: 'Practice problems', prompt: 'Give me 5 practice problems on data structures' },
];

const AI_RESPONSES = [
  `## Closures in JavaScript

A **closure** is a function that has access to variables from its outer (enclosing) function scope, even after the outer function has returned.

### How it works:
When a function is created, it captures a reference to its surrounding lexical environment. This means inner functions can access variables declared in outer functions.

\`\`\`javascript
function createCounter() {
  let count = 0; // This variable is "closed over"
  
  return {
    increment: () => ++count,
    getCount: () => count
  };
}

const counter = createCounter();
counter.increment(); // 1
counter.increment(); // 2
counter.getCount(); // 2
\`\`\`

### Key Points:
1. **Data Privacy** — Closures enable private variables
2. **State Preservation** — They maintain state between function calls
3. **Factory Functions** — Perfect for creating specialized functions

### Common Use Cases:
- Event handlers
- Callbacks
- Module pattern
- Currying and partial application

Would you like me to dive deeper into any of these concepts?`,

  `## React Hooks Quiz 🧪

**Question 1:** What hook would you use to perform side effects in a component?
- A) useRef
- B) useEffect ✅
- C) useMemo
- D) useCallback

**Question 2:** What does \`useState\` return?
- A) The current state value
- B) A function to update state
- C) An array with state and setter ✅
- D) An object with state properties

**Question 3:** When should you use \`useMemo\`?
- A) For every calculation
- B) For expensive computations that shouldn't re-run unnecessarily ✅
- C) For storing DOM references
- D) For handling events

**Question 4:** What's the purpose of the dependency array in \`useEffect\`?
- A) To list all state variables
- B) To control when the effect re-runs ✅
- C) To pass props to children
- D) To memoize the effect

**Question 5:** Which hook persists a value across renders without causing re-renders?
- A) useState
- B) useReducer  
- C) useRef ✅
- D) useContext

Score: Let me know your answers, and I'll provide detailed explanations!`,

  `Great question! Let me help you create a comprehensive study plan.

## 📋 4-Week TypeScript Study Plan

### Week 1: Foundations
- **Day 1-2:** Basic types (string, number, boolean, array, tuple)
- **Day 3-4:** Interfaces and Type Aliases
- **Day 5:** Enums and Literal Types
- **Weekend:** Build a simple CLI tool with TypeScript

### Week 2: Intermediate Concepts
- **Day 1-2:** Generics and Utility Types
- **Day 3-4:** Union & Intersection Types, Type Guards
- **Day 5:** Modules and Namespaces
- **Weekend:** Convert a JavaScript project to TypeScript

### Week 3: Advanced Patterns
- **Day 1-2:** Conditional Types, Mapped Types
- **Day 3-4:** Decorators, Mixins
- **Day 5:** Declaration Files (.d.ts)
- **Weekend:** Build a type-safe API client

### Week 4: Real-World Application
- **Day 1-2:** TypeScript with React (Props, Hooks, Context)
- **Day 3-4:** Testing TypeScript, Error Handling patterns
- **Day 5:** Performance & Best Practices
- **Weekend:** Final project — Full-stack app with TypeScript

> 💡 **Tip:** Spend 2-3 hours daily. Practice on TypeScript Playground between sessions.

Would you like me to elaborate on any specific week?`,
];

const CHAT_HISTORY = [
  { id: '1', title: 'JavaScript Closures', timestamp: '2 hours ago', preview: 'Explain the concept of closures...' },
  { id: '2', title: 'React Performance', timestamp: 'Yesterday', preview: 'How to optimize React app...' },
  { id: '3', title: 'Python Data Structures', timestamp: '2 days ago', preview: 'Compare lists vs tuples...' },
  { id: '4', title: 'SQL Query Optimization', timestamp: '3 days ago', preview: 'How to speed up complex...' },
  { id: '5', title: 'CSS Grid Layout', timestamp: 'Last week', preview: 'Create responsive layouts with...' },
];

function TypingIndicator() {
  return (
    <div className="flex items-start gap-3 animate-fade-in">
      <div className="w-8 h-8 rounded-xl bg-[var(--lf-accent-subtle)] flex items-center justify-center flex-shrink-0">
        <Bot className="w-4 h-4 text-[var(--lf-accent)]" />
      </div>
      <div className="bg-[var(--lf-card)] border border-[var(--lf-border)] rounded-2xl rounded-bl-sm px-4 py-3">
        <div className="flex gap-1.5">
          {[0, 1, 2].map(i => (
            <span
              key={i}
              className="w-2 h-2 rounded-full bg-[var(--lf-text-tertiary)]"
              style={{ animation: `typing-dot 1.4s infinite`, animationDelay: `${i * 0.2}s` }}
            />
          ))}
        </div>
      </div>
    </div>
  );
}

function MessageBubble({ message }) {
  const isUser = message.role === 'user';

  const renderContent = (content) => {
    // Simple markdown-like rendering
    const parts = content.split(/(```[\s\S]*?```)/g);
    return parts.map((part, i) => {
      if (part.startsWith('```')) {
        const code = part.replace(/```\w*\n?/g, '').replace(/```$/g, '');
        return (
          <pre key={i} className="bg-[var(--lf-bg)] border border-[var(--lf-border)] rounded-xl p-4 my-3 overflow-x-auto">
            <code className="text-sm text-[var(--lf-text)] font-mono">{code}</code>
          </pre>
        );
      }

      const lines = part.split('\n');
      return lines.map((line, j) => {
        if (line.startsWith('## ')) return <h2 key={`${i}-${j}`} className="text-lg font-bold text-[var(--lf-text)] mt-4 mb-2">{line.replace('## ', '')}</h2>;
        if (line.startsWith('### ')) return <h3 key={`${i}-${j}`} className="text-base font-semibold text-[var(--lf-text)] mt-3 mb-1">{line.replace('### ', '')}</h3>;
        if (line.startsWith('**') && line.endsWith('**')) return <p key={`${i}-${j}`} className="font-semibold my-1">{line.replace(/\*\*/g, '')}</p>;
        if (line.startsWith('- ')) return <li key={`${i}-${j}`} className="ml-4 text-sm text-[var(--lf-text-secondary)] list-disc">{line.replace('- ', '').replace(/\*\*(.*?)\*\*/g, '$1')}</li>;
        if (line.startsWith('> ')) return <blockquote key={`${i}-${j}`} className="border-l-2 border-[var(--lf-primary)] pl-3 my-2 text-sm text-[var(--lf-text-secondary)] italic">{line.replace('> ', '').replace(/💡/g, '💡')}</blockquote>;
        if (line.trim() === '') return <br key={`${i}-${j}`} />;
        return <p key={`${i}-${j}`} className="text-sm leading-relaxed">{line.replace(/`([^`]+)`/g, '`$1`').replace(/\*\*(.*?)\*\*/g, '$1')}</p>;
      });
    });
  };

  if (isUser) {
    return (
      <div className="flex justify-end animate-fade-in">
        <div className="max-w-[75%] bg-[var(--lf-primary)] text-white rounded-2xl rounded-br-sm px-5 py-3">
          <p className="text-sm leading-relaxed">{message.content}</p>
          <p className="text-[10px] text-white/60 mt-1.5 text-right">{message.timestamp}</p>
        </div>
      </div>
    );
  }

  return (
    <div className="flex items-start gap-3 animate-fade-in">
      <div className="w-8 h-8 rounded-xl bg-[var(--lf-accent-subtle)] flex items-center justify-center flex-shrink-0 mt-0.5">
        <Bot className="w-4 h-4 text-[var(--lf-accent)]" />
      </div>
      <div className="max-w-[80%] bg-[var(--lf-card)] border border-[var(--lf-border)] rounded-2xl rounded-bl-sm px-5 py-3">
        <div className="text-[var(--lf-text)]">{renderContent(message.content)}</div>
        <p className="text-[10px] text-[var(--lf-text-tertiary)] mt-2">{message.timestamp}</p>
      </div>
    </div>
  );
}

export default function AITutor() {
  const { user } = useAuth();
  const [messages, setMessages] = useState([]);
  const [input, setInput] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const [showHistory, setShowHistory] = useState(false);
  const messagesEndRef = useRef(null);
  const inputRef = useRef(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages, isTyping]);

  const sendMessage = async (content) => {
    if (!content.trim()) return;

    const userMessage = {
      id: Date.now().toString(),
      role: 'user',
      content: content.trim(),
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
    };

    setMessages(prev => [...prev, userMessage]);
    setInput('');
    setIsTyping(true);

    // Simulate AI response
    await new Promise(r => setTimeout(r, 1500 + Math.random() * 1500));

    const responseIdx = messages.length % AI_RESPONSES.length;
    const aiMessage = {
      id: (Date.now() + 1).toString(),
      role: 'assistant',
      content: AI_RESPONSES[responseIdx],
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
    };

    setIsTyping(false);
    setMessages(prev => [...prev, aiMessage]);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    sendMessage(input);
  };

  const handlePromptClick = (prompt) => {
    sendMessage(prompt);
  };

  const startNewChat = () => {
    setMessages([]);
    setShowHistory(false);
  };

  return (
    <div className="max-w-7xl mx-auto h-[calc(100vh-8rem)] flex gap-0 animate-fade-in">
      {/* History Sidebar */}
      <div className={`${showHistory ? 'flex' : 'hidden'} lg:flex flex-col w-72 bg-[var(--lf-card)] border border-[var(--lf-border)] rounded-2xl mr-4 overflow-hidden flex-shrink-0`}>
        <div className="p-4 border-b border-[var(--lf-border)]">
          <button
            onClick={startNewChat}
            className="w-full flex items-center justify-center gap-2 bg-[var(--lf-primary)] hover:bg-[var(--lf-primary-hover)] text-white rounded-xl py-2.5 text-sm font-medium transition-colors"
          >
            <Plus className="w-4 h-4" />
            New Chat
          </button>
        </div>
        <div className="flex-1 overflow-y-auto p-2">
          <p className="text-xs font-medium text-[var(--lf-text-tertiary)] px-3 py-2 uppercase tracking-wider">Recent</p>
          {CHAT_HISTORY.map(chat => (
            <button
              key={chat.id}
              className="w-full text-left px-3 py-3 rounded-xl hover:bg-[var(--lf-hover)] transition-colors group"
            >
              <div className="flex items-start gap-2">
                <MessageSquare className="w-4 h-4 text-[var(--lf-text-tertiary)] mt-0.5 flex-shrink-0" />
                <div className="min-w-0">
                  <p className="text-sm font-medium text-[var(--lf-text)] truncate">{chat.title}</p>
                  <p className="text-xs text-[var(--lf-text-tertiary)] mt-0.5 flex items-center gap-1">
                    <Clock className="w-3 h-3" />
                    {chat.timestamp}
                  </p>
                </div>
              </div>
            </button>
          ))}
        </div>
      </div>

      {/* Chat Area */}
      <div className="flex-1 flex flex-col bg-[var(--lf-card)] border border-[var(--lf-border)] rounded-2xl overflow-hidden">
        {/* Header */}
        <div className="px-5 py-4 border-b border-[var(--lf-border)] flex items-center justify-between">
          <div className="flex items-center gap-3">
            <button
              onClick={() => setShowHistory(!showHistory)}
              className="lg:hidden w-8 h-8 rounded-lg flex items-center justify-center hover:bg-[var(--lf-hover)] transition-colors"
            >
              <ChevronLeft className="w-5 h-5 text-[var(--lf-text-secondary)]" />
            </button>
            <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-[var(--lf-primary)] to-[var(--lf-accent)] flex items-center justify-center">
              <Bot className="w-5 h-5 text-white" />
            </div>
            <div>
              <h2 className="font-semibold text-[var(--lf-text)]">AI Tutor</h2>
              <p className="text-xs text-[var(--lf-success)] flex items-center gap-1">
                <span className="w-1.5 h-1.5 rounded-full bg-[var(--lf-success)] inline-block" />
                Online
              </p>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <button className="w-8 h-8 rounded-lg flex items-center justify-center hover:bg-[var(--lf-hover)] transition-colors" title="Voice input">
              <Mic className="w-4 h-4 text-[var(--lf-text-secondary)]" />
            </button>
          </div>
        </div>

        {/* Messages */}
        <div className="flex-1 overflow-y-auto p-5 space-y-5">
          {messages.length === 0 ? (
            <div className="h-full flex flex-col items-center justify-center text-center px-4">
              <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-[var(--lf-primary)] to-[var(--lf-accent)] flex items-center justify-center mb-6">
                <Sparkles className="w-8 h-8 text-white" />
              </div>
              <h2 className="text-xl font-bold text-[var(--lf-text)] mb-2">How can I help you learn?</h2>
              <p className="text-sm text-[var(--lf-text-secondary)] mb-8 max-w-md">
                I can explain concepts, generate quizzes, help with code, create study plans, and more.
              </p>
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 max-w-2xl w-full">
                {SUGGESTED_PROMPTS.map((p, i) => (
                  <button
                    key={i}
                    onClick={() => handlePromptClick(p.prompt)}
                    className="flex flex-col items-center gap-2 p-4 bg-[var(--lf-bg)] border border-[var(--lf-border)] rounded-xl hover:border-[var(--lf-primary)] transition-all duration-200 text-left group"
                  >
                    <p.icon className="w-5 h-5 text-[var(--lf-text-tertiary)] group-hover:text-[var(--lf-primary)] transition-colors" />
                    <span className="text-xs font-medium text-[var(--lf-text-secondary)] group-hover:text-[var(--lf-text)] text-center">
                      {p.label}
                    </span>
                  </button>
                ))}
              </div>
            </div>
          ) : (
            <>
              {messages.map(msg => (
                <MessageBubble key={msg.id} message={msg} />
              ))}
              {isTyping && <TypingIndicator />}
            </>
          )}
          <div ref={messagesEndRef} />
        </div>

        {/* Input */}
        <div className="p-4 border-t border-[var(--lf-border)]">
          <form onSubmit={handleSubmit} className="flex items-center gap-3">
            <div className="flex-1 relative">
              <input
                ref={inputRef}
                type="text"
                value={input}
                onChange={e => setInput(e.target.value)}
                placeholder="Ask me anything..."
                className="w-full bg-[var(--lf-bg)] border border-[var(--lf-border)] rounded-xl px-4 py-3 pr-12 text-sm text-[var(--lf-text)] placeholder-[var(--lf-text-tertiary)] focus:border-[var(--lf-primary)] focus:outline-none transition-colors"
                disabled={isTyping}
              />
            </div>
            <button
              type="submit"
              disabled={!input.trim() || isTyping}
              className="w-11 h-11 rounded-xl bg-[var(--lf-primary)] hover:bg-[var(--lf-primary-hover)] text-white flex items-center justify-center transition-colors disabled:opacity-40 disabled:cursor-not-allowed flex-shrink-0"
            >
              <Send className="w-4 h-4" />
            </button>
          </form>
          <p className="text-[10px] text-[var(--lf-text-tertiary)] text-center mt-2">
            AI Tutor can make mistakes. Verify important information.
          </p>
        </div>
      </div>
    </div>
  );
}
