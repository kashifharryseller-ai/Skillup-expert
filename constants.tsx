import React from 'react';
import { Cpu, Search, Layout, Rocket, Terminal, Database, Layers } from 'lucide-react';
import { Service, WorkflowStep } from './types';

export const BUSINESS_NAME = "Skill Up Expert";
export const WHATSAPP_NUMBER = "+923436148715";
export const DOMAIN = "skillupexpert.online";
export const SPECIAL_OFFER = "OFFER: Free business website development.";

export interface FAQItem {
  question: string;
  answer: string;
}

export interface Testimonial {
  name: string;
  role: string;
  content: string;
  rating: number;
}

export interface TeamMember {
  name: string;
  role: string;
  bio: string;
  icon: React.ReactNode;
}

export const SERVICES: Service[] = [
  {
    id: 'web-dev',
    title: "Web Development",
    description: "High-performance React/Next.js platforms. Device-independent architectures focusing on speed and technical SEO standards.",
    icon: <Layout className="w-8 h-8 text-blue-400" />,
    benefits: ["Zero Development Cost", "Responsive Architecture", "Optimized Loading", "Full-Stack Deployment"]
  },
  {
    id: 'ai-automation',
    title: "AI Automation",
    description: "Custom LLM-powered agents. Automated lead processing, support workflows, and data pipelines using Gemini and OpenAI.",
    icon: <Cpu className="w-8 h-8 text-purple-400" />,
    benefits: ["LLM Workflows", "24/7 Support Agents", "Data Automation", "Process Efficiency"]
  },
  {
    id: 'seo-pro',
    title: "SEO & AEO",
    description: "Strategic entity mapping and schema injection. Optimized for both traditional search and AI answer engines.",
    icon: <Search className="w-8 h-8 text-emerald-400" />,
    benefits: ["AEO Visibility", "Schema Integration", "Semantic Mapping", "Global Ranking"]
  }
];

export const TEAM_MEMBERS: TeamMember[] = [
  {
    name: "Engineering Lead",
    role: "Full-Stack Systems",
    bio: "Architecture design and technical UI/UX implementation.",
    icon: <Terminal className="w-6 h-6 text-blue-400" />
  },
  {
    name: "AI Architect",
    role: "LLM & Automation",
    bio: "Large Language Model integration and autonomous workflow design.",
    icon: <Database className="w-6 h-6 text-purple-400" />
  },
  {
    name: "AEO Specialist",
    role: "Semantic Search",
    bio: "Expert in schema markup and AI search visibility optimization.",
    icon: <Layers className="w-6 h-6 text-emerald-400" />
  }
];

export const WORKFLOW: WorkflowStep[] = [
  { step: 1, title: "Technical Audit", description: "Analysis of industry keywords and semantic opportunities." },
  { step: 2, title: "Architecture", description: "Design of scalable full-stack infrastructure." },
  { step: 3, title: "Development", description: "Agile build using modern frameworks and clean code." },
  { step: 4, title: "Optimization", description: "Schema injection and data calibration for AI visibility." }
];

export const FAQS: FAQItem[] = [
  {
    question: "How is the website development free?",
    answer: "We offer development at $0 cost for qualifying businesses. Clients only cover hosting and specialized maintenance."
  },
  {
    question: "What is AEO?",
    answer: "Answer Engine Optimization ensures your business data is structured to be retrieved by AI tools like Gemini and ChatGPT."
  },
  {
    question: "Do you offer global services?",
    answer: "Yes, we operate worldwide, providing full-stack and SEO services to international clients."
  }
];

export const TESTIMONIALS: Testimonial[] = [
  {
    name: "John Miller",
    role: "Tech CEO",
    content: "The free website offer was genuine. Excellent full-stack implementation and high performance.",
    rating: 5
  },
  {
    name: "Sarah Chen",
    role: "E-commerce Founder",
    content: "Our visibility in AI searches improved significantly after their AEO optimization.",
    rating: 5
  },
  {
    name: "Ahmed Raza",
    role: "Business Owner",
    content: "Professional team. Their AI automation saved us hours of manual data processing.",
    rating: 5
  }
];
