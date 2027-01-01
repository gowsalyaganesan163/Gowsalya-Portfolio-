import { PortfolioProject, ProjectCategory } from '../types/portfolio';

export const PROJECT_CATEGORIES: ProjectCategory[] = [
  'GenAI',
  'Machine Learning (ML)',
  'Deep Learning (DL)',
  'Data Processing & Mining',
  'Data Analytics & Business Intelligence',
  'Python Automation & Development',
  'Statistics',
];

export const PROJECTS: PortfolioProject[] = [
  // =========================================================================
  // FEATURED PROJECTS (6 — shown in the homepage 3D elliptical orbit)
  // =========================================================================
  {
    id: 'vision-label-ai',
    title: 'VisionLabel AI – AI-Powered Image Annotation',
    subtitle: 'Computer Vision · Automated Bounding-Box Annotation',
    category: 'Data Processing & Mining',
    featured: true,
    visualKind: 'vision-label',
    description:
      'Object detection, bounding-box generation, confidence scoring, and annotation export.',
    technologies: ['Python', 'Flask', 'YOLO', 'OpenCV'],
    features: [
      'Automated object detection using YOLO and OpenCV',
      'Bounding-box generation with confidence scoring',
      'Manual annotation editing in a Flask web workflow',
      'Export support for JSON, YOLO TXT, and COCO JSON formats',
    ],
  },
  {
    id: 'brain-tumor-classification',
    title: 'Brain Tumor Classification Using Deep Learning',
    subtitle: 'Medical Imaging · 4-Class MRI Classifier',
    category: 'Deep Learning (DL)',
    featured: true,
    visualKind: 'brain-mri',
    description:
      'MRI image classification into four categories, with 90.50% reported accuracy.',
    technologies: ['Python', 'CNN', 'MobileNetV2', 'TensorFlow', 'Flask'],
    reportedResult: '90.50% accuracy using MobileNetV2',
    features: [
      'Four-category MRI classification (Glioma, Meningioma, Pituitary, No Tumor)',
      'Prediction and confidence scores',
      'PDF report generation',
      'Deep learning image classification via Flask web app',
    ],
    repositoryUrl:
      'https://github.com/gowsalyaganesan163/Brain-Tumor-Classification-Deep-Learning',
  },
  {
    id: 'basket-iq',
    title: 'BasketIQ – Intelligent Basket Analysis',
    subtitle: 'Retail Analytics · Association & Graph Insights',
    category: 'Data Processing & Mining',
    featured: true,
    visualKind: 'basket-graph',
    description:
      'Identifies product relationships and customer purchasing patterns.',
    technologies: ['Python', 'Data Analytics', 'Association Analysis', 'Flask', 'Pandas'],
    features: [
      'Shopping basket analysis',
      'Purchasing pattern exploration',
      'Product relationship insights and graph modeling',
      'Transaction-level data processing and visualization',
    ],
    repositoryUrl: 'https://github.com/gowsalyaganesan163/BasketIQ',
  },
  {
    id: 'smart-text',
    title: 'SmartText – RNN/LSTM-Based Next-Word Prediction',
    subtitle: 'SmartText – Document-Based Next-Word Prediction',
    category: 'Deep Learning (DL)',
    featured: true,
    visualKind: 'smart-text',
    description:
      'Predicts the next word using document-based contextual information.',
    technologies: ['Python', 'PyTorch', 'RNN', 'LSTM', 'Flask'],
    features: [
      'Document upload and text processing',
      'Sequence-based prediction with RNN and LSTM',
      'Context-aware next-word suggestions',
      'Flask web application for interactive text prediction',
    ],
    repositoryUrl:
      'https://github.com/gowsalyaganesan163/SmartText-Next-Word-Prediction',
  },
  {
    id: 'enterprise-ai-knowledge-assistant',
    title: 'Enterprise AI Knowledge Assistant',
    subtitle: 'Hybrid RAG · Semantic + BM25 + Cross-Encoder',
    category: 'GenAI',
    featured: true,
    visualKind: 'rag-pipeline',
    description:
      'Supports document ingestion and intelligent information retrieval from PDF, DOCX, and TXT files.',
    technologies: [
      'Python',
      'NLP',
      'Embeddings',
      'Hybrid Retrieval',
      'Cross-Encoder Reranking',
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
    title: 'AI Cat Image Reconstruction and Generation',
    subtitle: 'Generative Vision · Autoencoder & DCGAN',
    category: 'GenAI',
    featured: true,
    visualKind: 'cat-gan',
    description: 'Reconstructs uploaded cat images and generates new images.',
    technologies: [
      'Python',
      'TensorFlow',
      'Keras',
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

  // =========================================================================
  // ARCHIVE PROJECTS (15 — total 21 unique projects across 7 categories)
  // =========================================================================
  {
    id: 'earthquake-hotspot-dbscan',
    title: 'Earthquake Hotspot Detection Using DBSCAN',
    subtitle: 'Spatial Clustering · Seismic Pattern Explorer',
    category: 'Machine Learning (ML)',
    featured: false,
    visualKind: 'seismic-dbscan',
    description:
      'Earthquake hotspot detection using DBSCAN clustering to identify geographic seismic activity patterns, analyze magnitude and depth, and visualize spatial clusters.',
    technologies: ['Python', 'Scikit-learn', 'DBSCAN', 'Pandas', 'Streamlit'],
    features: [
      'Geographic seismic activity clustering using DBSCAN',
      'Earthquake magnitude and depth analysis',
      'Interactive Streamlit dashboard for spatial cluster visualization',
      'Dual terminal-based Python CLI and web UI',
    ],
    repositoryUrl:
      'https://github.com/gowsalyaganesan163/Earthquake-Hotspot-Detection-DBSCAN',
  },
  {
    id: 'air-quality-pca',
    title: 'Air Quality Analysis Using PCA',
    category: 'Machine Learning (ML)',
    featured: false,
    visualKind: 'air-quality-pca',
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
    title: 'Breast Cancer Prediction Using Logistic Regression',
    category: 'Machine Learning (ML)',
    featured: false,
    visualKind: 'breast-cancer-ml',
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
    title: 'Gold Price Prediction Using ANN',
    category: 'Machine Learning (ML)',
    featured: false,
    visualKind: 'gold-price',
    description:
      'Machine learning project to predict gold prices using historical data, data preprocessing, exploratory data analysis, and neural regression modeling.',
    technologies: ['Python', 'ANN', 'EDA', 'Regression'],
    features: [
      'Historical price data preprocessing',
      'Exploratory data analysis',
      'Predictive ANN regression modeling',
    ],
    repositoryUrl:
      'https://github.com/gowsalyaganesan163/Gold-Price-Prediction',
  },
  {
    id: 'regression-model-analyzer',
    title: 'Regression Model Analyzer',
    category: 'Machine Learning (ML)',
    featured: false,
    visualKind: 'regression-analyzer',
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
    id: 'job-market-intelligence-dashboard',
    title: 'Job Market Intelligence Dashboard',
    category: 'Data Analytics & Business Intelligence',
    featured: false,
    visualKind: 'dashboard-bi',
    description:
      'Interactive Power BI and analytics dashboard exploring job market trends, role demand, and skill distributions.',
    technologies: ['Python', 'SQL', 'Power BI', 'Data Analytics'],
    features: [
      'Interactive Power BI reporting and KPI cards',
      'Data preparation in Python and SQL',
      'Role demand and regional market comparisons',
    ],
  },
  {
    id: 'customer-shopping-intelligence',
    title: 'Customer Shopping Intelligence',
    category: 'Data Analytics & Business Intelligence',
    featured: false,
    visualKind: 'dashboard-bi',
    description:
      'Customer behavior and purchasing intelligence dashboard analyzing segment spending, product preferences, and seasonal trends.',
    technologies: ['Python', 'Power BI', 'Excel', 'Data Analytics'],
    features: [
      'Customer segmentation and spending behavior analysis',
      'Category and seasonal trend reporting',
      'Interactive executive KPI visualization',
    ],
  },
  {
    id: 'ev-adoption-dashboard',
    title: 'EV Adoption and Future Mobility Dashboard',
    category: 'Data Analytics & Business Intelligence',
    featured: false,
    visualKind: 'dashboard-bi',
    description:
      'Business intelligence dashboard tracking electric vehicle adoption growth, range trends, and regional charging readiness.',
    technologies: ['Power BI', 'Data Visualization', 'Data Analytics'],
    features: [
      'Multi-year EV adoption trend tracking',
      'Manufacturer and vehicle type breakdown',
      'Interactive geographical mobility insights',
    ],
  },
  {
    id: 'job-market-analysis-sql',
    title: 'SQL Job Market Analysis',
    category: 'Data Analytics & Business Intelligence',
    featured: false,
    visualKind: 'dashboard-bi',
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
    id: 'data-cleaning-automation',
    title: 'Data Cleaning Automation',
    category: 'Python Automation & Development',
    featured: false,
    visualKind: 'automation-flow',
    description:
      'A Python-based automated data cleaning tool for handling missing values, duplicate records, categorical data, data types, outliers, and exporting cleaned datasets.',
    technologies: ['Python', 'Pandas', 'Data Cleaning', 'Automation'],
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
    category: 'Python Automation & Development',
    featured: false,
    visualKind: 'automation-flow',
    description:
      'A Python-based Exploratory Data Analysis automation tool for dataset overview, data quality assessment, statistical exploration, and automated visualization generation.',
    technologies: ['Python', 'EDA', 'Matplotlib', 'Automation'],
    features: [
      'Automated dataset overview and quality assessment',
      'Statistical exploration summaries',
      'Automated visualization generation',
    ],
    repositoryUrl: 'https://github.com/gowsalyaganesan163/EDA-Automation',
  },
  {
    id: 'smart-dataframe-automation',
    title: 'SmartDataFrame Automation',
    category: 'Python Automation & Development',
    featured: false,
    visualKind: 'automation-flow',
    description:
      'A Python-based dataframe automation repository focused on streamlined tabular data processing.',
    technologies: ['Python', 'Pandas', 'Data Processing'],
    features: [
      'Python-based tabular data automation',
      'Streamlined dataframe operations',
    ],
    repositoryUrl:
      'https://github.com/gowsalyaganesan163/SmartdDataframe-Automation',
  },
  {
    id: 'smart-viz',
    title: 'SmartViz',
    category: 'Python Automation & Development',
    featured: false,
    visualKind: 'automation-flow',
    description:
      'Smart data visualization and insight assistant built with Python.',
    technologies: ['Python', 'Data Visualization', 'Plotly'],
    features: [
      'Automated chart and visual generation',
      'Insight-oriented data visualization assistant',
    ],
    repositoryUrl: 'https://github.com/gowsalyaganesan163/SmartViz',
  },
  {
    id: 'sampling-techniques-simulator',
    title: 'Sampling Techniques Simulator',
    category: 'Statistics',
    featured: false,
    visualKind: 'sampling-simulator',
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
    id: 'descriptive-statistics-analyzer',
    title: 'Descriptive Statistics Analyzer',
    category: 'Statistics',
    featured: false,
    visualKind: 'descriptive-stats',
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
];

export const FEATURED_PROJECTS = PROJECTS.filter((p) => p.featured);
export const ARCHIVE_PROJECTS = PROJECTS.filter((p) => !p.featured);
