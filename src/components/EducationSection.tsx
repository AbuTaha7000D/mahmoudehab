'use client';

import React from 'react';
import { educationData, certificationData } from '@/data/experience';
import { GraduationCap, Award, ExternalLink, BookOpen } from 'lucide-react';

export function EducationSection() {
  return (
    <section id="education" className="py-16 md:py-24 border-b border-[var(--border-color)] bg-[var(--bg-primary)]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* Section Header */}
        <div className="mb-12">
          <div className="inline-flex items-center gap-2 px-2.5 py-1 rounded bg-[var(--bg-card)] border border-[var(--border-color)] text-xs font-mono-code text-[var(--accent-cyan)] mb-3">
            <GraduationCap className="w-3.5 h-3.5" />
            <span>EDUCATION & CREDENTIALS</span>
          </div>
          <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-[var(--text-primary)]">
            Education & Certifications
          </h2>
          <p className="text-sm text-[var(--text-secondary)] mt-1 max-w-2xl">
            Engineering degree from Port Said University and professional technical certifications.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">

          {/* Education Column */}
          <div className="lg:col-span-6 bg-[var(--bg-card)] border border-[var(--border-color)] rounded-xl p-6 sm:p-7 shadow-sm flex flex-col justify-between">
            <div>
              <h3 className="font-mono-code text-xs font-bold text-[var(--accent-cyan)] tracking-wider border-b border-[var(--border-color)] pb-3 mb-5 flex items-center gap-2">
                <GraduationCap className="w-4 h-4" />
                ACADEMIC DEGREE
              </h3>

              {educationData.map((edu) => (
                <div key={edu.id} className="space-y-4">
                  <div>
                    <h4 className="text-lg font-bold text-[var(--text-primary)]">{edu.degree}</h4>
                    <p className="text-sm font-semibold text-[var(--accent-violet)] mt-0.5">{edu.major}</p>
                    <p className="text-xs font-mono-code text-[var(--text-muted)] mt-1">
                      {edu.institution} • {edu.period}
                    </p>
                  </div>

                  {edu.project && (
                    <div className="p-4 rounded-lg bg-[var(--bg-primary)] border border-[var(--border-color)]">
                      <p className="text-[10px] uppercase font-mono-code tracking-wider text-[var(--accent-cyan)] font-bold mb-1">
                        Graduation Project
                      </p>
                      <p className="text-sm font-semibold text-[var(--text-primary)]">{edu.project}</p>
                    </div>
                  )}

                  <div className="space-y-2">
                    {edu.details?.map((d, i) => (
                      <p key={i} className="text-xs text-[var(--text-secondary)] leading-relaxed">
                        {d}
                      </p>
                    ))}
                  </div>
                </div>
              ))}
            </div>

            <div className="mt-6 pt-4 border-t border-[var(--border-color)]/60 flex items-center gap-2 text-xs font-mono-code text-[var(--text-muted)]">
              <BookOpen className="w-4 h-4 text-[var(--accent-emerald)]" />
              <span>Algorithms • Computer Systems • Software Architecture • Control Engineering</span>
            </div>
          </div>

          {/* Certifications Column */}
          <div className="lg:col-span-6 bg-[var(--bg-card)] border border-[var(--border-color)] rounded-xl p-6 sm:p-7 shadow-sm flex flex-col justify-between">
            <div>
              <h3 className="font-mono-code text-xs font-bold text-[var(--accent-violet)] tracking-wider border-b border-[var(--border-color)] pb-3 mb-5 flex items-center gap-2">
                <Award className="w-4 h-4" />
                PROFESSIONAL CERTIFICATIONS
              </h3>

              <ul className="space-y-3.5">
                {certificationData.map((cert) => (
                  <li
                    key={cert.id}
                    className="border border-[var(--border-color)] rounded-lg p-3.5 bg-[var(--bg-primary)]/50 hover:bg-[var(--bg-primary)] transition-colors flex flex-col gap-1.5"
                  >
                    <div className="flex items-start justify-between gap-3">
                      {cert.link ? (
                        <a
                          href={cert.link}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-sm font-bold text-[var(--text-primary)] hover:text-[var(--accent-cyan)] transition-colors flex items-center gap-1.5 group"
                        >
                          <span>{cert.name}</span>
                          <ExternalLink className="w-3.5 h-3.5 text-[var(--text-muted)] group-hover:text-[var(--accent-cyan)] flex-shrink-0" />
                        </a>
                      ) : (
                        <span className="text-sm font-bold text-[var(--text-primary)]">{cert.name}</span>
                      )}
                    </div>

                    <div className="flex items-center justify-between gap-2 pt-1 font-mono-code">
                      <span className="text-xs text-[var(--text-muted)]">{cert.issuer}</span>
                      <span
                        className={`px-2 py-0.5 rounded text-[10px] font-bold ${
                          cert.status === 'COMPLETED'
                            ? 'bg-emerald-500/10 text-emerald-500 border border-emerald-500/20'
                            : 'bg-amber-500/10 text-amber-500 border border-amber-500/20'
                        }`}
                      >
                        {cert.status === 'COMPLETED' ? 'COMPLETED' : 'IN PROGRESS'}
                      </span>
                    </div>
                  </li>
                ))}
              </ul>
            </div>

            <div className="mt-6 pt-4 border-t border-[var(--border-color)]/60 text-xs font-mono-code text-[var(--text-muted)]">
              <span>Verified credentials with direct certificates on Coursera.</span>
            </div>
          </div>

        </div>

      </div>
    </section>
  );
}

