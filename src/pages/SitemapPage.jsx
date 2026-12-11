/* <!-- hallmark: macrostructure=MS-01-bento-grid --> */
/* <!-- hallmark: theme=TH-08-midnight-cobalt --> */
import { useEffect } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowLeft,
  ExternalLink,
  Compass,
  FolderKanban,
  BookOpen,
  Route,
  ShieldCheck,
  FileCode,
  FileText,
  Download,
  Palette,
} from 'lucide-react';
import { visibleProjects, personalInfo } from '../data/portfolioData';

export default function SitemapPage() {
  useEffect(() => {
    document.title = 'Bhavesh Kapre | Sitemap & Directory';
    window.scrollTo(0, 0);
  }, []);

  const sections = [
    { name: 'Hero / Overview', href: '/#home', desc: 'Engineering summary, active stack, and resume links' },
    { name: 'Selected Projects', href: '/#projects', desc: 'Biller v2 POS & ERP, Custom PHP MVC Engine, Cloud Infrastructure, Machine Learning' },
    { name: 'Professional Background', href: '/#about', desc: 'Education, career context, and backend design habits' },
    { name: 'Technical Competencies', href: '/#skills', desc: 'Python, Django REST, React, Next.js, Tauri, databases, and AWS' },
    { name: 'Verified Credentials', href: '/#certifications', desc: 'AWS, Microsoft Azure AZ-900, Google IT Support, SQL, and PHP certificates' },
    { name: 'Career Journey', href: '/#experience', desc: 'Diploma, B.Tech, freelance deliveries, and job readiness' },
    { name: 'Why Hire Me', href: '/#why-hire', desc: 'Client deliveries, API work, cloud training, and technical writing' },
    { name: 'Direct Channels', href: '/#contact', desc: 'Email, social links, and contact dispatch' },
  ];

  const appRoutes = [
    { name: 'Dark Portfolio (Default)', to: '/', desc: 'Primary midnight-cobalt portfolio view' },
    { name: 'Soft Blue Theme', to: '/soft-blue', desc: 'Light high-contrast alternative theme' },
    { name: 'ATS-Friendly Resume', to: '/resume', desc: 'Single-column printable web resume' },
    { name: 'HTML Sitemap', to: '/sitemap', desc: 'Full route, project, and feed directory' },
  ];

  return (
    <div className="min-h-screen bg-canvas text-slate-100 flex flex-col justify-between">
      <header className="border-b border-subtle bg-canvas-subtle/80 backdrop-blur-md sticky top-0 z-40">
        <div className="section-container flex items-center justify-between h-16">
          <Link
            to="/"
            className="inline-flex items-center gap-2 text-xs font-semibold text-slate-300 hover:text-white transition-colors"
          >
            <ArrowLeft size={16} />
            <span>Back to Portfolio</span>
          </Link>
          <span className="font-mono text-xs text-blue-400">bhaveshkapre.in / sitemap</span>
        </div>
      </header>

      <main className="section-shell flex-1">
        <div className="section-container max-w-4xl">
          <div className="mb-10 text-center sm:text-left">
            <div className="section-badge mb-3">
              <Compass size={14} className="text-blue-400" />
              <span>Index &amp; Crawl Directory</span>
            </div>
            <h1 className="font-display text-3xl sm:text-4xl font-bold text-white">
              Website Sitemap &amp; Directory
            </h1>
            <p className="section-subtitle !mx-0 mt-2">
              Complete index of portfolio routes, resume downloads, freelance software systems, and engineering feeds.
            </p>
          </div>

          <div className="space-y-8">
            {/* Section 1: App Routes & Resume */}
            <div className="bento-card p-6 sm:p-7">
              <div className="flex items-center gap-2 text-blue-400 text-xs font-bold mb-4">
                <Palette size={16} />
                <span>Application Routes &amp; Resume Formats</span>
              </div>
              <div className="grid sm:grid-cols-2 gap-3">
                {appRoutes.map((route) => (
                  <Link
                    key={route.to}
                    to={route.to}
                    className="terminal-box p-3.5 hover:border-blue-400/50 transition-colors group"
                  >
                    <p className="font-display text-sm font-bold text-white group-hover:text-blue-300 transition-colors">
                      {route.name}
                    </p>
                    <p className="text-xs text-slate-400 mt-1">{route.desc}</p>
                  </Link>
                ))}
                <a
                  href={personalInfo.resumeUrl}
                  download="Bhavesh_Kapre_Resume.pdf"
                  className="terminal-box p-3.5 hover:border-blue-400/50 transition-colors group flex items-center justify-between"
                >
                  <div>
                    <p className="font-display text-sm font-bold text-white group-hover:text-blue-300 transition-colors">
                      Resume PDF (/resume.pdf)
                    </p>
                    <p className="text-xs text-slate-400 mt-1">ATS-parseable two-page PDF download</p>
                  </div>
                  <Download size={15} className="text-blue-400 shrink-0" />
                </a>
                <a
                  href={personalInfo.resumeDocxUrl}
                  download="Bhavesh_Kapre_Resume.docx"
                  className="terminal-box p-3.5 hover:border-blue-400/50 transition-colors group flex items-center justify-between"
                >
                  <div>
                    <p className="font-display text-sm font-bold text-white group-hover:text-blue-300 transition-colors">
                      Resume Word (/resume.docx)
                    </p>
                    <p className="text-xs text-slate-400 mt-1">ATS-friendly Word document download</p>
                  </div>
                  <FileText size={15} className="text-blue-400 shrink-0" />
                </a>
              </div>
            </div>

            {/* Section 2: Portfolio Sections */}
            <div className="bento-card p-6 sm:p-7">
              <div className="flex items-center gap-2 text-blue-400 text-xs font-bold mb-4">
                <Route size={16} />
                <span>Home Page Anchor Sections</span>
              </div>
              <div className="grid sm:grid-cols-2 gap-3">
                {sections.map((s) => (
                  <Link
                    key={s.name}
                    to={s.href}
                    className="terminal-box p-3.5 hover:border-blue-400/50 transition-colors group"
                  >
                    <p className="font-display text-sm font-bold text-white group-hover:text-blue-300 transition-colors">
                      {s.name}
                    </p>
                    <p className="text-xs text-slate-400 mt-1">{s.desc}</p>
                  </Link>
                ))}
              </div>
            </div>

            {/* Section 3: Projects Index */}
            <div className="bento-card p-6 sm:p-7">
              <div className="flex items-center gap-2 text-blue-400 text-xs font-bold mb-4">
                <FolderKanban size={16} />
                <span>Software Systems &amp; Codebases ({visibleProjects.length})</span>
              </div>
              <div className="grid sm:grid-cols-2 gap-3">
                {visibleProjects.map((p) => (
                  <div key={p.id || p.title} className="terminal-box p-3.5 flex flex-col justify-between">
                    <div>
                      <span className="text-xs font-semibold text-blue-400">
                        {p.category}
                      </span>
                      <h3 className="font-display text-sm font-bold text-white mt-0.5">
                        {p.title}
                      </h3>
                      <p className="text-xs text-slate-300 line-clamp-2 mt-1">
                        {p.tagline || p.description}
                      </p>
                    </div>
                    <div className="mt-2.5 flex flex-wrap gap-1">
                      {p.tech.slice(0, 4).map((t) => (
                        <span key={t} className="text-[11px] font-mono text-slate-400 bg-canvas-subtle px-1.5 py-0.5 rounded border border-subtle">
                          {t}
                        </span>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Section 4: Publications & Machine-Readable Feeds */}
            <div className="bento-card p-6 sm:p-7">
              <div className="flex items-center gap-2 text-blue-400 text-xs font-bold mb-4">
                <BookOpen size={16} />
                <span>Writing, Machine-Readable Feeds &amp; Channels</span>
              </div>
              <div className="grid sm:grid-cols-3 gap-3">
                <a
                  href={personalInfo.blog}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="terminal-box p-3.5 hover:border-blue-400/50 transition-colors group flex flex-col justify-between"
                >
                  <div>
                    <span className="text-xs font-bold text-white group-hover:text-blue-300 flex items-center justify-between">
                      <span>Technical Blog</span>
                      <ExternalLink size={12} className="text-slate-400" />
                    </span>
                    <p className="text-xs text-slate-400 mt-1">blog.bhaveshkapre.in</p>
                  </div>
                </a>

                <a
                  href="/sitemap.xml"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="terminal-box p-3.5 hover:border-blue-400/50 transition-colors group flex flex-col justify-between"
                >
                  <div>
                    <span className="text-xs font-bold text-white group-hover:text-blue-300 flex items-center justify-between">
                      <span>XML Sitemap</span>
                      <FileCode size={12} className="text-blue-400" />
                    </span>
                    <p className="text-xs text-slate-400 mt-1">/sitemap.xml (SEO Feed)</p>
                  </div>
                </a>

                <a
                  href="/robots.txt"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="terminal-box p-3.5 hover:border-blue-400/50 transition-colors group flex flex-col justify-between"
                >
                  <div>
                    <span className="text-xs font-bold text-white group-hover:text-blue-300 flex items-center justify-between">
                      <span>robots.txt</span>
                      <ShieldCheck size={12} className="text-blue-400" />
                    </span>
                    <p className="text-xs text-slate-400 mt-1">Crawler Permissions</p>
                  </div>
                </a>
              </div>
            </div>
          </div>
        </div>
      </main>

      <footer className="border-t border-subtle bg-canvas-subtle py-6 text-center text-xs text-slate-400">
        <div className="section-container flex flex-wrap items-center justify-between gap-3">
          <span>&copy; {new Date().getFullYear()} Bhavesh Kapre</span>
          <div className="flex gap-4">
            <Link to="/" className="hover:text-white transition-colors">Portfolio</Link>
            <Link to="/resume" className="hover:text-white transition-colors">Resume</Link>
            <a href={personalInfo.blog} target="_blank" rel="noopener noreferrer" className="hover:text-white transition-colors">Blog</a>
            <a href="/sitemap.xml" className="text-blue-400 hover:underline">sitemap.xml</a>
          </div>
        </div>
      </footer>
    </div>
  );
}
