import { siteContact, siteConfig } from './site';

export { siteConfig };

export interface EducationItem {
  id: string;
  degree: string;
  institution: string;
  location?: string;
  period: string;
  detail: string;
  scoreLabel?: string;
  isHsc?: boolean;
}

export const profile = {
  name: 'Bhoomi Yadav',
  monogram: 'BHOOMI YADAV',
  roleTitle: 'AI & Machine Learning Engineer',
  location: 'Navi Mumbai, India',
  heroEyebrow: 'AI & MACHINE LEARNING ENGINEER \u00B7 NAVI MUMBAI',
  heroHeadlineLine1: 'BHOOMI ',
  heroHeadlineLine2: 'YADAV',
  heroHeadlineItalic: 'AIML ENGINEER',
  heroSubheadline:
    'Final-year B.E. AI & ML engineer building end-to-end machine learning pipelines, computer-vision systems, and practical AI-powered applications.',
  aboutPullQuote:
    'Building intelligent solutions. Turning AI into real-world impact.',
  aboutParagraphs: [
    'I am a final-year B.E. Artificial Intelligence and Machine Learning student at Lokmanya Tilak College of Engineering, Navi Mumbai, maintaining an average SGPA of 8.83/10 across Semesters I\u2013VI. My focus lies in bridging machine learning theory with functional, usable software\u2014transforming raw data, computer vision, and large language models into practical applications.',
    'During my six-month AI/ML Internship at Labmentix Pvt. Ltd., I worked across the complete ML lifecycle: preprocessing, feature engineering, model validation, CNN and ResNet experimentation, and live deployment with Streamlit. Alongside technical engineering, my background in visual design as a Graphic Design Intern at InAmigos Foundation\u2014paired with Figma and UI/UX prototyping\u2014shapes how I think about every product: intelligent systems should feel intuitive, clear, and thoughtfully crafted.',
    'Across healthcare, finance, retail, NLP, and workplace automation, I enjoy taking ambiguous problems and engineering working prototypes\u2014ready to bring that execution mindset to AI Engineer, Machine Learning Engineer, and Applied AI Developer teams.',
  ],
  highlights: [
    {
      value: '8.83 / 10',
      numericTarget: 8.83,
      decimals: 2,
      suffix: ' / 10',
      label: 'B.E. AI & ML Average SGPA (Semesters I\u2013VI)',
    },
    {
      value: '6 months',
      numericTarget: 6,
      decimals: 0,
      suffix: ' months',
      label: 'AI/ML Internship at Labmentix Pvt. Ltd.',
    },
    {
      value: '13 projects',
      numericTarget: 13,
      decimals: 0,
      suffix: ' projects',
      label: 'Applied ML, Computer Vision & GenAI Builds',
    },
  ],
  contact: {
    headline: "Let's build something intelligent together.",
    subcopy:
      'Open to AI/ML Engineer, Applied AI Developer, and research engineering opportunities across product and technology teams.',
    ...siteContact,
  },
  education: [
    {
      id: 'be-aiml',
      degree: 'B.E. \u2013 Artificial Intelligence & Machine Learning',
      institution: 'Lokmanya Tilak College of Engineering',
      location: 'Navi Mumbai',
      period: 'Aug 2023 \u2013 Present',
      detail: 'Final Year Undergraduate \u00B7 Focused on Machine Learning, Deep Learning, Computer Vision, and Applied AI Systems',
      scoreLabel: 'Average SGPA (Semesters I\u2013VI): 8.83 / 10',
      isHsc: false,
    },
    {
      id: 'hsc',
      degree: 'Higher Secondary Certificate (HSC)',
      institution: 'B.K. Birla College of Arts, Science and Commerce',
      period: '2022',
      detail: 'Higher Secondary Education',
      scoreLabel: '60%',
      isHsc: true,
    },
  ] as EducationItem[],
};
