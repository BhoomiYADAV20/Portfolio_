export interface SkillCategory {
  index: string;
  title: string;
  summary: string;
  items: string[];
}

export const skillCategories: SkillCategory[] = [
  {
    index: '01',
    title: 'Programming & Databases',
    summary: 'Core languages and relational storage powering application logic and data pipelines.',
    items: ['Python', 'C', 'JavaScript', 'SQL', 'SQLite', 'HTML', 'CSS'],
  },
  {
    index: '02',
    title: 'Machine Learning',
    summary: 'Structured tabular modeling, imbalance handling, validation, and optimization.',
    items: [
      'Regression',
      'Classification',
      'Random Forest',
      'Feature Engineering',
      'Model Evaluation',
      'Hyperparameter Tuning',
      'SMOTE',
    ],
  },
  {
    index: '03',
    title: 'Deep Learning & Computer Vision',
    summary: 'Neural image classification, medical imaging, and real-time landmark vision.',
    items: [
      'CNN',
      'ResNet50',
      'TensorFlow',
      'Keras',
      'OpenCV',
      'MediaPipe',
      'Image Classification',
    ],
  },
  {
    index: '04',
    title: 'GenAI & NLP',
    summary: 'Assistant workflows, structured prompting, and automated text understanding.',
    items: [
      'LLMs',
      'Prompt Engineering',
      'AI Assistants',
      'Text Summarization',
      'Text Simplification',
    ],
  },
  {
    index: '05',
    title: 'Frameworks & Development Tools',
    summary: 'APIs, interactive ML deployment, experiment tracking, and engineering tooling.',
    items: [
      'scikit-learn',
      'Pandas',
      'NumPy',
      'FastAPI',
      'Flask',
      'Streamlit',
      'MLflow',
      'Git',
      'Jupyter',
      'Google Colab',
      'VS Code',
    ],
  },
  {
    index: '06',
    title: 'Design & Prototyping',
    summary: 'Interface craft bridging model capability with human-centered clarity.',
    items: ['Figma', 'Canva', 'Photoshop', 'Tkinter', 'UI/UX Design'],
  },
];
