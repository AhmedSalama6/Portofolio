export const SECTIONS = [
  { id: 'raw', code: '01 RAW', label: 'Raw' },
  { id: 'profile', code: '02 PROFILE', label: 'Profile' },
  { id: 'skills', code: '03 SKILLS', label: 'Skills' },
  { id: 'work', code: '04 WORK', label: 'Work' },
  { id: 'path', code: '05 PATH', label: 'Path' },
  { id: 'serve', code: '06 SERVE', label: 'Serve' },
];

export const HERO = {
  name: 'Ahmed Elsayed Mohamed Salama',
  role: 'Junior Data Scientist / Data Engineer',
  tagline: 'I build data pipelines and turn raw data into decisions.',
  location: 'Alexandria, Egypt',
  photo: '/ahmed.jpg',
  photoAlt: 'Portrait of Ahmed Elsayed Mohamed Salama in Alexandria, Egypt',
  cvUrl: '/ahmed-salama-cv.pdf',
  githubUrl: 'https://github.com/AhmedSalama6',
  linkedinUrl: 'https://www.linkedin.com/in/ahmed-elsayed-salama-',
};

export const PROFILE = {
  summary:
    'Junior data scientist and data engineer delivering projects end to end from raw data to insight — building ETL pipelines, handling cleaning and modelling, and running model training and evaluation.',
  education: {
    degree: 'Third-year Computing and Data Science',
    institution: 'Alexandria University',
    cgpa: '3.40',
  },
};

export const SKILL_GROUPS = [
  {
    category: 'Programming',
    items: ['Python', 'SQL', 'Java'],
  },
  {
    category: 'Data Science & ML',
    items: [
      'Pandas',
      'NumPy',
      'Scikit-learn',
      'EDA',
      'statistics',
      'regression',
      'SVM',
      'KNN',
      'Random Forest',
      'XGBoost',
      'cross-validation',
      'ROC/AUC',
    ],
  },
  {
    category: 'Data Engineering',
    items: ['ETL/ELT', 'warehousing', 'Star Schema', 'Medallion', 'PySpark', 'Parquet'],
  },
  {
    category: 'Cloud & Azure',
    items: ['Azure Synapse', 'ADLS Gen2', 'Event Hubs', 'Stream Analytics'],
  },
  {
    category: 'Tools',
    items: ['Git', 'GitHub', 'Power BI', 'GNS3'],
  },
];

export const PROJECTS = [
  {
    id: 'retailpulse',
    title: 'RetailPulse',
    year: '2026',
    result: 'Azure Medallion platform, 500k+ retail transactions, live IoT streams.',
    stack: [
      'Synapse Pipelines',
      'ADLS Gen2',
      'PySpark',
      'Parquet',
      'Star Schema',
      'Event Hubs',
      'Stream Analytics',
      'Power BI',
    ],
    link: null,
  },
  {
    id: 'retail-azure-pipeline',
    title: 'Retail Data Engineering Pipeline on Azure',
    year: '2026',
    result: 'CSV in ADLS Gen2, PySpark cleaning, Parquet, Star Schema, Power BI.',
    stack: ['ADLS Gen2', 'PySpark', 'Parquet', 'Star Schema', 'Power BI'],
    link: 'https://github.com/AhmedSalama6/Retail-Data-Engineering-on-Azure',
  },
  {
    id: 'ecommerce-cancellation',
    title: 'E-Commerce Order Cancellation Prediction',
    year: '2026',
    result: 'ML capstone, team, my role ML, score 95%, Olist data, imbalanced target.',
    stack: [
      'Logistic Regression',
      'Decision Tree',
      'Random Forest',
      'KNN',
      'stratified 5-fold CV',
      'GridSearchCV',
      'F1',
      'ROC-AUC',
    ],
    link: 'https://github.com/AhmedSalama6/ecommerce-order-cancellation-prediction.git',
  },
  {
    id: 'ai-credit-risk',
    title: 'AI Credit Risk and Loan Default Platform',
    year: '2026',
    result: 'scikit-learn pipelines, imputation, scaling, one-hot, class weighting.',
    stack: ['Logistic Regression', 'Decision Tree', 'Random Forest', 'XGBoost'],
    link: null,
  },
  {
    id: 'arsenal-dashboard',
    title: 'Arsenal 2025/26 Dashboard',
    year: '2026',
    result: 'Power BI answer to why Arsenal won the 2025/26 Premier League.',
    stack: ['Power BI', 'Power Query', 'galaxy schema', 'DAX'],
    link: null,
  },
  {
    id: 'multi-area-ospf',
    title: 'Multi-Area OSPF Network',
    year: '2026',
    result: 'GNS3, 9 Cisco 7200 routers, 10 switches, 10 virtual PCs, areas 0, 1 and 2, two ABRs.',
    stack: ['GNS3', 'Cisco 7200', 'OSPFv2'],
    link: 'https://github.com/AhmedSalama6/Computer-Networks-Multi-Area-OSPF',
  },
];

export const PATH_ITEMS = [
  {
    role: 'Junior Data Engineer',
    organization: 'DEPI, MCIT, Alexandria',
    period: 'Nov 2025 to Jul 2026',
    details: 'Python and SQL, ETL/ELT, warehousing, big data, cloud orchestration, certificate.',
  },
  {
    role: 'Advanced Data Science',
    organization: 'TechTrek',
    period: 'Jul to Sep 2026',
    details: '140 hours, data prep, SQL, ML, DL and NLP, GCP, Spark, generative AI, certificate.',
  },
  {
    role: 'Computing and Data Science',
    organization: 'Alexandria University',
    period: 'Oct 2024 to present',
    details: 'Faculty of Computers and Data Science · CGPA 3.40.',
  },
];

export const SERVE = {
  email: 'ahmedesalama6@gmail.com',
  linkedin: 'https://www.linkedin.com/in/ahmed-elsayed-salama-',
  github: 'https://github.com/AhmedSalama6',
  languages: [
    { name: 'Arabic', level: 'Native' },
    { name: 'English', level: 'Very good' },
  ],
  cvNote: 'Phone number is included in the downloadable CV.',
};
