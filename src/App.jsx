import React, { useEffect, useRef, useState, useCallback } from 'react';
import * as THREE from 'three';
import {
  GraduationCap, Users, Database, Brain, Globe, Terminal, Settings,
  Mail, FileText, ArrowUpRight, Eye, Download, GitBranch,
  Menu, X, ChevronUp, Cpu, Sparkles, Server, Briefcase, Award, Copy, Check, Sun, Moon,
} from 'lucide-react';

const SITE = 'https://upendra-singh-tomar.vercel.app';
const cert = (name) => `${SITE}/certificates/${encodeURIComponent(name)}`;
const RESUME_URL = '/certificates/Upendra_Singh_Tomar_AIML_Engineer_Resume.pdf';
const FULLSTACK_RESUME_URL = '/certificates/Upendra_Singh_Tomar_FullStack_Developer_Resume.pdf';

const NAV_ITEMS = [
  { label: 'Home', id: 'hero' },
  { label: 'About', id: 'about' },
  { label: 'Projects', id: 'projects' },
  { label: 'Experience', id: 'experience' },
  { label: 'Certifications', id: 'certifications' },
  { label: 'Publications', id: 'publications' },
  { label: 'Contact', id: 'contact' },
];

function GitHubLogo(props) {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" {...props}>
      <path fill="currentColor" d="M12 2C6.48 2 2 6.58 2 12.27c0 4.5 2.87 8.32 6.84 9.68.5.1.68-.22.68-.49 0-.24-.01-.88-.01-1.72-2.78.61-3.37-1.35-3.37-1.35-.46-1.18-1.11-1.5-1.11-1.5-.91-.63.07-.62.07-.62 1 .07 1.53 1.03 1.53 1.03.9 1.56 2.34 1.11 2.91.85.09-.66.35-1.11.63-1.37-2.22-.26-4.56-1.14-4.56-5.08 0-1.12.4-2.04 1.05-2.75-.1-.26-.45-1.31.1-2.72 0 0 .85-.27 2.77 1.04a9.38 9.38 0 0 1 5.05 0c1.92-1.31 2.76-1.04 2.76-1.04.55 1.41.21 2.46.1 2.72.66.71 1.05 1.63 1.05 2.75 0 3.95-2.35 4.82-4.59 5.08.36.31.68.94.68 1.9 0 1.37-.01 2.47-.01 2.82 0 .27.18.6.69.49A10.25 10.25 0 0 0 22 12.27C22 6.58 17.52 2 12 2Z" />
    </svg>
  );
}

function LinkedInLogo(props) {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" {...props}>
      <path fill="currentColor" d="M6.94 8.5A1.94 1.94 0 1 1 6.94 4.6a1.94 1.94 0 0 1 0 3.9ZM5.25 9.8h3.38v11.2H5.25V9.8Zm6.68 0h3.24v1.53h.05c.45-.86 1.56-1.76 3.21-1.76 3.43 0 4.06 2.25 4.06 5.18V21h-3.38v-19.4h3.38v1.7h.05c.45-.85 1.55-1.75 3.2-1.75 3.43 0 4.6 2.26 4.6 5.19V21h-3.38v-18.3h-3.38v-.1c-.14.06-.31.12-.47.17-.37.18-.72.42-1.02.72-.7.7-1.18 1.72-1.18 3.22V21h-3.38V9.8Z" />
    </svg>
  );
}

function HuggingFaceLogo(props) {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" {...props}>
      <path fill="currentColor" d="M12 2.25c-5.38 0-9.75 4.37-9.75 9.75s4.37 9.75 9.75 9.75 9.75-4.37 9.75-9.75S17.38 2.25 12 2.25Zm-3.6 7.3a1.35 1.35 0 1 1 0 2.7 1.35 1.35 0 0 1 0-2.7Zm7.2 0a1.35 1.35 0 1 1 0 2.7 1.35 1.35 0 0 1 0-2.7Zm-7.32 4.88c.95 1.56 2.34 2.32 3.72 2.32s2.77-.76 3.72-2.32a.75.75 0 1 1 1.28.78c-1.22 2-3.04 3.04-5 3.04s-3.78-1.04-5-3.04a.75.75 0 1 1 1.28-.78Z" />
    </svg>
  );
}

const SOCIALS = [
  { label: 'GitHub', href: 'https://github.com/upendra-sin1100', icon: GitHubLogo },
  { label: 'LinkedIn', href: 'https://www.linkedin.com/in/upendra-singh-tomar-222a41312/', icon: LinkedInLogo },
  { label: 'Hugging Face', href: 'https://huggingface.co/UpendraTomar', icon: HuggingFaceLogo },
  { label: 'Email', href: 'mailto:upendratomar1100@gmail.com', icon: Mail },
];

const SKILLS = [
  {
    group: 'Machine Learning & AI', items: [
      { name: 'PyTorch', icon: Brain }, { name: 'LLM Pretraining & SFT', icon: Cpu },
      { name: 'Scikit-Learn', icon: Brain }, { name: 'Deep Learning', icon: Brain },
      { name: 'TensorFlow', icon: Brain }, { name: 'Keras', icon: Brain },
      { name: 'Hugging Face Transformers', icon: Sparkles }, { name: 'Unsloth', icon: Cpu },
      { name: 'PEFT (LoRA / QLoRA)', icon: Cpu },
    ]
  },
  {
    group: 'Data, NLP & Languages', items: [
      { name: 'Python', icon: Terminal }, { name: 'SQL', icon: Database },
      { name: 'JavaScript', icon: Terminal }, { name: 'Pandas', icon: Database },
      { name: 'NumPy', icon: Database }, { name: 'Tokenization', icon: Sparkles },
      { name: 'RAG', icon: Sparkles }, { name: 'Semantic Search', icon: Sparkles },
      { name: 'TF-IDF & Clustering', icon: Brain },
    ]
  },
  {
    group: 'Backend, Cloud & MLOps', items: [
      { name: 'FastAPI', icon: Settings }, { name: 'REST & Streaming APIs', icon: Settings },
      { name: 'PostgreSQL', icon: Database }, { name: 'Supabase', icon: Database },
      { name: 'NeonDB', icon: Database }, { name: 'PL/pgSQL', icon: Database },
      { name: 'Clerk Auth', icon: Settings }, { name: 'AWS EC2', icon: Server },
      { name: 'Docker', icon: Server }, { name: 'Nginx', icon: Server },
      { name: 'MLOps', icon: Cpu }, { name: 'Linux', icon: Terminal },
      { name: 'Streamlit', icon: Globe }, { name: 'Gradio', icon: Globe },
      { name: 'Vercel', icon: Globe },
    ]
  },
  {
    group: 'Frontend', items: [
      { name: 'React.js', icon: Globe }, { name: 'Next.js', icon: Globe },
      { name: 'Tailwind CSS', icon: Globe }, { name: 'Vite', icon: Globe },
    ]
  },
];

const STATS = [
  { value: 8, suffix: '+', label: 'Shipped AI & full-stack projects' },
  { value: 3, suffix: '', label: 'Open-source LLMs on Hugging Face' },
  { value: 2, suffix: '', label: 'Published research papers' },
  { value: 75, suffix: '%', label: 'NPTEL Big Data (Elite + Silver)' },
];

const TIMELINE = [
  {
    period: 'Sep 2026 — Present', title: 'Founder & Full-Stack Developer',
    org: 'SamkovAI · Remote · samkovai.me', icon: Briefcase,
    href: 'https://samkovai.me/',
    description: 'Founded and maintain a project-based virtual internship platform built with Next.js, React, Tailwind CSS, FastAPI, Clerk auth, and NeonDB — powering internship offers, task assignments, project submissions, and certificate generation.',
    chips: ['Next.js', 'React', 'FastAPI', 'Tailwind CSS', 'Clerk', 'NeonDB'],
  },
  {
    period: 'Sep 2023 — May 2027', title: 'B.Tech in Data Science',
    org: 'Institute of Technology and Management, Gwalior', icon: GraduationCap,
    description: "4th year, 7th semester undergraduate. Coursework spans programming in Python, data structures & algorithms, machine learning, deep learning, data science, and artificial intelligence — the foundation behind every system below.",
    chips: ['Python', 'DSA', 'Machine Learning', 'Deep Learning', 'Data Science', 'AI'],
  },
  {
    period: '2023 — 2025', title: 'Theater Performer',
    org: 'RGPV University · Central Zone AIU', icon: Users,
    description: 'Performed in 4 major productions for live audiences of 1,000+, and represented RGPV University at Central Zone AIU inter-university theater competitions.',
    chips: ['Performance', 'Collaboration', 'Live Audiences'],
  },
];

const CERTIFICATIONS = [
  { title: 'Big Data Computing — Elite + Silver (75%) · NPTEL IIT Kanpur', file: 'NOC26CS189S455600907.pdf', verify: 'https://beta.nptel.ac.in/verify/NOC-79E9-XHJ1-KSTA6' },
  { title: 'AI-ML Virtual Internship', file: 'UPENDRA SINGH TOMAR (AI-ML Virtual Internship).pdf' },
  { title: 'Android Developer Virtual Internship', file: 'UPENDRA SINGH TOMAR (Android Developer Virtual Internship).pdf' },
  { title: 'Data Analytic Virtual Internship', file: 'UPENDRA SINGH TOMAR (Data Analytic Virtual Internship).pdf' },
  { title: 'Data Analytics Process Automation Virtual Internship', file: 'UPENDRA SINGH TOMAR (Data Analytics Process Automation Virtual Internship).pdf' },
  { title: 'Python Full Stack Developer Virtual Internship', file: 'UPENDRA SINGH TOMAR (Python Full Stack Developer Virtual Internship).pdf' },
  { title: 'Research Paper on Data-Driven Sustainability', file: 'Upendra Singh Tomar (Resarch Paper on Data-Driven Sustainability) Certificate.pdf' },
  { title: 'Research Paper on Generative AI for Carbon Capture (MOFs)', file: 'Upenrda Singh Tomar (Research Paper on Generative AI for Carbon Capture Materials(MOFs) Certificate.pdf' },
];

