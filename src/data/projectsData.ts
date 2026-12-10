import { PortfolioProject } from '../types/portfolio';

export const PROJECTS: PortfolioProject[] = [
  // =========================================================================
  // FEATURED PROJECTS (6)
  // =========================================================================
  {
    id: 'brain-tumor-classification',
    title: 'Brain Tumor Classification Using Deep Learning',
    subtitle: 'Medical Imaging · 4-Class MRI Classifier',
    category: 'Deep Learning',
    featured: true,
    visualKind: 'brain-mri',
    description:
      'A deep learning application that classifies brain MRI images into four tumor categories using CNN and MobileNetV2.',
    technologies: ['Python', 'TensorFlow', 'CNN', 'MobileNetV2', 'Flask'],
    reportedResult: '90.50% accuracy using MobileNetV2',
    features: [
      'Four-category MRI classification',
      'Prediction and confidence scores',
      'PDF report generation',
      'Deep learning image classification via Flask web app',
    ],
    repositoryUrl:
      'https://github.com/gowsalyaganesan163/Brain-Tumor-Classification-Deep-Learning',
  },
  {
    id: 'basket-iq',
    title: 'BasketIQ — Intelligent Basket Analysis',
    subtitle: 'Retail Analytics · Association & Graph Insights',
    category: 'Data Science & Analytics',
    featured: true,
    visualKind: 'basket-graph',
    description:
      'An intelligent basket analysis project focused on identifying purchasing patterns, product relationships, and transaction-level insights.',
    technologies: [
      'Python',
      'Flask',
      'Pandas',
      'NumPy',
      'mlxtend',
      'Plotly',
      'NetworkX',
      'MLflow',
    ],
    features: [
      'Shopping basket analysis',
      'Purchasing pattern exploration',
      'Product relationship insights',
      'Transaction-level data processing and visualization',
    ],
    repositoryUrl: 'https://github.com/gowsalyaganesan163/BasketIQ',
  },
  {
    id: 'smart-text',
    title: 'SmartText — Document-Based Next-Word Prediction',
    subtitle: 'Sequence Modeling · Context-Aware Suggestions',
    category: 'NLP & RAG',
    featured: true,
    visualKind: 'smart-text',
    description:
      'A document-based next-word prediction application that processes uploaded documents and generates context-aware word suggestions.',
    technologies: ['Python', 'PyTorch', 'RNN', 'LSTM', 'Flask', 'MLflow'],
    features: [
      'Document upload and text processing',
      'Sequence-based prediction with RNN and LSTM',
      'Context-aware next-word suggestions',
      'Experiment tracking with MLflow',
    ],
    repositoryUrl:
      'https://github.com/gowsalyaganesan163/SmartText-Next-Word-Prediction',
  },
  {
    id: 'enterprise-ai-knowledge-assistant',
    title: 'Enterprise AI Knowledge Assistant',
    subtitle: 'Hybrid RAG · Semantic + BM25 + Cross-Encoder',
    category: 'NLP & RAG',
    featured: true,
    visualKind: 'rag-pipeline',
    description:
      'A document-based question-answering assistant designed to retrieve relevant information from enterprise documents using hybrid retrieval and neural reranking.',
    technologies: [
      'Python',
      'Flask',
      'NLP',
      'Sentence Transformers',
      'FAISS',
      'BM25',
      'Cross-Encoder',
      'SQLite',
    ],
    features: [
      'Document ingestion for PDF, DOCX, and TXT files',
      'Chunking and vector embeddings with all-MiniLM-L6-v2',
      'Hybrid retrieval combining FAISS vector search and BM25 keyword search',
      'Neural reranking with Cross-Encoder (ms-marco-MiniLM-L-6-v2)',
      'Grounded answer generation with fallback retrieved context and source attribution',
    ],
    repositoryUrl:
      'https://github.com/gowsalyaganesan163/enterprise-ai-knowledge-assistant',
  },
  {
    id: 'ai-cat-image-generation',
    title: 'AI-Based Cat Image Reconstruction & Generation',
    subtitle: 'Generative Vision · Autoencoder & DCGAN',
    category: 'Deep Learning',
    featured: true,
    visualKind: 'cat-gan',
    description:
      'AI-based cat image reconstruction and generation using Autoencoder and DCGAN architectures served through a Flask web application.',
    technologies: [
      'Python',
      'TensorFlow',
      'Keras',
      'CNN',
      'Autoencoder',
      'DCGAN',
      'Flask',
    ],
    features: [
      'Autoencoder for cat image reconstruction from uploaded inputs',
      'DCGAN for generating new cat images from random noise',
      'Model selection and side-by-side output comparison',
      'Trained on the Oxford-IIIT Pet Dataset',
    ],
    repositoryUrl:
      'https://github.com/gowsalyaganesan163/AI-Cat-Image-Generation',
  },
  {
    id: 'earthquake-hotspot-dbscan',
    title: 'Earthquake Hotspot Detection Using DBSCAN',
    subtitle: 'Spatial Clustering · Seismic Pattern Explorer',
    category: 'Machine Learning',
    featured: true,
    visualKind: 'seismic-dbscan',
    description:
      'Earthquake hotspot detection using DBSCAN clustering to identify geographic seismic activity patterns, analyze magnitude and depth, and visualize spatial clusters.',
    technologies: [
      'Python',
      'Scikit-learn',
      'DBSCAN',
      'Pandas',
      'NumPy',
      'Matplotlib',
      'Streamlit',
    ],
    features: [
      'Geographic seismic activity clustering using DBSCAN',
      'Earthquake magnitude and depth analysis',
      'Interactive Streamlit dashboard for spatial cluster visualization',
      'Dual terminal-based Python CLI and web UI',
    ],
    repositoryUrl:
      'https://github.com/gowsalyaganesan163/Earthquake-Hotspot-Detection-DBSCAN',
  },

  // =========================================================================
  // ARCHIVE PROJECTS (All remaining verified GitHub repositories)
  // =========================================================================
  {
    id: 'air-quality-pca',
    title: 'Air Quality Analysis Using PCA',
    category: 'Machine Learning',
    featured: false,
    visualKind: 'archive-default',
    description:
      'Air Quality Analysis using PCA with both a terminal-based Python application and an interactive Streamlit web interface, covering preprocessing, dimensionality reduction, pollutant analysis, and explained variance.',
    technologies: ['Python', 'PCA', 'Streamlit', 'Data Preprocessing'],
    features: [
      'Data preprocessing and pollutant analysis',
      'Dimensionality reduction with Principal Component Analysis (PCA)',
      'Explained variance analysis and visualization',
      'Terminal application and interactive Streamlit UI',
    ],
    repositoryUrl:
      'https://github.com/gowsalyaganesan163/Air-Quality-Analysis-PCA',
  },
  {
    id: 'cancer-prediction-ml',
    title: 'Breast Cancer Classification (ML)',
    category: 'Machine Learning',
    featured: false,
    visualKind: 'archive-default',
    description:
      'Breast cancer classification using Logistic Regression with both a terminal-based Python application and an interactive Streamlit interface.',
    technologies: ['Python', 'Logistic Regression', 'Streamlit', 'Classification'],
    features: [
      'Binary classification using Logistic Regression',
      'Terminal-based prediction workflow',
      'Interactive Streamlit web interface',
    ],
    repositoryUrl:
      'https://github.com/gowsalyaganesan163/Cancer-Prediction-ML',
  },
  {
    id: 'gold-price-prediction',
    title: 'Gold Price Prediction',
    category: 'Machine Learning',
    featured: false,
    visualKind: 'archive-default',
    description:
      'Machine learning project to predict gold prices using historical data, data preprocessing, exploratory data analysis, and predictive modeling.',
    technologies: ['Python', 'Machine Learning', 'EDA', 'Regression'],
    features: [
      'Historical price data preprocessing',
      'Exploratory data analysis',
      'Predictive regression modeling',
    ],
    repositoryUrl:
      'https://github.com/gowsalyaganesan163/Gold-Price-Prediction',
  },
  {
    id: 'regression-model-analyzer',
    title: 'Regression Model Analyzer',
    category: 'Machine Learning',
    featured: false,
    visualKind: 'archive-default',
    description:
      'A Python-based Regression Model Analyzer with a Tkinter GUI for automated data cleaning, exploratory data analysis, regression model evaluation, diagnostics, and report generation.',
    technologies: ['Python', 'Tkinter', 'Regression', 'EDA'],
    features: [
      'Automated data cleaning and EDA',
      'Regression model evaluation and diagnostics',
      'Desktop Tkinter GUI and report generation',
    ],
    repositoryUrl:
      'https://github.com/gowsalyaganesan163/Regression-Model-Analyzer',
  },
  {
    id: 'descriptive-statistics-analyzer',
    title: 'Descriptive Statistics Analyzer',
    category: 'Data Science & Analytics',
    featured: false,
    visualKind: 'archive-default',
    description:
      'A Python-based Descriptive Statistics Analyzer for automated statistical analysis of datasets, generating descriptive summaries and visualizations to support data exploration and interpretation.',
    technologies: ['Python', 'Statistics', 'Data Visualization'],
    features: [
      'Automated descriptive statistical summaries',
      'Distribution and exploratory visualizations',
      'Dataset exploration and interpretation support',
    ],
    repositoryUrl:
      'https://github.com/gowsalyaganesan163/Descriptive_Statistics_Analyzer',
  },
  {
    id: 'sampling-techniques-simulator',
    title: 'Sampling Techniques Simulator',
    category: 'Data Science & Analytics',
    featured: false,
    visualKind: 'archive-default',
    description:
      'A Python-based Sampling Techniques Simulator demonstrating random, stratified, systematic, and cluster sampling, with population and sample visualization, sampling error analysis, and bias comparison.',
    technologies: ['Python', 'Statistics', 'Simulation', 'Visualization'],
    features: [
      'Random, stratified, systematic, and cluster sampling simulation',
      'Population vs. sample visualization',
      'Sampling error analysis and bias comparison',
    ],
    repositoryUrl:
      'https://github.com/gowsalyaganesan163/Sampling-Techniques-Simulator',
  },
  {
    id: 'data-cleaning-automation',
    title: 'Data Cleaning Automation',
    category: 'Automation & Tooling',
    featured: false,
    visualKind: 'archive-default',
    description:
      'A Python-based automated data cleaning tool for handling missing values, duplicate records, categorical data, data types, outliers, and exporting cleaned datasets.',
    technologies: ['Python', 'Data Cleaning', 'Automation'],
    features: [
      'Missing value and duplicate record handling',
      'Categorical encoding, data type correction, and outlier handling',
      'Cleaned dataset export workflow',
    ],
    repositoryUrl:
      'https://github.com/gowsalyaganesan163/Data-Cleaning-Automation',
  },
  {
    id: 'eda-automation',
    title: 'EDA Automation',
    category: 'Automation & Tooling',
    featured: false,
    visualKind: 'archive-default',
    description:
      'A Python-based Exploratory Data Analysis automation tool for dataset overview, data quality assessment, statistical exploration, and automated visualization generation.',
    technologies: ['Python', 'EDA', 'Statistics', 'Automation'],
    features: [
      'Automated dataset overview and quality assessment',
      'Statistical exploration summaries',
      'Automated visualization generation',
    ],
    repositoryUrl: 'https://github.com/gowsalyaganesan163/EDA-Automation',
  },
  {
    id: 'smart-dataframe-automation',
    title: 'SmartDataframe Automation',
    category: 'Automation & Tooling',
    featured: false,
    visualKind: 'archive-default',
    description:
      'A Python-based dataframe automation repository focused on streamlined tabular data processing.',
    technologies: ['Python', 'Data Processing'],
    features: [
      'Python-based tabular data automation',
      'Streamlined dataframe operations',
    ],
    repositoryUrl:
      'https://github.com/gowsalyaganesan163/SmartdDataframe-Automation',
  },
  {
    id: 'smart-viz',
    title: 'SmartViz — Data Visualization Assistant',
    category: 'Automation & Tooling',
    featured: false,
    visualKind: 'archive-default',
    description:
      'Smart data visualization and insight assistant built with Python.',
    technologies: ['Python', 'Data Visualization'],
    features: [
      'Automated chart and visual generation',
      'Insight-oriented data visualization assistant',
    ],
    repositoryUrl: 'https://github.com/gowsalyaganesan163/SmartViz',
  },
  {
    id: 'job-market-analysis-sql',
    title: 'Job Market Analysis (SQL)',
    category: 'Data Science & Analytics',
    featured: false,
    visualKind: 'archive-default',
    description:
      'Advanced SQL analysis of job market data using SQLite, Common Table Expressions (CTEs), and Window Functions.',
    technologies: ['SQL', 'SQLite', 'CTEs', 'Window Functions'],
    features: [
      'SQLite-based job market querying',
      'Common Table Expressions (CTEs) for multi-step analysis',
      'Window Functions for ranking and trend comparisons',
    ],
    repositoryUrl:
      'https://github.com/gowsalyaganesan163/job-market-analysis-sql',
  },
  {
    id: 'job-market-data-analyst-project',
    title: 'Job Market Data Analyst Project',
    category: 'Data Science & Analytics',
    featured: false,
    visualKind: 'archive-default',
    description:
      'End-to-end data analysis project exploring job market trends using SQL, Python, and Power BI.',
    technologies: ['Python', 'SQL', 'Power BI', 'Data Analysis'],
    features: [
      'End-to-end analytical workflow from querying to reporting',
      'Data preparation in Python and SQL',
      'Interactive Power BI reporting',
    ],
    repositoryUrl:
      'https://github.com/gowsalyaganesan163/job-market-data-analyst-project',
  },
];

export const FEATURED_PROJECTS = PROJECTS.filter((p) => p.featured);
export const ARCHIVE_PROJECTS = PROJECTS.filter((p) => !p.featured);
