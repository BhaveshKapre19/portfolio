import billerPos from '../assets/projects/Biller/biller_pos.png';
import billerDashboard from '../assets/projects/Biller/biller_dashboard.png';
import billerApiDocs from '../assets/projects/Biller/biller_api_docs.png';
import billerArch from '../assets/projects/Biller/biller_arch.svg';
import tePublic from '../assets/projects/TiquetesExpress/public_home.png';
import teAdmin from '../assets/projects/TiquetesExpress/admin_dashboard.png';
import archDashboard from '../assets/projects/ArchCRM/crm_dashboard.png';
import archPipeline from '../assets/projects/ArchCRM/crm_pipeline.png';
import tncSite from '../assets/projects/TheNextCollab/site_home.png';
import tncCms from '../assets/projects/TheNextCollab/cms_dashboard.png';
import bloggerAdminAddUser from '../assets/projects/Blogger/admin_add_user.png';
import bloggerAdminCategoriesEdit from '../assets/projects/Blogger/admin_categories_edit.png';
import bloggerAdminCategorieList from '../assets/projects/Blogger/admin_categorie_list.png';
import bloggerAdminPanel from '../assets/projects/Blogger/admin_panel.png';
import bloggerAdminPostEdit from '../assets/projects/Blogger/admin_post_edit.png';
import bloggerAdminPostLists from '../assets/projects/Blogger/admin_post_lists.png';
import bloggerAdminUsersList from '../assets/projects/Blogger/admin_users_list.png';
import bloggerAdminUserEdit from '../assets/projects/Blogger/admin_user_edit.png';
import bloggerBlogHome from '../assets/projects/Blogger/blog_home.png';
import bloggerBlogPostDetails from '../assets/projects/Blogger/blog_post_details.png';
import bloggerDatabaseDesign from '../assets/projects/Blogger/database_design.png';
import bloggerDirStructure from '../assets/projects/Blogger/dir_structure.png';
import cloudBanner from '../assets/projects/CloudInfra/banner.png';
import mvcAdminPanel from '../assets/projects/MVC_Framework/admin_panel.png';
import mvcAdminPostAdd from '../assets/projects/MVC_Framework/admin_post_add.png';
import mvcAdminPostsList from '../assets/projects/MVC_Framework/admin_posts_list.png';
import mvcBlogHome from '../assets/projects/MVC_Framework/blog_home.png';
import mvcBlogPostLists from '../assets/projects/MVC_Framework/blog_post_lists.png';
import mvcBlogPostsDetail from '../assets/projects/MVC_Framework/blog_posts_detail.png';
import mvcDatabaseDesign from '../assets/projects/MVC_Framework/database_design.png';
import mvcDirStructure from '../assets/projects/MVC_Framework/dir_str.png';
import qaDirStructure from '../assets/projects/QA-System/dir_structure.png';
import qaGui from '../assets/projects/QA-System/gui_ss.png';
import stockBanner from '../assets/projects/StockPrice/banner.png';

export const navLinks = [
  { label: 'Projects', href: '#projects' },
  { label: 'About', href: '#about' },
  { label: 'Skills', href: '#skills' },
  { label: 'Experience', href: '#experience' },
  { label: 'Contact', href: '#contact' },
  { label: 'Resume', to: '/resume' },
  { label: 'Blog', href: 'https://blog.bhaveshkapre.in', external: true },
];

export const personalInfo = {
  name: 'Bhavesh Kapre',
  role: 'Backend & Full-Stack Developer',
  titles: [
    'Python & Django REST Developer',
    'React, Next.js & Tauri Builder',
    'AWS & Azure Certified',
    'Available for Full-Time Roles',
  ],
  introduction:
    'I build backend APIs with Python and Django, desktop billing software with Tauri and React, and web applications. I built Biller v2, a desktop POS and local-network ERP system for a retail store, and I write backend notes on my blog.',
  email: 'kapre1999@yahoo.com',
  location: 'Indore, Madhya Pradesh, India',
  portfolio: 'https://bhaveshkapre.in',
  portfolioDisplay: 'bhaveshkapre.in',
  github: 'https://github.com/BhaveshKapre19',
  githubUser: 'BhaveshKapre19',
  linkedin: 'https://linkedin.com/in/bhavesh-kapre-367139216',
  blog: 'https://blog.bhaveshkapre.in',
  blogDisplay: 'blog.bhaveshkapre.in',
  resumeUrl: `${import.meta.env.BASE_URL}resume.pdf`,
  resumeDocxUrl: `${import.meta.env.BASE_URL}resume.docx`,
  availability: 'Available immediately for full-time roles',
};