const COURSEWORK = ['Programming in Python', 'Data Structures & Algorithms', 'Machine Learning', 'Deep Learning', 'Data Science', 'Artificial Intelligence'];

const PROJECT_FILTERS = [
  { id: 'all', label: 'All Work' },
  { id: 'aiml', label: 'AI & ML' },
  { id: 'llm', label: 'LLMs & RAG' },
  { id: 'fullstack', label: 'Full-Stack' },
];

const PROJECTS = [
  {
    title: 'Bilingual 30M LLM',
    period: 'December 2026',
    stack: ['PyTorch', 'Transformers', 'Custom BPE (24K)', 'SFT', 'Gradio'],
    description: 'Trained a 30.46M-parameter Llama-style language model from scratch on ~1B tokens across English, Hindi, Hinglish, and Python — complete with a custom 24K Devanagari-aware byte-level BPE tokenizer, bfloat16 pretraining, SFT, and unit-tested code & chat evaluation.',
    category: 'AI / ML · From-Scratch LLM',
    badge: 'Flagship · LLM',
    filters: ['aiml', 'llm'],
    highlights: [
      '30.46M params · 12 layers · 384 dim · 512 context',
      '1B-token pretraining mix (40% EN, 30% HI, 10% Hinglish, 20% Python)',
      'SFT on 44K cleaned examples + local Gradio & CLI demo',
    ],
    hf: 'https://huggingface.co/UpendraTomar/bilingual-30m-llm',
    github: 'https://github.com/upendra-sin1100/bilingual-30m-llm',
    wide: true,
    preview: 'llm',
    accent: '#00F0FF',
  },
  {
    title: 'TinyStories GPT — 27M',
    period: 'December 2026',
    stack: ['PyTorch', 'llama2.c', 'SentencePiece', 'Gradio Space'],
    description: 'A 27M-parameter Llama-style language model trained from scratch on TinyStories (655M+ tokens over 20,000 iterations) with a custom 4,096-token SentencePiece BPE tokenizer, achieving 1.1226 validation loss and deployed on Hugging Face Spaces.',
    category: 'AI / ML · From-Scratch LLM',
    filters: ['aiml', 'llm'],
    metric: '27M params · 1.1226 val loss · Live HF Space',
    demo: 'https://huggingface.co/spaces/UpendraTomar/tinystories-demo',
    hf: 'https://huggingface.co/UpendraTomar/tinystories-27m',
    github: 'https://github.com/upendra-sin1100/tinystories-gpt-from-scratch',
    accent: '#70F8FF',
  },
  {
    title: 'SamkovAI — Virtual Internship Platform',
    period: 'Sep 2026 — Present',
    stack: ['Next.js', 'React', 'FastAPI', 'Tailwind CSS', 'Clerk', 'NeonDB'],
    description: 'Project-based virtual internship platform enabling students to gain practical industry experience through real tasks and projects — covering internship offers, task assignments, project submissions, and automated certificate generation.',
    category: 'Product · Full-Stack Platform',
    filters: ['fullstack'],
    metric: 'Live platform · End-to-end workflows',
    demo: 'https://samkovai.me/',
    accent: '#A78BFA',
  },
  {
    title: 'ItihaasAI — Indian History AI Assistant',
    period: 'June 2026',
    stack: ['Python', 'Llama 3.2 3B', 'Unsloth QLoRA', 'RAG', 'Semantic Search'],
    description: 'Fine-tuned Llama 3.2 3B Instruct on Indian-history data using Unsloth, QLoRA, and 4-bit quantization; published the adapters to Hugging Face Hub and built a RAG pipeline with semantic search to ground responses in historical context.',
    category: 'AI / ML · Fine-Tuned LLM & RAG',
    filters: ['aiml', 'llm'],
    metric: '4-bit QLoRA · RAG · Semantic Search',
    hf: 'https://huggingface.co/UpendraTomar/llama-indian-history-v2',
    github: 'https://github.com/Sumit7162/ItihaasAI',
    accent: '#F59E0B',
  },
  {
    title: 'AI IDE — Browser-Based Code Editor',
    period: 'July 2026',
    stack: ['React.js', 'FastAPI', 'Monaco', 'Docker', 'AWS EC2', 'Nginx', 'Supabase'],
    description: 'Full-stack browser-based IDE with multi-model AI code generation (Groq, Gemini) and a live PTY interactive terminal. Architected a sandboxed multi-language Docker execution engine self-hosted on AWS EC2 with Nginx SSL and Supabase JWT auth.',
    category: 'AI · Developer Tools',
    badge: 'Full-Stack · AI',
    filters: ['aiml', 'fullstack'],
    highlights: [
      'Monaco Editor + live PTY interactive terminal',
      'Network-isolated, resource-limited Docker sandbox',
      'Self-hosted FastAPI on AWS EC2 + Nginx SSL + Supabase JWT',
    ],
    demo: 'https://ai-ide-upendra.vercel.app/',
    github: 'https://github.com/upendra-sin1100/Ai-IDE',
    wide: true,
    preview: 'ide',
    accent: '#00F0FF',
  },
  {
    title: 'Resume Analyzer',
    period: 'December 2025',
    stack: ['Python', 'Streamlit', 'Scikit-Learn', 'MiniBatch K-Means', 'TF-IDF'],
    description: 'Unsupervised ML pipeline using TF-IDF vectorization and MiniBatch K-Means — chosen for lower memory footprint and faster convergence — to cluster unlabeled resumes into 7 job categories with a confidence-based keyword fallback and live PDF parsing.',
    category: 'Machine Learning · NLP',
    filters: ['aiml'],
    metric: '7 job categories · Confidence fallback',
    demo: 'https://resume-analyzer-with-unsupervised-learning.streamlit.app',
    github: 'https://github.com/upendra-sin1100/Resume-Analyzer-with-unsupervised-learning',
    accent: '#F59E0B',
  },
  {
    title: 'Disease X Command Center',
    period: 'August 2025',
    stack: ['Python', 'Streamlit', 'PostgreSQL', 'Supabase', 'PL/pgSQL'],
    description: 'Pandemic-response and patient-triage dashboard built with Python, Streamlit, and Supabase PostgreSQL — featuring 6 normalized tables, 3 PL/pgSQL triggers, and 4 analytical views for facility occupancy, resource allocation, and critical alerts.',
    category: 'Machine Learning · Healthcare',
    filters: ['aiml'],
    metric: '6 tables · 3 triggers · 4 analytical views',
    demo: 'https://disease-x-project.streamlit.app',
    github: 'https://github.com/upendra-sin1100/Disease_X_Project',
    accent: '#70F8FF',
  },
  {
    title: 'UpFeed — News Aggregator',
    period: 'May 2026',
    stack: ['React.js', 'GNews API', 'NewsAPI', 'Vercel'],
    description: 'Responsive news aggregator integrating GNews API and NewsAPI to fetch live articles across multiple categories and sources in real time, built with reusable React.js components and category-based filtering.',
    category: 'Web · Live News',
    filters: ['fullstack'],
    metric: 'Multiple sources · Real-time feed',
    demo: 'https://up-feed.vercel.app',
    github: 'https://github.com/upendra-sin1100/news-aggregator',
    accent: '#A78BFA',
  },
];

const PUBLICATIONS = [
  {
    title: 'Data-Driven Sustainability in Pharmaceutical Logistics', venue: 'IIP Series, Vol. 6',
    description: 'Explores cognitive decision intelligence frameworks aimed at reducing medical waste across pharmaceutical supply chains.',
    pdf: cert('Upendra Singh Tomar (Resarch Paper on Data-Driven Sustainability).pdf'),
    external: 'https://iipseries.org/assets/docupload/rsl20264ED07E66159A5AE.pdf',
    certificate: cert('Upendra Singh Tomar (Resarch Paper on Data-Driven Sustainability) Certificate.pdf'),
    publisher: 'Iterative International Publishers', details: 'e-ISBN 978-93-7020-972-5',
  },
  {
    title: 'Inverse Design: Generative AI for Carbon Capture Materials (MOFs)', venue: 'IJAMRED',
    description: 'Investigates generative AI approaches for designing Metal-Organic Frameworks optimized for carbon capture applications.',
    pdf: cert('Upenrda Singh Tomar (Research Paper on Generative AI for Carbon Capture Materials(MOFs).pdf'),
    external: 'https://ijamred.com/volume1/issue4/paper-details/IJAMRED-V1I4P96.html',
    certificate: cert('Upenrda Singh Tomar (Research Paper on Generative AI for Carbon Capture Materials(MOFs) Certificate.pdf'),
    publisher: 'International Journal of Advanced Multidisciplinary Research and Educational Development', details: 'Paper ID IJAMRED-V1I4P96',
  },
];

const CONTACT = [
  { label: 'Email', value: 'upendratomar1100@gmail.com', href: 'mailto:upendratomar1100@gmail.com' },
  { label: 'Phone', value: '+91 887-123-2117', href: 'tel:+918871232117' },
  { label: 'Location', value: 'Gwalior, Madhya Pradesh', href: null },
];

