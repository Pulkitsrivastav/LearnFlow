import{c as f,u as T,r as l,j as e,M as D,i as W,b as h,e as P,F as M,B as $}from"./index-C7UrWsoh.js";import{P as A}from"./plus-CO5e2SQV.js";import{C as I}from"./clock-B6Qs_Cvf.js";import{S as b}from"./sparkles-DLDmlK1W.js";import{S as R}from"./send-CrUH6Hgf.js";/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const E=[["path",{d:"m16 18 6-6-6-6",key:"eg8j8"}],["path",{d:"m8 6-6 6 6 6",key:"ppft3o"}]],B=f("code",E);/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const H=[["path",{d:"M15 14c.2-1 .7-1.7 1.5-2.5 1-.9 1.5-2.2 1.5-3.5A6 6 0 0 0 6 8c0 1 .2 2.2 1.5 3.5.7.7 1.3 1.5 1.5 2.5",key:"1gvzjb"}],["path",{d:"M9 18h6",key:"x1upvd"}],["path",{d:"M10 22h4",key:"ceow96"}]],F=f("lightbulb",H);/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const z=[["path",{d:"M12 2a3 3 0 0 0-3 3v7a3 3 0 0 0 6 0V5a3 3 0 0 0-3-3Z",key:"131961"}],["path",{d:"M19 10v2a7 7 0 0 1-14 0v-2",key:"1vc78b"}],["line",{x1:"12",x2:"12",y1:"19",y2:"22",key:"x3vr5v"}]],L=f("mic",z),G=[{icon:F,label:"Explain a concept",prompt:"Explain the concept of closures in JavaScript with examples"},{icon:P,label:"Generate a quiz",prompt:"Generate a 5-question quiz on React hooks"},{icon:M,label:"Summarize notes",prompt:"Summarize the key concepts of machine learning algorithms"},{icon:B,label:"Help with code",prompt:"Help me debug this Python function that calculates fibonacci numbers"},{icon:$,label:"Study plan",prompt:"Create a 4-week study plan for learning TypeScript"},{icon:b,label:"Practice problems",prompt:"Give me 5 practice problems on data structures"}],y=[`## Closures in JavaScript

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

Would you like me to dive deeper into any of these concepts?`,`## React Hooks Quiz 🧪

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

Score: Let me know your answers, and I'll provide detailed explanations!`,`Great question! Let me help you create a comprehensive study plan.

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

Would you like me to elaborate on any specific week?`],_=[{id:"1",title:"JavaScript Closures",timestamp:"2 hours ago",preview:"Explain the concept of closures..."},{id:"2",title:"React Performance",timestamp:"Yesterday",preview:"How to optimize React app..."},{id:"3",title:"Python Data Structures",timestamp:"2 days ago",preview:"Compare lists vs tuples..."},{id:"4",title:"SQL Query Optimization",timestamp:"3 days ago",preview:"How to speed up complex..."},{id:"5",title:"CSS Grid Layout",timestamp:"Last week",preview:"Create responsive layouts with..."}];function Q(){return e.jsxs("div",{className:"flex items-start gap-3 animate-fade-in",children:[e.jsx("div",{className:"w-8 h-8 rounded-xl bg-[var(--lf-accent-subtle)] flex items-center justify-center flex-shrink-0",children:e.jsx(h,{className:"w-4 h-4 text-[var(--lf-accent)]"})}),e.jsx("div",{className:"bg-[var(--lf-card)] border border-[var(--lf-border)] rounded-2xl rounded-bl-sm px-4 py-3",children:e.jsx("div",{className:"flex gap-1.5",children:[0,1,2].map(n=>e.jsx("span",{className:"w-2 h-2 rounded-full bg-[var(--lf-text-tertiary)]",style:{animation:"typing-dot 1.4s infinite",animationDelay:`${n*.2}s`}},n))})})]})}function q({message:n}){const o=n.role==="user",c=d=>d.split(/(```[\s\S]*?```)/g).map((i,s)=>{if(i.startsWith("```")){const r=i.replace(/```\w*\n?/g,"").replace(/```$/g,"");return e.jsx("pre",{className:"bg-[var(--lf-bg)] border border-[var(--lf-border)] rounded-xl p-4 my-3 overflow-x-auto",children:e.jsx("code",{className:"text-sm text-[var(--lf-text)] font-mono",children:r})},s)}return i.split(`
`).map((r,a)=>r.startsWith("## ")?e.jsx("h2",{className:"text-lg font-bold text-[var(--lf-text)] mt-4 mb-2",children:r.replace("## ","")},`${s}-${a}`):r.startsWith("### ")?e.jsx("h3",{className:"text-base font-semibold text-[var(--lf-text)] mt-3 mb-1",children:r.replace("### ","")},`${s}-${a}`):r.startsWith("**")&&r.endsWith("**")?e.jsx("p",{className:"font-semibold my-1",children:r.replace(/\*\*/g,"")},`${s}-${a}`):r.startsWith("- ")?e.jsx("li",{className:"ml-4 text-sm text-[var(--lf-text-secondary)] list-disc",children:r.replace("- ","").replace(/\*\*(.*?)\*\*/g,"$1")},`${s}-${a}`):r.startsWith("> ")?e.jsx("blockquote",{className:"border-l-2 border-[var(--lf-primary)] pl-3 my-2 text-sm text-[var(--lf-text-secondary)] italic",children:r.replace("> ","").replace(/💡/g,"💡")},`${s}-${a}`):r.trim()===""?e.jsx("br",{},`${s}-${a}`):e.jsx("p",{className:"text-sm leading-relaxed",children:r.replace(/`([^`]+)`/g,"`$1`").replace(/\*\*(.*?)\*\*/g,"$1")},`${s}-${a}`))});return o?e.jsx("div",{className:"flex justify-end animate-fade-in",children:e.jsxs("div",{className:"max-w-[75%] bg-[var(--lf-primary)] text-white rounded-2xl rounded-br-sm px-5 py-3",children:[e.jsx("p",{className:"text-sm leading-relaxed",children:n.content}),e.jsx("p",{className:"text-[10px] text-white/60 mt-1.5 text-right",children:n.timestamp})]})}):e.jsxs("div",{className:"flex items-start gap-3 animate-fade-in",children:[e.jsx("div",{className:"w-8 h-8 rounded-xl bg-[var(--lf-accent-subtle)] flex items-center justify-center flex-shrink-0 mt-0.5",children:e.jsx(h,{className:"w-4 h-4 text-[var(--lf-accent)]"})}),e.jsxs("div",{className:"max-w-[80%] bg-[var(--lf-card)] border border-[var(--lf-border)] rounded-2xl rounded-bl-sm px-5 py-3",children:[e.jsx("div",{className:"text-[var(--lf-text)]",children:c(n.content)}),e.jsx("p",{className:"text-[10px] text-[var(--lf-text-tertiary)] mt-2",children:n.timestamp})]})]})}function K(){const{user:n}=T(),[o,c]=l.useState([]),[d,p]=l.useState(""),[i,s]=l.useState(!1),[x,r]=l.useState(!1),a=l.useRef(null),g=l.useRef(null),j=()=>{var t;(t=a.current)==null||t.scrollIntoView({behavior:"smooth"})};l.useEffect(()=>{j()},[o,i]);const v=async t=>{if(!t.trim())return;const u={id:Date.now().toString(),role:"user",content:t.trim(),timestamp:new Date().toLocaleTimeString([],{hour:"2-digit",minute:"2-digit"})};c(m=>[...m,u]),p(""),s(!0),await new Promise(m=>setTimeout(m,1500+Math.random()*1500));const S=o.length%y.length,C={id:(Date.now()+1).toString(),role:"assistant",content:y[S],timestamp:new Date().toLocaleTimeString([],{hour:"2-digit",minute:"2-digit"})};s(!1),c(m=>[...m,C])},w=t=>{t.preventDefault(),v(d)},N=t=>{v(t)},k=()=>{c([]),r(!1)};return e.jsxs("div",{className:"max-w-7xl mx-auto h-[calc(100vh-8rem)] flex gap-0 animate-fade-in",children:[e.jsxs("div",{className:`${x?"flex":"hidden"} lg:flex flex-col w-72 bg-[var(--lf-card)] border border-[var(--lf-border)] rounded-2xl mr-4 overflow-hidden flex-shrink-0`,children:[e.jsx("div",{className:"p-4 border-b border-[var(--lf-border)]",children:e.jsxs("button",{onClick:k,className:"w-full flex items-center justify-center gap-2 bg-[var(--lf-primary)] hover:bg-[var(--lf-primary-hover)] text-white rounded-xl py-2.5 text-sm font-medium transition-colors",children:[e.jsx(A,{className:"w-4 h-4"}),"New Chat"]})}),e.jsxs("div",{className:"flex-1 overflow-y-auto p-2",children:[e.jsx("p",{className:"text-xs font-medium text-[var(--lf-text-tertiary)] px-3 py-2 uppercase tracking-wider",children:"Recent"}),_.map(t=>e.jsx("button",{className:"w-full text-left px-3 py-3 rounded-xl hover:bg-[var(--lf-hover)] transition-colors group",children:e.jsxs("div",{className:"flex items-start gap-2",children:[e.jsx(D,{className:"w-4 h-4 text-[var(--lf-text-tertiary)] mt-0.5 flex-shrink-0"}),e.jsxs("div",{className:"min-w-0",children:[e.jsx("p",{className:"text-sm font-medium text-[var(--lf-text)] truncate",children:t.title}),e.jsxs("p",{className:"text-xs text-[var(--lf-text-tertiary)] mt-0.5 flex items-center gap-1",children:[e.jsx(I,{className:"w-3 h-3"}),t.timestamp]})]})]})},t.id))]})]}),e.jsxs("div",{className:"flex-1 flex flex-col bg-[var(--lf-card)] border border-[var(--lf-border)] rounded-2xl overflow-hidden",children:[e.jsxs("div",{className:"px-5 py-4 border-b border-[var(--lf-border)] flex items-center justify-between",children:[e.jsxs("div",{className:"flex items-center gap-3",children:[e.jsx("button",{onClick:()=>r(!x),className:"lg:hidden w-8 h-8 rounded-lg flex items-center justify-center hover:bg-[var(--lf-hover)] transition-colors",children:e.jsx(W,{className:"w-5 h-5 text-[var(--lf-text-secondary)]"})}),e.jsx("div",{className:"w-9 h-9 rounded-xl bg-gradient-to-br from-[var(--lf-primary)] to-[var(--lf-accent)] flex items-center justify-center",children:e.jsx(h,{className:"w-5 h-5 text-white"})}),e.jsxs("div",{children:[e.jsx("h2",{className:"font-semibold text-[var(--lf-text)]",children:"AI Tutor"}),e.jsxs("p",{className:"text-xs text-[var(--lf-success)] flex items-center gap-1",children:[e.jsx("span",{className:"w-1.5 h-1.5 rounded-full bg-[var(--lf-success)] inline-block"}),"Online"]})]})]}),e.jsx("div",{className:"flex items-center gap-2",children:e.jsx("button",{className:"w-8 h-8 rounded-lg flex items-center justify-center hover:bg-[var(--lf-hover)] transition-colors",title:"Voice input",children:e.jsx(L,{className:"w-4 h-4 text-[var(--lf-text-secondary)]"})})})]}),e.jsxs("div",{className:"flex-1 overflow-y-auto p-5 space-y-5",children:[o.length===0?e.jsxs("div",{className:"h-full flex flex-col items-center justify-center text-center px-4",children:[e.jsx("div",{className:"w-16 h-16 rounded-2xl bg-gradient-to-br from-[var(--lf-primary)] to-[var(--lf-accent)] flex items-center justify-center mb-6",children:e.jsx(b,{className:"w-8 h-8 text-white"})}),e.jsx("h2",{className:"text-xl font-bold text-[var(--lf-text)] mb-2",children:"How can I help you learn?"}),e.jsx("p",{className:"text-sm text-[var(--lf-text-secondary)] mb-8 max-w-md",children:"I can explain concepts, generate quizzes, help with code, create study plans, and more."}),e.jsx("div",{className:"grid grid-cols-2 sm:grid-cols-3 gap-3 max-w-2xl w-full",children:G.map((t,u)=>e.jsxs("button",{onClick:()=>N(t.prompt),className:"flex flex-col items-center gap-2 p-4 bg-[var(--lf-bg)] border border-[var(--lf-border)] rounded-xl hover:border-[var(--lf-primary)] transition-all duration-200 text-left group",children:[e.jsx(t.icon,{className:"w-5 h-5 text-[var(--lf-text-tertiary)] group-hover:text-[var(--lf-primary)] transition-colors"}),e.jsx("span",{className:"text-xs font-medium text-[var(--lf-text-secondary)] group-hover:text-[var(--lf-text)] text-center",children:t.label})]},u))})]}):e.jsxs(e.Fragment,{children:[o.map(t=>e.jsx(q,{message:t},t.id)),i&&e.jsx(Q,{})]}),e.jsx("div",{ref:a})]}),e.jsxs("div",{className:"p-4 border-t border-[var(--lf-border)]",children:[e.jsxs("form",{onSubmit:w,className:"flex items-center gap-3",children:[e.jsx("div",{className:"flex-1 relative",children:e.jsx("input",{ref:g,type:"text",value:d,onChange:t=>p(t.target.value),placeholder:"Ask me anything...",className:"w-full bg-[var(--lf-bg)] border border-[var(--lf-border)] rounded-xl px-4 py-3 pr-12 text-sm text-[var(--lf-text)] placeholder-[var(--lf-text-tertiary)] focus:border-[var(--lf-primary)] focus:outline-none transition-colors",disabled:i})}),e.jsx("button",{type:"submit",disabled:!d.trim()||i,className:"w-11 h-11 rounded-xl bg-[var(--lf-primary)] hover:bg-[var(--lf-primary-hover)] text-white flex items-center justify-center transition-colors disabled:opacity-40 disabled:cursor-not-allowed flex-shrink-0",children:e.jsx(R,{className:"w-4 h-4"})})]}),e.jsx("p",{className:"text-[10px] text-[var(--lf-text-tertiary)] text-center mt-2",children:"AI Tutor can make mistakes. Verify important information."})]})]})]})}export{K as default};
