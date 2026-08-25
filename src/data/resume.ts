export interface SkillCategory {
  category: string;
  icon: string;
  skills: string[];
}

export interface Experience {
  role: string;
  company: string;
  period: string;
  highlights: string[];
}

export interface Project {
  title: string;
  techStack: string[];
  highlights: string[];
}

export interface Education {
  degree: string;
  institution: string;
  year: string;
}

export const personalInfo = {
  name: "Ashok S",
  title: "Full Stack AI Developer",
  location: "Chennai, Tamil Nadu, India",
  phone: "+91 9597098800",
  email: "ashoksubramanian24@gmail.com",
  taglines: [
    "Building Scalable Enterprise Applications",
    "Integrating AI into Real-World Products",
    "Cloud Telephony & Real-Time Solutions",
    "3.5+ Years of Full Stack Experience",
  ],
};

export const summary =
  "Results-driven Full Stack Developer with 3.5+ years of experience designing, developing, deploying, and maintaining scalable enterprise web applications. Experienced in integrating Agentic AI solutions, cloud telephony services, and real-time communication systems to automate workflows and enhance user experiences.";

export const highlights = [
  { value: "3.5+", label: "Years Experience" },
  { value: "10+", label: "Projects Delivered" },
  { value: "5+", label: "AI Integrations" },
  { value: "100%", label: "Client Satisfaction" },
];

export const skillCategories: SkillCategory[] = [
  {
    category: "Frontend",
    icon: "🎨",
    skills: ["Angular", "React", "JavaScript", "TypeScript", "Angular Material", "Tailwind CSS"],
  },
  {
    category: "Backend",
    icon: "⚙️",
    skills: ["Node.js", "Express.js", "REST APIs"],
  },
  {
    category: "Databases",
    icon: "🗄️",
    skills: ["MySQL", "MongoDB"],
  },
  {
    category: "Telephony",
    icon: "📞",
    skills: [
      "Cloud Telephony Services",
      "Voice Calling",
      "SMS",
      "Call Routing",
      "Call Recording",
      "Conferencing",
      "Audio Streaming",
      "WebRTC",
      "SIP",
    ],
  },
  {
    category: "AI Technologies",
    icon: "🤖",
    skills: [
      "LangChain",
      "Large Language Models (LLMs)",
      "Agentic AI Solutions",
      "Prompt Engineering",
      "Speech-to-Text (STT)",
      "Text-to-Speech (TTS)",
    ],
  },
  {
    category: "Real-Time",
    icon: "⚡",
    skills: ["WebSocket", "Socket.IO"],
  },
  {
    category: "Authentication",
    icon: "🔐",
    skills: ["JWT Authentication", "Role-Based Access Control (RBAC)"],
  },
  {
    category: "Cloud & DevOps",
    icon: "☁️",
    skills: ["Amazon EC2", "AWS S3", "Nginx", "SSL Configuration", "Reverse Proxy", "Linux (Ubuntu)"],
  },
  {
    category: "Tools",
    icon: "🛠️",
    skills: ["Git", "GitHub", "Bitbucket", "Postman", "Visual Studio Code"],
  },
];

export const experiences: Experience[] = [
  {
    role: "Application Developer",
    company: "S10 Healthcare Solutions Ltd",
    period: "Aug 2024 – Present",
    highlights: [
      "Designed and developed scalable full-stack healthcare applications using React, Node.js, Express.js, and TypeScript.",
      "Developed telephony-enabled applications by integrating cloud telephony services for voice calling, SMS, conferencing, call routing, call recording, and real-time audio streaming.",
      "Integrated Speech-to-Text (STT) services to automate healthcare documentation and real-time transcription.",
      "Integrated Text-to-Speech (TTS) services to enable AI-powered voice interactions and conversational workflows.",
      "Worked closely with cross-functional teams to integrate Agentic AI solutions using LangChain and Large Language Models (LLMs) into existing healthcare applications.",
      "Integrated AI-powered assistants capable of retrieving business information, interacting with backend APIs, and supporting healthcare workflows.",
      "Developed audio recording, speech analytics, conversation insights, and AI-assisted transcription features.",
      "Collaborated with product managers, QA engineers, AI engineers, and DevOps teams to deliver scalable, secure, and high-performance enterprise applications.",
    ],
  },
  {
    role: "Software Programmer",
    company: "Isky Techies",
    period: "Mar 2023 – Aug 2024",
    highlights: [
      "Designed and developed secure enterprise web applications using Angular, Node.js, Express.js, TypeScript, and MySQL.",
      "Developed scalable REST APIs and responsive web applications for government organizations.",
      "Implemented JWT authentication, encryption, and secure API communication.",
      "Built reusable Angular components following clean architecture principles.",
      "Optimized MySQL queries to improve application performance and scalability.",
      "Collaborated with clients and internal teams throughout software development, deployment, testing, and production support.",
      "Maintained compliance with government security and application standards.",
    ],
  },
];

export const projects: Project[] = [
  {
    title: "AI Customer Support Assistant",
    techStack: ["React", "Node.js", "Express.js", "TypeScript", "MySQL", "LangChain", "LLM APIs", "WebSocket"],
    highlights: [
      "Developed a full-stack AI-powered customer support application using React, Node.js, Express.js, and TypeScript.",
      "Integrated Agentic AI solutions using LangChain and LLM APIs to provide contextual question answering and intelligent conversational experiences.",
      "Built secure REST APIs for user authentication, chat management, and knowledge base retrieval.",
      "Implemented real-time chat functionality using WebSocket for instant communication.",
      "Designed prompt workflows to improve response quality and user experience.",
    ],
  },
  {
    title: "Cloud Telephony Management System",
    techStack: ["React", "Node.js", "Express.js", "TypeScript", "MySQL", "Socket.IO"],
    highlights: [
      "Developed a cloud-based telephony management platform supporting voice calls, messaging, call routing, conferencing, and call recording.",
      "Integrated cloud telephony services for inbound and outbound communication workflows.",
      "Implemented real-time call status updates, notifications, and event handling using Socket.IO.",
      "Developed REST APIs for contact management, communication history, and user administration.",
      "Built responsive dashboards for monitoring communication activities and operational analytics.",
      "Optimized backend services for scalability and production deployment.",
    ],
  },
];

export const education: Education = {
  degree: "Bachelor of Engineering (Mechanical Engineering)",
  institution: "Francis Xavier Engineering College",
  year: "2020",
};