const GlobalStyle = () => (
  <style>{`
    @import url('https://fonts.googleapis.com/css2?family=Outfit:wght@400;500;600;700;800;900&family=Inter:wght@400;500;600;700&family=Space+Mono:wght@400;700&display=swap');

    .ust-root { --void:#0a0a0a; --slate-deep:#121212; --steel:#8892A8; --ice:#E4E8F0;
      --sapphire:#00F0FF; --sapphire-hover:#00D1DF; --sapphire-light:#70F8FF; --amber:#F59E0B;
      --card-bg:rgba(255,255,255,0.03); --card-bg-strong:rgba(255,255,255,0.05); --card-border:rgba(255,255,255,0.08);
      --nav-bg:rgba(18,18,18,0.9); --nav-pill-bg:rgba(18,18,18,0.6); --tile-bg:rgba(10,10,10,0.45);
      --pill-bg:rgba(18,18,18,0.6); --border-subtle:rgba(136,146,168,0.2); --chip-bg:rgba(0,0,0,0.4);
      --chip-border:rgba(255,255,255,0.1); --title-color:#ffffff; --cta-ink:#00131a;
      background:var(--void); color:var(--ice); font-family:'Inter',sans-serif;
      position:relative; overflow-x:hidden; isolation:isolate; scroll-behavior:smooth; transition:background .25s ease, color .25s ease; }
    .ust-root[data-theme="light"] { --void:#ffffff; --slate-deep:#f8fafc; --steel:#334155; --ice:#0f172a;
      --sapphire:#0369a1; --sapphire-hover:#075985; --sapphire-light:#0369a1; --amber:#b45309;
      --card-bg:rgba(255,255,255,0.94); --card-bg-strong:rgba(255,255,255,0.98); --card-border:rgba(15,23,42,0.14);
      --nav-bg:rgba(255,255,255,0.92); --nav-pill-bg:rgba(15,23,42,0.06); --tile-bg:rgba(241,245,249,0.95);
      --pill-bg:#ffffff; --border-subtle:rgba(15,23,42,0.16); --chip-bg:#eef2f7;
      --chip-border:rgba(15,23,42,0.14); --title-color:#020617; --cta-ink:#ffffff; }
    .ust-root *{ box-sizing:border-box; }
    .ust-root ::selection{ background:rgba(0,240,255,0.3); color:#fff; }
    .ust-root[data-theme="light"] ::selection{ background:rgba(2,132,199,0.2); color:#0f172a; }
    .ust-root ::-webkit-scrollbar{ width:8px; }
    .ust-root ::-webkit-scrollbar-track{ background:var(--void); }
    .ust-root ::-webkit-scrollbar-thumb{ background:var(--slate-deep); border:1px solid var(--border-subtle); border-radius:4px; }
    .ust-root ::-webkit-scrollbar-thumb:hover{ background:var(--sapphire); }
    .ust-root a:focus-visible, .ust-root button:focus-visible{ outline:2px solid var(--sapphire); outline-offset:3px; border-radius:4px; }

    .u-font-display{ font-family:'Outfit',sans-serif; letter-spacing:-0.02em; }
    .u-font-mono{ font-family:'Space Mono',monospace; }
    .u-ice{ color:var(--ice); } .u-steel{ color:var(--steel); } .u-white{ color:var(--title-color); }
    .u-sapphire{ color:var(--sapphire); } .u-amber{ color:var(--amber); }
    .u-bg-sapphire{ background:var(--sapphire); } .u-bg-void{ background:var(--void); }
    .ust-root[data-theme="light"] .u-white,
    .ust-root[data-theme="light"] .section-title{ color:#020617; }
    .ust-root[data-theme="light"] .u-ice{ color:#0f172a; }
    .ust-root[data-theme="light"] .u-steel,
    .ust-root[data-theme="light"] .section-lead{ color:#334155; }
    .ust-root[data-theme="light"] .nav-pill{ color:#334155; }
    .ust-root[data-theme="light"] .nav-pill:hover{ color:#0f172a; }
    .ust-root[data-theme="light"] .nav-pill.active{ color:#020617; }

    .container-custom{ max-width:1280px; margin:0 auto; padding:0 1.5rem; }
    .section-shell{ padding:6rem 0; } @media(min-width:768px){ .section-shell{ padding:8rem 0; } }
    .section-kicker{ display:inline-block; font-family:'Space Mono',monospace; font-size:.72rem; font-weight:700;
      letter-spacing:.2em; text-transform:uppercase; color:var(--sapphire); margin-bottom:1rem; }
    .section-title{ font-family:'Outfit',sans-serif; font-size:clamp(2.1rem,5vw,3.6rem); line-height:1.05;
      letter-spacing:-0.03em; color:var(--title-color); margin:0; }
    .section-lead{ max-width:40rem; color:var(--steel); line-height:1.8; font-size:1.05rem; }
    .text-display-xl{ font-family:'Outfit',sans-serif; font-size:clamp(2.6rem,8vw,6rem); line-height:1;
      letter-spacing:-0.04em; font-weight:800; }
    .accent-gradient{ background:linear-gradient(135deg,#70F8FF 0%,#00F0FF 50%,#00D1DF 100%);
      -webkit-background-clip:text; background-clip:text; -webkit-text-fill-color:transparent; }
    .ust-root[data-theme="light"] .accent-gradient{ background:linear-gradient(135deg,#0284c7 0%,#0891b2 55%,#4f46e5 100%);
      -webkit-background-clip:text; background-clip:text; -webkit-text-fill-color:transparent; }

    .surface-card{ background:var(--card-bg); backdrop-filter:blur(16px); -webkit-backdrop-filter:blur(16px);
      border:1px solid var(--card-border); border-radius:1.5rem; transition:border-color .3s ease, box-shadow .3s ease; }
    .surface-card:hover{ border-color:rgba(0,240,255,0.4); }
    .ust-root[data-theme="light"] .surface-card{ box-shadow:0 12px 32px -14px rgba(15,23,42,0.08); }
    .ust-root[data-theme="light"] .surface-card:hover{ border-color:rgba(2,132,199,0.4); }
    .surface-card-strong{ background:var(--card-bg-strong); backdrop-filter:blur(20px); -webkit-backdrop-filter:blur(20px);
      border:1px solid var(--border-subtle); border-radius:1.5rem; }
    .ust-root[data-theme="light"] .surface-card-strong{ box-shadow:0 20px 50px -15px rgba(15,23,42,0.1); }
    .glass-panel{ background:rgba(255,255,255,0.02); backdrop-filter:blur(12px); -webkit-backdrop-filter:blur(12px);
      border:1px solid var(--card-border); border-radius:1rem; transition:all .35s cubic-bezier(.16,1,.3,1); }
    .glass-panel:hover{ background:rgba(255,255,255,0.05); border-color:rgba(0,240,255,0.35); box-shadow:0 10px 40px -10px rgba(0,240,255,0.15); }

    .hero-cursor-lens{ position:absolute; pointer-events:none; width:220px; height:220px; border-radius:50%;
      background:radial-gradient(circle at 30% 30%, rgba(112,248,255,0.42), rgba(0,240,255,0.18) 18%, rgba(9,13,20,0.12) 46%, rgba(9,13,20,0.75) 100%);
      border:1px solid rgba(112,248,255,0.32); box-shadow:0 0 60px rgba(0,240,255,0.18), inset 0 0 36px rgba(255,255,255,0.08);
      backdrop-filter:blur(14px); -webkit-backdrop-filter:blur(14px); mix-blend-mode:screen; opacity:0; z-index:0; }

    .chip{ padding:.5rem .9rem; border-radius:.75rem; background:var(--chip-bg); backdrop-filter:blur(8px);
      border:1px solid var(--chip-border); font-size:.72rem; font-weight:500; color:var(--ice); transition:border-color .3s; }
    .chip:hover{ border-color:var(--border-subtle); }
    .u-tile{ background:var(--tile-bg); border:1px solid var(--border-subtle); }
    .u-pill{ background:var(--pill-bg); border:1px solid var(--border-subtle); color:var(--ice); transition:border-color .2s, color .2s; }
    .u-pill:hover{ border-color:var(--sapphire); }
    .u-cta-primary{ background:var(--sapphire); color:var(--cta-ink); }
    .u-theme-btn{ display:inline-flex; align-items:center; gap:.4rem; padding:.38rem .75rem; border-radius:.5rem; font-size:.75rem; font-weight:600;
      background:var(--pill-bg); border:1px solid var(--border-subtle); color:var(--ice); cursor:pointer; transition:border-color .2s, color .2s; }
    .u-theme-btn:hover{ border-color:var(--sapphire); color:var(--sapphire); }

    .section-divider{ height:1px; background:linear-gradient(90deg,transparent,rgba(0,240,255,.3),transparent); opacity:.5; }
    .ust-root[data-theme="light"] .section-divider{ background:linear-gradient(90deg,transparent,rgba(2,132,199,.25),transparent); }

    @keyframes ust-float{ 0%,100%{ transform:translate(0,0) scale(1);} 50%{ transform:translate(2%,-4%) scale(1.05);} }
    @keyframes ust-pulse{ 0%,100%{ opacity:.5;} 50%{ opacity:1;} }
    @keyframes ust-spin-slow{ from{ transform:rotate(0deg);} to{ transform:rotate(360deg);} }
    .orb{ position:absolute; border-radius:50%; filter:blur(120px); pointer-events:none; animation:ust-float 22s ease-in-out infinite; }

    .reveal{ opacity:0; transform:translateY(28px); transition:opacity .7s cubic-bezier(.16,1,.3,1), transform .7s cubic-bezier(.16,1,.3,1); }
    .reveal.in{ opacity:1; transform:translateY(0); }
    .reveal-scale{ opacity:0; transform:scale(.94) translateY(16px); transition:opacity .55s cubic-bezier(.16,1,.3,1), transform .55s cubic-bezier(.16,1,.3,1); }
    .reveal-scale.in{ opacity:1; transform:scale(1) translateY(0); }

    .nav-pill{ position:relative; padding:.4rem .9rem; font-size:.75rem; font-weight:500; color:var(--steel);
      border-radius:999px; transition:color .2s; white-space:nowrap; }
    .nav-pill.active{ color:var(--title-color); font-weight:600; }
    .nav-pill:hover{ color:var(--ice); }
    .nav-underline{ position:absolute; bottom:0; left:14px; right:14px; height:2px; background:var(--sapphire); border-radius:2px;
      transform:scaleX(0); transition:transform .3s cubic-bezier(.34,1.56,.64,1); }
    .nav-pill.active .nav-underline{ transform:scaleX(1); }

    .magnetic{ transition:transform .25s cubic-bezier(.16,1,.3,1); will-change:transform; }

    .shimmer{ position:relative; overflow:hidden; }
    .shimmer::after{ content:''; position:absolute; inset:0; opacity:0; pointer-events:none;
      background:linear-gradient(105deg,transparent 40%,rgba(255,255,255,.06) 50%,transparent 60%);
      transition:opacity .3s; }
    .shimmer:hover::after{ opacity:1; animation:ust-shimmer .8s ease forwards; }
    @keyframes ust-shimmer{ 0%{ transform:translateX(-100%) skewX(-12deg);} 100%{ transform:translateX(200%) skewX(-12deg);} }

    .spotlight-card{ position:relative; overflow:hidden; transform-style:preserve-3d; }
    .spotlight-card::before{ content:''; position:absolute; inset:0; border-radius:inherit; pointer-events:none; opacity:0;
      transition:opacity .3s; background:radial-gradient(360px circle at var(--mx,50%) var(--my,50%), var(--sp,rgba(0,240,255,.15)), transparent 70%); }
    .spotlight-card:hover::before{ opacity:1; }

    @media (prefers-reduced-motion: reduce){
      .ust-root *{ animation-duration:.01ms !important; transition-duration:.01ms !important; }
    }
  `}</style>
);

