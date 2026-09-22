'use client';

import React, { useState } from 'react';
import { projectsData } from '@/data/projects';
import { Project } from '@/types';
import { ProjectDetailModal } from './ProjectDetailModal';
import { FolderGit2, ArrowUpRight, ExternalLink } from 'lucide-react';

export function ProjectsSection() {
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);

  return (
    <section id="projects" className="py-16 md:py-24 border-b border-[var(--border-color)] bg-[var(--bg-primary)]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* Section Header */}
        <div className="mb-12">
          <div className="inline-flex items-center gap-2 px-2.5 py-1 rounded bg-[var(--bg-card)] border border-[var(--border-color)] text-xs font-mono-code text-[var(--accent-cyan)] mb-3">
            <FolderGit2 className="w-3.5 h-3.5" />
            <span>PROJECTS & IMPLEMENTATIONS</span>
          </div>
          <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-[var(--text-primary)]">
            Technical Projects & Tools
          </h2>
          <p className="text-sm text-[var(--text-secondary)] mt-1 max-w-2xl">
            Concrete projects demonstrating database modeling, Python CLI utilities, media stream processing, automation, and software engineering.
          </p>
        </div>

        {/* Project Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {projectsData.map((project) => (
            <div
              key={project.id}
              className="bg-[var(--bg-card)] border border-[var(--border-color)] rounded-xl p-6 shadow-sm hover:border-[var(--border-accent)] hover:shadow-md transition-all flex flex-col justify-between group"
            >
              <div>
                <div className="flex items-center justify-between pb-3 mb-4 border-b border-[var(--border-color)] font-mono-code text-[11px]">
                  <span className="text-[var(--accent-cyan)] font-bold uppercase">
                    {project.subtitle}
                  </span>
                </div>

                <h3 className="text-xl font-bold text-[var(--text-primary)] group-hover:text-[var(--accent-cyan)] transition-colors mb-3 flex items-center justify-between">
                  <span>{project.title}</span>
                </h3>

                <div className="space-y-3 mb-5 text-xs text-[var(--text-secondary)] leading-relaxed">
                  <div>
                    <span className="font-mono-code font-bold text-[var(--text-primary)] uppercase text-[10px] tracking-wider block mb-0.5">
                      PROBLEM:
                    </span>
                    <p>{project.problem}</p>
                  </div>
                  <div>
                    <span className="font-mono-code font-bold text-[var(--accent-cyan)] uppercase text-[10px] tracking-wider block mb-0.5">
                      WHAT I BUILT:
                    </span>
                    <p>{project.whatIBuilt}</p>
                  </div>
                </div>

                {/* Relevant concepts & technologies tags */}
                <div className="flex flex-wrap gap-1.5 mb-6">
                  {project.technologies.map((tech) => (
                    <span
                      key={tech}
                      className="px-2 py-0.5 rounded bg-[var(--bg-primary)] border border-[var(--border-color)] font-mono-code text-[10px] font-semibold text-[var(--text-primary)]"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-3 pt-3 border-t border-[var(--border-color)]/60">
                <button
                  onClick={() => setSelectedProject(project)}
                  className="px-4 py-2 rounded bg-[var(--bg-primary)] border border-[var(--border-color)] hover:border-[var(--border-accent)] hover:bg-[var(--accent-cyan)]/10 text-[var(--text-primary)] hover:text-[var(--accent-cyan)] font-mono-code text-xs font-semibold transition-all flex items-center gap-1.5"
                >
                  <span>BREAKDOWN & DETAILS</span>
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </button>
                {project.github && (
                  <a
                    href={project.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="px-4 py-2 rounded bg-[var(--accent-cyan)] text-white dark:text-slate-950 font-mono-code text-xs font-bold hover:opacity-90 transition-opacity flex items-center gap-1.5"
                  >
                    <span>GITHUB</span>
                    <ExternalLink className="w-3.5 h-3.5" />
                  </a>
                )}
              </div>
            </div>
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

