export type SkillProficiency = 'BEGINNER' | 'INTERMEDIATE';

export interface SkillItem {
  name: string;
  proficiency: SkillProficiency;
}

export interface SkillCategory {
  id: string;
  title: string;
  skills: SkillItem[];
}

export type ProjectCategory =
  | 'Deep Learning'
  | 'NLP & RAG'
  | 'Machine Learning'
  | 'Data Science & Analytics'
  | 'Automation & Tooling';

export type ProjectVisualKind =
  | 'brain-mri'
  | 'basket-graph'
  | 'smart-text'
  | 'rag-pipeline'
  | 'cat-gan'
  | 'seismic-dbscan'
  | 'archive-default';

export interface PortfolioProject {
  id: string;
  title: string;
  subtitle?: string;
  category: ProjectCategory;
  featured: boolean;
  visualKind: ProjectVisualKind;
  description: string;
  technologies: string[];
  features: string[];
  reportedResult?: string;
  repositoryUrl?: string;
}

export interface ExperienceEntry {
  role: string;
  duration: string;
  description: string;
}

export interface EducationEntry {
  degree: string;
  institution: string;
  period: string;
}

export interface CertificationEntry {
  title: string;
  issuer?: string;
  date?: string;
  type: 'simulation' | 'certification' | 'achievement';
}
