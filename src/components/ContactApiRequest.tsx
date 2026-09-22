'use client';

import React, { useState } from 'react';
import { profileData } from '@/data/profile';
import { Terminal, Send, CheckCircle2, Mail, Code2, MapPin, Phone, BarChart3 } from 'lucide-react';

function LinkedinIcon({ className }: { className?: string }) {
  return (
    <svg className={className || 'w-4 h-4'} fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
      <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.46 10.9v8.37H9.25V10.9H6.46M7.86 6.5a1.62 1.62 0 0 0-1.63 1.62c0 .9.73 1.63 1.63 1.63.9 0 1.63-.73 1.63-1.63 0-.9-.73-1.62-1.63-1.62Z" />
    </svg>
  );
}

type FormStatus = 'idle' | 'submitting' | 'success' | 'error';


export function ContactApiRequest() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: '',
  });
  const [status, setStatus] = useState<FormStatus>('idle');
  const [errorMessage, setErrorMessage] = useState('');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.email || !formData.message) return;

    setStatus('submitting');
    setErrorMessage('');
    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData),
      });

      if (res.ok) {
        setStatus('success');
        setFormData({ name: '', email: '', subject: '', message: '' });
      } else {
        const data = await res.json().catch(() => null);
        setStatus('error');
        setErrorMessage(data?.error || 'Something went wrong. Please try again.');
      }
    } catch {
      setStatus('error');
      setErrorMessage('Network error. Please check your connection and try again.');
    }
  };

  return (
    <section id="contact" className="py-16 md:py-24 border-b border-[var(--border-color)] bg-[var(--bg-primary)]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* Section Header */}
        <div className="mb-12 text-center max-w-2xl mx-auto">
          <div className="inline-flex items-center gap-2 px-2.5 py-1 rounded bg-[var(--bg-card)] border border-[var(--border-color)] text-xs font-mono-code text-[var(--accent-cyan)] mb-3">
            <Terminal className="w-3.5 h-3.5" />
            <span>CONTACT & INQUIRIES</span>
          </div>
          <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-[var(--text-primary)]">
            Let&apos;s Connect
          </h2>
          <p className="text-sm text-[var(--text-secondary)] mt-1">
            Open to entry-level Data Analyst & Data Engineer opportunities. Reach out via direct channels or send a message below.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">

          {/* Left Column: Direct Links & Contact Info */}
          <div className="lg:col-span-5 space-y-6">
            <div className="bg-[var(--bg-card)] border border-[var(--border-color)] rounded-xl p-6 shadow-sm space-y-3.5">
              <h3 className="font-mono-code text-xs font-bold text-[var(--accent-cyan)] uppercase tracking-wider">
                DIRECT CHANNELS
              </h3>

              {/* Email */}
              <a
                href={`mailto:${profileData.email}`}
                className="flex items-center gap-3 p-3 rounded bg-[var(--bg-primary)] border border-[var(--border-color)] hover:border-[var(--border-accent)] transition-all group"
              >
                <Mail className="w-4 h-4 text-[var(--accent-emerald)] flex-shrink-0" />
                <div className="min-w-0">
                  <span className="text-[var(--text-muted)] block text-[10px] font-mono-code">EMAIL</span>
                  <span className="text-[var(--text-primary)] font-bold group-hover:text-[var(--accent-cyan)] text-xs break-all">
                    {profileData.email}
                  </span>
                </div>
              </a>

              {/* GitHub */}
              <a
                href={profileData.github}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-3 p-3 rounded bg-[var(--bg-primary)] border border-[var(--border-color)] hover:border-[var(--border-accent)] transition-all group"
              >
                <Code2 className="w-4 h-4 text-[var(--accent-violet)] flex-shrink-0" />
                <div className="min-w-0">
                  <span className="text-[var(--text-muted)] block text-[10px] font-mono-code">GITHUB</span>
                  <span className="text-[var(--text-primary)] font-bold group-hover:text-[var(--accent-violet)] text-xs break-all">
                    github.com/AbuTaha7000D
                  </span>
                </div>
              </a>

              {/* LinkedIn */}
              <a
                href={profileData.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-3 p-3 rounded bg-[var(--bg-primary)] border border-[var(--border-color)] hover:border-[var(--border-accent)] transition-all group"
              >
                <LinkedinIcon className="w-4 h-4 text-blue-500 flex-shrink-0" />
                <div className="min-w-0">
                  <span className="text-[var(--text-muted)] block text-[10px] font-mono-code">LINKEDIN</span>
                  <span className="text-[var(--text-primary)] font-bold group-hover:text-blue-500 text-xs break-all">
                    linkedin.com/in/abutaha7000d
                  </span>
                </div>
              </a>


              {/* Kaggle */}
              <a
                href={profileData.kaggle}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-3 p-3 rounded bg-[var(--bg-primary)] border border-[var(--border-color)] hover:border-[var(--border-accent)] transition-all group"
              >
                <BarChart3 className="w-4 h-4 text-[var(--accent-cyan)] flex-shrink-0" />
                <div className="min-w-0">
                  <span className="text-[var(--text-muted)] block text-[10px] font-mono-code">KAGGLE</span>
                  <span className="text-[var(--text-primary)] font-bold group-hover:text-[var(--accent-cyan)] text-xs break-all">
                    kaggle.com/abutaha7000d
                  </span>
                </div>
              </a>

              {/* Location */}
              <div className="flex items-center gap-3 p-3 rounded bg-[var(--bg-primary)] border border-[var(--border-color)]">
                <MapPin className="w-4 h-4 text-[var(--accent-emerald)] flex-shrink-0" />
                <div className="min-w-0">
                  <span className="text-[var(--text-muted)] block text-[10px] font-mono-code">LOCATION</span>
                  <span className="text-[var(--text-primary)] font-bold text-xs break-all">{profileData.location}</span>
                </div>
              </div>

              {/* Phone */}
              <div className="flex items-center gap-3 p-3 rounded bg-[var(--bg-primary)] border border-[var(--border-color)]">
                <Phone className="w-4 h-4 text-[var(--accent-amber)] flex-shrink-0" />
                <div className="min-w-0">
                  <span className="text-[var(--text-muted)] block text-[10px] font-mono-code">PHONE</span>
                  <span className="text-[var(--text-primary)] font-bold text-xs break-all">{profileData.phone}</span>
                </div>
              </div>
            </div>
          </div>


          {/* Right Column: Contact Form */}
          <div className="lg:col-span-7">
            <div className="bg-[var(--bg-terminal)] border border-[var(--border-color)] rounded-xl overflow-hidden shadow-lg font-mono-code text-xs">
              <div className="px-4 py-3 bg-[var(--terminal-header)] border-b border-[var(--border-color)] flex items-center justify-between">
                <span className="text-[11px] text-[var(--text-muted)]">POST /api/contact</span>
                <span className="text-[10px] px-2 py-0.5 rounded bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 font-bold">
                  JSON PAYLOAD
                </span>
              </div>

              <form onSubmit={handleSubmit} className="p-6 space-y-4 bg-slate-950 text-slate-200">
                <div>
                  <label className="block text-slate-400 text-[11px] mb-1.5 font-bold" htmlFor="contact-name">
                    &quot;name&quot; :
                  </label>
                  <input
                    id="contact-name"
                    type="text"
                    required
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    placeholder="Your name"
                    autoComplete="name"
                    className="w-full px-3.5 py-2.5 rounded bg-slate-900 border border-slate-800 text-slate-200 placeholder-slate-600 focus:outline-none focus:border-cyan-500 transition-colors"
                  />
                </div>

                <div>
                  <label className="block text-slate-400 text-[11px] mb-1.5 font-bold" htmlFor="contact-email">
                    &quot;email&quot; :
                  </label>
                  <input
                    id="contact-email"
                    type="email"
                    required
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    placeholder="you@example.com"
                    autoComplete="email"
                    className="w-full px-3.5 py-2.5 rounded bg-slate-900 border border-slate-800 text-slate-200 placeholder-slate-600 focus:outline-none focus:border-cyan-500 transition-colors"
                  />
                </div>

                <div>
                  <label className="block text-slate-400 text-[11px] mb-1.5 font-bold" htmlFor="contact-subject">
                    &quot;subject&quot; :
                  </label>
                  <input
                    id="contact-subject"
                    type="text"
                    value={formData.subject}
                    onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                    placeholder="Optional subject"
                    className="w-full px-3.5 py-2.5 rounded bg-slate-900 border border-slate-800 text-slate-200 placeholder-slate-600 focus:outline-none focus:border-cyan-500 transition-colors"
                  />
                </div>

                <div>
                  <label className="block text-slate-400 text-[11px] mb-1.5 font-bold" htmlFor="contact-message">
                    &quot;message&quot; :
                  </label>
                  <textarea
                    id="contact-message"
                    required
                    rows={4}
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    placeholder="Tell me about the role or project..."
                    autoComplete="off"
                    className="w-full px-3.5 py-2.5 rounded bg-slate-900 border border-slate-800 text-slate-200 placeholder-slate-600 focus:outline-none focus:border-cyan-500 transition-colors resize-none"
                  />
                </div>

                <div className="pt-2 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3">
                  <button
                    type="submit"
                    disabled={status === 'submitting'}
                    className="px-5 py-3 rounded bg-cyan-500 text-slate-950 font-bold flex items-center gap-2 hover:bg-cyan-400 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                  >
                    <Send className="w-4 h-4" />
                    <span>{status === 'submitting' ? 'SENDING...' : 'SEND MESSAGE'}</span>
                  </button>

                  {status === 'success' && (
                    <span className="text-emerald-400 font-bold flex items-center gap-1.5 text-xs" role="status">
                      <CheckCircle2 className="w-4 h-4" />
                      MESSAGE SENT — THANKS!
                    </span>
                  )}
                  {status === 'error' && (
                    <span className="text-red-400 font-bold text-xs" role="alert">
                      {errorMessage}
                    </span>
                  )}
                </div>
              </form>
            </div>
          </div>

        </div>

      </div>
    </section>
  );
}
