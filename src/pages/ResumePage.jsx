/* <!-- hallmark: macrostructure=MS-02-single-column-editorial --> */
/* <!-- hallmark: theme=TH-08-midnight-cobalt --> */
import { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft, Download, Printer, ExternalLink } from 'lucide-react';
import { personalInfo, certifications } from '../data/portfolioData';

const resumeSkills = [
  { label: 'Languages', items: 'Python, JavaScript, SQL, PHP, Rust (Tauri IPC and SQLite)' },
  { label: 'Backend & APIs', items: 'Django 5.1, Django REST Framework, Flask, SimpleJWT, OpenAPI (drf-spectacular), Custom PHP MVC' },
  { label: 'Frontend & Desktop', items: 'React 18/19, Tauri v2, Vite, Tailwind CSS, Zustand, TanStack Query, TanStack Router' },
  { label: 'Databases & Storage', items: 'SQLite (WAL Mode), MySQL, Relational Schema Design, Amazon S3' },
  { label: 'Cloud & Infrastructure', items: 'AWS (EC2, S3, IAM), Microsoft Azure (AZ-900), Linux (Ubuntu), Docker' },
  { label: 'Testing & Tooling', items: 'Git, GitHub, Postman, Vitest, Django TestCase' },
];

const resumeProjects = [
  {
    title: 'Biller v2 - Retail POS & ERP System (Desktop Client & LAN Backend)',
    stack: 'Tauri v2, React 18, Rust, Zustand, TanStack Query, Django 5.1, Django REST Framework, SQLite WAL',
    bullets: [
      'Built the Django 5.1 and DRF backend (sftw) with SimpleJWT authentication, four-tier role permissions (Owner, Manager, Accountant, Cashier), OpenAPI 3.0 docs, and server-side Indian GST calculations (CGST, SGST, IGST, inclusive and exclusive tax modes).',
      'Implemented per-company SQLite database routing (X-Company-Id), LAN terminal tracking (X-Terminal-Id), and request idempotency middleware (Idempotency-Key) to prevent duplicate billing during network drops.',
      'Built the Tauri v2 desktop frontend (billerv2) in React 18 with keyboard-first POS billing (F2, F4, F5, F9, F10), party credit ledgers, PC build BOM templates, and a Rust rusqlite local offline outbox sync layer.',
      'Added A4 GST tax invoice and 80mm/58mm ESC/POS thermal receipt generation on the backend, along with native Windows PDF save/reveal and WhatsApp launch commands in Rust.',
    ],
  },
  {
    title: 'Portfolio & Technical Blog (bhaveshkapre.in & blog.bhaveshkapre.in)',
    stack: 'React 19, Vite, Tailwind CSS v4, React Router',
    bullets: [
      'Built and deployed my personal engineering portfolio at bhaveshkapre.in with structured project breakdowns, ATS-friendly resume view, light/dark themes, XML/HTML sitemaps, and schema.org metadata.',
      'Maintain a technical blog at blog.bhaveshkapre.in covering backend architecture, database schemas, and cloud deployment notes.',
    ],
  },
  {
    title: 'Blogging CMS & Custom PHP MVC Blog (MTB)',
    stack: 'PHP, MySQL, PDO, MVC Architecture, Bootstrap | GitHub: BhaveshKapre19/Blogging-CMS',
    bullets: [
      'Built a multi-user blogging CMS with Core PHP, MySQLi, and PDO supporting admin moderation, categories, comments, and role-based user accounts, alongside MTB (My Technical Blog) using a custom PHP MVC pattern with routing, controllers, models, and separated views.',
    ],
  },
  {
    title: 'AWS FileCloud Storage & Python Machine Learning Projects',
    stack: 'AWS (EC2, S3, IAM), Python, TensorFlow, Keras, NLTK, Flask, Plotly Dash, Tkinter',
    bullets: [
      'Deployed FileCloud from its official Amazon EC2 AMI and connected it to an Amazon S3 bucket using IAM instance profile roles for storage and access control.',
      'Built a Tkinter Q&A desktop client using TensorFlow and NLTK, a Flask web app with a transfer-learning corn disease classifier, and a Plotly Dash stock price analysis dashboard.',
    ],
  },
];