function useInView(options = { threshold: 0.15 }) {
  const ref = useRef(null);
  const [inView, setInView] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const obs = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) { setInView(true); obs.disconnect(); }
    }, options);
    obs.observe(el);
    return () => obs.disconnect();
  }, []);
  return [ref, inView];
}

function Reveal({ children, delay = 0, scale = false, className = '' }) {
  const [ref, inView] = useInView();
  return (
    <div ref={ref} className={`${scale ? 'reveal-scale' : 'reveal'} ${inView ? 'in' : ''} ${className}`}
      style={{ transitionDelay: inView ? `${delay}ms` : '0ms' }}>
      {children}
    </div>
  );
}

function useCountUp(end, inView, duration = 1200) {
  const [n, setN] = useState(0);
  useEffect(() => {
    if (!inView) return;
    let start;
    let raf;
    const step = (ts) => {
      if (!start) start = ts;
      const p = Math.min((ts - start) / duration, 1);
      setN(Math.floor((1 - Math.pow(1 - p, 3)) * end));
      if (p < 1) raf = requestAnimationFrame(step); else setN(end);
    };
    raf = requestAnimationFrame(step);
    return () => cancelAnimationFrame(raf);
  }, [inView, end, duration]);
  return n;
}

function MagneticButton({ children, className = '', onClick, href, target, style }) {
  const ref = useRef(null);
  const [pos, setPos] = useState({ x: 0, y: 0 });

  const handleMove = (e) => {
    const r = ref.current.getBoundingClientRect();
    const mx = e.clientX - (r.left + r.width / 2);
    const my = e.clientY - (r.top + r.height / 2);
    setPos({ x: mx * 0.22, y: my * 0.22 });
  };
  const reset = () => setPos({ x: 0, y: 0 });

  const Tag = href ? 'a' : 'button';
  return (
    <Tag
      ref={ref}
      href={href}
      target={target}
      rel={target ? 'noreferrer' : undefined}
      onClick={onClick}
      onMouseMove={handleMove}
      onMouseLeave={reset}
      className={`magnetic inline-flex items-center ${className}`}
      style={{ transform: `translate(${pos.x}px,${pos.y}px)`, ...style }}
    >
      {children}
    </Tag>
  );
}

function BlueprintGrid() {
  const canvasRef = useRef(null);
  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    let width, height, raf;
    const mouse = { x: -1000, y: -1000 };
    const gridSize = 46;

    const resize = () => {
      const parent = canvas.parentElement;
      width = canvas.width = parent.clientWidth;
      height = canvas.height = parent.clientHeight;
    };
    resize();
    const onResize = () => resize();
    const onMove = (e) => {
      const rect = canvas.getBoundingClientRect();
      mouse.x = e.clientX - rect.left;
      mouse.y = e.clientY - rect.top;
    };
    window.addEventListener('resize', onResize);
    window.addEventListener('mousemove', onMove);

    let t = 0;
    const draw = () => {
      t += 0.015;
      ctx.clearRect(0, 0, width, height);
      ctx.lineWidth = 1;
      ctx.strokeStyle = 'rgba(136,146,168,0.05)';
      ctx.beginPath();
      for (let x = 0; x < width; x += gridSize) { ctx.moveTo(x, 0); ctx.lineTo(x, height); }
      for (let y = 0; y < height; y += gridSize) { ctx.moveTo(0, y); ctx.lineTo(width, y); }
      ctx.stroke();

      const cols = Math.ceil(width / gridSize) + 1;
      const rows = Math.ceil(height / gridSize) + 1;
      for (let i = 0; i < cols; i++) {
        for (let j = 0; j < rows; j++) {
          const x = i * gridSize, y = j * gridSize;
          const dx = mouse.x - x, dy = mouse.y - y;
          const dist = Math.sqrt(dx * dx + dy * dy);
          const maxDist = 170;
          let alpha = 0.12, radius = 1.4, color = 'rgba(136,146,168,';
          if (dist < maxDist) {
            const f = 1 - dist / maxDist;
            alpha = 0.12 + f * 0.75;
            radius = 1.4 + f * 2.2;
            color = dist < 38 ? 'rgba(245,158,11,' : 'rgba(0,240,255,';
          } else {
            alpha += Math.max(0, Math.sin(t + (i + j) * 0.3) * 0.04);
          }
          ctx.beginPath();
          ctx.arc(x, y, radius, 0, Math.PI * 2);
          ctx.fillStyle = `${color}${alpha})`;
          ctx.fill();
          if (dist < 95) {
            ctx.beginPath();
            ctx.moveTo(x, y);
            ctx.lineTo(mouse.x, mouse.y);
            ctx.strokeStyle = `rgba(0,240,255,${(1 - dist / 95) * 0.22})`;
            ctx.lineWidth = 0.8;
            ctx.stroke();
          }
        }
      }
      raf = requestAnimationFrame(draw);
    };
    draw();
    return () => {
      window.removeEventListener('resize', onResize);
      window.removeEventListener('mousemove', onMove);
      cancelAnimationFrame(raf);
    };
  }, []);
  return <canvas ref={canvasRef} className="absolute inset-0 pointer-events-none" style={{ zIndex: 0 }} />;
}

function BlueprintCore() {
  const mountRef = useRef(null);

  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;
    let renderer, raf;
    let disposed = false;

    try {
      const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      let width = container.clientWidth || 400;
      let height = container.clientHeight || 400;

      const scene = new THREE.Scene();
      const camera = new THREE.PerspectiveCamera(45, width / height, 0.1, 100);
      camera.position.set(0, 0, 7);

      renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
      renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
      renderer.setSize(width, height);
      container.appendChild(renderer.domElement);

      const coreGeo = new THREE.IcosahedronGeometry(1.7, 1);
      const coreEdges = new THREE.EdgesGeometry(coreGeo);
      const coreMat = new THREE.LineBasicMaterial({ color: 0x00f0ff, transparent: true, opacity: 0.55 });
      const coreLines = new THREE.LineSegments(coreEdges, coreMat);

      const shellGeo = new THREE.IcosahedronGeometry(2.65, 0);
      const shellEdges = new THREE.EdgesGeometry(shellGeo);
      const shellMat = new THREE.LineBasicMaterial({ color: 0xf59e0b, transparent: true, opacity: 0.16 });
      const shellLines = new THREE.LineSegments(shellEdges, shellMat);

      const nodeGeo = new THREE.BufferGeometry();
      nodeGeo.setAttribute('position', coreGeo.attributes.position.clone());
      const nodeMat = new THREE.PointsMaterial({ color: 0x70f8ff, size: 0.055, transparent: true, opacity: 0.85, sizeAttenuation: true });
      const nodePoints = new THREE.Points(nodeGeo, nodeMat);

      const count = 220;
      const positions = new Float32Array(count * 3);
      for (let i = 0; i < count; i++) {
        const r = 3.6 + Math.random() * 2.4;
        const theta = Math.random() * Math.PI * 2;
        const phi = Math.acos(Math.random() * 2 - 1);
        positions[i * 3] = r * Math.sin(phi) * Math.cos(theta);
        positions[i * 3 + 1] = r * Math.sin(phi) * Math.sin(theta);
        positions[i * 3 + 2] = r * Math.cos(phi);
      }
      const particleGeo = new THREE.BufferGeometry();
      particleGeo.setAttribute('position', new THREE.BufferAttribute(positions, 3));
      const particleMat = new THREE.PointsMaterial({ color: 0x8892a8, size: 0.026, transparent: true, opacity: 0.45 });
      const particles = new THREE.Points(particleGeo, particleMat);

      const glowGeo = new THREE.SphereGeometry(0.42, 24, 24);
      const glowMat = new THREE.MeshBasicMaterial({ color: 0x00f0ff, transparent: true, opacity: 0.16, blending: THREE.AdditiveBlending });
      const glow = new THREE.Mesh(glowGeo, glowMat);

      const spinGroup = new THREE.Group();
      spinGroup.add(coreLines, nodePoints, glow);

      const tiltGroup = new THREE.Group();
      tiltGroup.add(spinGroup, shellLines);

      scene.add(tiltGroup);
      scene.add(particles);

      let targetRotX = 0, targetRotY = 0.3;
      let curRotX = 0, curRotY = 0.3;

      const onMouseMove = (e) => {
        const rect = container.getBoundingClientRect();
        const nx = ((e.clientX - rect.left) / rect.width) * 2 - 1;
        const ny = ((e.clientY - rect.top) / rect.height) * 2 - 1;
        targetRotY = 0.3 + nx * 0.5;
        targetRotX = ny * 0.32;
      };
      window.addEventListener('mousemove', onMouseMove);

      const onResize = () => {
        width = container.clientWidth || width;
        height = container.clientHeight || height;
        camera.aspect = width / height;
        camera.updateProjectionMatrix();
        renderer.setSize(width, height);
      };
      window.addEventListener('resize', onResize);

      const clock = new THREE.Clock();
      const animate = () => {
        if (disposed) return;
        const t = clock.getElapsedTime();
        if (!prefersReduced) {
          spinGroup.rotation.y += 0.0032;
          spinGroup.rotation.x += 0.0006;
          shellLines.rotation.y -= 0.0014;
          shellLines.rotation.x += 0.0007;
          particles.rotation.y += 0.0006;
          const s = 1 + Math.sin(t * 1.4) * 0.14;
          glow.scale.set(s, s, s);
          nodeMat.opacity = 0.65 + Math.sin(t * 2) * 0.2;
        }
        curRotX += (targetRotX - curRotX) * 0.045;
        curRotY += (targetRotY - curRotY) * 0.045;
        tiltGroup.rotation.x = curRotX;
        tiltGroup.rotation.y = curRotY;

        renderer.render(scene, camera);
        raf = requestAnimationFrame(animate);
      };
      animate();

      return () => {
        disposed = true;
        cancelAnimationFrame(raf);
        window.removeEventListener('mousemove', onMouseMove);
        window.removeEventListener('resize', onResize);
        [coreGeo, coreEdges, shellGeo, shellEdges, nodeGeo, particleGeo, glowGeo].forEach((g) => g.dispose());
        [coreMat, shellMat, nodeMat, particleMat, glowMat].forEach((m) => m.dispose());
        renderer.dispose();
        if (container.contains(renderer.domElement)) container.removeChild(renderer.domElement);
      };
    } catch (err) {
      return () => { };
    }
  }, []);

  return <div ref={mountRef} className="absolute inset-0" style={{ pointerEvents: 'none' }} />;
}

