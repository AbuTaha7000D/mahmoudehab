'use client';

import React from 'react';
import { skillGroupsData } from '@/data/skills';
import { Cpu, CheckCircle2, BarChart3, Database, Code2, Terminal } from 'lucide-react';

const groupIcons: Record<string, React.ReactNode> = {
  'data-analysis': <BarChart3 className="w-4 h-4 text-[var(--accent-cyan)]" />,
  'data-engineering': <Database className="w-4 h-4 text-[var(--accent-violet)]" />,
  'programming-engineering': <Code2 className="w-4 h-4 text-[var(--accent-emerald)]" />,
  'systems-infrastructure': <Terminal className="w-4 h-4 text-[var(--accent-amber)]" />,
};

const groupBorderAccent: Record<string, string> = {
  'data-analysis': 'border-l-4 border-l-[var(--accent-cyan)]',
  'data-engineering': 'border-l-4 border-l-[var(--accent-violet)]',
  'programming-engineering': 'border-l-4 border-l-[var(--accent-emerald)]',
  'systems-infrastructure': 'border-l-4 border-l-[var(--border-subtle)]',
};

const categoryColor: Record<string, string> = {
  'data-analysis': 'text-[var(--accent-cyan)]',
  'data-engineering': 'text-[var(--accent-violet)]',
  'programming-engineering': 'text-[var(--accent-emerald)]',
  'systems-infrastructure': 'text-[var(--text-secondary)]',
};

export function StackArchitectureMap() {
  return (
    <section id="skills" className="py-16 md:py-24 border-b border-[var(--border-color)] bg-[var(--bg-primary)]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* Section Header */}
        <div className="mb-12">
          <div className="inline-flex items-center gap-2 px-2.5 py-1 rounded bg-[var(--bg-card)] border border-[var(--border-color)] text-xs font-mono-code text-[var(--accent-cyan)] mb-3">
            <Cpu className="w-3.5 h-3.5" />
            <span>SKILLS & PROFICIENCIES</span>
          </div>
          <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-[var(--text-primary)]">
            Technical Stack & Capabilities
          </h2>
          <p className="text-sm text-[var(--text-secondary)] mt-1 max-w-2xl">
            Prioritized by practical application: Data Analysis first, Data Engineering second, Programming and Automation third, with Systems & Linux as a supporting technical foundation.
          </p>
        </div>

        {/* Skills Groups Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {skillGroupsData.map((group) => {
            const isSupporting = group.id === 'systems-infrastructure';
            return (
              <div
                key={group.id}
                className={`bg-[var(--bg-card)] border border-[var(--border-color)] ${
                  groupBorderAccent[group.id] || ''
                } rounded-xl p-6 shadow-sm flex flex-col justify-between hover:shadow-md transition-shadow`}
              >
                <div>
                  <div className="border-b border-[var(--border-color)] pb-3 mb-4 flex items-start justify-between gap-2">
                    <div>
                      <div className="flex items-center gap-2 mb-1">
                        {groupIcons[group.id]}
                        <h3 className={`font-mono-code text-xs font-bold tracking-wider ${categoryColor[group.id]}`}>
                          {group.category}
                        </h3>
                      </div>
                      <p className="text-xs text-[var(--text-secondary)] leading-relaxed">
                        {group.description}
                      </p>
                    </div>

                    {isSupporting && (
                      <span className="px-2 py-0.5 rounded bg-[var(--bg-primary)] border border-[var(--border-color)] text-[10px] font-mono-code text-[var(--text-muted)] whitespace-nowrap">
                        SUPPORTING
                      </span>
                    )}
                  </div>

                  <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                    {group.skills.map((skill) => (
                      <li
                        key={skill}
                        className="flex items-center gap-2 text-xs text-[var(--text-primary)] font-mono-code p-1.5 rounded bg-[var(--bg-primary)]/50 border border-[var(--border-color)]/60"
                      >
                        <CheckCircle2 className="w-3.5 h-3.5 text-[var(--accent-emerald)] flex-shrink-0" />
                        <span className="truncate">{skill}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
}

