import { educationData, certificationData } from '@/data/experience';
import { SectionHeader } from '@/components/SectionHeader';
import { Panel, PanelHeader } from '@/components/primitives';
import { GraduationCap, Award, ExternalLink, BookOpen } from 'lucide-react';

export function EducationSection() {
  return (
    <section
      id="education"
      className="py-16 md:py-24 border-b border-line bg-surface"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeader
          index="07 / 08"
          stage="CREDENTIALS"
          schema="SELECT * FROM education"
          title="Education & Certifications"
          description="Engineering degree from Port Said University and professional technical certifications."
        />

        <div className="mt-10 grid grid-cols-1 lg:grid-cols-2 gap-6 items-start">
          {/* Education Column */}
          <Panel className="overflow-hidden hover-lift flex flex-col">
            <PanelHeader
              title="ACADEMIC DEGREE"
              right={<GraduationCap className="w-4 h-4 text-accent" />}
            />
            <div className="p-6 sm:p-7 flex-1">
              {educationData.map((edu) => (
                <div key={edu.id} className="space-y-4">
                  <div>
                    <h4 className="text-lg font-bold text-primary">
                      {edu.degree}
                    </h4>
                    <p className="text-sm font-semibold text-accent mt-0.5">
                      {edu.major}
                    </p>
                    <p className="text-xs font-mono-code text-faint mt-1">
                      {edu.institution} • {edu.period}
                    </p>
                  </div>

                  {edu.project && (
                    <div className="p-4 rounded-lg bg-soft border border-soft">
                      <p className="text-[10px] uppercase font-mono-code tracking-wider text-accent font-bold mb-1">
                        Graduation Project
                      </p>
                      <p className="text-sm font-semibold text-primary">
                        {edu.project}
                      </p>
                    </div>
                  )}

                  <div className="space-y-2">
                    {edu.details?.map((d, i) => (
                      <p
                        key={i}
                        className="text-xs text-muted leading-relaxed"
                      >
                        {d}
                      </p>
                    ))}
                  </div>
                </div>
              ))}
            </div>
            <div className="px-6 py-4 border-t border-soft flex items-center gap-2 text-xs font-mono-code text-faint">
              <BookOpen className="w-4 h-4 text-accent" />
              <span>
                Algorithms • Computer Systems • Software Architecture • Control
                Engineering
              </span>
            </div>
          </Panel>

          {/* Certifications Column */}
          <Panel className="overflow-hidden hover-lift flex flex-col">
            <PanelHeader
              title="PROFESSIONAL CERTIFICATIONS"
              right={<Award className="w-4 h-4 text-accent" />}
            />
            <div className="p-6 sm:p-7 flex-1">
              <ul className="space-y-3">
                {certificationData.map((cert) => (
                  <li
                    key={cert.id}
                    className="border border-line rounded-lg p-3.5 bg-soft/50 hover:bg-soft transition-colors flex flex-col gap-1.5"
                  >
                    <div className="flex items-start justify-between gap-3">
                      {cert.link ? (
                        <a
                          href={cert.link}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-sm font-bold text-primary hover:text-accent transition-colors flex items-center gap-1.5 group"
                        >
                          <span>{cert.name}</span>
                          <ExternalLink className="w-3.5 h-3.5 text-faint group-hover:text-accent flex-shrink-0" />
                        </a>
                      ) : (
                        <span className="text-sm font-bold text-primary">
                          {cert.name}
                        </span>
                      )}
                    </div>

                    <div className="flex items-center justify-between gap-2 pt-1 font-mono-code">
                      <span className="text-xs text-faint">{cert.issuer}</span>
                      <span
                        className={`px-2 py-0.5 rounded text-[10px] font-bold ${
                          cert.status === 'COMPLETED'
                            ? 'bg-[var(--accent-emerald)]/10 text-[var(--accent-emerald)] border border-[var(--accent-emerald)]/20'
                            : 'bg-[var(--accent-amber)]/10 text-[var(--accent-amber)] border border-[var(--accent-amber)]/20'
                        }`}
                      >
                        {cert.status === 'COMPLETED' ? 'COMPLETED' : 'IN PROGRESS'}
                      </span>
                    </div>
                  </li>
                ))}
              </ul>
            </div>
            <div className="px-6 py-4 border-t border-soft text-xs font-mono-code text-faint">
              <span>
                Verified credentials with direct certificates on Coursera.
              </span>
            </div>
          </Panel>
        </div>
      </div>
    </section>
  );
}
