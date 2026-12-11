/* <!-- hallmark: macrostructure=MS-01-bento-grid --> */
/* <!-- hallmark: theme=TH-08-midnight-cobalt --> */
import { useEffect, useRef, useState } from 'react';
import { motion } from 'framer-motion';
import {
  ExternalLink,
  ChevronLeft,
  ChevronRight,
  X,
  FolderKanban,
  CheckCircle2,
  Cpu,
  BookOpen,
} from 'lucide-react';
import { GithubIcon } from '../components/SocialIcons';
import { visibleProjects } from '../data/portfolioData';
import { useInView } from '../hooks/useInView';

const categories = ['All', 'Freelance & Client Systems', 'Backend & APIs', 'Cloud & DevOps', 'Machine Learning'];

function ProjectModal({ project, onClose }) {
  const [imgIndex, setImgIndex] = useState(0);
  const dialogRef = useRef(null);
  const pressedOutsideRef = useRef(false);
  const screenshots = project?.screenshots || (project?.image ? [project.image] : []);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    setImgIndex(0);
    if (project && !dialog.open) {
      dialog.showModal();
    } else if (!project && dialog.open) {
      dialog.close();
    }
  }, [project]);

  const isOutsideDialog = (e, dialog) => {
    const r = dialog.getBoundingClientRect();
    return e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom;
  };

  if (!project) return null;

  return (
    <dialog
      ref={dialogRef}
      closedby="any"
      aria-labelledby="project-modal-title"
      onCancel={(e) => {
        e.preventDefault();
        onClose();
      }}
      onClose={onClose}
      onPointerDown={(e) => {
        const dialog = dialogRef.current;
        if (dialog && !('closedBy' in HTMLDialogElement.prototype)) {
          pressedOutsideRef.current = isOutsideDialog(e, dialog);
        }
      }}
      onPointerUp={(e) => {
        const dialog = dialogRef.current;
        if (dialog && !('closedBy' in HTMLDialogElement.prototype) && pressedOutsideRef.current && isOutsideDialog(e, dialog)) {
          onClose();
        }
        pressedOutsideRef.current = false;
      }}
      className="m-auto max-h-[92vh] w-[min(56rem,calc(100%-1.5rem))] overflow-y-auto rounded-2xl border border-subtle bg-slate-900 p-0 text-slate-100 shadow-2xl"
    >
      <div>
        {/* Sticky Modal Header */}
        <div className="sticky top-0 z-20 flex items-center justify-between border-b border-subtle bg-slate-900/95 px-5 py-4 backdrop-blur-md">
          <div>
            <h1 id="project-modal-title" className="font-display text-lg sm:text-xl font-bold text-white">
              {project.title}
            </h1>
            <span className="text-xs font-semibold text-blue-400">
              {project.category}
            </span>
          </div>
          <button
            type="button"
            onClick={onClose}
            autoFocus
            className="flex h-9 w-9 items-center justify-center rounded-xl border border-subtle text-slate-400 hover:border-blue-400 hover:text-white transition-colors"
            aria-label="Close project details"
          >
            <X size={18} />
          </button>
        </div>

        <div className="space-y-6 p-5 sm:p-7">
          {/* Screenshot Carousel */}
          {screenshots.length > 0 && (
            <div className="relative overflow-hidden rounded-xl border border-subtle bg-canvas-subtle p-2">
              <img
                src={screenshots[imgIndex]}
                alt={`${project.title} preview ${imgIndex + 1}`}
                width="1200"
                height="675"
                className="w-full rounded-lg object-contain max-h-[460px] bg-canvas-subtle"
              />
              {screenshots.length > 1 && (
                <>
                  <button
                    type="button"
                    className="absolute left-4 top-1/2 flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full bg-terminal-subtle text-white shadow-lg border border-subtle hover:bg-slate-800 transition-colors"
                    onClick={() => setImgIndex((i) => (i - 1 + screenshots.length) % screenshots.length)}
                    aria-label="Previous screenshot"
                  >
                    <ChevronLeft size={18} />
                  </button>
                  <button
                    type="button"
                    className="absolute right-4 top-1/2 flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full bg-terminal-subtle text-white shadow-lg border border-subtle hover:bg-slate-800 transition-colors"
                    onClick={() => setImgIndex((i) => (i + 1) % screenshots.length)}
                    aria-label="Next screenshot"
                  >
                    <ChevronRight size={18} />
                  </button>
                  <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex gap-1.5 rounded-full bg-terminal-subtle px-3 py-1 border border-subtle">
                    {screenshots.map((_, idx) => (
                      <span
                        key={idx}
                        className={`h-1.5 rounded-full transition-[width,background-color] ${
                          idx === imgIndex ? 'w-4 bg-blue-400' : 'w-1.5 bg-slate-600'
                        }`}
                      />
                    ))}
                  </div>
                </>
              )}
            </div>
          )}

          {/* Description */}
          <div>
            <h2 className="text-xs font-bold text-slate-400">
              Project Overview
            </h2>
            <p className="mt-2 text-sm sm:text-base leading-relaxed text-slate-200">
              {project.description}
            </p>
          </div>

          {/* Key Deliverables */}
          {project.highlights && (
            <div>
              <h2 className="text-xs font-bold text-slate-400">
                Implementation Details
              </h2>
              <ul className="mt-3 space-y-2">
                {project.highlights.map((h, i) => (
                  <li key={i} className="flex items-start gap-2.5 text-xs sm:text-sm text-slate-200">
                    <CheckCircle2 size={16} className="text-blue-400 shrink-0 mt-0.5" />
                    <span>{h}</span>
                  </li>
                ))}
              </ul>
            </div>
          )}

          {/* Tech Stack Chips */}
          <div>
            <h2 className="text-xs font-bold text-slate-400 mb-2.5">
              Technologies &amp; Libraries
            </h2>
            <div className="flex flex-wrap gap-2">
              {project.tech.map((t) => (
                <span key={t} className="tech-chip">
                  {t}
                </span>
              ))}
            </div>
          </div>

          {/* Actions & Links */}
          <div className="flex flex-wrap items-center gap-3 pt-3 border-t border-subtle">
            {project.github && (
              <a
                href={project.github}
                target="_blank"
                rel="noopener noreferrer"
                className="cta-primary !min-h-[40px] !py-2 !px-4 text-xs font-semibold"
              >
                <GithubIcon size={15} />
                <span>View Source on GitHub</span>
              </a>
            )}
            {(project.liveUrl || project.live) && (
              <a
                href={project.liveUrl || project.live}
                target="_blank"
                rel="noopener noreferrer"
                className="cta-primary !min-h-[40px] !py-2 !px-4 text-xs font-semibold !bg-sky-600 hover:!bg-sky-500"
              >
                <ExternalLink size={15} />
                <span>Visit Live System / Blog</span>
              </a>
            )}
            <button
              type="button"
              onClick={onClose}
              className="cta-secondary !min-h-[40px] !py-2 !px-4 text-xs font-semibold ml-auto"
            >
              Close Window
            </button>
          </div>
        </div>
      </div>
    </dialog>
  );
}

