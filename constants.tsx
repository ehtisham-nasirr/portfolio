import React from 'react';
import { Project, Service, SkillData } from './types';
import { Brain, Shield, Globe } from 'lucide-react';

export const NAV_LINKS = [
  { name: 'About', href: '#about' },
  { name: 'Services', href: '#services' },
  { name: 'Skills', href: '#skills' },
  { name: 'Projects', href: '#projects' },
  { name: 'Contact', href: '#contact' },
];

export const HERO_TITLE = "Ehtisham Nasir";
export const HERO_SUBTITLE = "Software Engineer. Cybersecurity Specialist. AI Integrator. Full Stack Developer.";

export const SERVICES: Service[] = [
  {
    id: 'cyber',
    title: 'Cybersecurity',
    description: 'Elite infrastructure protection, penetration testing, and zero-trust security architecture design.',
    icon: <Shield className="w-8 h-8 text-neon-green" />,
    features: ['Penetration Testing', 'Security Audits', 'Encryption Protocols']
  },
  {
    id: 'ai',
    title: 'Artificial Intelligence',
    description: 'Next-gen automation with custom LLM integration and predictive analytics powered by Gemini.',
    icon: <Brain className="w-8 h-8 text-neon-emerald" />,
    features: ['LLM Integration', 'Automation Agents', 'Data Analytics']
  },
  {
    id: 'mern',
    title: 'Full Stack Development',
    description: 'High-performance web applications built with the MERN stack (MongoDB, Express, React, Node.js).',
    icon: <Globe className="w-8 h-8 text-neon-darkgreen" />,
    features: ['Scalable Architecture', 'Real-time APIs', 'Cloud Deployment']
  }
];

export const SKILLS_DATA: SkillData[] = [
  { subject: 'Cybersecurity', A: 98, fullMark: 100 },
  { subject: 'AI/ML', A: 90, fullMark: 100 },
  { subject: 'MERN Stack', A: 95, fullMark: 100 },
  { subject: 'Cloud/DevOps', A: 88, fullMark: 100 },
  { subject: 'Network Sec', A: 92, fullMark: 100 },
  { subject: 'Python', A: 94, fullMark: 100 },
];

export const PROJECTS: Project[] = [
  {
    id: 1,
    title: 'Malicious IP Monitoring Dashboard',
    category: 'Cybersecurity',
    description: 'Real-time cyber threat intelligence system that monitors, logs, and visualizes malicious IP activities using a custom ELK stack and automated threat scoring.',
    image: 'https://images.unsplash.com/photo-1550751827-4bd374c3f58b?q=80&w=1000',
    techStack: ['Python', 'React', 'Elasticsearch', 'Socket.io']
  },
  {
    id: 2,
    title: 'Realtime forecasting of stocks data',
    category: 'AI',
    description: 'Advanced predictive modeling for Binance and Bybit crypto assets, utilizing LSTMs and Transformers for real-time market sentiment and volatility forecasting.',
    image: 'https://images.unsplash.com/photo-1611974714851-eb6077374296?q=80&w=1000',
    techStack: ['TensorFlow', 'Python', 'Binance API', 'FastAPI']
  },
  {
    id: 3,
    title: 'Atlas ITRC Management System',
    category: 'MERN',
    description: 'Enterprise-grade infrastructure task orchestrator designed for Atlas, featuring multi-office coordination, real-time status distribution, and AI reporting.',
    image: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?q=80&w=1000',
    techStack: ['MongoDB', 'Express', 'React', 'Node.js']
  },
  {
    id: 4,
    title: 'Multi-Agent Reinforcement Learning Engine',
    category: 'AI',
    description: 'Technical AI system involving distributed reinforcement learning for autonomous agent coordination and complex technical decision synthesis.',
    image: 'https://images.unsplash.com/photo-1677442136019-21780ecad995?q=80&w=1000',
    techStack: ['PyTorch', 'OpenAI Gym', 'Kubernetes', 'DVC']
  }
];