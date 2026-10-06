'use client';

import React, { useState } from 'react';
import { projectsData } from '@/data/projects';
import { Project } from '@/types';

export function ProjectsSection() {
	const [selectedProject, setSelectedProject] = useState<Project | null>(null);

	return (
		<section
			id="projects"
			className="relative border-b border-line bg-surface pt-20 pb-20 sm:pt-24 sm:pb-24 lg:pt-28 lg:pb-28"
		>
			<div className="relative mx-auto max-w-[1200px] px-5 lg:px-8">
				<div className="mb-9 flex items-end justify-between gap-8 border-b border-line pb-7 sm:mb-11 lg:mb-12 lg:pb-8">
					<div className="min-w-0">
						<p className="mb-3 font-mono-code text-[0.75rem] uppercase tracking-[0.22em] text-[var(--blue-text)]">
							{'// technical.projects'}
						</p>
						<h2 className="text-[2.25rem] font-semibold leading-[1.1] tracking-tight text-primary sm:text-[3rem] lg:text-[3.5rem]">
							Projects
						</h2>
						<p className="mt-4 max-w-xl text-[1.0625rem] leading-relaxed text-muted sm:text-[1.125rem]">
							Practical builds that apply engineering discipline to real data,
							automation, and tooling problems.
						</p>
					</div>
					<div className="hidden shrink-0 text-right lg:block">
						<div className="font-mono-code text-[0.6875rem] uppercase tracking-[0.16em] text-faint">
							{'// shipped'}
						</div>
						<div className="mt-2 font-mono-code text-[0.75rem] text-muted">
							{projectsData.length} projects
						</div>
					</div>
				</div>

				{projectsData.map((project, i) => {
					const num = String(i + 1).padStart(2, '0');
					const scoped = project.id.replace(/-/g, '.');

					return (
						<div
							key={project.id}
							className={`py-8 lg:py-10${i > 0 ? ' border-t border-line' : ''}`}
						>
							<div className="grid gap-8 lg:grid-cols-[20rem_minmax(0,1fr)] lg:gap-14">
								<div className="min-w-0">
									<div className="flex items-center gap-3 font-mono-code text-[0.6875rem] uppercase tracking-[0.16em]">
										<span className="text-[var(--blue-text)]">{num}</span>
										<span className="min-w-0 text-faint">{scoped}</span>
										<span
											aria-hidden="true"
											className="h-px flex-1 bg-[var(--border)]"
										/>
										<span className="whitespace-nowrap text-faint">
											{project.stacks.slice(0, 2).join(' · ')}
										</span>
									</div>
									<h3 className="mt-3 text-[1.5rem] font-semibold leading-[1.15] tracking-tight text-primary sm:text-[1.75rem]">
										{project.title}
									</h3>
									<p className="mt-1.5 font-mono-code text-[0.75rem] uppercase tracking-[0.16em] text-faint">
										{project.subtitle}
									</p>
									<p className="mt-4 text-[0.9375rem] leading-relaxed text-muted">
										{project.description}
									</p>

									{(project.github) && (
										<div className="mt-6 flex flex-wrap items-center gap-3 font-mono-code text-[0.6875rem] uppercase tracking-[0.12em]">
											{project.github && (
												<a
													href={project.github}
													target="_blank"
													rel="noopener noreferrer"
													className="flex items-center gap-1.5 rounded-[4px] border border-line bg-card px-3 py-1.5 text-muted transition-colors duration-150 hover:border-[var(--blue)] hover:text-primary"
												>
													<span>github</span>
													<span className="text-[var(--blue-text)]">&rarr;</span>
												</a>
											)}
										</div>
									)}
								</div>

								<div className="min-w-0 space-y-8">
									<div>
										<div className="mb-2.5 flex items-center gap-3 font-mono-code text-[0.6875rem] uppercase tracking-[0.16em] text-faint">
											<span>{'// problem'}</span>
											<span
												aria-hidden="true"
												className="h-px flex-1 bg-[var(--border)]"
											/>
										</div>
										<p className="text-[0.9375rem] leading-relaxed text-muted">
											{project.problem}
										</p>
									</div>

									<div>
										<div className="mb-2.5 flex items-center gap-3 font-mono-code text-[0.6875rem] uppercase tracking-[0.16em] text-faint">
											<span>{'// what.i.built'}</span>
											<span
												aria-hidden="true"
												className="h-px flex-1 bg-[var(--border)]"
											/>
										</div>
										<p className="text-[0.9375rem] leading-relaxed text-primary">
											{project.whatIBuilt}
										</p>
									</div>

									<div>
										<div className="mb-3 flex items-center gap-3 font-mono-code text-[0.6875rem] uppercase tracking-[0.16em] text-faint">
											<span>{'// stack'}</span>
											<span
												aria-hidden="true"
												className="h-px flex-1 bg-[var(--border)]"
											/>
										</div>
										<ul className="grid min-w-0 grid-cols-1 gap-x-12 sm:grid-cols-2">
											{project.technologies.map((tech) => (
												<li
													key={tech}
													className="border-t border-line py-3 font-mono-code text-[0.8125rem] leading-relaxed text-primary"
												>
													{tech}
												</li>
											))}
										</ul>
									</div>

									{project.highlights.length > 0 && (
										<div>
											<div className="mb-3 flex items-center gap-3 font-mono-code text-[0.6875rem] uppercase tracking-[0.16em] text-faint">
												<span>{'// highlights'}</span>
												<span
													aria-hidden="true"
													className="h-px flex-1 bg-[var(--border)]"
												/>
											</div>
											<ul className="space-y-3">
												{project.highlights.map((h, idx) => (
													<li
														key={idx}
														className="flex items-start gap-2.5 text-[0.9375rem] leading-relaxed text-muted"
													>
														<span className="mt-1.5 h-1.5 w-1.5 rounded-full bg-[var(--blue)]" />
														<span>{h}</span>
													</li>
												))}
											</ul>
										</div>
									)}
								</div>
							</div>
						</div>
					);
				})}

				<div className="flex items-center justify-between border-t border-line pt-6 font-mono-code text-[0.6875rem] uppercase tracking-[0.16em] text-faint">
					<span>{'// end_of_projects'}</span>
					<span className="text-[var(--blue-text)]">
						{projectsData.length} projects · shipped
					</span>
				</div>
			</div>
		</section>
	);
}