export const aboutText = {
  summary:
    'I graduated with a B.Tech in Computer Science & Engineering in 2022 and focus on backend APIs, relational databases, and web and desktop applications. My stack includes Python, Django REST Framework, React, Next.js, SQLite, MySQL, PostgreSQL, Linux, and AWS (EC2, S3, IAM).',
  careerBreak:
    'After graduating in 2022, I paused full-time job applications to care for my mother during cancer treatment. During that time, I kept writing code, earned certificates from AWS, Microsoft, and Google, built web apps in PHP and Python, and built Biller v2 POS and ERP for a retail client. With family responsibilities settled, I am ready for a full-time engineering role.',
  principles: [
    {
      title: 'Explicit Endpoints & Validation',
      description:
        'REST APIs need clear input validation, predictable JSON response shapes, and proper HTTP status codes.',
    },
    {
      title: 'Schema Discipline First',
      description:
        'I design relational tables with foreign keys, indexes, and database constraints before writing application queries.',
    },
    {
      title: 'Practical Cloud Setup',
      description:
        'Hands-on setup experience with Amazon EC2, Amazon S3, IAM roles, and Linux server administration.',
    },
    {
      title: 'Clear Technical Writing',
      description:
        'Writing about database design and backend architecture on blog.bhaveshkapre.in keeps my decisions concrete and easy to review.',
    },
  ],
};

export const skillCategories = [
  {
    title: 'Backend & APIs',
    description: 'Server-side logic, REST endpoints, and JWT authentication',
    skills: [
      { name: 'Python', level: 'Proficient' },
      { name: 'Django 5 / 6', level: 'Intermediate' },
      { name: 'Django REST Framework', level: 'Intermediate' },
      { name: 'SimpleJWT & RBAC', level: 'Intermediate' },
      { name: 'OpenAPI / Swagger', level: 'Intermediate' },
      { name: 'PHP (Custom MVC)', level: 'Intermediate' },
    ],
  },
  {
    title: 'Frontend & Desktop',
    description: 'Client web applications and native desktop software',
    skills: [
      { name: 'React 18 / 19', level: 'Intermediate' },
      { name: 'Next.js 16 (App Router)', level: 'Intermediate' },
      { name: 'Tauri v2 & Rust IPC', level: 'Intermediate' },
      { name: 'Tailwind CSS', level: 'Intermediate' },
      { name: 'Zustand & TanStack Query', level: 'Intermediate' },
      { name: 'TypeScript', level: 'Basic' },
    ],
  },
  {
    title: 'Databases & Storage',
    description: 'Relational schemas, multi-firm isolation, and media storage',
    skills: [
      { name: 'SQLite (WAL Mode)', level: 'Intermediate' },
      { name: 'MySQL', level: 'Intermediate' },
      { name: 'PostgreSQL', level: 'Basic' },
      { name: 'Schema Design', level: 'Intermediate' },
      { name: 'Cloudinary & S3', level: 'Basic' },
    ],
  },
  {
    title: 'Cloud & Infrastructure',
    description: 'Cloud deployment, Linux servers, and proxy configuration',
    skills: [
      { name: 'AWS EC2 & S3', level: 'Basic' },
      { name: 'AWS IAM', level: 'Basic' },
      { name: 'Microsoft Azure (AZ-900)', level: 'Basic' },
      { name: 'Linux / Ubuntu', level: 'Intermediate' },
      { name: 'Nginx', level: 'Basic' },
      { name: 'Docker', level: 'Basic' },
    ],
  },
  {
    title: 'Developer Tooling',
    description: 'Version control, API verification, and automated tests',
    skills: [
      { name: 'Git & GitHub', level: 'Proficient' },
      { name: 'Postman', level: 'Intermediate' },
      { name: 'Vitest & Testing Library', level: 'Intermediate' },
      { name: 'Django TestCase', level: 'Intermediate' },
      { name: 'Linux Shell', level: 'Intermediate' },
    ],
  },
];

