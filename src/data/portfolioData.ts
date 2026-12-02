export interface SocialLinks {
  portfolio: string;
  linkedin: string;
  github: string;
}

export interface PersonalInfo {
  name: string;
  fullName: string;
  initials: string;
  title: string;
  location: string;
  phone: string;
  email: string;
  experienceYears: string;
  taglines: string[];
  summary: string;
  social: SocialLinks;
}

export interface StatMetric {
  value: string;
  label: string;
}

export interface AboutPillar {
  id: "multi-tenant" | "voice-ai" | "telephony" | "cloud-security";
  title: string;
  description: string;
}

export interface ExperienceItem {
  role: string;
  company: string;
  period: string;
  location: string;
  architectureTags: string[];
  highlights: string[];
}

export interface ProjectItem {
  id: "primetalk" | "primevoice" | "scribe4me";
  title: string;
  subtitle: string;
  domainLabel?: string;
  domainUrl?: string;
  impact: string;
  description: string;
  architectureTags: string[];
  techStack: string[];
  highlights: string[];
}

export interface SkillCategory {
  id: "frontend" | "backend" | "databases" | "ai-telephony" | "cloud-security";
  category: string;
  description: string;
  skills: string[];
}

export interface EducationItem {
  degree: string;
  institution: string;
  year: string;
}

export const personalInfo: PersonalInfo = {
  name: "Ashok S",
  fullName: "Ashok Subramanian",
  initials: "AS",
  title: "Full Stack & AI Voice Systems Developer",
  location: "Chennai, Tamil Nadu, India",
  phone: "+91 9597098800",
  email: "ashoksubramanian24@gmail.com",
  experienceYears: "3.5+ Years",
  taglines: [
    "Multi-Tenant Enterprise Platforms",
    "Real-Time Conversational AI Voice Pipelines",
    "Cloud Telephony (WebRTC, SIP, PSTN)",
    "HIPAA-Compliant AWS Infrastructure",
  ],
  summary:
    "Full Stack Developer with 3.5+ years of production experience architecting multi-tenant web platforms, cloud telephony systems (WebRTC, SIP, PSTN), and real-time conversational AI voice pipelines. Focused on scalable Node.js/TypeScript backends, modern Angular/React frontends, and HIPAA-compliant AWS cloud infrastructure.",
  social: {
    portfolio: "https://ashok-portfolio-sand.vercel.app/",
    linkedin: "https://www.linkedin.com/in/ashok-ai-fullstack-developer",
    github: "https://github.com/AshokSoftDev",
  },
};

export const heroStats: StatMetric[] = [
  { value: "3.5+", label: "Years Production" },
  { value: "Multi-Tenant", label: "Isolated DB Platforms" },
  { value: "Real-Time", label: "AI Voice & WebRTC" },
  { value: "HIPAA", label: "AWS Hardened Cloud" },
];

export const aboutPillars: AboutPillar[] = [
  {
    id: "multi-tenant",
    title: "Multi-Tenant Architecture",
    description:
      "Isolated database-per-tenant backends, dynamic tenant routing, and role-based access control built to scale reliably.",
  },
  {
    id: "voice-ai",
    title: "Conversational AI Voice",
    description:
      "Low-latency STT/TTS streaming pipelines with Deepgram, AssemblyAI, ElevenLabs, LangChain, LangGraph, and RAG.",
  },
  {
    id: "telephony",
    title: "Cloud Telephony & Media",
    description:
      "Production WebRTC, SIP, and PSTN calling across Telnyx and Twilio, plus browser WebM/Opus audio chunking.",
  },
  {
    id: "cloud-security",
    title: "HIPAA & AWS Cloud Security",
    description:
      "EC2, RDS, S3, ALB, Auto Scaling, Route 53, Cloudflare, JWT hardening, VAPT headers, and strict rate limiting.",
  },
];

export const developerBlueprint = {
  developer: "Ashok S (Ashok Subramanian)",
  role: "Full Stack & AI Voice Systems Developer",
  experience: "3.5+ years production",
  location: "Chennai, Tamil Nadu, India",
  coreStack: ["Node.js", "TypeScript", "Angular v22", "React", "Next.js"],
  voiceAndTelephony: ["WebRTC", "SIP / PSTN", "Telnyx & Twilio", "Deepgram / ElevenLabs"],
  architecture: ["DB-per-Tenant", "Redis Pub/Sub & BullMQ", "HIPAA & VAPT Hardened AWS"],
};

export const experiences: ExperienceItem[] = [
  {
    role: "Full Stack Developer",
    company: "S10 Healthcare Solutions Pvt Ltd",
    period: "3.5+ Years",
    location: "Chennai, India",
    architectureTags: [
      "Multi-Tenant SaaS",
      "DB-per-Tenant Isolation",
      "AI Voice & WebRTC",
      "HIPAA & VAPT Security",
      "AWS Production Cloud",
    ],
    highlights: [
      "Architected and scaled multi-tenant healthcare communication and AI front-office platforms with isolated databases per tenant.",
      "Built real-time voice AI pipelines, cloud telephony integrations, and browser-based medical transcription workflows.",
      "Managed AWS production infrastructure, security hardening (HIPAA encryption, JWT, VAPT headers, rate limiting), and real-time event architectures.",
    ],
  },
];