function Navbar({ theme, onToggleTheme }) {
  const [scrolled, setScrolled] = useState(false);
  const [active, setActive] = useState('hero');
  const [mobileOpen, setMobileOpen] = useState(false);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 60);
      const doc = document.documentElement;
      const max = doc.scrollHeight - doc.clientHeight;
      setProgress(max > 0 ? window.scrollY / max : 0);
      for (const item of [...NAV_ITEMS].reverse()) {
        const el = document.getElementById(item.id);
        if (el && el.getBoundingClientRect().top <= 140) { setActive(item.id); break; }
      }
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const go = (id) => (e) => {
    e.preventDefault();
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    setMobileOpen(false);
  };

  return (
    <>
      <div className="fixed top-0 left-0 right-0 h-[2px] z-[200]" style={{ background: 'var(--sapphire)', transformOrigin: 'left', transform: `scaleX(${progress})`, transition: 'transform .1s linear' }} />
      <nav className="fixed top-0 left-0 right-0 z-50 transition-all duration-300" style={{
        background: scrolled ? 'var(--nav-bg)' : 'transparent',
        backdropFilter: scrolled ? 'blur(16px)' : 'none',
        borderBottom: scrolled ? '1px solid var(--border-subtle)' : '1px solid transparent',
        padding: scrolled ? '14px 0' : '20px 0',
      }}>
        <div className="container-custom flex justify-between items-center">
          <a href="#hero" onClick={go('hero')} className="flex items-center gap-2 u-font-display font-bold text-lg u-white">
            <span className="w-7 h-7 rounded flex items-center justify-center text-[11px] u-font-mono font-bold u-cta-primary">UST</span>
            <span className="u-ice">Upendra</span>
          </a>

          <div className="hidden md:flex items-center gap-1 rounded-full px-3 py-1.5" style={{ background: 'var(--nav-pill-bg)', border: '1px solid var(--border-subtle)' }}>
            {NAV_ITEMS.map((item) => (
              <a key={item.id} href={`#${item.id}`} onClick={go(item.id)} className={`nav-pill ${active === item.id ? 'active' : ''}`}>
                {item.label}
                <span className="nav-underline" />
              </a>
            ))}
          </div>

          <div className="hidden md:flex items-center gap-2">
            <button
              type="button"
              onClick={onToggleTheme}
              className="u-theme-btn"
              aria-label={theme === 'dark' ? 'Switch to white theme' : 'Switch to dark theme'}
              title={theme === 'dark' ? 'Switch to white theme' : 'Switch to dark theme'}
            >
              {theme === 'dark' ? <Sun className="w-3.5 h-3.5 u-amber" /> : <Moon className="w-3.5 h-3.5 u-sapphire" />}
              <span>{theme === 'dark' ? 'Light' : 'Dark'}</span>
            </button>
            <a href={RESUME_URL} target="_blank" rel="noreferrer" className="px-4 py-1.5 text-xs u-font-display font-semibold rounded-lg transition-shadow u-cta-primary">
              AI/ML Resume ↗
            </a>
          </div>

          <div className="md:hidden flex items-center gap-2">
            <button
              type="button"
              onClick={onToggleTheme}
              className="p-2 rounded-lg u-ice"
              style={{ border: '1px solid var(--border-subtle)', background: 'var(--pill-bg)' }}
              aria-label={theme === 'dark' ? 'Switch to white theme' : 'Switch to dark theme'}
            >
              {theme === 'dark' ? <Sun className="w-4 h-4 u-amber" /> : <Moon className="w-4 h-4 u-sapphire" />}
            </button>
            <button className="p-2 rounded-lg u-steel" style={{ border: '1px solid var(--border-subtle)' }} onClick={() => setMobileOpen((o) => !o)} aria-label="Toggle menu">
              {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>

        {mobileOpen && (
          <div className="md:hidden px-6 py-4 flex flex-col gap-3 mt-3" style={{ background: 'var(--slate-deep)', borderTop: '1px solid var(--border-subtle)' }}>
            {NAV_ITEMS.map((item) => (
              <a key={item.id} href={`#${item.id}`} onClick={go(item.id)} className="text-sm font-medium u-steel">{item.label}</a>
            ))}
            <a href={RESUME_URL} target="_blank" rel="noreferrer" className="text-sm font-semibold u-sapphire">AI/ML Resume ↗</a>
            <a href={FULLSTACK_RESUME_URL} target="_blank" rel="noreferrer" className="text-sm font-medium u-ice">Full-Stack Resume ↗</a>
          </div>
        )}
      </nav>
    </>
  );
}

function Hero() {
  const heroRef = useRef(null);
  useEffect(() => {
    const hero = heroRef.current;
    if (!hero) return;
    let visible = true;
    const syncPlayback = () => {
      hero.dataset.motionPaused = String(!visible || document.hidden);
    };
    const observer = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      syncPlayback();
    });
    observer.observe(hero);
    document.addEventListener('visibilitychange', syncPlayback);
    syncPlayback();
    return () => {
      observer.disconnect();
      document.removeEventListener('visibilitychange', syncPlayback);
    };
  }, []);
  return (
    <section id="hero" ref={heroRef} className="hero-studio" aria-labelledby="hero-title">
      <div className="hero-mesh" aria-hidden="true" />
      <div className="hero-particles" aria-hidden="true">
        {Array.from({ length: 24 }, (_, i) => <i key={i} style={{
          left: `${(i * 37 + 7) % 100}%`, top: `${(i * 23 + 11) % 100}%`,
          '--particle-size': `${i % 5 === 0 ? 3 : 2}px`,
          '--particle-time': `${12 + i % 7 * 2}s`, '--particle-delay': `${-i * 1.7}s`,
        }} />)}
      </div>
      <div className="container-custom hero-studio-inner">
        <div className="hero-studio-grid">
          <div className="hero-copy">
            <div className="hero-availability hero-enter"><span /> Open to AI / ML opportunities</div>
            <p className="hero-intro hero-enter">UPENDRA SINGH TOMAR <span> / </span> DATA SCIENCE</p>
            <h1 id="hero-title" className="hero-heading hero-enter">Turning data<br />into <span>possibility.</span></h1>
            <p className="hero-summary hero-enter">Full-stack Data Science &amp; AI/ML builder training custom LLMs from scratch, fine-tuning RAG systems, and shipping end-to-end machine learning applications with published sustainability research.</p>
            <div className="hero-cta-row hero-enter">
              <a href="#projects" className="hero-primary">Explore my work <ArrowUpRight size={18} aria-hidden="true" /></a>
              <a href={RESUME_URL} target="_blank" rel="noreferrer" className="hero-secondary"><FileText size={16} aria-hidden="true" /> AI/ML Résumé</a>
              <a href={FULLSTACK_RESUME_URL} target="_blank" rel="noreferrer" className="hero-secondary"><FileText size={16} aria-hidden="true" /> Full-Stack Résumé</a>
            </div>
            <div className="hero-social-row hero-enter"><span>Find me on</span>{SOCIALS.map(s => <a key={s.label} href={s.href} target={s.href.startsWith("http") ? "_blank" : undefined} rel="noreferrer" aria-label={s.label}><s.icon className="w-4 h-4" /><span>{s.label}</span></a>)}</div>
          </div>
          <div className="hero-art hero-enter" aria-label="Data, models, and applications connected in an AI development workflow">
            <div className="hero-art-topline"><span>IDEAS INTO SYSTEMS</span><span>01 — 04</span></div>
            <div className="hero-orbit-scene" aria-hidden="true">
              <div className="hero-radar"><div className="hero-radar-sweep" /></div>
              <svg className="hero-data-trails" viewBox="0 0 440 380" preserveAspectRatio="none" fill="none">
                <g className="hero-trail-lines">
                  <path d="M220 190 C150 190 160 75 65 75" />
                  <path d="M220 190 C290 120 320 200 390 170" />
                  <path d="M220 190 C130 190 190 300 100 320" />
                  <path d="M220 190 C300 270 350 300 370 220" />
                </g>
                <g className="hero-trail-packets">
                  <path pathLength="100" d="M220 190 C150 190 160 75 65 75" />
                  <path pathLength="100" d="M220 190 C290 120 320 200 390 170" />
                  <path pathLength="100" d="M220 190 C130 190 190 300 100 320" />
                  <path pathLength="100" d="M220 190 C300 270 350 300 370 220" />
                </g>
              </svg>
              <div className="hero-orbit hero-orbit-one"><i /></div><div className="hero-orbit hero-orbit-two"><i /></div><div className="hero-orbit hero-orbit-three" />
              <div className="hero-core"><Brain size={50} strokeWidth={1} /><span>AI / ML</span></div>
              <div className="hero-node hero-node-data"><Database size={17} /><div><strong>Data</strong><span>Find the signal</span></div></div>
              <div className="hero-node hero-node-model"><GitBranch size={17} /><div><strong>Models</strong><span>Connect the ideas</span></div></div>
              <div className="hero-node hero-node-app"><Terminal size={17} /><div><strong>Applications</strong><span>Make it useful</span></div></div>
              <span className="hero-axis hero-axis-x" /><span className="hero-axis hero-axis-y" />
            </div>
            <a href="https://samkovai.me/" target="_blank" rel="noreferrer" className="hero-latest"><span className="hero-latest-icon"><Briefcase size={19} /></span><span><small>LATEST PROJECT</small><strong>samkovai.me <span>— Virtual internship platform</span></strong></span><ArrowUpRight size={20} aria-hidden="true" /></a>
          </div>
        </div>
        <div className="hero-bottom hero-enter">
          <div className="hero-proof"><strong>08</strong><span>Shipped projects</span></div>
          <div className="hero-proof"><strong>03</strong><span>Hugging Face models</span></div>
          <div className="hero-proof"><strong>02</strong><span>Research papers</span></div>
          <div className="hero-location"><span>BASED IN INDIA</span><strong>Gwalior, Madhya Pradesh</strong></div>
          <a href="#projects" className="hero-scroll">Scroll to explore <span aria-hidden="true">↓</span></a>
        </div>
      </div>
    </section>
  );
}

