export interface ProjectItem {
  id: string;
  number: string;
  title: string;
  subtitle: string;
  description: string;
  architecture: string;
  challenge: string;
  stack: string[];
  image: string;
  imageAlt: string;
  hasLiveDemo: boolean;
  demoUrl?: string;
  githubUrl?: string;
  metrics?: { label: string; value: string }[];
  architectureDiagram?: string[];
  keyHighlights: string[];
}

export interface ExperienceItem {
  id: string;
  role: string;
  company: string;
  period: string;
  description: string;
  technologies: string[];
  achievements: string[];
}

export interface EducationItem {
  id: string;
  degree: string;
  institution: string;
  period: string;
  description: string;
  focusAreas: string[];
}

export interface SkillCategory {
  name: string;
  skills: string[];
}
