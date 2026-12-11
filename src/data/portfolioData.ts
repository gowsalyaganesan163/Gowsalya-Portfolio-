import {
  CertificationEntry,
  EducationEntry,
  ExperienceEntry,
  SkillCategory,
} from '../types/portfolio';

export const RESUME_AVAILABLE = true;
export const RESUME_PDF_PATH = `${import.meta.env.BASE_URL}resume/Gowsalya-Ganesan-Resume.pdf`;

export const PROFILE = {
  mark: 'GG',
  labName: 'The Intelligence Lab',
  name: 'Gowsalya Ganesan',
  eyebrow: 'OPEN TO DATA SCIENCE & MACHINE LEARNING OPPORTUNITIES',
  greeting: 'Hello, I’m',
  headline: 'AI & Data Science Graduate | Machine Learning & Deep Learning',
  intro:
    'I’m Gowsalya, an Artificial Intelligence and Data Science graduate passionate about building intelligent solutions using Machine Learning, Deep Learning and Artificial Intelligence. I enjoy exploring new technologies and transforming ideas into practical applications.',
  email: 'gowsalyaganesan163@gmail.com',
  phone: '+91-9976636313',
  githubUrl: 'https://github.com/gowsalyaganesan163',
  githubHandle: 'gowsalyaganesan163',
  // LinkedIn URL is intentionally omitted until a verified URL is provided.
  linkedinUrl: undefined as string | undefined,
};

export const ABOUT_CONTENT = {
  heading: 'Curiosity, translated into intelligent solutions.',
  paragraphs: [
    'I hold a B.E. in Artificial Intelligence and Data Science from Avinashilingam Institute for Home Science and Higher Education for Women, Coimbatore (2021–2025). My academic foundation sparked a deep interest in how data, statistical reasoning, and neural architectures come together to solve real problems.',
    'Across my projects and internship experience, I have focused on Machine Learning and Deep Learning—building convolutional classifiers for medical imaging, sequence models for text prediction, and generative architectures with Autoencoders and DCGANs. Alongside core modeling, I have been exploring Natural Language Processing, semantic embeddings, hybrid retrieval, and applied Generative AI systems.',
    'I enjoy taking ideas from raw datasets and exploratory notebooks to working Python and Flask applications. Right now, I am looking to begin my career in an entry-level Data Science, Machine Learning, or AI engineering role where I can contribute thoughtfully, learn from experienced teams, and keep building dependable systems.',
  ],
};

export const SKILL_CATEGORIES: SkillCategory[] = [
  {
    id: 'programming',
    title: 'Programming',
    skills: [
      { name: 'Python', proficiency: 'INTERMEDIATE' },
      { name: 'SQL', proficiency: 'INTERMEDIATE' },
    ],
  },
  {
    id: 'data-science',
    title: 'Data Science',
    skills: [
      { name: 'Pandas', proficiency: 'INTERMEDIATE' },
      { name: 'NumPy', proficiency: 'BEGINNER' },
      { name: 'Statistics', proficiency: 'INTERMEDIATE' },
      { name: 'Exploratory Data Analysis', proficiency: 'BEGINNER' },
      { name: 'Data Cleaning', proficiency: 'BEGINNER' },
      { name: 'Feature Engineering', proficiency: 'BEGINNER' },
    ],
  },
  {
    id: 'machine-learning',
    title: 'Machine Learning',
    skills: [
      { name: 'Regression', proficiency: 'INTERMEDIATE' },
      { name: 'Classification', proficiency: 'INTERMEDIATE' },
      { name: 'Clustering', proficiency: 'INTERMEDIATE' },
      { name: 'Scikit-learn', proficiency: 'BEGINNER' },
      { name: 'PCA', proficiency: 'BEGINNER' },
      { name: 'DBSCAN', proficiency: 'BEGINNER' },
      { name: 'Artificial Neural Networks', proficiency: 'INTERMEDIATE' },
    ],
  },
  {
    id: 'deep-learning',
    title: 'Deep Learning',
    skills: [
      { name: 'TensorFlow', proficiency: 'INTERMEDIATE' },
      { name: 'Keras', proficiency: 'INTERMEDIATE' },
      { name: 'PyTorch', proficiency: 'BEGINNER' },
      { name: 'CNN', proficiency: 'INTERMEDIATE' },
      { name: 'RNN', proficiency: 'INTERMEDIATE' },
      { name: 'LSTM', proficiency: 'INTERMEDIATE' },
      { name: 'MobileNetV2', proficiency: 'INTERMEDIATE' },
    ],
  },
  {
    id: 'ai-nlp',
    title: 'AI and NLP',
    skills: [
      { name: 'Natural Language Processing', proficiency: 'INTERMEDIATE' },
      { name: 'Text Embeddings', proficiency: 'BEGINNER' },
      { name: 'Semantic Search', proficiency: 'BEGINNER' },
      { name: 'Autoencoders', proficiency: 'BEGINNER' },
      { name: 'GAN / DCGAN', proficiency: 'INTERMEDIATE' },
      { name: 'Hybrid Retrieval', proficiency: 'BEGINNER' },
    ],
  },
  {
    id: 'dev-tools',
    title: 'Development Tools',
    skills: [
      { name: 'Flask', proficiency: 'BEGINNER' },
      { name: 'Git', proficiency: 'BEGINNER' },
      { name: 'GitHub', proficiency: 'BEGINNER' },
      { name: 'SQLite', proficiency: 'BEGINNER' },
    ],
  },
  {
    id: 'data-viz',
    title: 'Data Visualization',
    skills: [
      { name: 'Power BI', proficiency: 'INTERMEDIATE' },
      { name: 'Excel', proficiency: 'INTERMEDIATE' },
      { name: 'Matplotlib', proficiency: 'INTERMEDIATE' },
      { name: 'Seaborn', proficiency: 'BEGINNER' },
      { name: 'Plotly', proficiency: 'BEGINNER' },
    ],
  },
];

export const EXPERIENCE_ENTRIES: ExperienceEntry[] = [
  {
    role: 'AI/ML Intern — Enterprise AI Knowledge Assistant',
    duration: '1 month',
    description:
      'Contributed to a document-based knowledge assistant using Python and Flask, including document processing, semantic embeddings, hybrid search, and neural reranking.',
  },
];

export const EDUCATION_ENTRIES: EducationEntry[] = [
  {
    degree: 'B.E. Artificial Intelligence and Data Science',
    institution:
      'Avinashilingam Institute for Home Science and Higher Education for Women, Coimbatore',
    period: '2021–2025',
  },
];

export const CERTIFICATIONS: CertificationEntry[] = [
  {
    title: 'British Airways — Data Science Job Simulation',
    issuer: 'Forage',
    date: 'October 2026',
    type: 'simulation',
  },
  {
    title: 'Tata — GenAI Powered Data Analytics Job Simulation',
    issuer: 'Forage',
    date: 'March 2026',
    type: 'simulation',
  },
  {
    title: 'Deloitte — Data Analytics Job Simulation',
    issuer: 'Forage',
    date: 'January 2026',
    type: 'simulation',
  },
  {
    title: 'Power BI for Data Analysis Certification',
    type: 'certification',
  },
  {
    title: 'Regional Level Winner — Sustainability Hackathon Challenge',
    issuer: 'EDII',
    date: '2023',
    type: 'achievement',
  },
];

export const CONTACT_COPY = {
  heading: 'Let’s build something meaningful.',
  description:
    'Have an opportunity, project idea or interest in Data Science and Machine Learning? I’d love to connect.',
};
