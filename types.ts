
// Added React import to resolve the 'Cannot find namespace React' error
import React from 'react';

export interface Service {
  id: string;
  title: string;
  description: string;
  icon: React.ReactNode;
  benefits: string[];
}

export interface TeamMember {
  name: string;
  role: string;
  image: string;
}

export interface WorkflowStep {
  title: string;
  description: string;
  step: number;
}
