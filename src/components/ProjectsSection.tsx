'use client';

import React, { useState } from 'react';
import { projectsData } from '@/data/projects';
import { Project } from '@/types';
import { ProjectDetailModal } from './ProjectDetailModal';
import { SectionHeader } from '@/components/SectionHeader';
import { Panel, PanelHeader } from '@/components/primitives';
import {
  ArrowUpRight,
  ExternalLink,
  Database,
  Cog,
  ArrowDownToLine,
  LineChart,
} from 'lucide-react';

/** A single row in the INPUT → PROCESS → OUTPUT → RESULT flow diagram. */
function FlowRow({
  icon,
  tag,
  text,
  highlight = false,
}: {
  icon: React.ReactNode;
  tag: string;
  text: string;
  highlight?: boolean;
}) {
  return (
    <div className="flex items-start gap-2">
      <span className={highlight ? 'text-accent' : 'text-faint'}>{icon}</span>
      <div>
        <span className="mono text-[10px] uppercase tracking-[0.16em] text-faint">
          {tag}
        </span>
        <p
          className={
            'text-[13px] leading-relaxed ' +
            (highlight ? 'text-primary font-medium' : 'text-muted')
          }
        >
          {text}
        </p>
      </div>
    </div>
  );
}

/** Animated vertical connector between flow rows. */
function FlowConnector() {
  return (
    <div className="ml-[5px] h-3 w-px relative">
      <svg
        className="absolute inset-0"
        width="1"
        height="100%"
        preserveAspectRatio="none"
      >
        <line
          x1="0.5"
          y1="0"
          x2="0.5"
          y2="100%"
          className="flow-line"
          strokeWidth="1"
        />
      </svg>
    </div>
  );
}

export function ProjectsSection() {
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);

  return (
    <section
      id="projects"
      className="relative py-16 md:py-24 border-b border-line bg-soft"
    >
      <div className="absolute inset-0 data-grid opacity-50" />
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeader
          index="04 / 08"
          stage="OUTPUT"
          schema="SELECT * FROM projects WHERE shipped = true"
          title="Technical Projects & Tools"
          description="Concrete projects demonstrating database modeling, Python CLI utilities, media stream processing, automation, and software engineering."
        />

        <div className="mt-10 grid grid-cols-1 md:grid-cols-2 gap-6">
          {projectsData.map((project) => (
            <Panel
              key={project.id}
              className="overflow-hidden hover-lift flex flex-col"
            >
              <PanelHeader
                title={project.title}
                meta={project.subtitle}
                right={
                  <span className="mono text-[10px] text-faint">
                    {project.id}
                  </span>
                }
              />
              <div className="p-5 flex flex-col gap-4 flex-1">
                <p className="text-muted text-[14px] leading-relaxed">
                  {project.description}
                </p>

                {/* INPUT → PROCESS → OUTPUT → RESULT flow */}
                <div className="rounded-lg border border-soft bg-soft/60 p-4 space-y-3">
                  <FlowRow
                    icon={<Database className="h-3.5 w-3.5" />}
                    tag="input"
                    text={project.problem}
                  />
                  <FlowConnector />
                  <FlowRow
                    icon={<Cog className="h-3.5 w-3.5" />}
                    tag="process"
                    text={project.whatIBuilt}
                  />
                  <FlowConnector />
                  <FlowRow
                    icon={<ArrowDownToLine className="h-3.5 w-3.5" />}
                    tag="output"
                    text={project.technologies.join(', ')}
                  />
                  <FlowConnector />
                  <FlowRow
                    icon={<LineChart className="h-3.5 w-3.5" />}
                    tag="result"
                    text={project.highlights.slice(0, 2).join(' • ')}
                    highlight
                  />
                </div>

                {/* stack tags */}
                <div className="flex flex-wrap gap-1.5 mt-auto">
                  {project.stacks.map((s) => (
                    <span
                      key={s}
                      className="mono text-[10px] uppercase tracking-[0.12em] px-2 py-1 rounded border border-line text-muted"
                    >
                      {s}
                    </span>
                  ))}
                </div>
              </div>

              {/* Card footer with actions */}
              <div className="flex flex-wrap items-center gap-3 px-5 py-4 border-t border-soft">
                <button
                  onClick={() => setSelectedProject(project)}
                  className="px-4 py-2 rounded bg-soft border border-line hover:border-accent/50 hover:text-accent text-primary font-mono-code text-xs font-semibold transition-all flex items-center gap-1.5"
                >
                  <span>BREAKDOWN & DETAILS</span>
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </button>
                {project.github && (
                  <a
                    href={project.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="px-4 py-2 rounded bg-accent text-white font-mono-code text-xs font-bold hover:opacity-90 transition-opacity flex items-center gap-1.5"
                  >
                    <span>GITHUB</span>
                    <ExternalLink className="w-3.5 h-3.5" />
                  </a>
                )}
              </div>
            </Panel>
          ))}
        </div>

        <ProjectDetailModal
          project={selectedProject}
          onClose={() => setSelectedProject(null)}
        />
      </div>
    </section>
  );
}
