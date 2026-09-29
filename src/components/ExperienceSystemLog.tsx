import { experienceData } from '@/data/experience';
import { SectionHeader } from '@/components/SectionHeader';
import { Panel } from '@/components/primitives';
import { ArrowRight } from 'lucide-react';

export function ExperienceSystemLog() {
  return (
    <section
      id="experience"
      className="relative py-16 md:py-24 border-b border-line bg-soft"
    >
      <div className="absolute inset-0 data-grid opacity-50" />
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeader
          index="05 / 08"
          stage="PROCESS"
          schema="SELECT * FROM experience ORDER BY period DESC"
          title="Experience"
          description="Professional work history highlighting transferable operational organization, session data management, and coordination."
        />

        <div className="mt-10 relative">
          {/* timeline spine */}
          <span className="absolute left-[7px] top-2 bottom-2 w-px bg-[color:var(--border)] sm:left-[11px]" />

          <div className="space-y-5">
            {experienceData.map((job) => (
              <div key={job.id} className="relative pl-8 sm:pl-12">
                {/* timeline node */}
                <span className="absolute left-0 top-6 grid place-items-center h-3.5 w-3.5 rounded-full border-2 border-accent bg-surface">
                  <span className="h-1.5 w-1.5 rounded-full bg-accent animate-pulse-node" />
                </span>

                <Panel className="p-5 sm:p-6 hover-lift">
                  <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
                    <h3 className="text-lg font-semibold text-primary">
                      {job.role}
                      <span className="text-accent"> @ </span>
                      <span className="text-primary">{job.company}</span>
                    </h3>
                    <span className="mono text-[11px] uppercase tracking-[0.14em] text-faint">
                      {job.period}
                    </span>
                  </div>
                  <div className="mono text-[11px] text-faint mt-1">
                    {job.location}
                  </div>
                  <p className="mt-3 text-muted text-[15px] leading-relaxed">
                    {job.summary}
                  </p>

                  <ul className="mt-4 space-y-2">
                    {job.highlights.map((point, j) => (
                      <li
                        key={j}
                        className="flex items-start gap-2.5 text-muted text-[14px] leading-relaxed"
                      >
                        <ArrowRight className="h-3.5 w-3.5 text-accent/70 mt-1 shrink-0" />
                        <span>{point}</span>
                      </li>
                    ))}
                  </ul>
                </Panel>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
