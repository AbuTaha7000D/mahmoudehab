import type { ReactNode } from 'react';
import { skillGroupsData } from '@/data/skills';
import { SectionHeader } from '@/components/SectionHeader';
import { Panel, PanelHeader } from '@/components/primitives';
import {
  CheckCircle2,
  BarChart3,
  Database,
  Code2,
  Terminal,
} from 'lucide-react';

const groupIcons: Record<string, ReactNode> = {
  'data-analysis': <BarChart3 className="w-4 h-4 text-accent" />,
  'data-engineering': <Database className="w-4 h-4 text-accent" />,
  'programming-engineering': <Code2 className="w-4 h-4 text-accent" />,
  'systems-infrastructure': <Terminal className="w-4 h-4 text-accent" />,
};

const groupBorderAccent: Record<string, string> = {
  'data-analysis': 'border-l-4 border-l-[var(--accent-cyan)]',
  'data-engineering': 'border-l-4 border-l-[var(--accent-violet)]',
  'programming-engineering': 'border-l-4 border-l-[var(--accent-emerald)]',
  'systems-infrastructure': 'border-l-4 border-l-[var(--border-subtle)]',
};

export function StackArchitectureMap() {
  return (
    <section
      id="skills"
      className="py-16 md:py-24 border-b border-line bg-surface"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeader
          index="03 / 08"
          stage="TOOLS"
          schema="SELECT tool, category FROM stack"
          title="Technical Stack & Capabilities"
          description="Prioritized by practical application: Data Analysis first, Data Engineering second, Programming and Automation third, with Systems & Linux as a supporting technical foundation."
        />

        <div className="mt-10 grid grid-cols-1 md:grid-cols-2 gap-6">
          {skillGroupsData.map((group) => {
            const isSupporting = group.id === 'systems-infrastructure';
            return (
              <Panel
                key={group.id}
                className={`overflow-hidden hover-lift ${groupBorderAccent[group.id] || ''}`}
              >
                <PanelHeader
                  title={group.category}
                  meta={isSupporting ? 'supporting' : undefined}
                  right={groupIcons[group.id]}
                />
                <div className="p-4 sm:p-5">
                  <p className="text-xs text-muted leading-relaxed mb-4">
                    {group.description}
                  </p>
                  <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                    {group.skills.map((skill) => (
                      <li
                        key={skill}
                        className="flex items-center gap-2 text-xs text-primary mono p-1.5 rounded bg-soft border border-soft"
                      >
                        <CheckCircle2 className="w-3.5 h-3.5 text-accent flex-shrink-0" />
                        <span>{skill}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </Panel>
            );
          })}
        </div>
      </div>
    </section>
  );
}