export const projects = [
  {
    id: 'biller-erp',
    title: 'Biller v2 - Retail POS & ERP System',
    subtitle: 'Freelance Client Project (Tauri v2 + React Frontend & Django 5.1 LAN Backend)',
    category: 'Freelance & Client Systems',
    featured: true,
    badge: 'Freelance Client Software',
    tagline:
      'Keyboard-first desktop POS client in Tauri v2 and React backed by a Django 5.1 REST API with per-company SQLite WAL isolation.',
    description:
      'Built for computer and electronics retail stores to run billing, GST calculations, inventory, and accounting on a local network. The Tauri v2 and React 18 frontend talks to a Django 5.1 and DRF backend, with a Rust rusqlite offline outbox queue when the server is unreachable.',
    highlights: [
      'Server-Side GST Calculations: Computes CGST, SGST, and IGST splits in tax-inclusive and tax-exclusive modes, with round-off handling.',
      'Multi-Firm Isolation: Routes each company to its own SQLite WAL database via X-Company-Id headers using a custom Django database router.',
      'Offline & LAN Sync: Tracks registers via X-Terminal-Id, guards mutations with Idempotency-Key middleware, and queues offline bills in Rust SQLite.',
      'Keyboard POS & PC Builds: Uses F2, F4, F5, F9, and F10 shortcuts for counter checkout and unpacks custom PC build BOM templates.',
      'Invoicing & Rust Utilities: Builds A4 GST tax invoices and 80mm/58mm ESC/POS receipt payloads on the backend, with native PDF reveal and WhatsApp launch in Rust.',
    ],
    tech: [
      'Python',
      'Django 5.1',
      'Django REST',
      'Tauri v2',
      'React 18',
      'Rust (rusqlite)',
      'Zustand',
      'TanStack Query',
      'SQLite WAL',
    ],
    image: billerPos,
    screenshots: [billerPos, billerDashboard, billerApiDocs, billerArch],
  },
  {
    id: 'tiquetes-express',
    hidden: true,
    title: 'Tiquetes Express - Travel Agency Platform',
    subtitle: 'Freelance Project (Next.js Public Site, React Admin Console & Django 6.1 API)',
    category: 'Freelance & Client Systems',
    featured: false,
    badge: 'Full-Stack Freelance Delivery',
    tagline:
      'Bilingual travel agency website, operations admin panel, and Django REST backend for a Colombian flight advisory business.',
    description:
      'Delivered a three-part web platform for Tiquetes Express. The public site runs on Next.js 16 with English and Spanish routing, destination and airport guides, airline fare comparisons, and a multi-step flight quote form. A separate React 18 admin console and Django 6.1 DRF backend manage quote leads, content, legal notices, and staff roles.',
    highlights: [
      'Bilingual Next.js Frontend: Uses App Router and next-intl for English and Spanish pages, JSON-LD structured data, and dynamic XML sitemaps.',
      'Operations Admin Console: React 18 and Vite panel for reviewing quote leads, dispatching WhatsApp replies, editing destinations/FAQs, and exporting JSON snapshots.',
      'Django 6.1 REST API: Implements SimpleJWT authentication, role-based permissions, Cloudinary media uploads, and management seed commands.',
    ],
    tech: [
      'Next.js 16',
      'next-intl',
      'React 18',
      'Vite',
      'Django 6.1',
      'Django REST',
      'SimpleJWT',
      'PostgreSQL',
      'Cloudinary',
    ],
    image: tePublic,
    screenshots: [tePublic, teAdmin],
  },
  {
    id: 'archstudio-crm',
    hidden: true,
    title: 'ArchStudio CRM - Architecture Practice App',
    subtitle: 'Freelance Project (React 19 CRM & Practice Operations)',
    category: 'Freelance & Client Systems',
    featured: false,
    badge: 'Freelance Web Application',
    tagline:
      'A 15-screen CRM web application for architectural and interior studios covering leads, Kanban pipelines, quotations, and drawings.',
    description:
      'Built a white-label CRM template tailored for architecture and interior design practices. It tracks client enquiries from intake through Kanban stages, follow-ups, design milestones, fee quotations with Indian GST, payment receipts, and builder plot layouts, backed by an Axios JWT client with a built-in local demo mode.',
    highlights: [
      'Lead & Kanban Pipeline: Drag-and-drop stage board across Enquiry, Meeting, Proposal, Negotiation, Won, and Lost with call and WhatsApp quick actions.',
      'Quotation & Payment Tracking: Supports per-square-foot, lump-sum, and stage-wise quotations with optional 18% GST and milestone payment logs.',
      'DWG & Document Viewer: Groups drawings, agreements, and approvals with version tags and interactive pan/zoom inspection.',
    ],
    tech: ['React 19', 'Vite 6', 'React Router v7', 'Axios', 'Django REST Integration', 'CSS Tokens'],
    image: archDashboard,
    screenshots: [archDashboard, archPipeline],
  },
  {
    id: 'thenextcollab-cms',
    hidden: true,
    title: 'TheNextCollab & Creator CMS',
    subtitle: 'Freelance Project (Next.js 16 Brand Site & React 19 Workspace CMS)',
    category: 'Freelance & Client Systems',
    featured: false,
    badge: 'Freelance Site & CMS',
    tagline:
      'Personal brand website in Next.js 16 and TypeScript paired with a React 19 workspace CMS for case studies and brand leads.',
    description:
      'Built a two-app system for a digital creator and brand strategist. The public site presents services, case studies, a media kit, and a project inquiry form in Next.js 16 and Tailwind CSS v4. The companion CMS provides an admin workspace with a command palette, lead follow-up queue, Kanban board, page editors, and SEO controls.',
    highlights: [
      'Next.js 16 Public Site: TypeScript App Router pages for services, case study breakdowns, media kit, and contact workflows with reduced-motion support.',
      'Workspace CMS & Lead CRM: React 19 admin tool with Ctrl+K command palette, overdue lead alerts, case study editor, and media library.',
    ],
    tech: ['Next.js 16', 'TypeScript', 'React 19', 'Vite', 'Tailwind CSS v4', 'Framer Motion'],
    image: tncSite,
    screenshots: [tncSite, tncCms],
  },
  {
    id: 'php-mvc',
    title: 'MTB - Custom PHP MVC Blog',
    subtitle: 'Custom PHP MVC Framework & Blog Application',
    category: 'Backend & APIs',
    featured: false,
    badge: 'MVC Architecture',
    tagline:
      'A blog application built with a custom PHP MVC structure without third-party frameworks.',
    description:
      'Built a custom PHP MVC blog application (MTB - My Technical Blog) with routing, controllers, models, and view templates. It includes user authentication, post CRUD, categories, comments, newsletter subscriptions, and an indexed MySQL schema.',
    highlights: [
      'Custom MVC Structure: Separates routing, controllers, data models, and view templates in PHP.',
      'Security Basics: Uses prepared statements, password hashing, and CSRF protection.',
      'Blog Workflows: Handles authentication, categories, comments, and newsletter subscriptions.',
    ],
    tech: ['PHP', 'MySQL', 'MVC Architecture', 'HTML', 'CSS', 'JavaScript'],
    github: 'https://github.com/BhaveshKapre19/Custom-PHP-MVC-Framework',
    image: mvcDirStructure,
    screenshots: [
      mvcBlogHome,
      mvcBlogPostLists,
      mvcBlogPostsDetail,
      mvcAdminPanel,
      mvcAdminPostAdd,
      mvcAdminPostsList,
      mvcDatabaseDesign,
      mvcDirStructure,
    ],
  },
  {
    id: 'blogging-cms',
    title: 'Technical Blogging CMS',
    subtitle: 'Core PHP + MySQL CMS & Live Blog at blog.bhaveshkapre.in',
    category: 'Backend & APIs',
    featured: false,
    badge: 'CMS & Live Blog',
    tagline:
      'A multi-user blogging CMS built from scratch with Core PHP and MySQL, alongside my blog at blog.bhaveshkapre.in.',
    description:
      'Built a content management system using Core PHP, MySQL, and PDO. It includes an admin dashboard, post creation and editing with header image uploads, categories, user management, comments, and subscriber management. I also write technical notes at blog.bhaveshkapre.in.',
    highlights: [
      'Admin Dashboard: Manage posts, categories, users, comments, and subscribers from one panel.',
      'PDO Database Layer: Uses PHP PDO and MySQL for post storage and queries.',
      'Live Technical Blog: Write backend and server notes at blog.bhaveshkapre.in.',
    ],
    tech: ['Core PHP', 'MySQL', 'PDO', 'HTML', 'CSS', 'JavaScript'],
    github: 'https://github.com/BhaveshKapre19/Blogging-CMS',
    liveUrl: 'https://blog.bhaveshkapre.in',
    image: bloggerBlogHome,
    screenshots: [
      bloggerBlogHome,
      bloggerBlogPostDetails,
      bloggerAdminPanel,
      bloggerAdminPostLists,
      bloggerAdminPostEdit,
      bloggerAdminCategorieList,
      bloggerAdminCategoriesEdit,
      bloggerAdminAddUser,
      bloggerAdminUserEdit,
      bloggerAdminUsersList,
      bloggerDatabaseDesign,
      bloggerDirStructure,
    ],
  },
  {
    id: 'aws-cloud-infra',
    title: 'AWS Cloud Storage Deployment',
    subtitle: 'FileCloud Setup on Amazon EC2 & S3',
    category: 'Cloud & DevOps',
    featured: false,
    badge: 'Cloud Infrastructure',
    tagline:
      'Deployed FileCloud on Amazon EC2 using the official AMI, integrated with Amazon S3 storage and IAM roles.',
    description:
      'Deployed FileCloud on Amazon EC2 using the official AMI and connected Amazon S3 for file storage. Configured IAM roles so the EC2 instance communicates with S3 without embedding static access keys on disk.',
    highlights: [
      'EC2 AMI Setup: Launched and configured FileCloud on Amazon EC2.',
      'S3 & IAM Integration: Connected Amazon S3 storage using IAM instance roles.',
    ],
    tech: ['AWS EC2', 'Amazon S3', 'AWS IAM', 'Cloud Computing'],
    image: cloudBanner,
    screenshots: [cloudBanner],
  },
  {
    id: 'stock-prediction',
    title: 'Stock Price Prediction Dashboard',
    subtitle: 'Python Machine Learning + Plotly Dash',
    category: 'Machine Learning',
    featured: false,
    badge: 'Machine Learning & UI',
    tagline:
      'Machine learning models in Python for stock price prediction paired with a Plotly Dash dashboard.',
    description:
      'Built machine learning models in Python to predict stock prices for companies such as Google, Facebook, and Apple, paired with an interactive Plotly Dash dashboard to inspect trends and predictions.',
    highlights: [
      'Data & Model Pipeline: Preprocessed historical stock data and trained Python prediction models.',
      'Plotly Dash Interface: Built interactive charts to inspect predictions across selected companies.',
    ],
    tech: ['Python', 'Machine Learning', 'Dash', 'Plotly', 'Pandas'],
    image: stockBanner,
    screenshots: [stockBanner],
  },
  {
    id: 'covid-chatbot',
    title: 'COVID-19 Q&A Chatbot',
    subtitle: 'TensorFlow + NLTK Intent Classifier with Tkinter GUI',
    category: 'Backend & APIs',
    featured: false,
    badge: 'Python & NLP',
    tagline:
      'Desktop Python chatbot trained with TensorFlow, Keras, and NLTK behind a Tkinter window.',
    description:
      'Built a desktop Q&A chatbot in Python using TensorFlow, Keras, and NLTK to tokenize, lemmatize, and classify user questions from a JSON intents dataset inside a Tkinter GUI (97% training accuracy over 200 epochs).',
    highlights: [
      'NLP & Neural Model: Tokenizes and lemmatizes text with NLTK before running TensorFlow/Keras intent classification.',
      'Desktop GUI: Simple Tkinter window for asking questions and viewing replies.',
    ],
    tech: ['Python', 'TensorFlow', 'Keras', 'NLTK', 'NumPy', 'Tkinter'],
    github: 'https://github.com/BhaveshKapre19/COVID-19-Q-A-Chatbot',
    image: qaGui,
    screenshots: [qaGui, qaDirStructure],
  },
];

