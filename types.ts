
import React from 'react';

export interface Experience {
  role: string;
  organization: string;
  period: string;
  description: string[];
  type: 'coaching' | 'playing' | 'business';
}

export interface Education {
  degree: string;
  school: string;
  period: string;
}

export interface Reference {
  name: string;
  title: string;
  phone: string;
}

export interface Service {
  title: string;
  description: string;
  // Fix: Added React import to resolve React namespace
  icon: React.ReactNode;
}