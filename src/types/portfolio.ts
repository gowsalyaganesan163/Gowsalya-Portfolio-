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
  | 'GenAI'
  | 'Machine Learning (ML)'
  | 'Deep Learning (DL)'
  | 'Data Processing & Mining'
  | 'Data Analytics & Business Intelligence'
  | 'Python Automation & Development'
  | 'Statistics';

export type ProjectVisualKind =
  | 'vision-label'
  | 'brain-mri'
  | 'basket-graph'
  | 'smart-text'
  | 'rag-pipeline'
  | 'cat-gan'
  | 'seismic-dbscan'
  | 'air-quality-pca'
  | 'breast-cancer-ml'
  | 'gold-price'
  | 'regression-analyzer'
  | 'descriptive-stats'
  | 'sampling-simulator'
  | 'dashboard-bi'
  | 'automation-flow'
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