export const certifications = [
  {
    title: 'AWS Cloud Technical Essentials',
    issuer: 'Amazon Web Services (Coursera)',
    date: 'May 2026',
    grade: '95.51% Grade',
    category: 'Cloud',
    verificationUrl: 'https://www.coursera.org/account/accomplishments/verify/B8ENYFENJLME',
    skillsCovered: ['AWS EC2', 'Amazon S3', 'AWS IAM', 'VPC Networking', 'Database Services'],
  },
  {
    title: 'Microsoft Certified: Azure Fundamentals (AZ-900)',
    issuer: 'Microsoft',
    date: '2023',
    grade: 'Official Credential',
    category: 'Cloud',
    verificationUrl:
      'https://learn.microsoft.com/api/credentials/share/en-us/BhaveshKapre-8387/DB29DAE779A11A51?sharingId=1CB7FEFA2F4E1F4A',
    skillsCovered: ['Cloud Concepts', 'Azure Architecture', 'Governance & Compliance', 'Security'],
  },
  {
    title: 'Google IT Support Professional Certificate',
    issuer: 'Google (Coursera Specialization)',
    date: 'October 2023',
    grade: '5-Course Specialization',
    category: 'Systems',
    verificationUrl: 'https://www.coursera.org/account/accomplishments/specialization/MQNLV5ACYGCF',
    skillsCovered: ['Linux OS', 'Networking Protocols', 'System Administration', 'Security Defenses'],
  },
  {
    title: 'SQL (Intermediate) Certificate',
    issuer: 'HackerRank',
    date: '2021',
    grade: 'Verified Assessment',
    category: 'Databases',
    skillsCovered: ['Complex Joins', 'Subqueries', 'Aggregations', 'Schema Querying'],
  },
  {
    title: 'Building Web Applications in PHP',
    issuer: 'University of Michigan (Coursera)',
    date: 'August 2020',
    grade: '98.90% Grade',
    category: 'Backend',
    verificationUrl: 'https://www.coursera.org/account/accomplishments/verify/VHDY4EUCH567',
    skillsCovered: ['PHP OOP', 'MySQL Database', 'Sessions & Cookies', 'MVC Pattern'],
  },
  {
    title: 'Google Cloud Fundamentals: Core Infrastructure',
    issuer: 'Google Cloud (Coursera)',
    date: 'August 2020',
    grade: '77.44% Grade',
    category: 'Cloud',
    verificationUrl: 'https://www.coursera.org/account/accomplishments/verify/9M6KBPFFMU7F',
    skillsCovered: ['GCP Compute Engine', 'Cloud Storage', 'Containerization', 'IAM'],
  },
];