export default function ProjectsSection() {
  const [ref, inView] = useInView({ threshold: 0.05 });
  const [activeCategory, setActiveCategory] = useState('All');
  const [selectedProject, setSelectedProject] = useState(null);

  const filteredProjects = visibleProjects.filter((p) => {
    if (activeCategory === 'All') return true;
    return p.category === activeCategory;
  });

  return (
    <section id="projects" className="section-shell border-t border-subtle" ref={ref}>
      <div className="section-container">
        {/* Section Header */}
        <motion.div
          className="mx-auto mb-10 max-w-3xl text-center"
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5, ease: 'easeOut' }}
        >
          <div className="section-badge mx-auto">
            <FolderKanban size={14} className="text-blue-400" />
            <span>Selected Engineering Systems</span>
          </div>
                  <h2 className="section-title">
            Projects and client builds.
          </h2>
          <p className="section-subtitle">
            Screenshots and technical details from Biller v2 POS and ERP, custom PHP MVC builds, AWS storage setup, and Python tools.
          </p>
        </motion.div>

        {/* Category Filter Tabs */}
        <div className="mb-10 flex flex-wrap items-center justify-center gap-1.5 sm:gap-2">
          {categories.map((cat) => (
            <button
              type="button"
              key={cat}
              onClick={() => setActiveCategory(cat)}
              aria-pressed={activeCategory === cat}
              className={`rounded-full px-4 py-1.5 text-xs font-semibold transition-colors ${
                activeCategory === cat
                  ? 'bg-blue-600 text-white shadow-sm'
                  : 'border border-subtle bg-terminal-subtle text-slate-400 hover:border-blue-400/50 hover:text-white'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* MS-01 Bento Grid Architecture */}
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {filteredProjects.map((project, idx) => {
            const isFeatured = activeCategory === 'All' && idx === 0;

            return (
              <motion.article
                key={project.id || project.title}
                className={`bento-card group overflow-hidden flex flex-col justify-between ${
                  isFeatured ? 'md:col-span-2 lg:col-span-2' : ''
                }`}
                initial={{ opacity: 0, y: 20 }}
                animate={inView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.4, delay: idx * 0.05, ease: 'easeOut' }}
                whileHover={{ y: -3 }}
              >
                {/* Visual Header / Banner */}
                <button
                  type="button"
                  onClick={() => setSelectedProject(project)}
                  aria-label={`Inspect ${project.title}`}
                  className={`relative block w-full overflow-hidden border-b border-subtle bg-canvas-subtle flex items-center justify-center text-left ${
                    isFeatured ? 'h-64 sm:h-72' : 'h-52'
                  }`}
                >
                  <img
                    src={project.image}
                    alt={project.title}
                    width="800"
                    height="450"
                    className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.02]"
                    loading="lazy"
                  />
                  {isFeatured && (
                    <div className="absolute top-3 left-3 flex items-center gap-1.5 rounded-full border border-blue-400/40 bg-slate-900/90 px-3.5 py-1 text-xs font-semibold text-blue-200 backdrop-blur-md">
                      <Cpu size={13} className="text-blue-400" />
                      <span>Featured Freelance System</span>
                    </div>
                  )}
                  {project.liveUrl && (
                    <div className="absolute top-3 right-3 flex items-center gap-1.5 rounded-full border border-sky-400/40 bg-sky-950/80 px-3 py-1 text-xs font-semibold text-sky-200 backdrop-blur-md">
                      <BookOpen size={12} className="text-sky-400" />
                      <span>Live at blog.bhaveshkapre.in</span>
                    </div>
                  )}
                </button>

                {/* Card Content */}
                <div className="p-6 flex flex-col justify-between flex-1">
                  <div>
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-xs font-semibold text-blue-400">
                        {project.category}
                      </span>
                      {project.status && (
                        <span className="font-mono text-xs text-slate-400">
                          {project.status}
                        </span>
                      )}
                    </div>

                    <h3 className="font-display text-xl font-bold text-white group-hover:text-blue-300 transition-colors">
                      {project.title}
                    </h3>

                    {project.subtitle && (
                      <p className="mt-1 text-xs font-medium text-slate-400">
                        {project.subtitle}
                      </p>
                    )}

                    <p className="mt-3 text-xs sm:text-sm leading-relaxed text-slate-300 line-clamp-3">
                      {project.description}
                    </p>
                  </div>

                  <div className="mt-5 pt-4 border-t border-subtle">
                    <div className="flex flex-wrap gap-1.5 mb-4">
                      {project.tech.slice(0, isFeatured ? 7 : 4).map((t) => (
                        <span key={t} className="tech-chip">
                          {t}
                        </span>
                      ))}
                      {project.tech.length > (isFeatured ? 7 : 4) && (
                        <span className="tech-chip text-xs text-slate-400">
                          +{project.tech.length - (isFeatured ? 7 : 4)}
                        </span>
                      )}
                    </div>

                    <div className="flex items-center justify-between text-xs font-semibold">
                      <div className="flex items-center gap-3">
                        {project.github && (
                          <a
                            href={project.github}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1.5 text-slate-300 hover:text-white transition-colors"
                          >
                            <GithubIcon size={14} />
                            <span>GitHub</span>
                          </a>
                        )}
                        {project.liveUrl && (
                          <a
                            href={project.liveUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1 text-sky-400 hover:text-sky-300 transition-colors font-medium"
                          >
                            <BookOpen size={13} />
                            <span>Live Blog</span>
                          </a>
                        )}
                        {!project.github && !project.liveUrl && (
                          <span className="text-slate-400 font-mono text-xs">Desktop &amp; LAN</span>
                        )}
                      </div>
                      <button
                        type="button"
                        onClick={() => setSelectedProject(project)}
                        className="inline-flex items-center gap-1 text-blue-400 hover:text-blue-300 transition-colors text-xs font-medium"
                      >
                        <span>Inspect Specs</span>
                        <ExternalLink size={12} />
                      </button>
                    </div>
                  </div>
                </div>
              </motion.article>
            );
          })}
        </div>

        {/* Technical Blog Spotlight Banner */}
        <motion.div
          className="mt-12 rounded-2xl border border-subtle bg-canvas-subtle p-6 sm:p-8 relative overflow-hidden"
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5, delay: 0.2 }}
        >
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
            <div className="space-y-2 max-w-2xl">
              <div className="inline-flex items-center gap-2 rounded-full border border-blue-400/40 bg-blue-950/40 px-3 py-1 text-xs font-semibold text-blue-200">
                <BookOpen size={13} className="text-blue-400" />
                <span>Technical Writing</span>
              </div>
              <h3 className="font-display text-xl sm:text-2xl font-bold text-white">
                Notes on backend patterns, database schemas, and server setups
              </h3>
              <p className="text-sm leading-relaxed text-slate-300">
                I write about backend work, database schemas, and Linux/AWS setups on <strong className="text-white font-mono">blog.bhaveshkapre.in</strong>.
              </p>
            </div>
            <div className="shrink-0">
              <a
                href="https://blog.bhaveshkapre.in"
                target="_blank"
                rel="noopener noreferrer"
                className="cta-primary inline-flex items-center gap-2 !py-3 !px-5 text-sm font-semibold"
              >
                <span>Read Technical Blog</span>
                <ExternalLink size={15} />
              </a>
            </div>
          </div>
        </motion.div>
      </div>

      {/* Native Top-Layer Modal */}
      <ProjectModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
      />
    </section>
  );
}