function StatCard({ s, i }) {
  const [ref, inView] = useInView();
  const n = useCountUp(s.value, inView, 1200);
  return (
    <div ref={ref} className="reveal in" style={{ transitionDelay: `${i * 120}ms` }}>
      <p className="text-3xl md:text-4xl font-black u-font-display accent-gradient">{n}{s.suffix ?? '+'}</p>
      <p className="mt-2 text-xs u-steel leading-relaxed">{s.label}</p>
    </div>
  );
}

function About() {
  return (
    <div id="about" className="section-shell">
      <div className="container-custom relative">
        <Reveal><div className="mb-12 max-w-2xl">
          <span className="section-kicker">About &amp; Skills</span>
          <h2 className="section-title">AI/ML First, End-to-End Execution</h2>
          <p className="section-lead mt-4">Focused on machine learning engineering and intelligent data systems — from training language models and RAG pipelines to shipping production web interfaces.</p>
        </div></Reveal>

        <div className="grid md:grid-cols-5 gap-6 items-start">
          <Reveal className="md:col-span-3" delay={80}>
            <div className="surface-card p-8 space-y-5">
              <p className="text-lg u-steel leading-relaxed">
                I'm a Data Science undergraduate at the Institute of Technology and Management, Gwalior, currently in my 4th year (7th semester). I build end-to-end ML and AI applications with Python, TensorFlow, PyTorch, Scikit-Learn, FastAPI, and React.js.
              </p>
              <p className="text-lg u-steel leading-relaxed">
                My recent work spans training compact Llama-style LLMs from scratch (English, Hindi, Hinglish, Python, and TinyStories), fine-tuning Llama 3.2 with Unsloth QLoRA + RAG, healthcare triage analytics, unsupervised NLP clustering, and Docker-sandboxed AI tooling on AWS EC2.
              </p>
              <p className="text-lg u-steel leading-relaxed">
                Alongside engineering, I've published two research papers on AI-driven sustainability in pharmaceutical logistics and generative AI for carbon capture materials (MOFs).
              </p>
            </div>
          </Reveal>

          <div className="md:col-span-2 space-y-6">
            <Reveal delay={140}>
              <div className="surface-card p-8">
                {SKILLS.map((group, i) => (
                  <div key={group.group} className={i > 0 ? 'mt-7' : ''}>
                    <p className="text-xs u-font-mono font-bold tracking-[0.15em] u-sapphire uppercase mb-3">{group.group}</p>
                    <div className="flex flex-wrap gap-2">
                      {group.items.map((item) => (
                        <div key={item.name} className="chip flex items-center gap-2">
                          <item.icon className="w-3.5 h-3.5 u-steel" />
                          <span>{item.name}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </Reveal>

            <Reveal delay={200}>
              <div className="surface-card p-8 grid grid-cols-2 gap-6">
                {STATS.map((s, i) => <StatCard key={s.label} s={s} i={i} />)}
              </div>
            </Reveal>
          </div>
        </div>
      </div>
    </div>
  );
}

function Experience() {
  return (
    <div id="experience" className="section-shell">
      <div className="container-custom">
        <Reveal><div className="mb-12 max-w-2xl">
          <span className="section-kicker">Timeline</span>
          <h2 className="section-title">Experience, Education &amp; Involvement</h2>
          <p className="section-lead mt-4">Building SamkovAI in production while completing my B.Tech in Data Science and bringing years of live stage collaboration.</p>
        </div></Reveal>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {TIMELINE.map((item, i) => (
            <Reveal key={item.title} delay={i * 120}>
              <div className="surface-card shimmer p-8 flex flex-col justify-between h-full">
                <div>
                  <div className="flex items-start justify-between gap-3 mb-6">
                    <div className="w-14 h-14 rounded-2xl flex items-center justify-center shrink-0 u-tile">
                      <item.icon className="w-6 h-6 u-sapphire" />
                    </div>
                    <span className="text-[11px] u-font-mono font-bold tracking-wider u-sapphire px-3 py-1 rounded-full uppercase" style={{ background: 'rgba(0,240,255,0.1)', border: '1px solid rgba(0,240,255,0.2)' }}>
                      {item.period}
                    </span>
                  </div>
                  <h3 className="text-2xl u-font-display font-bold u-white mb-2">{item.title}</h3>
                  {item.href ? (
                    <a href={item.href} target="_blank" rel="noreferrer" className="inline-flex items-center gap-1 text-sm font-medium u-sapphire mb-4">
                      {item.org} <ArrowUpRight className="w-3.5 h-3.5" />
                    </a>
                  ) : (
                    <p className="text-sm font-medium u-steel mb-4">{item.org}</p>
                  )}
                  <p className="text-sm u-steel leading-relaxed">{item.description}</p>
                </div>
                <div className="mt-7 pt-5 flex flex-wrap gap-2" style={{ borderTop: '1px solid var(--border-subtle)' }}>
                  {item.chips.map((c) => <span key={c} className="chip">{c}</span>)}
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </div>
  );
}

function Certifications() {
  const [selectedCert, setSelectedCert] = useState(null);

  useEffect(() => {
    if (!selectedCert) return undefined;
    const onKey = (e) => { if (e.key === 'Escape') setSelectedCert(null); };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [selectedCert]);

  return (
    <div id="certifications" className="section-shell">
      <div className="container-custom">
        <Reveal><div className="mb-12 max-w-2xl">
          <span className="section-kicker">Certifications</span>
          <h2 className="section-title">Verified Credentials &amp; Coursework</h2>
          <p className="section-lead mt-4">Certificates, internship completions, and the coursework backbone that supports the ML and data work shown elsewhere.</p>
        </div></Reveal>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {CERTIFICATIONS.map((c, i) => {
            const localHref = `/certificates/${encodeURIComponent(c.file)}`;
            return (
              <Reveal key={c.file} delay={i * 60}>
                <div className="surface-card shimmer p-6 flex flex-col justify-between h-full" style={{ minHeight: 155 }}>
                  <h3 className="u-font-display font-bold u-white text-base leading-snug">{c.title}</h3>
                  <div className="mt-6 flex items-center gap-3">
                    <button
                      type="button"
                      onClick={() => setSelectedCert({ ...c, href: localHref })}
                      className="inline-flex items-center gap-1.5 text-xs u-sapphire font-semibold px-3 py-1.5 rounded-lg"
                      style={{ background: 'rgba(0,240,255,0.08)', border: '1px solid rgba(0,240,255,0.22)' }}
                    >
                      <Eye className="w-3.5 h-3.5" /> Preview
                    </button>
                    <a
                      href={localHref}
                      download={c.file}
                      className="inline-flex items-center gap-1.5 text-xs u-ice font-medium px-3 py-1.5 rounded-lg"
                      style={{ border: '1px solid rgba(136,146,168,0.22)' }}
                    >
                      <Download className="w-3.5 h-3.5" /> Download
                    </a>
                    {c.verify && (
                      <a
                        href={c.verify}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex items-center gap-1.5 text-xs u-amber font-medium px-3 py-1.5 rounded-lg"
                        style={{ border: '1px solid rgba(245,158,11,0.28)' }}
                      >
                        Verify <ArrowUpRight className="w-3.5 h-3.5" />
                      </a>
                    )}
                  </div>
                </div>
              </Reveal>
            );
          })}
        </div>

        <Reveal delay={180}>
          <div className="mt-8 surface-card p-7 flex flex-col sm:flex-row sm:items-center justify-between gap-4" style={{ borderColor: 'rgba(245,158,11,0.28)' }}>
            <div className="flex items-start gap-4">
              <div className="w-11 h-11 rounded-xl flex items-center justify-center shrink-0" style={{ background: 'rgba(245,158,11,0.12)', border: '1px solid rgba(245,158,11,0.28)' }}>
                <Award className="w-5 h-5 u-amber" />
              </div>
              <div>
                <p className="text-[11px] u-font-mono font-bold tracking-widest uppercase u-amber">NPTEL · IIT Kanpur · Aug–Oct 2026</p>
                <h3 className="text-base u-font-display font-bold u-white mt-1">Big Data Computing — Elite + Silver (75%)</h3>
                <p className="text-xs u-steel mt-1">Assignments 25/25 · Proctored Exam 49.5/75 · Roll No: NPTEL26CS189S455600907</p>
              </div>
            </div>
            <div className="flex flex-wrap items-center gap-2.5 shrink-0">
              <button
                type="button"
                onClick={() => setSelectedCert({
                  title: 'Big Data Computing — Elite + Silver (75%) · NPTEL IIT Kanpur',
                  file: 'NOC26CS189S455600907.pdf',
                  href: '/certificates/NOC26CS189S455600907.pdf',
                })}
                className="inline-flex items-center gap-1.5 text-xs font-semibold u-amber px-4 py-2 rounded-lg"
                style={{ background: 'rgba(245,158,11,0.12)', border: '1px solid rgba(245,158,11,0.3)' }}
              >
                <Eye className="w-3.5 h-3.5" /> Preview Certificate
              </button>
              <a href="https://beta.nptel.ac.in/verify/NOC-79E9-XHJ1-KSTA6" target="_blank" rel="noreferrer" className="inline-flex items-center gap-1.5 text-xs font-medium u-ice px-3.5 py-2 rounded-lg" style={{ border: '1px solid rgba(136,146,168,0.22)' }}>
                Verify <ArrowUpRight className="w-3.5 h-3.5" />
              </a>
            </div>
          </div>
        </Reveal>

        <Reveal delay={220}>
          <div className="mt-6 surface-card p-8">
            <p className="text-xs u-font-mono font-bold tracking-[0.15em] u-sapphire uppercase mb-5">Relevant Academic Coursework</p>
            <div className="flex flex-wrap gap-2.5">
              {COURSEWORK.map((item) => <span key={item} className="chip">{item}</span>)}
            </div>
          </div>
        </Reveal>

        {selectedCert && (
          <div
            role="dialog"
            aria-modal="true"
            aria-label={`${selectedCert.title} preview`}
            className="fixed inset-0 z-[120] flex items-center justify-center p-4"
            style={{ background: 'rgba(5,8,14,0.84)', backdropFilter: 'blur(8px)' }}
            onClick={() => setSelectedCert(null)}
          >
            <div
              className="w-full max-w-5xl rounded-2xl overflow-hidden"
              style={{ background: 'var(--slate-deep)', border: '1px solid rgba(136,146,168,0.25)', boxShadow: '0 25px 60px rgba(0,0,0,0.6)' }}
              onClick={(e) => e.stopPropagation()}
            >
              <div className="flex flex-wrap items-center justify-between gap-3 p-5" style={{ borderBottom: '1px solid rgba(136,146,168,0.15)', background: 'rgba(10,10,10,0.6)' }}>
                <div>
                  <p className="text-[10px] u-font-mono uppercase tracking-widest u-sapphire">Certificate Preview</p>
                  <h3 className="mt-1 text-base u-font-display font-bold u-white">{selectedCert.title}</h3>
                </div>
                <div className="flex items-center gap-2.5">
                  <a
                    href={selectedCert.href}
                    download={selectedCert.file}
                    className="inline-flex items-center gap-1.5 rounded-lg px-4 py-2 text-xs font-semibold"
                    style={{ background: 'var(--sapphire)', color: '#00131a' }}
                  >
                    <Download className="w-3.5 h-3.5" /> Download PDF
                  </a>
                  <button
                    type="button"
                    onClick={() => setSelectedCert(null)}
                    className="inline-flex items-center gap-1.5 rounded-lg px-3.5 py-2 text-xs font-medium u-ice"
                    style={{ border: '1px solid rgba(136,146,168,0.25)' }}
                  >
                    <X className="w-3.5 h-3.5" /> Close
                  </button>
                </div>
              </div>
              <div style={{ height: '75vh', background: '#090d14' }}>
                <iframe title={selectedCert.title} src={selectedCert.href} className="w-full h-full border-0" />
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

function LLMTelemetryPreview() {
  return (
    <div className="llm-telemetry" aria-label="Bilingual 30M LLM training telemetry and architecture">
      <div className="ide-preview-bar">
        <span className="ide-window-dots" aria-hidden="true"><i /><i /><i /></span>
        <span>UpendraTomar / bilingual-30m-llm</span>
        <span>identity_v5</span>
      </div>
      <div className="llm-telemetry-body">
        <div className="llm-metrics-grid">
          <div className="llm-metric-box"><small>Parameters</small><strong>30.46M</strong></div>
          <div className="llm-metric-box"><small>Tokenizer</small><strong>24K BPE</strong></div>
          <div className="llm-metric-box"><small>Code Val Loss</small><strong>1.841</strong></div>
          <div className="llm-metric-box"><small>Avg Val Loss</small><strong>2.827</strong></div>
        </div>
        <div className="llm-metric-box">
          <small>1B-Token Pretraining Mix</small>
          <div className="llm-mix-bar mt-2" aria-label="40% English, 30% Hindi, 20% Python, 10% Hinglish">
            <span style={{ width: '40%', background: '#00F0FF' }} />
            <span style={{ width: '30%', background: '#F59E0B' }} />
            <span style={{ width: '20%', background: '#73d7b1' }} />
            <span style={{ width: '10%', background: '#A78BFA' }} />
          </div>
          <div className="llm-mix-legend">
            <span><i style={{ background: '#00F0FF' }} />40% EN</span>
            <span><i style={{ background: '#F59E0B' }} />30% HI</span>
            <span><i style={{ background: '#73d7b1' }} />20% Python</span>
            <span><i style={{ background: '#A78BFA' }} />10% Hinglish</span>
          </div>
        </div>
      </div>
      <div className="ide-preview-footer">
        <span>12L · 384d · 6H · 512 ctx</span>
        <span>RTX 4050 · bfloat16</span>
      </div>
    </div>
  );
}

function IDEPreview() {
  return <div className="ide-preview" aria-label="Illustration of the AI IDE workflow">
    <div className="ide-preview-bar"><span className="ide-window-dots" aria-hidden="true"><i /><i /><i /></span><span>workspace / main.py</span><span>Workflow</span></div>
    <div className="ide-preview-code" aria-hidden="true">
      <span><em>01</em> <b>def</b> build_something_great():</span>
      <span><em>02</em>     idea = <strong>"Your next project"</strong></span>
      <span><em>03</em>     code = create(idea)</span>
      <span><em>04</em>     <b>return</b> improve(code)<i className="ide-caret" /></span>
    </div>
    <div className="ide-assistant"><div className="ide-assistant-heading"><Brain size={16} /> AI alongside your code</div>
      <p>Monaco editor, live PTY terminal, and sandboxed Docker execution on AWS EC2.</p>
      <div className="ide-actions"><span>Explain</span><span>Refactor</span><span>Docker Sandbox</span><span>PTY Terminal</span></div>
    </div>
    <div className="ide-preview-footer"><span>Editor + terminal + AI</span><span>Gemini / Groq</span></div>
  </div>;
}

function SpotlightCard({ p, i }) {
  const ref = useRef(null);
  const handleMove = (e) => {
    if (e.pointerType !== "mouse" || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const r = ref.current.getBoundingClientRect();
    ref.current.style.setProperty("--mx", (e.clientX - r.left) + "px");
    ref.current.style.setProperty("--my", (e.clientY - r.top) + "px");
  };
  return <Reveal delay={i * 75} className={p.wide ? "project-featured" : ""}>
    <article ref={ref} onPointerMove={handleMove} className={"spotlight-card project-card " + (p.wide ? "project-card-featured" : "")} style={{ "--sp": p.accent + "20", "--project-accent": p.accent }}>
      <div className="project-card-body">
        <div className="project-eyebrow"><span>{p.category}</span><span className={p.badge ? "project-new" : "project-index"}>{p.badge || String(i + 1).padStart(2, "0")}</span></div>
        <h3>{p.title}</h3>
        {p.period && <p className="project-period">{p.period}</p>}
        <p className="project-description mt-3">{p.description}</p>
        {p.highlights && <ul className="project-highlights">{p.highlights.map(item => <li key={item}><span aria-hidden="true">↗</span>{item}</li>)}</ul>}
        {p.metric && <p className="project-metric">{p.metric}</p>}
        <div className="project-stack">{p.stack.map(t => <span key={t}>{t}</span>)}</div>
        <div className="project-links">
          {p.demo && <a href={p.demo} target="_blank" rel="noreferrer" className="project-demo" aria-label={"Open " + p.title + " live demo"}>Live Demo <ArrowUpRight size={16} aria-hidden="true" /></a>}
          {p.hf && <a href={p.hf} target="_blank" rel="noreferrer" className="project-hf"><HuggingFaceLogo className="w-4 h-4" /> Hugging Face <ArrowUpRight size={14} aria-hidden="true" /></a>}
          {p.github && <a href={p.github} target="_blank" rel="noreferrer" className="project-source"><GitHubLogo className="w-4 h-4" /> Source code</a>}
        </div>
      </div>
      {p.preview === 'llm' && <LLMTelemetryPreview />}
      {p.preview === 'ide' && <IDEPreview />}
    </article>
  </Reveal>;
}

function Projects() {
  const [filter, setFilter] = useState('all');
  const visibleProjects = filter === 'all'
    ? PROJECTS
    : PROJECTS.filter((p) => p.filters?.includes(filter));

  return (
    <div id="projects" className="section-shell">
      <div className="container-custom">
        <Reveal><div className="mb-10 flex items-end justify-between flex-wrap gap-4">
          <div className="max-w-2xl">
            <span className="section-kicker">Selected Work · AI/ML First</span>
            <h2 className="section-title">Featured Projects</h2>
            <p className="section-lead mt-4">From training 30M-parameter language models from scratch and fine-tuned RAG systems to full-stack cloud deployments.</p>
          </div>
          <div className="flex items-center gap-5">
            <a href="https://huggingface.co/UpendraTomar" target="_blank" rel="noreferrer" className="text-sm font-bold u-amber flex items-center gap-1.5">
              Hugging Face <ArrowUpRight className="w-4 h-4" />
            </a>
            <a href="https://github.com/upendra-sin1100" target="_blank" rel="noreferrer" className="text-sm font-bold u-steel flex items-center gap-1.5">
              More on GitHub <ArrowUpRight className="w-4 h-4" />
            </a>
          </div>
        </div></Reveal>

        <div className="projects-controls">
          <div className="project-filters" role="tablist" aria-label="Filter projects by category">
            {PROJECT_FILTERS.map((f) => {
              const count = f.id === 'all' ? PROJECTS.length : PROJECTS.filter((p) => p.filters?.includes(f.id)).length;
              return (
                <button
                  key={f.id}
                  type="button"
                  role="tab"
                  aria-selected={filter === f.id}
                  onClick={() => setFilter(f.id)}
                  className={`project-filter-btn ${filter === f.id ? 'active' : ''}`}
                >
                  {f.label} <span>{String(count).padStart(2, '0')}</span>
                </button>
              );
            })}
          </div>
        </div>

        <div className="projects-grid">
          {visibleProjects.map((p, i) => <SpotlightCard key={p.title} p={p} i={i} />)}
        </div>
      </div>
    </div>
  );
}

function Publications() {
  return (
    <div id="publications" className="section-shell">
      <div className="container-custom">
        <Reveal><div className="mb-12 max-w-2xl">
          <span className="section-kicker">Research</span>
          <h2 className="section-title">Published Research Papers</h2>
          <p className="section-lead mt-4">Two papers that sit between applied machine learning and practical systems thinking.</p>
        </div></Reveal>

        <div className="grid md:grid-cols-2 gap-6">
          {PUBLICATIONS.map((pub, i) => (
            <Reveal key={pub.title} delay={i * 120}>
              <div className="surface-card p-7 flex flex-col justify-between h-full">
                <div>
                  <span className="inline-block text-xs u-font-mono font-bold tracking-wider u-amber uppercase mb-2">{pub.venue}</span>
                  <h3 className="text-xl u-font-display font-bold u-white leading-snug">{pub.title}</h3>
                  <p className="mt-3 text-sm u-steel leading-relaxed">{pub.description}</p>
                  <div className="mt-4 space-y-1 text-xs u-ice" style={{ opacity: 0.85 }}>
                    <p className="font-medium u-ice">{pub.publisher}</p>
                    <p className="u-font-mono u-steel">{pub.details}</p>
                  </div>
                </div>
                <div className="mt-7 flex flex-wrap gap-3 pt-4" style={{ borderTop: '1px solid var(--border-subtle)' }}>
                  <a href={pub.pdf} target="_blank" rel="noreferrer" className="inline-flex items-center rounded-lg px-4 py-2 text-xs font-semibold u-cta-primary">Read Paper ↗</a>
                  <a href={pub.certificate} target="_blank" rel="noreferrer" className="inline-flex items-center rounded-lg px-4 py-2 text-xs font-medium u-pill">View Certificate</a>
                  {pub.external && <a href={pub.external} target="_blank" rel="noreferrer" className="inline-flex items-center rounded-lg px-4 py-2 text-xs font-medium u-amber" style={{ border: '1px solid rgba(245,158,11,0.35)' }}>Publisher / DOI ↗</a>}
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </div>
  );
}

const GMAIL_COMPOSE_URL = 'https://mail.google.com/mail/?view=cm&fs=1&to=upendratomar1100@gmail.com&su=Reaching%20out%20from%20your%20portfolio';

function Footer() {
  const [copied, setCopied] = useState(false);

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText('upendratomar1100@gmail.com');
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      window.open(GMAIL_COMPOSE_URL, '_blank', 'noopener,noreferrer');
    }
  };

  return (
    <div id="contact" className="section-shell" style={{ paddingBottom: '4rem' }}>
      <div className="container-custom">
        <Reveal>
          <div className="surface-card-strong p-8 md:p-12">
            <div className="grid gap-10 lg:grid-cols-[1.05fr_0.95fr] lg:items-start">
              <div>
                <span className="section-kicker">Get In Touch</span>
                <h2 className="section-title max-w-xl" style={{ lineHeight: 0.98 }}>Let's build something worth shipping.</h2>
                <p className="section-lead mt-4">Open to machine learning engineering and data science roles, internships, and collaborations where design, systems, and research matter together.</p>
                <div className="mt-8 flex flex-wrap items-center gap-3">
                  <MagneticButton href={GMAIL_COMPOSE_URL} target="_blank" className="px-7 py-3 rounded-lg text-sm font-semibold gap-2 u-cta-primary">
                    <Mail className="w-4 h-4" /> Say Hello ↗
                  </MagneticButton>
                  <a href="mailto:upendratomar1100@gmail.com" className="inline-flex items-center gap-2 px-5 py-3 rounded-lg text-xs font-semibold u-pill">
                    Mail App ↗
                  </a>
                  <button type="button" onClick={copyEmail} className="inline-flex items-center gap-2 px-4 py-3 rounded-lg text-xs font-semibold u-pill">
                    {copied ? <Check className="w-3.5 h-3.5 u-sapphire" /> : <Copy className="w-3.5 h-3.5" />}
                    {copied ? 'Copied' : 'Copy Email'}
                  </button>
                </div>
              </div>

              <div className="surface-card p-6 md:p-7">
                <div className="grid gap-3 sm:grid-cols-2">
                  {CONTACT.map((c) => (
                    <div key={c.label} className="rounded-2xl p-4 u-tile">
                      <p className="text-[11px] u-font-mono font-bold tracking-[0.16em] uppercase u-sapphire">{c.label}</p>
                      {c.href ? <a href={c.href} className="mt-2 block text-sm u-ice break-words">{c.value}</a> : <span className="mt-2 block text-sm u-ice break-words">{c.value}</span>}
                    </div>
                  ))}
                </div>
                <div className="mt-5 rounded-2xl p-4 u-tile">
                  <p className="text-[11px] u-font-mono font-bold tracking-[0.16em] uppercase u-steel">Quick Links &amp; Résumés</p>
                  <div className="mt-3 flex flex-wrap gap-2">
                    {SOCIALS.map((s) => (
                      <a key={s.label} href={s.href} target={s.href.startsWith('http') ? '_blank' : undefined} rel="noreferrer"
                        className="inline-flex items-center rounded-full px-4 py-2 text-xs font-semibold u-pill">
                        {s.label}
                      </a>
                    ))}
                    <a href={RESUME_URL} target="_blank" rel="noreferrer"
                      className="inline-flex items-center rounded-full px-4 py-2 text-xs font-semibold u-cta-primary">
                      AI/ML Résumé ↗
                    </a>
                    <a href={FULLSTACK_RESUME_URL} target="_blank" rel="noreferrer"
                      className="inline-flex items-center rounded-full px-4 py-2 text-xs font-semibold u-pill">
                      Full-Stack Résumé ↗
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </Reveal>

        <div className="mt-10 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs pt-6 u-steel" style={{ borderTop: '1px solid var(--border-subtle)' }}>
          <p>© {new Date().getFullYear()} Upendra Singh Tomar. All rights reserved.</p>
          <div className="flex items-center gap-6">
            {SOCIALS.map((s) => (
              <a key={s.label} href={s.href} target={s.href.startsWith('http') ? '_blank' : undefined} rel="noreferrer" className="font-medium u-steel">{s.label}</a>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

function ScrollToTop() {
  const [visible, setVisible] = useState(false);
  useEffect(() => {
    const fn = () => setVisible(window.scrollY > 500);
    window.addEventListener('scroll', fn, { passive: true });
    return () => window.removeEventListener('scroll', fn);
  }, []);
  if (!visible) return null;
  return (
    <button onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })} aria-label="Scroll to top"
      className="fixed bottom-6 right-6 z-40 w-11 h-11 rounded-lg flex items-center justify-center u-pill"
      style={{ boxShadow: '0 10px 30px rgba(0,0,0,0.2)' }}>
      <ChevronUp className="w-5 h-5" />
    </button>
  );
}

function AmbientBackground({ theme }) {
  const isLight = theme === 'light';
  return (
    <div className="fixed inset-0 pointer-events-none select-none" style={{ zIndex: -1 }}>
      <div className="absolute inset-0" style={{ background: 'var(--void)' }} />
      <div className="orb" style={{ top: '-15%', left: '5%', width: 620, height: 620, background: isLight ? 'radial-gradient(circle, rgba(2,132,199,0.09) 0%, transparent 70%)' : 'radial-gradient(circle, rgba(0,240,255,0.1) 0%, transparent 70%)', animationDuration: '24s' }} />
      <div className="orb" style={{ bottom: '-10%', right: '-5%', width: 700, height: 700, background: isLight ? 'radial-gradient(circle, rgba(217,119,6,0.06) 0%, transparent 70%)' : 'radial-gradient(circle, rgba(245,158,11,0.07) 0%, transparent 70%)', animationDuration: '30s' }} />
      <div className="absolute inset-0" style={{ opacity: isLight ? 0.06 : 0.035, backgroundImage: isLight ? 'radial-gradient(circle, rgba(15,23,42,0.5) 1px, transparent 1px)' : 'radial-gradient(circle, rgba(255,255,255,0.8) 1px, transparent 1px)', backgroundSize: '40px 40px' }} />
    </div>
  );
}

export default function Portfolio() {
  const [theme, setTheme] = useState(() => {
    try { return localStorage.getItem('ust-theme') || 'dark'; } catch { return 'dark'; }
  });

  useEffect(() => {
    try { localStorage.setItem('ust-theme', theme); } catch {}
    document.documentElement.style.colorScheme = theme;
    document.body.style.backgroundColor = theme === 'light' ? '#ffffff' : '#0a0a0a';
  }, [theme]);

  const toggleTheme = () => setTheme((t) => (t === 'dark' ? 'light' : 'dark'));

  return (
    <div className="ust-root min-h-screen" data-theme={theme}>
      <GlobalStyle />
      <AmbientBackground theme={theme} />
      <Navbar theme={theme} onToggleTheme={toggleTheme} />
      <main className="relative">
        <Hero />
        <div className="section-divider container-custom" />
        <About />
        <div className="section-divider container-custom" />
        <Projects />
        <div className="section-divider container-custom" />
        <Experience />
        <div className="section-divider container-custom" />
        <Certifications />
        <div className="section-divider container-custom" />
        <Publications />
        <div className="section-divider container-custom" />
        <Footer />
      </main>
      <ScrollToTop />
    </div>
  );
}
