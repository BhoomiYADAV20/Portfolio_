export type CertificateCategory =
  | 'AI/ML'
  | 'Internship'
  | 'Course'
  | 'Design'
  | 'Other';

export interface CertificateItem {
  id: string;
  title: string;
  issuer?: string;
  issueDate?: string;
  category: CertificateCategory;
  description?: string;
  file?: string;
  thumbnail?: string;
  fileType: 'image' | 'pdf';
  credentialUrl?: string;
  credentialId?: string;
  skills?: string[];
}

export const certificates: CertificateItem[] = [
  {
    id: 'deloitte-data-analytics',
    title: 'Data Analytics Job Simulation',
    issuer: 'Forage',
    issueDate: 'August 11th, 2025',
    category: 'Course',
    file: '/certificates/deloitte-data-analytics.png',
    fileType: 'image',
  },
  {
    id: 'generative-ai-in-action',
    title: 'Generative AI in Action',
    issuer: 'IBM SkillsBuild',
    issueDate: '26 Dec 2024',
    category: 'AI/ML',
    file: '/certificates/generative-ai-in-action.png',
    fileType: 'image',
    credentialUrl: 'https://www.credly.com/go/ANpcN3ey',
  },
  {
    id: 'decoding-data-analytics',
    title: 'Decoding Data: Insights & Impact through Analytics 2025-26',
    issueDate: '26 Jul 2025 (GMT)',
    category: 'Course',
    file: '/certificates/ibm-skillsbuild.pdf',
    thumbnail: '/certificates/ibm-skillsbuild-thumb.webp',
    fileType: 'pdf',
    credentialId: 'PLAN-8A8FBB92E28B',
  },
  {
    id: 'infosys-python-part-1',
    title: 'Programming Fundamentals using Python - Part 1',
    issueDate: 'Friday, February 14, 2025',
    category: 'Course',
    file: '/certificates/infosys-certificate-2.pdf',
    thumbnail: '/certificates/infosys-certificate-2-thumb.webp',
    fileType: 'pdf',
    credentialUrl: 'https://verify.onwingspan.com',
  },
  {
    id: 'infosys-python-part-2',
    title: 'Programming Fundamentals using Python - Part 2',
    issueDate: 'Friday, February 14, 2025',
    category: 'Course',
    file: '/certificates/infosys-certificate-3.pdf',
    thumbnail: '/certificates/infosys-certificate-3-thumb.webp',
    fileType: 'pdf',
    credentialUrl: 'https://verify.onwingspan.com',
  },
  {
    id: 'web-development-training',
    title: 'Web Development Training',
    issuer: 'Internshala',
    issueDate: '2024-11-03',
    category: 'Course',
    file: '/certificates/web-development-training.pdf',
    thumbnail: '/certificates/web-development-training-thumb.webp',
    fileType: 'pdf',
    credentialUrl: 'https://trainings.internshala.com/verify_certificate',
    credentialId: 'gdvrp5rpvok',
  },
];
