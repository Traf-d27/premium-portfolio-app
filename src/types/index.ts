export interface Project {
  id: string;
  title: string;
  description: string;
  imageUrl: string;
  techStack: string[];
  role?: string;
  problem?: string;
  solution?: string;
  impact?: string;
  features?: string[];
  githubUrl?: string;
  liveDemoUrl?: string;
  caseStudy?: string;
  category: 'Latest' | 'Featured' | 'Academic' | 'Personal';
}

export interface TimelineEvent {
  id: string;
  role: string;
  company: string;
  duration: string;
  points: string[];
}

export interface Skill {
  id: string;
  name: string;
  level: number; // 0 to 100
  category: 'Frontend' | 'Backend' | 'Mobile' | 'Database' | 'Cloud' | 'Tools' | 'Soft Skills';
  icon?: string;
}