export const timeline = [
  {
    period: '2016 - 2019',
    title: 'Diploma in Computer Science & Engineering',
    institution: 'Thakur Shivkumarsingh Memorial Polytechnic College',
    grade: 'CGPA 7.3 / 10',
    type: 'education',
    details: 'Studied programming basics in C/C++, data structures, computer networks, and operating systems.',
  },
  {
    period: '2019 - 2022',
    title: 'Bachelor of Technology (B.Tech) in Computer Science & Engineering',
    institution: 'Shivajirao Kadam Institute of Technology and Management, Indore',
    grade: 'CGPA 7.5 / 10',
    type: 'education',
    details: 'Coursework in Software Engineering, Database Management Systems, Distributed Computing, and Web Engineering.',
  },
  {
    period: '2022 - 2026',
    title: 'Family Care, Certifications & Freelance Delivery',
    institution: 'Independent client projects and self-directed study',
    grade: 'AWS, Azure & Google Certified',
    type: 'growth',
    details:
      'Paused full-time job hunting to support my mother during cancer treatment. Stayed active by earning AWS, Azure, and Google certifications, building personal backend projects, and delivering freelance software including Biller v2 POS and ERP.',
  },
  {
    period: '2026 - Present',
    title: 'Seeking Full-Time Software Engineering Role',
    institution: 'Open to backend, full-stack, and cloud teams',
    grade: 'Immediate Joiner',
    type: 'career',
    details:
      'Available immediately for full-time Python/Django backend, full-stack React/Next.js, or cloud engineering roles.',
  },
];

export const whyHireCards = [
  {
    title: 'Client POS & ERP Delivery',
    description:
      'Built Biller v2, a desktop POS and local-network ERP system with Tauri v2, React, Rust SQLite offline sync, and Django REST.',
    tag: 'Client Delivery',
  },
  {
    title: 'Backend & API Work',
    description:
      'Built REST APIs with Django, Django REST Framework, SimpleJWT auth, per-company SQLite routing, and idempotency middleware.',
    tag: 'Backend Core',
  },
  {
    title: 'Cloud Coursework & EC2 Setup',
    description:
      'Completed AWS Cloud Technical Essentials (95.51%), Microsoft Azure AZ-900, and Google IT Support certificates, plus EC2 and S3 setup work.',
    tag: 'Cloud Infrastructure',
  },
  {
    title: 'Technical Writing',
    description:
      'Publish architecture and backend notes at blog.bhaveshkapre.in and maintain documentation across my project repositories.',
    tag: 'Technical Writing',
  },
];

export const visibleProjects = projects.filter((p) => !p.hidden);
