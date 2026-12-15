export interface SocialLinks {
  portfolio: string;
  linkedin: string;
  github: string;
}

export interface PersonalInfo {
  name: string;
  fullName: string;
  title: string;
  location: string;
  phone: string;
  email: string;
  experienceYears: string;
  summary: string;
  social: SocialLinks;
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
  problem: string;
  challenge: string;
  description: string;
  architectureTags: string[];
  techStack: string[];
  highlights: string[];
}

export interface SkillCategory {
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
  title: "Full Stack & AI Voice Systems Developer",
  location: "Chennai, Tamil Nadu, India",
  phone: "+91 9597098800",
  email: "ashoksubramanian24@gmail.com",
  experienceYears: "4 years",
  summary:
    "Based in Chennai, I build software for healthcare teams, from Angular and React interfaces to Node.js services and production infrastructure on AWS.",
  social: {
    portfolio: "https://ashok-portfolio-sand.vercel.app/",
    linkedin: "https://www.linkedin.com/in/ashok-ai-fullstack-developer",
    github: "https://github.com/AshokSoftDev",
  },
};

export const voiceStages = [
  {
    title: "Capture",
    tool: "MediaRecorder",
    detail: "The browser records short WebM/Opus chunks. Adaptive silence detection helps distinguish speech from pauses.",
  },
  {
    title: "Stream",
    tool: "WebSockets",
    detail: "A persistent connection carries audio chunks while the session is still in progress. Processing can begin before the recording ends.",
  },
  {
    title: "Transcribe",
    tool: "FFmpeg · Deepgram · AssemblyAI",
    detail: "FFmpeg normalizes the audio for speech recognition. Speech-to-text services turn the spoken words into a transcript.",
  },
  {
    title: "Structure",
    tool: "LLM · EHR",
    detail: "The transcript and appointment context give the language model the material to organize a clinical note into SOAP sections.",
  },
];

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
    problem: "Front-office teams need to handle calls, messages and incoming documents while keeping each organization’s data separate.",
    challenge: "Real-time calls and chat need immediate attention. Document classification can run in a queue, but every operation still needs the right tenant context.",
    description: "I built a platform that combines AI receptionists, secure chat, video meetings and Prime Call Center with automated fax and document processing.",
    architectureTags: ["Inbound fax", "Async queue", "LLM classification", "Extraction"],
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
    problem: "Managing phone numbers across Twilio and Telnyx requires tracking extensions, routing and carrier checks through each change.",
    challenge: "Porting a number involves asynchronous carrier verification. The workflow needs to reflect each status change while keeping the number’s history intact.",
    description: "I brought number inventory, extension provisioning, SIP routing and Hosted SMS porting into a single cloud telephony platform.",
    architectureTags: ["Port request", "Carrier verification", "Status webhook"],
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
    problem: "Clinical teams need to turn a live conversation into a structured note tied to the right appointment.",
    challenge: "A browser recording can contain long pauses and arrive in small pieces. The capture and transcription stages need to preserve speech across chunk boundaries.",
    description: "I connected browser recording and silence detection to streaming transcription and appointment context across these two clinical applications.",
    architectureTags: ["Browser audio", "FFmpeg", "Transcription", "SOAP notes"],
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
    category: "Frontend",
    description: "Reactive interfaces, design systems and motion",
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
    category: "Backend",
    description: "APIs, tenant routing and application services",
    skills: ["Node.js (v22/v24)", "Express.js", "JWT", "BullMQ"],
  },
  {
    category: "Programming languages",
    description: "Web applications and backend services",
    skills: ["TypeScript", "Python"],
  },
  {
    category: "Databases & queues",
    description: "Relational isolation, vector search, caching & distributed job queues",
    skills: [
      "MySQL (Sequelize)",
      "PostgreSQL (Prisma, pgvector)",
      "MongoDB (Mongoose)",
      "Redis (Pub/Sub, BullMQ)",
    ],
  },
  {
    category: "Real-time communication",
    description: "Live events, calls and carrier integrations",
    skills: ["WebSockets", "Socket.IO", "Telnyx", "Twilio", "SIP", "WebRTC", "PSTN"],
  },
  {
    category: "AI integration",
    description: "Speech recognition, synthesis and language model workflows",
    skills: ["Deepgram", "AssemblyAI", "ElevenLabs", "LangChain", "LangGraph", "Ollama", "RAG", "Node.js MCP Servers"],
  },
  {
    category: "Cloud & infrastructure",
    description: "Auto-scaled AWS production topology & healthcare-grade security hardening",
    skills: [
      "AWS (EC2, RDS, S3, ALB, Auto Scaling, Route 53)",
      "Cloudflare",
      "Ubuntu",
      "HIPAA Encryption",
      "Nginx",
      "VAPT Security",
    ],
  },
  {
    category: "Developer tools",
    description: "Build tooling, process management and audio processing",
    skills: ["Vite", "PM2", "FFmpeg", "MediaRecorder"],
  },
];

export const education: EducationItem = {
  degree: "Bachelor of Engineering (B.E.)",
  institution: "Francis Xavier Engineering College",
  year: "2020",
};
