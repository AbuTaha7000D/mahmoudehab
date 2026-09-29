'use client';

import React, { useState } from 'react';
import { profileData } from '@/data/profile';
import { LinkedinIcon } from '@/components/icons/LinkedinIcon';
import { SectionHeader } from '@/components/SectionHeader';
import { Panel, PanelHeader } from '@/components/primitives';
import {
  Terminal,
  Send,
  CheckCircle2,
  Mail,
  Code2,
  MapPin,
  Phone,
  BarChart3,
} from 'lucide-react';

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
      // GitHub Pages is a static host — POST directly to Formspree from the browser.
      const res = await fetch('https://formspree.io/f/mzzjknob', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify({
          name: formData.name,
          email: formData.email,
          subject: formData.subject || 'Portfolio contact',
          message: formData.message,
        }),
      });

      if (res.ok) {
        setStatus('success');
        setFormData({ name: '', email: '', subject: '', message: '' });
      } else {
        const data = await res.json().catch(() => null);
        // Formspree returns { errors: [{ message }] }; fall back gracefully.
        const detail =
          data?.errors?.[0]?.message ?? data?.error ?? 'Something went wrong. Please try again.';
        setStatus('error');
        setErrorMessage(detail);
      }
    } catch {
      setStatus('error');
      setErrorMessage('Network error. Please check your connection and try again.');
    }
  };

  return (
    <section
      id="contact"
      className="relative py-16 md:py-24 border-b border-line bg-surface"
    >
      {/* Centered accent blur glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 h-64 w-[36rem] rounded-full bg-accent/10 blur-[120px] pointer-events-none" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeader
          index="08 / 08"
          stage="SINK"
          schema="INSERT INTO contacts (sender, message) VALUES (?, ?)"
          title="Let&apos;s Connect"
          description="Open to entry-level Data Analyst & Data Engineer opportunities. Reach out via direct channels or send a message below."
        />

        <div className="mt-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left Column: Direct Links & Contact Info */}
          <div className="lg:col-span-5">
            <Panel className="overflow-hidden hover-lift">
              <PanelHeader
                title="DIRECT CHANNELS"
                right={<Terminal className="w-4 h-4 text-accent" />}
              />
              <div className="p-6 space-y-3">
                {/* Email */}
                <a
                  href={`mailto:${profileData.email}`}
                  className="flex items-center gap-3 p-3 rounded bg-soft border border-soft hover:border-accent/50 transition-all group"
                >
                  <Mail className="w-4 h-4 text-accent flex-shrink-0" />
                  <div className="min-w-0">
                    <span className="text-faint block text-[10px] font-mono-code">
                      EMAIL
                    </span>
                    <span className="text-primary font-bold group-hover:text-accent text-xs break-all">
                      {profileData.email}
                    </span>
                  </div>
                </a>

                {/* GitHub */}
                <a
                  href={profileData.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-3 p-3 rounded bg-soft border border-soft hover:border-accent/50 transition-all group"
                >
                  <Code2 className="w-4 h-4 text-accent flex-shrink-0" />
                  <div className="min-w-0">
                    <span className="text-faint block text-[10px] font-mono-code">
                      GITHUB
                    </span>
                    <span className="text-primary font-bold group-hover:text-accent text-xs break-all">
                      github.com/AbuTaha7000D
                    </span>
                  </div>
                </a>

                {/* LinkedIn */}
                <a
                  href={profileData.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-3 p-3 rounded bg-soft border border-soft hover:border-accent/50 transition-all group"
                >
                  <LinkedinIcon className="w-4 h-4 text-accent flex-shrink-0" />
                  <div className="min-w-0">
                    <span className="text-faint block text-[10px] font-mono-code">
                      LINKEDIN
                    </span>
                    <span className="text-primary font-bold group-hover:text-accent text-xs break-all">
                      linkedin.com/in/abutaha7000d
                    </span>
                  </div>
                </a>

                {/* Kaggle */}
                <a
                  href={profileData.kaggle}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-3 p-3 rounded bg-soft border border-soft hover:border-accent/50 transition-all group"
                >
                  <BarChart3 className="w-4 h-4 text-accent flex-shrink-0" />
                  <div className="min-w-0">
                    <span className="text-faint block text-[10px] font-mono-code">
                      KAGGLE
                    </span>
                    <span className="text-primary font-bold group-hover:text-accent text-xs break-all">
                      kaggle.com/abutaha7000d
                    </span>
                  </div>
                </a>

                {/* Location */}
                <div className="flex items-center gap-3 p-3 rounded bg-soft border border-soft">
                  <MapPin className="w-4 h-4 text-accent flex-shrink-0" />
                  <div className="min-w-0">
                    <span className="text-faint block text-[10px] font-mono-code">
                      LOCATION
                    </span>
                    <span className="text-primary font-bold text-xs break-all">
                      {profileData.location}
                    </span>
                  </div>
                </div>

                {/* Phone */}
                <div className="flex items-center gap-3 p-3 rounded bg-soft border border-soft">
                  <Phone className="w-4 h-4 text-accent flex-shrink-0" />
                  <div className="min-w-0">
                    <span className="text-faint block text-[10px] font-mono-code">
                      PHONE
                    </span>
                    <span className="text-primary font-bold text-xs break-all">
                      {profileData.phone}
                    </span>
                  </div>
                </div>
              </div>
            </Panel>
          </div>

          {/* Right Column: Contact Form */}
          <div className="lg:col-span-7">
            <div className="rounded-xl border border-line overflow-hidden">
              <PanelHeader
                title="POST /api/contact"
                right={
                  <span className="text-[10px] px-2 py-0.5 rounded bg-[var(--accent-emerald)]/10 text-[var(--accent-emerald)] border border-[var(--accent-emerald)]/20 font-bold">
                    JSON PAYLOAD
                  </span>
                }
              />
              <form
                onSubmit={handleSubmit}
                className="p-6 space-y-4 bg-[var(--bg-terminal)] text-slate-200"
              >
                <div>
                  <label
                    className="block text-slate-400 text-[11px] mb-1.5 font-bold"
                    htmlFor="contact-name"
                  >
                    &quot;name&quot; :
                  </label>
                  <input
                    id="contact-name"
                    type="text"
                    required
                    value={formData.name}
                    onChange={(e) =>
                      setFormData({ ...formData, name: e.target.value })
                    }
                    placeholder="Your name"
                    autoComplete="name"
                    className="w-full px-3.5 py-2.5 rounded bg-slate-900 border border-slate-800 text-slate-200 placeholder-slate-600 focus:outline-none focus:border-cyan-500 transition-colors"
                  />
                </div>

                <div>
                  <label
                    className="block text-slate-400 text-[11px] mb-1.5 font-bold"
                    htmlFor="contact-email"
                  >
                    &quot;email&quot; :
                  </label>
                  <input
                    id="contact-email"
                    type="email"
                    required
                    value={formData.email}
                    onChange={(e) =>
                      setFormData({ ...formData, email: e.target.value })
                    }
                    placeholder="you@example.com"
                    autoComplete="email"
                    className="w-full px-3.5 py-2.5 rounded bg-slate-900 border border-slate-800 text-slate-200 placeholder-slate-600 focus:outline-none focus:border-cyan-500 transition-colors"
                  />
                </div>

                <div>
                  <label
                    className="block text-slate-400 text-[11px] mb-1.5 font-bold"
                    htmlFor="contact-subject"
                  >
                    &quot;subject&quot; :
                  </label>
                  <input
                    id="contact-subject"
                    type="text"
                    value={formData.subject}
                    onChange={(e) =>
                      setFormData({ ...formData, subject: e.target.value })
                    }
                    placeholder="Optional subject"
                    className="w-full px-3.5 py-2.5 rounded bg-slate-900 border border-slate-800 text-slate-200 placeholder-slate-600 focus:outline-none focus:border-cyan-500 transition-colors"
                  />
                </div>

                <div>
                  <label
                    className="block text-slate-400 text-[11px] mb-1.5 font-bold"
                    htmlFor="contact-message"
                  >
                    &quot;message&quot; :
                  </label>
                  <textarea
                    id="contact-message"
                    required
                    rows={4}
                    value={formData.message}
                    onChange={(e) =>
                      setFormData({ ...formData, message: e.target.value })
                    }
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
                    <span>
                      {status === 'submitting' ? 'SENDING...' : 'SEND MESSAGE'}
                    </span>
                  </button>

                  {status === 'success' && (
                    <span
                      className="text-emerald-400 font-bold flex items-center gap-1.5 text-xs"
                      role="status"
                    >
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
