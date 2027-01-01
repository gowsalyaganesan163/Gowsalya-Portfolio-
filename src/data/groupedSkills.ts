import { SKILL_CATEGORIES } from './portfolioData';
import { SkillItem } from '@/types/portfolio';

export interface GroupedSkillSection {
  id: 'languages' | 'ml-ai' | 'data' | 'tools';
  title: string;
  skills: SkillItem[];
}

function pickSkills(categoryIds: string[]): SkillItem[] {
  return SKILL_CATEGORIES.filter((c) => categoryIds.includes(c.id)).flatMap(
    (c) => c.skills,
  );
}

/**
 * Groups Gowsalya's verified skills into Languages, ML/AI, Data, and Tools
 * while preserving exact BEGINNER / INTERMEDIATE labels.
 */
export const GROUPED_SKILLS: GroupedSkillSection[] = [
  {
    id: 'languages',
    title: 'Languages',
    skills: pickSkills(['programming']),
  },
  {
    id: 'ml-ai',
    title: 'ML / AI',
    skills: pickSkills(['machine-learning', 'deep-learning', 'ai-nlp']),
  },
  {
    id: 'data',
    title: 'Data',
    skills: pickSkills(['data-science', 'data-viz']),
  },
  {
    id: 'tools',
    title: 'Tools',
    skills: pickSkills(['dev-tools']),
  },
];
