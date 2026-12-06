export type ProjectTier = 'featured' | 'additional';

export type ProjectDomainFilter =
  | 'All'
  | 'AI Assistants & GenAI'
  | 'Computer Vision'
  | 'ML & FinTech';

export type ProjectArtVariant =
  | 'eva'
  | 'smartcontrol'
  | 'focuz'
  | 'brain-mri'
  | 'emi'
  | 'yesbank'
  | 'shopper'
  | 'phonepe'
  | 'aerial'
  | 'text-simplifier'
  | 'travel-mlops'
  | 'fashion-trend'
  | 'pocket-mitra';

export interface ProjectItem {
  id: string;
  index: string;
  tier: ProjectTier;
  filterGroup: Exclude<ProjectDomainFilter, 'All'>;
  name: string;
  shortSubtitle: string;
  category: string;
  status: string;
  overview: string;
  problem: string;
  solution: string;
  technologies: string[];
  contribution: string;
  features: string[];
  artVariant: ProjectArtVariant;
  plateTone: 'cherry' | 'cream' | 'blush';
  githubUrl: string;
  demoUrl: string;
  screenshotUrl: string;
  metricsNote: string;
  placeholderNotes: string[];
}

export const featuredProjects: ProjectItem[] = [
  {
    id: 'eva',
    index: '01',
    tier: 'featured',
    filterGroup: 'AI Assistants & GenAI',
    name: 'EVA \u2013 Robotic Digital Employee Assistant',
    shortSubtitle: 'Workplace Automation & Voice AI',
    category: 'Workplace Productivity & Multimodal AI Assistant',
    status: 'Major Project (In Progress)',
    overview:
      'Developing an AI assistant for workplace productivity uniting Excel task assistance, PowerPoint support, document summarization, and voice interaction, with hardware integration planned for a later phase.',
    problem:
      'Everyday office workflows require switching manually between spreadsheets, presentation decks, dense documents, and voice/task utilities without unified intelligent assistance.',
    solution:
      'Architecting a modular AI digital employee assistant capable of handling Excel task workflows, PowerPoint support, document summarization, and voice interaction, structured to support physical hardware integration in a subsequent phase.',
    technologies: [
      'Python',
      'LLMs',
      'Prompt Engineering',
      'Document Summarization',
      'Voice Interaction',
    ],
    contribution:
      'Co-developing core AI workplace assistant workflows as part of the final-year Major Project.',
    features: [
      'Excel task assistance for structured spreadsheet workflows',
      'PowerPoint presentation support',
      'Automated document summarization',
      'Voice-driven interaction layer',
      'Modular roadmap for future hardware integration',
    ],
    artVariant: 'eva',
    plateTone: 'cherry',
    githubUrl: '',
    demoUrl: '',
    screenshotUrl: '',
    metricsNote: '',
    placeholderNotes: [
      'Add GitHub repository URL (githubUrl)',
      'Add demo video or walkthrough link (demoUrl)',
      'Specify individual modules owned vs. team split',
      'Add exact LLM / speech library stack & benchmarks once finalized',
    ],
  },
  {
    id: 'ai-smartcontrol',
    index: '02',
    tier: 'featured',
    filterGroup: 'Computer Vision',
    name: 'AI SmartControl \u2013 Multimodal Desktop Assistant',
    shortSubtitle: 'Hand Gestures, Voice & Desktop GUI',
    category: 'Computer Vision & Multimodal Desktop Systems',
    status: 'Collaborative',
    overview:
      'Built a desktop assistant combining voice commands, hand-gesture recognition (MediaPipe, OpenCV), and AI question answering, equipped with system controls, a math solver, and a custom Tkinter interface.',
    problem:
      'Conventional desktop assistants rely predominantly on single-mode voice or text input, limiting hands-free visual interaction and direct desktop utility.',
    solution:
      'Engineered a unified multimodal desktop application connecting MediaPipe and OpenCV hand-gesture recognition with voice command handling, system controls, a math solver, and AI question answering inside a custom Tkinter GUI.',
    technologies: [
      'Python',
      'MediaPipe',
      'OpenCV',
      'Tkinter',
      'Voice Commands',
      'AI Question Answering',
    ],
    contribution:
      'Contributed collaboratively to building and integrating the multimodal desktop assistant features and interface.',
    features: [
      'Real-time hand-gesture recognition via MediaPipe and OpenCV',
      'Voice command recognition and execution',
      'System-level desktop controls',
      'AI question answering and built-in math solver',
      'Custom desktop GUI built with Tkinter',
    ],
    artVariant: 'smartcontrol',
    plateTone: 'cream',
    githubUrl: '',
    demoUrl: '',
    screenshotUrl: '',
    metricsNote: '',
    placeholderNotes: [
      'Add GitHub repository URL (githubUrl)',
      'Add recorded walkthrough demo link (demoUrl)',
      'Clarify exact personal modules built within the collaborative team',
      'Add gesture latency or recognition reliability observations',
    ],
  },
  {
    id: 'focuz',
    index: '03',
    tier: 'featured',
    filterGroup: 'AI Assistants & GenAI',
    name: 'Focuz \u2013 AI-Powered Focus & Productivity Platform',
    shortSubtitle: 'FastAPI Backend & Planned GenAI',
    category: 'Full-Stack Productivity & Applied GenAI',
    status: 'Collaborative (In Progress)',
    overview:
      'Building a structured focus platform featuring sessions, controlled breaks, tasks, reminders, streaks, and leaderboards\u2014actively developing FastAPI backend routes and planning GenAI task expansion and note summarization.',
    problem:
      'Standard focus timers track minutes in isolation without connecting disciplined work/break cadences, accountability mechanics, and intelligent task or note synthesis.',
    solution:
      'Developing a collaborative focus application with session/break orchestration, task reminders, streaks, and leaderboards, powered by FastAPI backend routes and an upcoming GenAI layer for task expansion and note summarization.',
    technologies: [
      'FastAPI',
      'Python',
      'LLMs / GenAI (Planned)',
      'REST API Design',
      'SQL / SQLite',
    ],
    contribution:
      'Developing FastAPI backend routes and designing/planning GenAI task expansion and note summarization features within a collaborative team.',
    features: [
      'Guided focus sessions with controlled break intervals',
      'Task tracking, reminders, streaks, and leaderboards',
      'FastAPI backend API routing',
      'Planned GenAI task expansion from high-level goals',
      'Planned GenAI note summarization',
    ],
    artVariant: 'focuz',
    plateTone: 'blush',
    githubUrl: '',
    demoUrl: '',
    screenshotUrl: '',
    metricsNote: '',
    placeholderNotes: [
      'Add GitHub repository URL (githubUrl)',
      'Add live staging or deployed app URL (demoUrl)',
      'List frontend stack & database once finalized',
    ],
  },
  {
    id: 'brain-tumor-mri',
    index: '04',
    tier: 'featured',
    filterGroup: 'Computer Vision',
    name: 'Brain Tumor MRI Classification',
    shortSubtitle: 'ResNet50 Medical Vision & Streamlit',
    category: 'Healthcare Deep Learning & Computer Vision',
    status: 'Completed',
    overview:
      'Built a CNN and ResNet50 deep learning classifier to categorize brain MRI scans into Glioma, Meningioma, Pituitary, and No Tumor classes, deployed through an interactive Streamlit interface.',
    problem:
      'Reviewing brain MRI scans across distinct tumor categories requires specialized visual expertise and benefits from rapid, consistent decision-support screening.',
    solution:
      'Trained and validated a convolutional neural network and ResNet50 image classification pipeline using TensorFlow and Keras, exposed through a clean Streamlit application for scan upload and four-class inference.',
    technologies: [
      'Python',
      'TensorFlow',
      'Keras',
      'CNN',
      'ResNet50',
      'Streamlit',
    ],
    contribution:
      'Built the CNN/ResNet50 training and validation pipeline and deployed the interactive classification interface in Streamlit.',
    features: [
      '4-class MRI prediction: Glioma, Meningioma, Pituitary, and No Tumor',
      'CNN and ResNet50 transfer learning architectures',
      'Structured model validation workflow',
      'Interactive Streamlit web interface for MRI inference',
    ],
    artVariant: 'brain-mri',
    plateTone: 'cherry',
    githubUrl: '',
    demoUrl: '',
    screenshotUrl: '',
    metricsNote: '',
    placeholderNotes: [
      'Add GitHub repository URL (githubUrl)',
      'Add Streamlit Cloud demo URL (demoUrl)',
      'Add verified validation accuracy / confusion matrix metrics',
    ],
  },
  {
    id: 'emi-prediction',
    index: '05',
    tier: 'featured',
    filterGroup: 'ML & FinTech',
    name: 'EMI Prediction',
    shortSubtitle: 'SMOTE, Random Forest & MLflow',
    category: 'FinTech Classification & Experiment Tracking',
    status: 'Completed',
    overview:
      'Developed an end-to-end classification pipeline combining data preprocessing, SMOTE for class-imbalance handling, Random Forest modeling, MLflow experiment tracking, and Streamlit deployment.',
    problem:
      'Financial credit and EMI risk datasets frequently exhibit severe class imbalance, causing naive classifiers to bias toward majority outcomes and miss critical risk cases.',
    solution:
      'Engineered a reproducible scikit-learn workflow incorporating preprocessing, SMOTE resampling for balanced training, Random Forest classification, MLflow run tracking, and a Streamlit UI.',
    technologies: [
      'Python',
      'scikit-learn',
      'SMOTE',
      'Random Forest',
      'MLflow',
      'Streamlit',
    ],
    contribution:
      'Implemented the complete classification pipeline from preprocessing and SMOTE balancing through MLflow tracking and Streamlit presentation.',
    features: [
      'Structured data preprocessing and feature pipeline',
      'SMOTE oversampling to mitigate class imbalance',
      'Random Forest classifier training and evaluation',
      'Reproducible experiment tracking with MLflow',
      'Interactive prediction interface via Streamlit',
    ],
    artVariant: 'emi',
    plateTone: 'cream',
    githubUrl: '',
    demoUrl: '',
    screenshotUrl: '',
    metricsNote: '',
    placeholderNotes: [
      'Add GitHub repository URL (githubUrl)',
      'Add Streamlit demo URL (demoUrl)',
      'Add verified precision, recall, F1, or ROC-AUC metrics',
    ],
  },
  {
    id: 'yes-bank-stock',
    index: '06',
    tier: 'featured',
    filterGroup: 'ML & FinTech',
    name: 'Yes Bank Stock Price Prediction',
    shortSubtitle: 'Regression & Ensemble Tuning',
    category: 'Financial Regression & Predictive Modeling',
    status: 'Completed',
    overview:
      'Applied regression and ensemble machine learning models with systematic validation and hyperparameter tuning on historical Yes Bank stock price data.',
    problem:
      'Equity price series exhibit nonlinear volatility where unvalidated models easily overfit historical noise rather than capturing generalizable signal.',
    solution:
      'Built a comparative modeling pipeline in Python and scikit-learn evaluating regression and ensemble algorithms under structured validation and hyperparameter tuning.',
    technologies: [
      'Python',
      'scikit-learn',
      'Regression',
      'Ensemble Models',
      'Hyperparameter Tuning',
      'Model Validation',
    ],
    contribution:
      'Executed regression and ensemble modeling experiments, validation splits, and hyperparameter tuning.',
    features: [
      'Comparative regression and ensemble modeling',
      'Structured validation workflow',
      'Hyperparameter tuning for generalization',
    ],
    artVariant: 'yesbank',
    plateTone: 'blush',
    githubUrl: '',
    demoUrl: '',
    screenshotUrl: '',
    metricsNote: '',
    placeholderNotes: [
      'Add GitHub repository URL (githubUrl)',
      'Add notebook or demo link (demoUrl)',
      'Add verified RMSE / MAE / R\u00B2 evaluation metrics',
    ],
  },
];