export default function ResumePage() {
  useEffect(() => {
    document.title = 'Bhavesh Kapre | Resume (ATS-Friendly)';
    window.scrollTo(0, 0);
  }, []);

  return (
    <div className="min-h-screen bg-canvas text-slate-100 flex flex-col justify-between">
      <header className="print-hide border-b border-subtle bg-canvas-subtle/85 backdrop-blur-md sticky top-0 z-40">
        <div className="section-container flex flex-wrap items-center justify-between gap-3 py-3">
          <Link
            to="/"
            className="inline-flex items-center gap-2 text-xs font-semibold text-slate-300 hover:text-white transition-colors"
          >
            <ArrowLeft size={16} />
            <span>Back to Portfolio</span>
          </Link>

          <div className="flex flex-wrap items-center gap-2">
            <a
              href={personalInfo.resumeUrl}
              download="Bhavesh_Kapre_Resume.pdf"
              className="cta-primary !min-h-[38px] !py-1.5 !px-3.5 text-xs"
            >
              <Download size={14} />
              <span>Download PDF</span>
            </a>
            <a
              href={personalInfo.resumeDocxUrl}
              download="Bhavesh_Kapre_Resume.docx"
              className="cta-secondary !min-h-[38px] !py-1.5 !px-3.5 text-xs"
            >
              <Download size={14} />
              <span>Download DOCX</span>
            </a>
            <button
              type="button"
              onClick={() => window.print()}
              className="cta-outline !min-h-[38px] !py-1.5 !px-3.5 text-xs"
            >
              <Printer size={14} />
              <span>Print</span>
            </button>
          </div>
        </div>
      </header>

      <main className="section-shell flex-1 !py-10 sm:!py-14">
        <article className="section-container max-w-3xl bento-card p-6 sm:p-10 resume-sheet">
          {/* Header */}
          <div className="border-b border-subtle pb-5">
            <h1 className="font-display text-3xl sm:text-4xl font-bold text-white resume-heading">
              {personalInfo.name}
            </h1>
            <p className="mt-1 text-base font-semibold text-blue-400 resume-accent">
              {personalInfo.role}
            </p>
            <div className="mt-3 flex flex-wrap gap-x-4 gap-y-1 text-xs sm:text-sm text-slate-300 resume-muted">
              <span>{personalInfo.location}</span>
              <a href={`mailto:${personalInfo.email}`} className="hover:text-white underline-offset-2 hover:underline">
                {personalInfo.email}
              </a>
              <a href={personalInfo.portfolio} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1 hover:text-white">
                <span>bhaveshkapre.in</span>
                <ExternalLink size={12} className="print-hide" />
              </a>
              <a href={personalInfo.blog} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1 hover:text-white">
                <span>blog.bhaveshkapre.in</span>
                <ExternalLink size={12} className="print-hide" />
              </a>
              <a href={personalInfo.github} target="_blank" rel="noopener noreferrer" className="hover:text-white">
                github.com/BhaveshKapre19
              </a>
              <a href={personalInfo.linkedin} target="_blank" rel="noopener noreferrer" className="hover:text-white">
                LinkedIn
              </a>
            </div>
          </div>

          {/* Summary */}
          <section className="mt-6">
            <h2 className="font-display text-base font-bold text-white border-b border-subtle pb-1.5 resume-heading">
              Summary
            </h2>
            <p className="mt-2.5 text-sm leading-relaxed text-slate-200 resume-body">
              Backend and full-stack developer with a B.Tech in Computer Science and practical experience building REST APIs with Python and Django, desktop POS software with Tauri and React, and web applications with React and Vite. Delivered production freelance retail billing and ERP software alongside web and cloud projects, backed by AWS, Microsoft Azure, and Google IT certifications. Available immediately for full-time engineering roles.
            </p>
          </section>

          {/* Technical Skills */}
          <section className="mt-6">
            <h2 className="font-display text-base font-bold text-white border-b border-subtle pb-1.5 resume-heading">
              Technical Skills
            </h2>
            <ul className="mt-2.5 space-y-1.5 text-sm text-slate-200 resume-body">
              {resumeSkills.map((row) => (
                <li key={row.label}>
                  <strong className="text-white resume-heading">{row.label}:</strong> {row.items}
                </li>
              ))}
            </ul>
          </section>

          {/* Experience */}
          <section className="mt-6">
            <h2 className="font-display text-base font-bold text-white border-b border-subtle pb-1.5 resume-heading">
              Experience
            </h2>
            <div className="mt-3">
              <div className="flex flex-wrap items-baseline justify-between gap-2">
                <h3 className="font-display text-sm sm:text-base font-bold text-white resume-heading">
                  Freelance Software Developer
                </h3>
                <span className="text-xs font-mono text-slate-400 resume-muted">2024 - 2026</span>
              </div>
              <p className="text-xs text-slate-400 resume-muted">Independent Client Work (Indore / Remote)</p>
              <ul className="mt-2 list-disc pl-5 space-y-1 text-sm text-slate-200 resume-body">
                <li>Built desktop POS software, REST APIs, and full-stack web applications for freelance and production retail billing workflows.</li>
                <li>Handled requirements gathering, relational schema design, frontend and backend implementation, testing, and deployment.</li>
              </ul>
            </div>
          </section>

          {/* Freelance & Engineering Projects */}
          <section className="mt-6">
            <h2 className="font-display text-base font-bold text-white border-b border-subtle pb-1.5 resume-heading">
              Freelance &amp; Engineering Projects
            </h2>
            <div className="mt-3 space-y-4">
              {resumeProjects.map((proj) => (
                <div key={proj.title} className="resume-item">
                  <h3 className="font-display text-sm sm:text-base font-bold text-white resume-heading">
                    {proj.title}
                  </h3>
                  <p className="text-xs italic text-blue-300 mt-0.5 resume-muted">
                    Stack: {proj.stack}
                  </p>
                  <ul className="mt-1.5 list-disc pl-5 space-y-1 text-sm text-slate-200 resume-body">
                    {proj.bullets.map((b, i) => (
                      <li key={i}>{b}</li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </section>

          {/* Education */}
          <section className="mt-6">
            <h2 className="font-display text-base font-bold text-white border-b border-subtle pb-1.5 resume-heading">
              Education
            </h2>
            <div className="mt-3 space-y-2.5 text-sm">
              <div>
                <p className="font-semibold text-white resume-heading">B.Tech in Computer Science &amp; Engineering</p>
                <p className="text-xs text-slate-300 resume-muted">
                  Shivajirao Kadam Institute of Technology and Management, Indore | July 2022 | CGPA: 7.5 / 10
                </p>
              </div>
              <div>
                <p className="font-semibold text-white resume-heading">Diploma in Computer Science &amp; Engineering</p>
                <p className="text-xs text-slate-300 resume-muted">
                  Thakur Shivkumarsingh Memorial Polytechnic College, Burhanpur | July 2019 | CGPA: 7.3 / 10
                </p>
              </div>
            </div>
          </section>

          {/* Certifications */}
          <section className="mt-6">
            <h2 className="font-display text-base font-bold text-white border-b border-subtle pb-1.5 resume-heading">
              Certifications
            </h2>
            <ul className="mt-2.5 list-disc pl-5 space-y-1 text-sm text-slate-200 resume-body">
              {certifications.map((cert) => (
                <li key={cert.title}>
                  {cert.title}, {cert.issuer} ({cert.date}, {cert.grade})
                </li>
              ))}
            </ul>
          </section>

          {/* Career Context */}
          <section className="mt-6">
            <h2 className="font-display text-base font-bold text-white border-b border-subtle pb-1.5 resume-heading">
              Additional Note
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-slate-300 resume-body">
              Between 2022 and 2026, I paused full-time job applications to support my mother during cancer treatment. During that period, I continued writing code, earned AWS, Azure, and Google certifications, and built freelance and personal software projects. Available immediately for full-time roles.
            </p>
          </section>
        </article>
      </main>

      <footer className="print-hide border-t border-subtle bg-canvas-subtle py-6 text-xs text-slate-400">
        <div className="section-container flex flex-wrap items-center justify-between gap-3">
          <span>&copy; {new Date().getFullYear()} Bhavesh Kapre</span>
          <div className="flex gap-4">
            <Link to="/" className="hover:text-white transition-colors">Portfolio</Link>
            <Link to="/sitemap" className="hover:text-white transition-colors">Sitemap</Link>
            <a href={personalInfo.blog} target="_blank" rel="noopener noreferrer" className="hover:text-white transition-colors">Blog</a>
          </div>
        </div>
      </footer>
    </div>
  );
}
