import { leadershipData, volunteerData } from '@/data/experience';
import { SectionHeader } from '@/components/SectionHeader';
import { Panel, PanelHeader } from '@/components/primitives';
import { CheckCircle2, Calendar, ShieldCheck, Flag } from 'lucide-react';

export function LeadershipSection() {
  const mainAchievement = leadershipData[0];

  return (
    <section
      id="leadership"
      className="py-16 md:py-24 border-b border-line bg-surface"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeader
          index="06 / 08"
          stage="LEADERSHIP"
          schema="SELECT * FROM leadership"
          title="Leadership & Community Achievements"
          description="Demonstrated initiative in student community building, operational governance, and technical event operations."
        />

        {/* Featured Card: IEEE PSU Student Branch Relaunch */}
        {mainAchievement && (
          <Panel className="overflow-hidden hover-lift mb-8">
            <PanelHeader
              title={mainAchievement.title}
              meta={mainAchievement.role}
              right={
                <span className="flex items-center gap-1.5 text-xs font-mono-code text-faint">
                  <Calendar className="w-3.5 w-3.5 text-accent" />
                  {mainAchievement.year}
                </span>
              }
            />
            <div className="p-6 sm:p-8">
              {/* Badges */}
              <div className="flex flex-wrap items-center gap-2 mb-4">
                <span className="px-2.5 py-0.5 rounded bg-[var(--accent-cyan)]/10 text-[var(--accent-cyan)] border border-[var(--accent-cyan)]/20 font-mono-code text-xs font-bold">
                  FOUNDING RELAUNCH TEAM (2023)
                </span>
                <span className="px-2.5 py-0.5 rounded bg-[var(--accent-emerald)]/10 text-[var(--accent-emerald)] border border-[var(--accent-emerald)]/20 font-mono-code text-xs font-bold">
                  BOARD SECRETARY
                </span>
              </div>

              {/* Organization */}
              <p className="text-sm font-semibold text-accent mb-4">
                {mainAchievement.organization}
              </p>

              {/* Quote */}
              <div className="p-4 rounded-lg bg-soft border border-soft mb-6">
                <p className="text-sm text-primary leading-relaxed italic font-mono-code">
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
                      className="p-4 rounded-lg bg-soft/50 border border-soft flex items-start gap-3"
                    >
                      <CheckCircle2 className="w-4 h-4 text-accent flex-shrink-0 mt-0.5" />
                      <div className="text-xs leading-relaxed">
                        <span className="font-bold text-primary font-mono-code block mb-0.5">
                          {label}
                        </span>
                        <span className="text-muted">{text}</span>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </Panel>
        )}

        {/* Volunteer Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {volunteerData.map((role) => (
            <Panel
              key={role.id}
              className="overflow-hidden hover-lift flex flex-col"
            >
              <PanelHeader
                title={role.organization}
                right={
                  <span className="flex items-center gap-1.5 text-xs font-mono-code text-faint">
                    <Flag className="w-3.5 h-3.5 text-accent" />
                    {role.period}
                  </span>
                }
              />
              <div className="p-6 flex-1">
                <p className="text-xs text-muted leading-relaxed">
                  {role.summary}
                </p>
              </div>
              <div className="px-6 py-4 border-t border-soft flex items-center gap-2 text-[11px] font-mono-code text-faint">
                <ShieldCheck className="w-3.5 h-3.5 text-accent" />
                <span>On-site technical support & event operations</span>
              </div>
            </Panel>
          ))}
        </div>
      </div>
    </section>
  );
}
