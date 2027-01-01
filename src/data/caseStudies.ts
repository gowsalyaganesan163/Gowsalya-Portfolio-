import { PROJECTS } from './projectsData';
import { PortfolioProject } from '@/types/portfolio';

export interface CaseStudyDetails {
  problem: string;
  dataset: string;
  method: string;
  role: string;
  process: string[];
  outcome: string;
  todoNotes: string[];
}

const CASE_STUDY_MAP: Record<string, CaseStudyDetails> = {
  'brain-tumor-classification': {
    problem:
      'Classifying brain MRI scans into four tumor categories (Glioma, Meningioma, Pituitary, and No Tumor) to support rapid screening and structured reporting.',
    dataset: 'Brain MRI image dataset (4 tumor categories)',
    method: 'Custom CNN and MobileNetV2 transfer learning served via Flask',
    role: 'Sole Developer & ML Engineer (Model Training, Evaluation & Flask App)',
    process: [
      'Preprocessed brain MRI images and trained both custom CNN and MobileNetV2 models in TensorFlow.',
      'Evaluated four-category classification performance and confidence scoring.',
      'Integrated the trained model into a Flask web application with PDF report generation.',
    ],
    outcome: 'Achieved 90.50% reported accuracy using MobileNetV2 with confidence scores and PDF reporting.',
    todoNotes: [
      'TODO: Add genuine application UI screenshots (upload screen and generated PDF report preview) if available.',
    ],
  },
  'basket-iq': {
    problem:
      'Identifying meaningful product combinations, purchasing patterns, and transaction-level relationships in raw shopping basket data.',
    dataset: 'Shopping basket and retail transaction dataset',
    method: 'Association analysis (mlxtend), graph modeling (NetworkX), and Plotly visualization',
    role: 'Sole Developer & Data Analyst',
    process: [
      'Cleaned and structured shopping transaction data using Pandas and NumPy.',
      'Applied association analysis with mlxtend and built co-occurrence graphs with NetworkX.',
      'Created interactive Plotly visualizations and MLflow tracking inside a Flask application.',
    ],
    outcome: 'Delivered a Flask-based basket analysis tool that surfaces product relationships and purchasing patterns.',
    todoNotes: [
      'TODO: Add genuine screenshots of the BasketIQ dashboard and association metrics if you want them displayed.',
    ],
  },
  'smart-text': {
    problem:
      'Generating context-aware next-word suggestions directly from user-uploaded text documents.',
    dataset: 'User-uploaded text documents',
    method: 'Sequence modeling with RNN and LSTM in PyTorch, tracked with MLflow',
    role: 'Sole Developer & Deep Learning Engineer',
    process: [
      'Built document upload and text tokenization pipelines for uploaded files.',
      'Trained RNN and LSTM sequence models in PyTorch with MLflow experiment tracking.',
      'Exposed context-aware next-word prediction through a Flask interface.',
    ],
    outcome: 'Working document-based next-word prediction Flask application using PyTorch RNN/LSTM models.',
    todoNotes: [
      'TODO: Add evaluation metrics (e.g. perplexity/top-k accuracy) and app screenshots if available.',
    ],
  },
  'enterprise-ai-knowledge-assistant': {
    problem:
      'Traditional keyword search misses semantic meaning while pure vector search can overlook exact terms in enterprise documents.',
    dataset: 'Uploaded enterprise documents (PDF, DOCX, and TXT)',
    method: 'Hybrid RAG (FAISS + all-MiniLM-L6-v2 embeddings + BM25 + Cross-Encoder reranking)',
    role: 'AI/ML Intern (1 month) — Document Processing, Hybrid Search & Neural Reranking',
    process: [
      'Built text extraction and chunking for PDF, DOCX, and TXT documents.',
      'Generated normalized embeddings (all-MiniLM-L6-v2) indexed in FAISS alongside BM25 keyword retrieval.',
      'Combined candidate passages and applied Cross-Encoder reranking (ms-marco-MiniLM-L-6-v2) with SQLite storage and fallback context.',
    ],
    outcome: 'Grounded question-answering assistant with source attribution and fallback retrieved context when LLM generation is unavailable.',
    todoNotes: [
      'TODO: Add retrieval evaluation metrics (e.g. Precision@K / Recall@K) once benchmarked.',
    ],
  },
  'ai-cat-image-generation': {
    problem:
      'Reconstructing uploaded cat images and generating new synthetic cat images from random noise.',
    dataset: 'Oxford-IIIT Pet Dataset',
    method: 'Autoencoder (reconstruction) and DCGAN (generation) in TensorFlow/Keras',
    role: 'Sole Developer & Deep Learning Engineer',
    process: [
      'Preprocessed cat images from the Oxford-IIIT Pet Dataset.',
      'Trained an Autoencoder for image reconstruction and a DCGAN for generating new samples from noise.',
      'Built a Flask web interface allowing users to switch models and compare outputs.',
    ],
    outcome: 'Flask web app supporting Autoencoder reconstruction and DCGAN image generation.',
    todoNotes: [
      'TODO: Add real sample output grids comparing Autoencoder reconstructions and DCGAN generations.',
    ],
  },
  'earthquake-hotspot-dbscan': {
    problem:
      'Detecting geographic seismic hotspots and analyzing earthquake magnitude and depth without pre-specifying cluster counts.',
    dataset: 'Geographic seismic / earthquake event records',
    method: 'DBSCAN spatial clustering with Scikit-learn and Streamlit visualization',
    role: 'Sole Developer',
    process: [
      'Preprocessed seismic coordinates, magnitude, and depth attributes with Pandas and NumPy.',
      'Applied DBSCAN density-based clustering to separate dense seismic hotspots from noise.',
      'Built both a terminal Python CLI and an interactive Streamlit spatial dashboard.',
    ],
    outcome: 'Interactive Streamlit dashboard and CLI identifying geographic earthquake hotspot clusters.',
    todoNotes: [
      'TODO: Add a screenshot of the Streamlit spatial cluster map if available.',
    ],
  },
};

export function getCaseStudyForProject(project: PortfolioProject): CaseStudyDetails {
  if (CASE_STUDY_MAP[project.id]) {
    return CASE_STUDY_MAP[project.id];
  }
  return {
    problem: project.description,
    dataset: 'Project dataset (see repository README)',
    method: project.technologies.join(' · '),
    role: 'Author & Developer',
    process: project.features,
    outcome: project.reportedResult ?? 'Implemented and published on GitHub.',
    todoNotes: [
      'TODO: Add detailed metrics or screenshots if this project is promoted to a full case study.',
    ],
  };
}

export function getProjectBySlug(slug: string): PortfolioProject | undefined {
  return PROJECTS.find((p) => p.id === slug);
}
