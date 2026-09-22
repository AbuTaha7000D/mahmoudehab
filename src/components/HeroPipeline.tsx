'use client';

import React from 'react';
import { profileData } from '@/data/profile';
import {
  Database,
  Cpu,
  BarChart3,
  ArrowRight,
  MapPin,
  Mail,
  GitBranch,
  Download,
} from 'lucide-react';

function LinkedinIcon({ className }: { className?: string }) {
  return (
    <svg className={className || 'w-4 h-4'} fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
      <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.46 10.9v8.37H9.25V10.9H6.46M7.86 6.5a1.62 1.62 0 0 0-1.63 1.62c0 .9.73 1.63 1.63 1.63.9 0 1.63-.73 1.63-1.63 0-.9-.73-1.62-1.63-1.62Z" />
    </svg>
  );
}


export function HeroPipeline() {
  return (
    <section id="system" className="relative pt-12 pb-16 md:pt-20 md:pb-24 overflow-hidden border-b border-[var(--border-color)]">
      {/* Grid Pattern Overlay */}
      <div className="absolute inset-0 bg-grid-pattern opacity-60 pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">

        {/* Terminal Header Metadata Tag */}
        <div className="flex items-center justify-between mb-8 max-w-3xl">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded bg-[var(--bg-card)] border border-[var(--border-color)] text-xs font-mono-code text-[var(--accent-cyan)]">
            <Database className="w-3.5 h-3.5" />
            <span>DATA ANALYSIS & ENGINEERING // PORTFOLIO</span>
          </div>
          <div className="hidden sm:flex items-center gap-4 text-xs font-mono-code text-[var(--text-muted)]">
            <span className="flex items-center gap-1.5">
              <MapPin className="w-3.5 h-3.5 text-[var(--accent-cyan)]" />
              {profileData.location}
            </span>
            <span className="flex items-center gap-1.5 text-[var(--accent-emerald)]">
              <span className="w-1.5 h-1.5 rounded-full bg-[var(--accent-emerald)] animate-pulse" />
              OPEN TO WORK
            </span>
          </div>
        </div>

        {/* Pipeline / Focus Flow Graphic Header */}
        <div className="w-full max-w-4xl bg-[var(--bg-card)] border border-[var(--border-color)] rounded-lg p-4 sm:p-6 mb-12 shadow-sm">
          <div className="flex items-center justify-between border-b border-[var(--border-color)] pb-3 mb-6 font-mono-code text-xs text-[var(--text-muted)]">
            <span>CORE_SPECIALIZATION // WORKFLOW_FOCUS</span>
            <span className="text-[var(--accent-emerald)] flex items-center gap-1">
              <span className="w-1.5 h-1.5 rounded-full bg-[var(--accent-emerald)] animate-ping" />
              ACTIVE
            </span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 sm:gap-4 relative">
            {/* Card 1: Data Analysis */}
            <div className="flex flex-col items-center text-center p-4 rounded bg-[var(--bg-primary)] border border-[var(--border-color)] hover:border-[var(--border-accent)] transition-all group">
              <div className="w-10 h-10 rounded-full bg-[var(--accent-cyan)]/10 border border-[var(--accent-cyan)]/30 flex items-center justify-center text-[var(--accent-cyan)] mb-2 group-hover:scale-110 transition-transform">
                <BarChart3 className="w-5 h-5" />
              </div>
              <span className="font-mono-code text-xs text-[var(--accent-cyan)] font-bold">DATA ANALYSIS</span>
              <span className="font-mono-code text-[11px] text-[var(--text-muted)] mt-1">
                Cleaning, EDA & Insights
              </span>
            </div>

            {/* Connecting Connector Line 1 */}
            <div className="absolute top-1/2 left-[30%] w-[8%] h-[2px] bg-gradient-to-r from-[var(--accent-cyan)] to-[var(--accent-violet)] -translate-y-1/2 hidden sm:block">
              <div className="w-2 h-2 rounded-full bg-[var(--accent-cyan)] animate-ping absolute -top-[3px] left-[50%]" />
            </div>

            {/* Card 2: Data Engineering */}
            <div className="flex flex-col items-center text-center p-4 rounded bg-[var(--bg-primary)] border border-[var(--border-color)] hover:border-[var(--border-accent)] transition-all group">
              <div className="w-10 h-10 rounded-full bg-[var(--accent-violet)]/10 border border-[var(--accent-violet)]/30 flex items-center justify-center text-[var(--accent-violet)] mb-2 group-hover:scale-110 transition-transform">
                <Database className="w-5 h-5" />
              </div>
              <span className="font-mono-code text-xs text-[var(--accent-violet)] font-bold">DATA ENGINEERING</span>
              <span className="font-mono-code text-[11px] text-[var(--text-muted)] mt-1">
                Pipelines, ETL & Schemas
              </span>
            </div>

            {/* Connecting Connector Line 2 */}
            <div className="absolute top-1/2 left-[64%] w-[8%] h-[2px] bg-gradient-to-r from-[var(--accent-violet)] to-[var(--accent-emerald)] -translate-y-1/2 hidden sm:block">
              <div className="w-2 h-2 rounded-full bg-[var(--accent-emerald)] animate-ping absolute -top-[3px] left-[50%]" />
            </div>

            {/* Card 3: Python & SQL */}
            <div className="flex flex-col items-center text-center p-4 rounded bg-[var(--bg-primary)] border border-[var(--border-color)] hover:border-[var(--border-accent)] transition-all group">
              <div className="w-10 h-10 rounded-full bg-[var(--accent-emerald)]/10 border border-[var(--accent-emerald)]/30 flex items-center justify-center text-[var(--accent-emerald)] mb-2 group-hover:scale-110 transition-transform">
                <Cpu className="w-5 h-5" />
              </div>
              <span className="font-mono-code text-xs text-[var(--accent-emerald)] font-bold">PYTHON & SQL</span>
              <span className="font-mono-code text-[11px] text-[var(--text-muted)] mt-1">
                Transformation & Automation
              </span>
            </div>
          </div>
        </div>

        {/* Hero Main Content */}
        <div className="max-w-3xl space-y-6">
          <div className="inline-block">
            <span className="font-mono-code text-xs px-2.5 py-1 rounded bg-[var(--bg-card)] border border-[var(--border-color)] text-[var(--accent-cyan)] font-semibold tracking-wider">
              {profileData.role}
            </span>
          </div>

          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight text-[var(--text-primary)]">
            Mahmoud Ehab
          </h1>

          <p className="text-lg sm:text-xl text-[var(--text-primary)] font-medium leading-relaxed">
            Data Analyst & Data Engineer focused on Python, SQL, data processing workflows, ETL pipelines, and automation.
          </p>

          <p className="text-sm text-[var(--text-secondary)] leading-relaxed">
            I work with structured datasets to perform data cleaning, exploratory analysis, and data transformation, while engineering reliable ingestion workflows and automating tasks. My background in Computer & Control Engineering provides strong technical fundamentals in software systems and Linux.
          </p>

          {/* CTAs */}
          <div className="pt-2 flex flex-wrap items-center gap-4">
            <a
              href="#projects"
              className="px-5 py-3 rounded bg-[var(--accent-cyan)] text-white dark:text-slate-950 font-mono-code text-xs font-bold flex items-center gap-2 hover:opacity-90 transition-opacity focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-[var(--accent-cyan)]"
            >
              <span>VIEW PROJECTS</span>
              <ArrowRight className="w-4 h-4" />
            </a>

            <a
              href="/cv/Mahmoud_Ehab_CV_2026.pdf"
              download
              className="px-5 py-3 rounded bg-[var(--bg-card)] border border-[var(--border-color)] text-[var(--text-primary)] hover:border-[var(--border-accent)] font-mono-code text-xs font-semibold flex items-center gap-2 transition-all focus:outline-none focus:ring-2 focus:ring-[var(--accent-cyan)]"
            >
              <Download className="w-3.5 h-3.5 text-[var(--accent-emerald)]" />
              <span>DOWNLOAD CV</span>
            </a>
          </div>

          {/* Social and Profile Links */}
          <div className="pt-2 flex flex-wrap items-center gap-4 font-mono-code text-xs text-[var(--text-muted)]">
            <a
              href={profileData.github}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-1.5 hover:text-[var(--accent-cyan)] transition-colors"
            >
              <GitBranch className="w-4 h-4 text-[var(--accent-violet)]" />
              <span>GitHub</span>
            </a>
            <a
              href={profileData.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-1.5 hover:text-[var(--accent-cyan)] transition-colors"
            >
              <LinkedinIcon className="w-4 h-4 text-blue-500" />
              <span>LinkedIn</span>
            </a>

            <a
              href={profileData.kaggle}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-1.5 hover:text-[var(--accent-cyan)] transition-colors"
            >
              <BarChart3 className="w-4 h-4 text-[var(--accent-cyan)]" />
              <span>Kaggle</span>
            </a>
            <a
              href={`mailto:${profileData.email}`}
              className="flex items-center gap-1.5 hover:text-[var(--accent-cyan)] transition-colors"
            >
              <Mail className="w-4 h-4 text-[var(--accent-emerald)]" />
              <span>Email</span>
            </a>
          </div>
        </div>

      </div>
    </section>
  );
}

