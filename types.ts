import React from 'react';

export interface Project {
  id: number;
  title: string;
  category: 'AI' | 'MERN' | 'Cybersecurity';
  description: string;
  image: string;
  techStack: string[];
  link?: string;
}

export interface Service {
  id: string;
  title: string;
  description: string;
  icon: React.ReactNode;
  features: string[];
}

export interface ChatMessage {
  role: 'user' | 'model';
  text: string;
  timestamp: Date;
}

export interface SkillData {
  subject: string;
  A: number;
  fullMark: number;
}