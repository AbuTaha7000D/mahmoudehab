'use client';

import React from 'react';
import { leadershipData, volunteerData } from '@/data/experience';
import { Award, CheckCircle2, Calendar, ShieldCheck, Flag } from 'lucide-react';

export function LeadershipSection() {
  const mainAchievement = leadershipData[0];

  return (
    <section id="leadership" className="py-16 md:py-24 border-b border-[var(--border-color)] bg-[var(--bg-primary)]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* Section Header */}
        <div className="mb-12">
          <div className="inline-flex items-center gap-2 px-2.5 py-1 rounded bg-[var(--bg-card)] border border-[var(--border-color)] text-xs font-mono-code text-[var(--accent-cyan)] mb-3">
            <Award className="w-3.5 h-3.5" />
            <span>LEADERSHIP & HIGHLIGHTS</span>
          </div>
          <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-[var(--text-primary)]">
            Leadership & Community Achievements
          </h2>
          <p className="text-sm text-[var(--text-secondary)] mt-1 max-w-2xl">
            Demonstrated initiative in student community building, operational governance, and technical event operations.
          </p>
        </div>

        {/* Prominent Featured Card: IEEE PSU Student Branch Relaunch */}
        {mainAchievement && (
          <div className="bg-[var(--bg-card)] border border-[var(--border-color)] rounded-xl p-6 sm:p-8 shadow-sm hover:border-[var(--border-accent)] transition-all mb-8">
            <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 pb-6 mb-6 border-b border-[var(--border-color)]">
              <div className="space-y-1.5">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="px-2.5 py-0.5 rounded bg-[var(--accent-cyan)]/10 text-[var(--accent-cyan)] border border-[var(--accent-cyan)]/20 font-mono-code text-xs font-bold">
                    FOUNDING RELAUNCH TEAM (2023)
                  </span>
                  <span className="px-2.5 py-0.5 rounded bg-emerald-500/10 text-emerald-500 border border-emerald-500/20 font-mono-code text-xs font-bold">
                    BOARD SECRETARY
                  </span>
                </div>
                <h3 className="text-xl sm:text-2xl font-bold text-[var(--text-primary)] pt-1">
                  {mainAchievement.title}
                </h3>
                <p className="text-sm font-semibold text-[var(--accent-cyan)]">
                  {mainAchievement.role} — {mainAchievement.organization}
                </p>
              </div>

              <div className="flex items-center gap-1.5 text-xs font-mono-code text-[var(--text-muted)] bg-[var(--bg-primary)] px-3 py-1.5 rounded border border-[var(--border-color)] self-start lg:self-auto">
                <Calendar className="w-3.5 h-3.5 text-[var(--accent-cyan)]" />
                <span>{mainAchievement.year}</span>
              </div>
            </div>

            {/* Core Achievement Narrative */}
            <div className="p-4 rounded-lg bg-[var(--bg-primary)] border border-[var(--border-color)] mb-6">
              <p className="text-sm text-[var(--text-primary)] leading-relaxed italic font-mono-code">
                &ldquo;{mainAchievement.description}&rdquo;
              </p>
            </div>

            {/* Key Pillars */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {mainAchievement.highlights.map((item, idx) => {
                const [label, ...rest] = item.split(': ');
                const text = rest.join(': ');
                return (
                  <div
                    key={idx}
                    className="p-4 rounded-lg bg-[var(--bg-primary)]/50 border border-[var(--border-color)]/70 flex items-start gap-3"
                  >
                    <CheckCircle2 className="w-4 h-4 text-[var(--accent-emerald)] flex-shrink-0 mt-0.5" />
                    <div className="text-xs leading-relaxed">
                      <span className="font-bold text-[var(--text-primary)] font-mono-code block mb-0.5">
                        {label}
                      </span>
                      <span className="text-[var(--text-secondary)]">{text}</span>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        )}

        {/* Additional Technical Event Volunteering */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {volunteerData.map((role) => (
            <div
              key={role.id}
              className="bg-[var(--bg-card)] border border-[var(--border-color)] rounded-xl p-6 shadow-sm flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between pb-3 mb-3 border-b border-[var(--border-color)] font-mono-code text-xs">
                  <span className="text-[var(--accent-cyan)] font-bold flex items-center gap-1.5">
                    <Flag className="w-3.5 h-3.5" />
                    TECHNICAL EVENT VOLUNTEER
                  </span>
                  <span className="text-[var(--text-muted)]">{role.period}</span>
                </div>

                <h4 className="text-base font-bold text-[var(--text-primary)] mb-1">
                  {role.organization}
                </h4>
                <p className="text-xs text-[var(--text-secondary)] leading-relaxed mt-2">
                  {role.summary}
                </p>
              </div>

              <div className="mt-4 pt-3 border-t border-[var(--border-color)]/60 flex items-center gap-2 text-[11px] font-mono-code text-[var(--text-muted)]">
                <ShieldCheck className="w-3.5 h-3.5 text-[var(--accent-emerald)]" />
                <span>On-site technical support & event operations</span>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
