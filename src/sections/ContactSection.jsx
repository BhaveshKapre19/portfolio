/* <!-- hallmark: macrostructure=MS-01-bento-grid --> */
/* <!-- hallmark: theme=TH-08-midnight-cobalt --> */
import { useState } from 'react';
import { motion } from 'framer-motion';
import { useForm } from 'react-hook-form';
import {
  Mail,
  MapPin,
  Send,
  MessageSquare,
  Copy,
  Check,
  CheckCircle2,
  BookOpen,
  ExternalLink,
} from 'lucide-react';
import { GithubIcon, LinkedinIcon } from '../components/SocialIcons';
import { personalInfo } from '../data/portfolioData';
import { useInView } from '../hooks/useInView';

export default function ContactSection() {
  const [ref, inView] = useInView({ threshold: 0.05 });
  const [copiedType, setCopiedType] = useState(null);
  const [formSent, setFormSent] = useState(false);

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm({ mode: 'onBlur' });

  const handleCopy = (text, type) => {
    navigator.clipboard.writeText(text);
    setCopiedType(type);
    setTimeout(() => setCopiedType(null), 2500);
  };

  const onSubmit = async (data) => {
    // Open user's default email client with pre-filled content
    const subject = encodeURIComponent(`Portfolio Inquiry from ${data.name}: ${data.subject || 'General'}`);
    const body = encodeURIComponent(
      `Hello Bhavesh,\n\nName: ${data.name}\nEmail: ${data.email}\n\nMessage:\n${data.message}`
    );
    window.location.assign(`mailto:${personalInfo.email}?subject=${subject}&body=${body}`);
    setFormSent(true);
    reset();
    setTimeout(() => setFormSent(false), 5000);
  };

  return (
    <section id="contact" className="section-shell border-t border-subtle" ref={ref}>
      <div className="section-container">
        {/* Section Header */}
        <motion.div
          className="mx-auto mb-12 max-w-3xl text-center"
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5, ease: 'easeOut' }}
        >
          <div className="section-badge mx-auto">
            <MessageSquare size={14} className="text-blue-400" />
            <span>Direct Channels</span>
          </div>
          <h2 className="section-title">
            Let's discuss backend, full-stack, or cloud engineering roles.
          </h2>
          <p className="section-subtitle">
            Available immediately for full-time Software Engineer (Python/Django Backend, Full-Stack React/Next.js, or Cloud) positions.
          </p>
        </motion.div>

        <div className="grid gap-8 lg:grid-cols-[minmax(0,0.85fr)_minmax(0,1.15fr)]">
          {/* Left Column: Direct Contact & Status */}
          <motion.div
            className="space-y-5"
            initial={{ opacity: 0, x: -20 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.5, delay: 0.1, ease: 'easeOut' }}
          >
            {/* Status Card */}
            <div className="bento-card p-6">
              <div className="flex items-center gap-2 text-blue-400 text-xs font-semibold mb-2" role="status">
                <CheckCircle2 size={15} className="text-blue-400 shrink-0" />
                <span>Immediate Full-Time Availability</span>
              </div>
              <h3 className="font-display text-xl font-bold text-white">
                Available for full-time roles
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-300 font-normal">
                Open to remote, hybrid, or on-site roles in India. Working with Python, Django REST Framework, React, Next.js, Tauri desktop apps, and AWS.
              </p>
            </div>

            {/* Direct Channels */}
            <div className="bento-card p-6 space-y-3.5">
              <h3 className="font-display text-lg font-bold text-white mb-4">
                Direct Contact Channels
              </h3>

              {/* Email */}
              <div className="flex items-center justify-between rounded-xl border border-subtle bg-canvas-subtle p-3.5 transition-colors hover:border-blue-400/40">
                <a
                  href={`mailto:${personalInfo.email}`}
                  className="flex items-center gap-3 text-slate-200 hover:text-blue-300 transition-colors"
                >
                  <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-blue-950/60 border border-blue-400/30 text-blue-400">
                    <Mail size={16} />
                  </div>
                  <div>
                    <p className="text-xs text-slate-400 font-medium">Email</p>
                    <p className="text-sm font-semibold text-white">{personalInfo.email}</p>
                  </div>
                </a>
                <button
                  type="button"
                  onClick={() => handleCopy(personalInfo.email, 'email')}
                  className="p-2 text-slate-400 hover:text-white rounded-lg border border-subtle bg-terminal-subtle transition-colors"
                  aria-label="Copy Email"
                >
                  {copiedType === 'email' ? <Check size={14} className="text-blue-400" /> : <Copy size={14} />}
                </button>
              </div>

              {/* Location */}
              <div className="flex items-center gap-3 rounded-xl border border-subtle bg-canvas-subtle p-3.5">
                <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-blue-950/60 border border-blue-400/30 text-blue-400">
                  <MapPin size={16} />
                </div>
                <div>
                  <p className="text-xs text-slate-400 font-medium">Location</p>
                  <p className="text-sm font-semibold text-white">{personalInfo.location}</p>
                </div>
              </div>

              {/* Technical Blog */}
              <div className="flex items-center justify-between rounded-xl border border-subtle bg-canvas-subtle p-3.5 transition-colors hover:border-blue-400/40">
                <a
                  href={personalInfo.blog}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-3 text-slate-200 hover:text-blue-300 transition-colors"
                >
                  <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-blue-950/60 border border-blue-400/30 text-blue-400">
                    <BookOpen size={16} />
                  </div>
                  <div>
                    <p className="text-xs text-slate-400 font-medium">Technical Blog</p>
                    <p className="text-sm font-semibold text-white flex items-center gap-1.5">
                      <span>{personalInfo.blogDisplay || 'blog.bhaveshkapre.in'}</span>
                      <ExternalLink size={12} className="text-slate-400" />
                    </p>
                  </div>
                </a>
                <a
                  href={personalInfo.blog}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-2 text-slate-400 hover:text-white rounded-lg border border-subtle bg-terminal-subtle transition-colors"
                  aria-label="Visit Technical Blog"
                >
                  <ExternalLink size={14} />
                </a>
              </div>
            </div>

            {/* Social Links Card */}
            <div className="bento-card p-5 flex items-center justify-between">
              <span className="text-xs font-semibold text-slate-300">Connect Online:</span>
              <div className="flex items-center gap-2">
                <a
                  href={personalInfo.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex h-9 w-9 items-center justify-center rounded-xl border border-subtle bg-canvas-subtle text-slate-300 hover:border-blue-400/50 hover:text-white transition-colors"
                  aria-label="GitHub"
                >
                  <GithubIcon size={16} />
                </a>
                <a
                  href={personalInfo.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex h-9 w-9 items-center justify-center rounded-xl border border-subtle bg-canvas-subtle text-slate-300 hover:border-blue-400/50 hover:text-white transition-colors"
                  aria-label="LinkedIn"
                >
                  <LinkedinIcon size={16} />
                </a>
                <a
                  href={personalInfo.blog}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex h-9 w-9 items-center justify-center rounded-xl border border-subtle bg-canvas-subtle text-slate-300 hover:border-blue-400/50 hover:text-white transition-colors"
                  aria-label="Technical Blog"
                  title="Technical Blog (blog.bhaveshkapre.in)"
                >
                  <BookOpen size={16} />
                </a>
              </div>
            </div>
          </motion.div>

          {/* Right Column: Contact Message Form */}
          <motion.div
            className="bento-card p-6 sm:p-8"
            initial={{ opacity: 0, x: 20 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.5, delay: 0.15, ease: 'easeOut' }}
          >
            <h3 className="font-display text-xl sm:text-2xl font-bold text-white">
              Send a Direct Message
            </h3>
            <p className="mt-1 text-xs sm:text-sm text-slate-400">
              Fill out this quick form to dispatch a pre-filled email directly.
            </p>

            {formSent && (
              <div role="status" className="mt-4 rounded-xl border border-blue-500/30 bg-blue-950/40 p-4 text-xs font-semibold text-blue-200 flex items-center gap-2">
                <Check size={16} />
                <span>Your default email client opened with the pre-filled message.</span>
              </div>
            )}

            <form onSubmit={handleSubmit(onSubmit)} className="mt-6 space-y-4" noValidate>
              <div className="grid sm:grid-cols-2 gap-4">
                <div>
                  <label htmlFor="name" className="block text-xs font-semibold text-slate-300 mb-1.5">
                    Your Name <span aria-hidden="true">*</span>
                  </label>
                  <input
                    id="name"
                    type="text"
                    autoComplete="name"
                    enterKeyHint="next"
                    required
                    aria-invalid={errors.name ? 'true' : undefined}
                    aria-describedby={errors.name ? 'contact-name-error' : undefined}
                    {...register('name', { required: 'Name is required' })}
                    placeholder="e.g. Rahul Sharma"
                    className="w-full rounded-xl border border-subtle bg-canvas-subtle px-3.5 py-2.5 text-sm text-white placeholder-slate-500 focus:border-blue-400 transition-colors"
                  />
                  {errors.name && (
                    <p id="contact-name-error" className="mt-1 text-xs text-rose-400">
                      {errors.name.message}
                    </p>
                  )}
                </div>

                <div>
                  <label htmlFor="email" className="block text-xs font-semibold text-slate-300 mb-1.5">
                    Your Email <span aria-hidden="true">*</span>
                  </label>
                  <input
                    id="email"
                    type="email"
                    autoComplete="email"
                    autoCorrect="off"
                    autoCapitalize="none"
                    spellCheck={false}
                    enterKeyHint="next"
                    required
                    aria-invalid={errors.email ? 'true' : undefined}
                    aria-describedby={errors.email ? 'contact-email-error' : undefined}
                    {...register('email', {
                      required: 'Email is required',
                      pattern: { value: /^\S+@\S+$/i, message: 'Valid email required' },
                    })}
                    placeholder="e.g. rahul@company.com"
                    className="w-full rounded-xl border border-subtle bg-canvas-subtle px-3.5 py-2.5 text-sm text-white placeholder-slate-500 focus:border-blue-400 transition-colors"
                  />
                  {errors.email && (
                    <p id="contact-email-error" className="mt-1 text-xs text-rose-400">
                      {errors.email.message}
                    </p>
                  )}
                </div>
              </div>

              <div>
                <label htmlFor="subject" className="block text-xs font-semibold text-slate-300 mb-1.5">
                  Subject / Position
                </label>
                <input
                  id="subject"
                  type="text"
                  enterKeyHint="next"
                  {...register('subject')}
                  placeholder="e.g. Backend Engineer Opportunity"
                  className="w-full rounded-xl border border-subtle bg-canvas-subtle px-3.5 py-2.5 text-sm text-white placeholder-slate-500 focus:border-blue-400 transition-colors"
                />
              </div>

              <div>
                <label htmlFor="message" className="block text-xs font-semibold text-slate-300 mb-1.5">
                  Message <span aria-hidden="true">*</span>
                </label>
                <textarea
                  id="message"
                  rows={5}
                  enterKeyHint="done"
                  required
                  aria-invalid={errors.message ? 'true' : undefined}
                  aria-describedby={errors.message ? 'contact-message-error' : undefined}
                  {...register('message', { required: 'Message is required' })}
                  placeholder="Share details about your team, stack, or role..."
                  className="w-full rounded-xl border border-subtle bg-canvas-subtle px-3.5 py-2.5 text-sm text-white placeholder-slate-500 focus:border-blue-400 transition-colors resize-y"
                />
                {errors.message && (
                  <p id="contact-message-error" className="mt-1 text-xs text-rose-400">
                    {errors.message.message}
                  </p>
                )}
              </div>

              <button
                type="submit"
                disabled={isSubmitting}
                className="cta-primary w-full !py-3 font-semibold text-sm"
              >
                <Send size={15} />
                <span>{isSubmitting ? 'Opening Mail Client...' : 'Send Message'}</span>
              </button>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
}