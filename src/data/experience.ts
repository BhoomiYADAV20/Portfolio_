export interface ExperienceItem {
  id: string;
  index: string;
  role: string;
  organization: string;
  period: string;
  type: string;
  responsibilities: string[];
  tags: string[];
  documents?: { label: string; file: string; fileType: 'image' | 'pdf' }[];
}

export const experiences: ExperienceItem[] = [
  {
    id: 'labmentix',
    index: '01',
    role: 'AI/ML Intern',
    organization: 'Labmentix Pvt. Ltd.',
    period: 'Jun 2025 \u2013 Dec 2025',
    type: 'Machine Learning Engineering Internship',
    responsibilities: [
      'Worked on end-to-end ML workflows covering data preprocessing, feature engineering, model training, evaluation, and optimization.',
      'Applied CNN and ResNet approaches with structured model validation and deployed trained models as interactive Streamlit applications.',
    ],
    tags: [
      'Python',
      'End-to-End ML Workflows',
      'Feature Engineering',
      'CNN',
      'ResNet',
      'Model Validation',
      'Streamlit',
    ],
    documents: [
      { label: 'Internship certificate', file: '/experience/labmentix-certificate.pdf', fileType: 'pdf' },
      { label: 'Letter of recommendation', file: '/experience/labmentix-recommendation-letter.png', fileType: 'image' },
    ],
  },
  {
    id: 'inamigos',
    index: '02',
    role: 'Graphic Design Intern',
    organization: 'InAmigos Foundation',
    period: 'Jun 2025',
    type: 'Visual Design & Campaign Internship',
    responsibilities: [
      'Created social media creatives, presentations, and campaign materials for Project Bachpanshala, maintaining consistent visual design across deliverables.',
    ],
    tags: [
      'Visual Design',
      'Project Bachpanshala',
      'Presentation Design',
      'Campaign Creatives',
      'Brand Consistency',
    ],
    documents: [
      { label: 'Completion certificate', file: '/experience/inamigos-completion-certificate.png', fileType: 'image' },
    ],
  },
];
