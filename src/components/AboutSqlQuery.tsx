import { profileData } from '@/data/profile';
import { SectionHeader } from '@/components/SectionHeader';
import { Panel } from '@/components/primitives';
import {
  CheckCircle,
  Clock,
  Database,
  GitCommit,
  Layers,
} from 'lucide-react';

export function AboutSqlQuery() {
  return (
    <section
      id="about"
      className="py-16 md:py-24 border-b border-line bg-surface"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeader
          index="02 / 08"
          stage="CONTEXT"
          schema="SELECT * FROM about"
          title="Engineering Rigor Applied to Data"
          description="How my Computer & Control Engineering foundation translates into structured data analysis, reliable ETL workflows, and automation."
        />

        <div className="mt-10 grid lg:grid-cols-[1.2fr_1fr] gap-6 items-start">
          {/* Left Column: Narrative + Competency Cards */}
          <div className="space-y-6">
            <Panel className="p-6 sm:p-7 hover-lift">
              <div className="mono text-[11px] uppercase tracking-[0.16em] text-faint mb-4">
                {'// profile.readme'}
              </div>
              <div className="space-y-4 text-muted leading-relaxed text-sm">
                <p>
                  I am an early-career{' '}
                  <strong className="text-primary font-semibold">
                    Data Analyst & Data Engineer
                  </strong>{' '}
                  graduated from Port Said University with a Bachelor of
                  Electrical Engineering in Computer & Control Engineering
                  (2025).
                </p>
                <p>
                  My primary technical focus is working with{' '}
                  <strong className="text-primary font-semibold">
                    Python and SQL
                  </strong>{' '}
                  to query, clean, and transform structured datasets, construct
                  dependable ETL/ELT workflows, and automate repetitive tasks.
                </p>
                <p>
                  Rather than treating data analysis solely as reporting, I
                  approach it from an engineering perspective: prioritizing data
                  integrity, modular script architecture, and reproducible
                  pipelines. My academic background instilled strong habits in
                  algorithms, computer systems, and problem-solving, while my
                  hands-on work with Linux and software development provides a
                  solid foundation for data infrastructure.
                </p>
              </div>
            </Panel>

            {/* Core Competencies Quick Cards */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              <Panel className="p-4 hover-lift">
                <Database className="w-4 h-4 text-accent mb-2" />
                <h4 className="mono text-xs font-bold text-primary">
                  Data Analysis
                </h4>
                <p className="text-[11px] text-faint mt-1">
                  Cleaning, EDA, aggregation, and validation with Python & SQL.
                </p>
              </Panel>

              <Panel className="p-4 hover-lift">
                <Layers className="w-4 h-4 text-accent mb-2" />
                <h4 className="mono text-xs font-bold text-primary">
                  Data Pipelines
                </h4>
                <p className="text-[11px] text-faint mt-1">
                  ETL concepts, relational schemas, and batch data processing.
                </p>
              </Panel>

              <Panel className="p-4 hover-lift">
                <GitCommit className="w-4 h-4 text-accent mb-2" />
                <h4 className="mono text-xs font-bold text-primary">
                  Engineering
                </h4>
                <p className="text-[11px] text-faint mt-1">
                  CLI tooling, Linux shell scripting, and automation.
                </p>
              </Panel>
            </div>
          </div>

          {/* Right Column: SQL Terminal */}
          <div className="bg-[var(--bg-terminal)] border border-line rounded-xl overflow-hidden shadow-lg font-mono-code text-xs">
            {/* Console Header Bar */}
            <div className="px-4 py-3 bg-[var(--terminal-header)] border-b border-line flex items-center justify-between">
              <div className="flex items-center gap-2">
                <div className="w-3 h-3 rounded-full bg-red-500/80" />
                <div className="w-3 h-3 rounded-full bg-yellow-500/80" />
                <div className="w-3 h-3 rounded-full bg-green-500/80" />
                <span className="ml-2 text-[11px] text-slate-400">
                  profile.sqlite
                </span>
              </div>
              <span className="text-[10px] text-slate-400">READ-ONLY</span>
            </div>

            {/* SQL Code Input Panel */}
            <div className="p-4 sm:p-5 bg-slate-950 text-slate-200 border-b border-slate-800">
              <div className="flex items-start gap-3">
                <div className="text-[#7a8ca3] select-none space-y-1 text-right text-xs">
                  <div>1</div>
                  <div>2</div>
                  <div>3</div>
                  <div>4</div>
                  <div>5</div>
                  <div>6</div>
                  <div>7</div>
                </div>

                <pre className="text-xs text-slate-200 leading-relaxed overflow-x-auto">
                  <span className="text-cyan-400">SELECT</span>{'\n'}
                  {'  '}
                  <span className="text-slate-300">name,</span>{'\n'}
                  {'  '}
                  <span className="text-slate-300">role,</span>{'\n'}
                  {'  '}
                  <span className="text-slate-300">core_focus,</span>{'\n'}
                  {'  '}
                  <span className="text-slate-300">key_technologies,</span>{'\n'}
                  {'  '}
                  <span className="text-slate-300">foundation</span>{'\n'}
                  <span className="text-cyan-400">FROM</span>{' '}
                  <span className="text-emerald-400">candidate_profile</span>{'\n'}
                  <span className="text-cyan-400">WHERE</span>{' '}
                  <span className="text-slate-300">open_to_work</span> ={' '}
                  <span className="text-amber-400">TRUE</span>;
                </pre>
              </div>
            </div>

            {/* Execution Status Line */}
            <div className="px-4 py-2 bg-slate-900 border-b border-slate-800 text-[11px] text-slate-400 flex items-center justify-between">
              <div className="flex items-center gap-3">
                <span className="flex items-center gap-1.5 text-emerald-400 font-semibold">
                  <CheckCircle className="w-3.5 h-3.5" />
                  QUERY SUCCESS
                </span>
                <span className="flex items-center gap-1">
                  <Clock className="w-3 h-3 text-slate-500" />
                  1 row in set (0.002s)
                </span>
              </div>
            </div>

            {/* Query Result Dataset Table */}
            <div className="p-4 sm:p-5 bg-slate-950/90 overflow-x-auto">
              <div className="border border-slate-800 rounded overflow-hidden">
                <table className="w-full text-left font-mono-code text-xs">
                  <thead>
                    <tr className="bg-slate-900 border-b border-slate-800 text-slate-400">
                      <th className="p-2.5 border-r border-slate-800 w-1/3">
                        FIELD
                      </th>
                      <th className="p-2.5">VALUE</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-800 text-slate-200">
                    <tr>
                      <td className="p-2.5 font-bold text-cyan-400 border-r border-slate-800 bg-slate-900/40">
                        name
                      </td>
                      <td className="p-2.5 text-amber-300">
                        {profileData.name}
                      </td>
                    </tr>
                    <tr>
                      <td className="p-2.5 font-bold text-cyan-400 border-r border-slate-800 bg-slate-900/40">
                        role
                      </td>
                      <td className="p-2.5 text-slate-200 font-semibold">
                        Data Analyst & Data Engineer
                      </td>
                    </tr>
                    <tr>
                      <td className="p-2.5 font-bold text-cyan-400 border-r border-slate-800 bg-slate-900/40">
                        core_focus
                      </td>
                      <td className="p-2.5 text-slate-300">
                        Data Analysis, Data Processing, ETL Pipelines &
                        Automation
                      </td>
                    </tr>
                    <tr>
                      <td className="p-2.5 font-bold text-cyan-400 border-r border-slate-800 bg-slate-900/40">
                        key_technologies
                      </td>
                      <td className="p-2.5">
                        <div className="flex flex-wrap gap-1">
                          <span className="px-1.5 py-0.5 rounded bg-slate-800 text-cyan-300 text-[10px] border border-slate-700">
                            Python
                          </span>
                          <span className="px-1.5 py-0.5 rounded bg-slate-800 text-cyan-300 text-[10px] border border-slate-700">
                            SQL
                          </span>
                          <span className="px-1.5 py-0.5 rounded bg-slate-800 text-cyan-300 text-[10px] border border-slate-700">
                            Pandas
                          </span>
                          <span className="px-1.5 py-0.5 rounded bg-slate-800 text-cyan-300 text-[10px] border border-slate-700">
                            NumPy
                          </span>
                          <span className="px-1.5 py-0.5 rounded bg-slate-800 text-cyan-300 text-[10px] border border-slate-700">
                            PostgreSQL
                          </span>
                          <span className="px-1.5 py-0.5 rounded bg-slate-800 text-cyan-300 text-[10px] border border-slate-700">
                            Git
                          </span>
                        </div>
                      </td>
                    </tr>
                    <tr>
                      <td className="p-2.5 font-bold text-cyan-400 border-r border-slate-800 bg-slate-900/40">
                        foundation
                      </td>
                      <td className="p-2.5 text-slate-300">
                        B.Sc. in Computer & Control Engineering (2025) • Linux
                        & Systems
                      </td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