export const additionalProjects: ProjectItem[] = [
  {
    id: 'shopper-spectrum',
    index: '07',
    tier: 'additional',
    filterGroup: 'ML & FinTech',
    name: 'Shopper Spectrum',
    shortSubtitle: 'Customer Segmentation & Recommendations',
    category: 'Retail Analytics & Recommendation Systems',
    status: 'Completed',
    overview:
      'Retail analytics solution focused on customer segmentation and product recommendation workflows.',
    problem:
      'E-commerce platforms need structured segmentation to distinguish customer purchasing behaviors and surface relevant product recommendations.',
    solution:
      'Built customer segmentation and recommendation workflows to group shopper cohorts and generate targeted product suggestions.',
    technologies: ['Python', 'Machine Learning', 'Customer Segmentation', 'Recommendations'],
    contribution:
      'Developed customer segmentation and recommendation analysis.',
    features: [
      'Customer segmentation across purchasing patterns',
      'Product recommendation workflow',
    ],
    artVariant: 'shopper',
    plateTone: 'cream',
    githubUrl: '',
    demoUrl: '',
    screenshotUrl: '',
    metricsNote: '',
    placeholderNotes: [
      'Add GitHub repository URL (githubUrl)',
      'Specify exact clustering (e.g., RFM / K-Means) & recommendation techniques used',
    ],
  },
  {
    id: 'phonepe-pulse',
    index: '08',
    tier: 'additional',
    filterGroup: 'ML & FinTech',
    name: 'PhonePe Pulse',
    shortSubtitle: 'Digital-Payment Trend Analysis',
    category: 'FinTech Data & Trend Analytics',
    status: 'Completed',
    overview:
      'Exploratory and trend analysis project examining digital-payment adoption and transaction patterns.',
    problem:
      'Large-scale digital payment datasets require structured aggregation and visual analysis to surface regional and category-level adoption shifts.',
    solution:
      'Analyzed digital-payment transaction trends to surface interpretable regional and behavioral insights.',
    technologies: ['Python', 'Data Analysis', 'SQL / Pandas', 'Trend Visualization'],
    contribution:
      'Conducted digital-payment trend analysis and insight synthesis.',
    features: [
      'Digital-payment trend exploration',
      'Structured comparative insights across segments',
    ],
    artVariant: 'phonepe',
    plateTone: 'cream',
    githubUrl: '',
    demoUrl: '',
    screenshotUrl: '',
    metricsNote: '',
    placeholderNotes: [
      'Add GitHub repository URL (githubUrl)',
      'Add dashboard/demo link if hosted (demoUrl)',
      'List exact visualization/database tools used',
    ],
  },
  {
    id: 'aerial-object-classification',
    index: '09',
    tier: 'additional',
    filterGroup: 'Computer Vision',
    name: 'Aerial Object Classification',
    shortSubtitle: 'Overhead Imagery Computer Vision',
    category: 'Computer Vision & Image Classification',
    status: 'Completed',
    overview:
      'Computer-vision image classification project focused on identifying and categorizing objects captured in aerial imagery.',
    problem:
      'Top-down aerial imagery presents scale, orientation, and background clutter challenges compared to ground-level photographs.',
    solution:
      'Developed a deep learning image classification pipeline tailored for categorizing aerial objects.',
    technologies: ['Python', 'Deep Learning', 'CNN', 'Image Classification'],
    contribution:
      'Built and evaluated the aerial object classification pipeline.',
    features: [
      'Automated aerial object image classification',
      'Image preprocessing and model evaluation',
    ],
    artVariant: 'aerial',
    plateTone: 'cream',
    githubUrl: '',
    demoUrl: '',
    screenshotUrl: '',
    metricsNote: '',
    placeholderNotes: [
      'Add GitHub repository URL (githubUrl)',
      'Specify exact CNN/transfer-learning architecture & dataset classes',
      'Add verified test accuracy metrics',
    ],
  },
  {
    id: 'text-simplifier',
    index: '10',
    tier: 'additional',
    filterGroup: 'AI Assistants & GenAI',
    name: 'Text Simplifier',
    shortSubtitle: 'NLP Web App with Summarization & Voice',
    category: 'Applied NLP & Accessibility Web App',
    status: 'Completed',
    overview:
      'NLP web application combining automated text simplification, summarization, and synthesized voice output for accessible reading.',
    problem:
      'Dense, jargon-heavy documents create comprehension barriers for readers who need concise explanations or audio playback.',
    solution:
      'Created an NLP web application that condenses and simplifies complex passages while offering integrated voice output.',
    technologies: ['Python', 'NLP', 'Text Summarization', 'Text Simplification', 'Voice Output'],
    contribution:
      'Developed the NLP summarization, simplification, and voice-output web workflow.',
    features: [
      'Automated text simplification',
      'Concise text summarization',
      'Integrated voice output playback',
    ],
    artVariant: 'text-simplifier',
    plateTone: 'cream',
    githubUrl: '',
    demoUrl: '',
    screenshotUrl: '',
    metricsNote: '',
    placeholderNotes: [
      'Add GitHub repository URL (githubUrl)',
      'Add live web app URL (demoUrl)',
      'Specify exact web framework & TTS/NLP model used',
    ],
  },
  {
    id: 'travel-ml-mlops',
    index: '11',
    tier: 'additional',
    filterGroup: 'ML & FinTech',
    name: 'Travel ML/MLOps',
    shortSubtitle: 'Flask/Streamlit & Container Concepts',
    category: 'ML Engineering & MLOps Concepts',
    status: 'Completed',
    overview:
      'Travel machine learning project combining Flask/Streamlit serving workflows with Docker and Kubernetes deployment concepts.',
    problem:
      'Transitioning ML models from experimentation to reliable services requires repeatable packaging and deployment patterns.',
    solution:
      'Implemented a travel ML application served via Flask/Streamlit while applying Docker and Kubernetes containerization concepts.',
    technologies: ['Python', 'Flask', 'Streamlit', 'Docker Concepts', 'Kubernetes Concepts'],
    contribution:
      'Built the ML serving application and explored containerization/orchestration setup.',
    features: [
      'Flask and Streamlit application serving',
      'Docker containerization concepts',
      'Kubernetes orchestration concepts',
    ],
    artVariant: 'travel-mlops',
    plateTone: 'cream',
    githubUrl: '',
    demoUrl: '',
    screenshotUrl: '',
    metricsNote: '',
    placeholderNotes: [
      'Add GitHub repository URL (githubUrl)',
      'Specify exact travel prediction target & Dockerfile/manifest structure',
    ],
  },
  {
    id: 'ai-fashion-trend',
    index: '12',
    tier: 'additional',
    filterGroup: 'Computer Vision',
    name: 'AI Fashion Trend Forecaster',
    shortSubtitle: 'Predictive Fashion Trend Analytics',
    category: 'Predictive AI & Retail Intelligence',
    status: 'Completed',
    overview:
      'Applied AI project exploring data-driven forecasting of emerging fashion trends.',
    problem:
      'Fast-moving apparel markets require timely signal analysis to anticipate shifting style preferences.',
    solution:
      'Developed an AI forecasting approach to analyze and project fashion trend signals.',
    technologies: ['Python', 'Machine Learning', 'Trend Forecasting'],
    contribution:
      'Designed and built the fashion trend forecasting exploration.',
    features: [
      'Trend signal analysis and forecasting workflow',
    ],
    artVariant: 'fashion-trend',
    plateTone: 'cream',
    githubUrl: '',
    demoUrl: '',
    screenshotUrl: '',
    metricsNote: '',
    placeholderNotes: [
      'Add GitHub repository URL (githubUrl)',
      'Specify exact dataset, features, and forecasting model used',
    ],
  },
  {
    id: 'pocket-mitra',
    index: '13',
    tier: 'additional',
    filterGroup: 'ML & FinTech',
    name: 'Pocket Mitra',
    shortSubtitle: 'Financial Management for Low-Income Households',
    category: 'Social-Impact FinTech Concept',
    status: 'Concept',
    overview:
      'Financial-management concept designed specifically to help low-income households track expenses, plan cash flow, and build financial clarity.',
    problem:
      'Mainstream personal-finance apps rarely reflect irregular cash flows, simplicity needs, and accessibility constraints of low-income households.',
    solution:
      'Formulated Pocket Mitra as a human-centered financial management concept tailored for clarity, low friction, and household resilience.',
    technologies: ['UI/UX Design', 'Product Concept', 'FinTech Workflows'],
    contribution:
      'Conceptualized the problem framing and financial-management solution design.',
    features: [
      'Tailored for low-income household cash-flow realities',
      'Accessible, low-friction money management concept',
    ],
    artVariant: 'pocket-mitra',
    plateTone: 'cream',
    githubUrl: '',
    demoUrl: '',
    screenshotUrl: '',
    metricsNote: '',
    placeholderNotes: [
      'Add prototype/Figma or GitHub link if available (githubUrl / demoUrl)',
      'Expand feature specifications and planned AI assistance if developed further',
    ],
  },
];

export const allProjects: ProjectItem[] = [...featuredProjects, ...additionalProjects];
