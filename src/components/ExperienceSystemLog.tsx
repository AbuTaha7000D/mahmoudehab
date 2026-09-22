'use client';

import React, { useState } from 'react';
import { experienceData } from '@/data/experience';
import { Briefcase, MapPin, Calendar, ChevronDown } from 'lucide-react';

export function ExperienceSystemLog() {
  const [expandedId, setExpandedId] = useState<string>(experienceData[0].id);

  return (
    <section id="experience" className="py-16 md:py-24 border-b border-[var(--border-color)] bg-[var(--bg-primary)]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* Section Header */}
        <div className="mb-10">
          <div className="inline-flex items-center gap-2 px-2.5 py-1 rounded bg-[var(--bg-card)] border border-[var(--border-color)] text-xs font-mono-code text-[var(--accent-cyan)] mb-3">
            <Briefcase className="w-3.5 h-3.5" />
            <span>PROFESSIONAL EXPERIENCE</span>
          </div>
          <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-[var(--text-primary)]">
            Experience
          </h2>
          <p className="text-sm text-[var(--text-secondary)] mt-1 max-w-xl">
            Professional work history highlighting transferable operational organization, session data management, and coordination.
          </p>

        </div>

        {/* Experience List */}
        <div className="max-w-4xl mx-auto bg-[var(--bg-card)] border border-[var(--border-color)] rounded-xl overflow-hidden shadow-sm font-mono-code">
          <div className="px-4 py-3 bg-[var(--bg-primary)] border-b border-[var(--border-color)] flex items-center justify-between text-xs text-[var(--text-muted)]">
            <span className="flex items-center gap-2">
              <Briefcase className="w-4 h-4 text-[var(--accent-cyan)]" />
              <span>WORK HISTORY</span>
            </span>
            <span>ENTRIES: {experienceData.length}</span>
          </div>

          <div className="divide-y divide-[var(--border-color)]">
            {experienceData.map((exp) => {
              const isExpanded = expandedId === exp.id;
              return (
                <div key={exp.id} className="transition-colors hover:bg-[var(--bg-card-hover)]">
                  <button
                    onClick={() => setExpandedId(isExpanded ? '' : exp.id)}
                    className="w-full text-left p-5 flex items-start sm:items-center justify-between gap-3 focus:outline-none focus:ring-1 focus:ring-[var(--accent-cyan)]"
                    aria-expanded={isExpanded}
                  >
                    <div className="flex items-start sm:items-center gap-3">
                      <ChevronDown
                        className={`w-4 h-4 text-[var(--accent-cyan)] mt-0.5 sm:mt-0 transition-transform ${isExpanded ? 'rotate-180' : ''}`}
                      />
                      <div className="flex flex-col gap-1">
                        <span className="text-sm font-bold text-[var(--text-primary)]">
                          {exp.role} — {exp.company}
                        </span>
                        <span className="flex flex-wrap items-center gap-3 text-xs text-[var(--text-muted)]">
                          <span className="flex items-center gap-1">
                            <MapPin className="w-3 h-3" /> {exp.location}
                          </span>
                          <span className="flex items-center gap-1">
                            <Calendar className="w-3 h-3" /> {exp.period}
                          </span>
                        </span>
                      </div>
                    </div>
                  </button>

                  {isExpanded && (
                    <div className="px-5 pb-6 pt-1 space-y-4 border-t border-dashed border-[var(--border-color)] bg-[var(--bg-primary)]/50 text-sm">
                      <p className="text-[var(--text-secondary)] leading-relaxed">{exp.summary}</p>
                      <ul className="space-y-2">
                        {exp.highlights.map((item, i) => (
                          <li key={i} className="flex items-start gap-2 text-[var(--text-secondary)]">
                            <span className="text-[var(--accent-cyan)] font-mono-code font-bold">→</span>
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>

      </div>
    </section>
  );
}