export const featuredProjects: ProjectItem[] = [
  {
    id: "primetalk",
    title: "Primetalk AI",
    subtitle: "Multi-Tenant AI Front-Office Automation & Cloud Telephony Platform",
    domainLabel: "primetalk.ai",
    domainUrl: "https://primetalk.ai",
    impact: "Unified enterprise communication suite with isolated DB-per-tenant security & autonomous AI receptionists.",
    description:
      "Enterprise-grade multi-tenant communication platform uniting AI voice receptionists, WebRTC/SIP calling, LLM-powered fax and document workflows, secure messaging, video meetings, and Prime Call Center (PCC).",
    architectureTags: [
      "DB-per-Tenant Isolation",
      "AI Voice Receptionist",
      "WebRTC / SIP Calling",
      "LLM Fax & Doc Pipeline",
      "Prime Call Center (PCC)",
    ],
    techStack: [
      "Angular",
      "Node.js",
      "TypeScript",
      "MySQL",
      "Redis Pub/Sub",
      "Socket.IO",
      "WebRTC",
      "LangChain",
      "AWS",
    ],
    highlights: [
      "Engineered isolated database-per-tenant architecture enabling strict healthcare data boundaries across organizations.",
      "Integrated autonomous AI voice receptionists, real-time WebRTC/SIP calling, secure team chat, and video meetings.",
      "Automated inbound fax & clinical document classification and extraction using LLM pipelines and asynchronous queues.",
    ],
  },
  {
    id: "primevoice",
    title: "PrimeVoice",
    subtitle: "Cloud Telephony & Multi-Provider Number Management Platform",
    impact: "Centralized multi-carrier SIP/PSTN provisioning, extension control, and Hosted SMS porting orchestration.",
    description:
      "Carrier-agnostic cloud telephony control plane orchestrating extension-based users, multi-provider phone number inventory across Twilio and Telnyx, and end-to-end Hosted SMS number porting workflows.",
    architectureTags: [
      "Multi-Provider Telephony",
      "Extension Provisioning",
      "Hosted SMS Porting",
      "Real-Time Call Events",
    ],
    techStack: [
      "React",
      "Node.js",
      "TypeScript",
      "Telnyx",
      "Twilio",
      "SIP / PSTN",
      "PostgreSQL",
      "BullMQ",
    ],
    highlights: [
      "Built unified provisioning workflows managing extension-based users and SIP trunk routing across Twilio and Telnyx.",
      "Implemented Hosted SMS number porting pipelines with carrier verification, status webhooks, and compliance tracking.",
      "Delivered real-time call event telemetry and automated number lifecycle administration.",
    ],
  },
  {
    id: "scribe4me",
    title: "Scribe4me & VoiceEHR",
    subtitle: "Real-Time Healthcare Medical Scribe & Clinical Transcription Suite",
    impact: "Zero-drop browser audio capture with silence-aware chunking & automated AI clinical documentation.",
    description:
      "Real-time clinical documentation applications capturing appointment audio directly from the browser using MediaRecorder WebM/Opus chunking, client-side silence detection, and automated AI medical transcription.",
    architectureTags: [
      "MediaRecorder WebM/Opus",
      "Chunked Audio Streaming",
      "Silence Detection",
      "EHR Appointment Sync",
    ],
    techStack: [
      "React",
      "TypeScript",
      "Node.js",
      "WebSockets",
      "Deepgram",
      "AssemblyAI",
      "FFmpeg",
      "LLM / RAG",
    ],
    highlights: [
      "Engineered resilient chunked browser audio recording (MediaRecorder WebM/Opus) with adaptive silence detection.",
      "Integrated appointment scheduling context directly into live clinical recording sessions for structured SOAP notes.",
      "Streamed audio chunks through FFmpeg normalization and STT/LLM pipelines for accurate real-time medical transcription.",
    ],
  },
];

export const skillCategories: SkillCategory[] = [
  {
    id: "frontend",
    category: "Frontend",
    description: "Modern reactive UI architectures, design systems & GPU-smooth motion",
    skills: [
      "Angular (v22)",
      "React (Vite + TypeScript)",
      "Next.js",
      "Tailwind CSS",
      "Material UI",
      "Angular Material",
      "PrimeNG",
      "shadcn/ui",
      "Framer Motion",
    ],
  },
  {
    id: "backend",
    category: "Backend & Real-Time",
    description: "High-concurrency APIs, bidirectional event streams & process orchestration",
    skills: [
      "Node.js (v22/v24)",
      "Express.js",
      "TypeScript",
      "Python",
      "Socket.IO",
      "WebSockets",
      "PM2",
      "Nginx",
    ],
  },
  {
    id: "databases",
    category: "Databases & Queues",
    description: "Relational isolation, vector search, caching & distributed job queues",
    skills: [
      "MySQL (Sequelize)",
      "PostgreSQL (Prisma, pgvector)",
      "MongoDB (Mongoose)",
      "Redis (Pub/Sub, BullMQ)",
    ],
  },
  {
    id: "ai-telephony",
    category: "AI, Audio & Telephony",
    description: "End-to-end voice agents, SIP/WebRTC routing, STT/TTS & LLM workflows",
    skills: [
      "Telnyx",
      "Twilio",
      "SIP",
      "WebRTC",
      "PSTN",
      "Deepgram",
      "AssemblyAI",
      "ElevenLabs",
      "LangChain",
      "LangGraph",
      "Ollama",
      "RAG",
      "Node.js MCP Servers",
      "FFmpeg",
    ],
  },
  {
    id: "cloud-security",
    category: "Cloud & Security",
    description: "Auto-scaled AWS production topology & healthcare-grade security hardening",
    skills: [
      "AWS (EC2, RDS, S3, ALB, Auto Scaling, Route 53)",
      "Cloudflare",
      "Ubuntu",
      "HIPAA Encryption",
      "JWT",
      "VAPT Security",
    ],
  },
];

export const education: EducationItem = {
  degree: "Bachelor of Engineering (B.E.)",
  institution: "Francis Xavier Engineering College",
  year: "2020",
};
