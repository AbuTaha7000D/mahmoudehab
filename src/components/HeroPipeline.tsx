import type { ReactNode } from 'react';
import { profileData } from '@/data/profile';
import { LinkedinIcon } from '@/components/icons/LinkedinIcon';
import {
  Node,
  Meta,
  Panel,
  PanelHeader,
  FlowConnector,
} from '@/components/primitives';
import {
  Database,
  Cpu,
  BarChart3,
  ArrowRight,
  Mail,
  GitBranch,
  Download,
} from 'lucide-react';

/** Generic data pipeline activities for the log stream (not fabricated stats). */
const STREAM_ROWS = [
  'SELECT * FROM projects WHERE shipped = true',
  'task: data_cleaning ✓',
  'task: eda_analysis ✓',
  'pipeline: etl_workflow',
  'task: schema_validation ✓',
  'transform: python_pandas',
  'load: postgresql',
  'automate: bash_scripts',
  'analyze: sql_queries',
  'visualize: matplotlib',
];

/** Endless vertical stream of pipeline log rows that scrolls on loop. */
function DataStream() {
  const items = [...STREAM_ROWS, ...STREAM_ROWS];
  return (
    <div className="relative h-full overflow-hidden" aria-hidden="true">
      <div className="absolute inset-x-0 top-0 h-10 bg-gradient-to-b from-[color:var(--bg-card)] to-transparent z-10 pointer-events-none" />
      <div className="absolute inset-x-0 bottom-0 h-10 bg-gradient-to-t from-[color:var(--bg-card)] to-transparent z-10 pointer-events-none" />
      <div className="flex flex-col animate-ticker">
        {items.map((r, i) => (
          <div
            key={i}
            className="mono text-[11px] leading-7 text-faint whitespace-nowrap px-3"
          >
            <span className="text-accent/50 mr-2">
              {String(i % 10).padStart(2, '0')}
            </span>
            {r}
          </div>
        ))}
      </div>
    </div>
  );
}

/** A single step in the specialization pipeline diagram. */
function PipelineStep({
  icon,
  label,
  detail,
  status,
}: {
  icon?: ReactNode;
  label: string;
  detail: string;
  status: 'ok' | 'active' | 'pending';
}) {
  const dot =
    status === 'ok'
      ? 'bg-[var(--accent-emerald)]'
      : status === 'active'
        ? 'bg-accent animate-pulse-node'
        : 'bg-[color:var(--border)]';
  const text = status === 'pending' ? 'text-faint' : 'text-primary';
  return (
    <div className="flex items-center gap-3 py-1.5">
      <span className={`h-2 w-2 rounded-full ${dot}`} />
      <span
        className={`mono text-[12px] uppercase tracking-[0.12em] ${text} flex items-center gap-1.5`}
      >
        {icon}
        {label}
      </span>
      <span className="mono text-[11px] text-faint ml-auto truncate">
        {detail}
      </span>
    </div>
  );
}

export function HeroPipeline() {
  return (
    <section
      id="system"
      className="relative pt-28 pb-20 sm:pt-32 sm:pb-28 overflow-hidden border-b border-line bg-surface"
    >
      {/* grid + glow background */}
      <div className="absolute inset-0 data-grid opacity-70" />
      <div className="absolute top-1/3 left-1/2 -translate-x-1/2 h-72 w-[40rem] rounded-full bg-accent/10 blur-[120px] pointer-events-none" />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* top status bar */}
        <div className="flex flex-wrap items-center justify-between gap-3 mb-8">
          <div className="flex items-center gap-3">
            <Node label="pipeline.online" active />
            <Meta k="region" v={profileData.location} />
          </div>
          <div className="flex items-center gap-3">
            <Meta k="role" v={profileData.role} />
            <span className="flex items-center gap-1.5 text-[var(--accent-emerald)]">
              <span className="w-1.5 h-1.5 rounded-full bg-[var(--accent-emerald)] animate-pulse" />
              OPEN TO WORK
            </span>
          </div>
        </div>

        <div className="grid lg:grid-cols-[1.1fr_1fr] gap-8 items-stretch">
          {/* LEFT — identity */}
          <div className="flex flex-col justify-center">
            <div className="flex items-center gap-2 mono text-[11px] uppercase tracking-[0.18em] text-faint mb-5">
              <GitBranch className="h-3.5 w-3.5 text-accent" />
              main · last_run: 2026-09-27
            </div>

            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-semibold tracking-tight text-primary leading-[1.05]">
              {profileData.name}
            </h1>
            <p className="mt-3 text-xl sm:text-2xl text-muted font-light">
              {profileData.role}
            </p>
            <p className="mt-5 max-w-xl text-muted leading-relaxed">
              Data Analyst & Data Engineer focused on Python, SQL, data
              processing workflows, ETL pipelines, and automation.
            </p>
            <p className="mt-3 max-w-xl text-sm text-faint leading-relaxed">
              I work with structured datasets to perform data cleaning,
              exploratory analysis, and data transformation, while engineering
              reliable ingestion workflows and automating tasks. My background
              in Computer & Control Engineering provides strong technical
              fundamentals in software systems and Linux.
            </p>

            <div className="mt-8 flex flex-wrap gap-3">
              <a
                href="#projects"
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-md bg-accent text-white text-sm font-medium hover:opacity-90 transition-opacity focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-accent"
              >
                View work <ArrowRight className="h-4 w-4" />
              </a>
              <a
                href="/mahmoudehab/cv/Mahmoud_Ehab_CV_2026.pdf"
                download
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-md border border-line text-primary text-sm font-medium hover:border-accent/50 hover:text-accent transition-colors focus:outline-none focus:ring-2 focus:ring-accent"
              >
                <Download className="h-4 w-4" />
                Download CV
              </a>
            </div>

            {/* Social links */}
            <div className="mt-8 flex flex-wrap items-center gap-4 text-sm text-muted">
              <a
                href={profileData.github}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-1.5 hover:text-accent transition-colors"
              >
                <GitBranch className="h-4 w-4" />
                <span>GitHub</span>
              </a>
              <a
                href={profileData.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-1.5 hover:text-accent transition-colors"
              >
                <LinkedinIcon className="h-4 w-4" />
                <span>LinkedIn</span>
              </a>
              <a
                href={profileData.kaggle}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-1.5 hover:text-accent transition-colors"
              >
                <BarChart3 className="h-4 w-4" />
                <span>Kaggle</span>
              </a>
              <a
                href={`mailto:${profileData.email}`}
                className="flex items-center gap-1.5 hover:text-accent transition-colors"
              >
                <Mail className="h-4 w-4" />
                <span>Email</span>
              </a>
            </div>
          </div>

          {/* RIGHT — pipeline visualization panel */}
          <div className="flex flex-col gap-4">
            {/* specialization preview panel */}
            <Panel className="p-4 hover-lift">
              <PanelHeader
                title="specialization_preview"
                meta="core_focus"
                right={<Meta k="status" v="active" />}
              />
              <div className="flex flex-col gap-0 pt-2">
                <PipelineStep
                  icon={<BarChart3 className="h-3.5 w-3.5" />}
                  label="data_analysis"
                  detail="Cleaning, EDA & Insights"
                  status="ok"
                />
                <FlowConnector />
                <PipelineStep
                  icon={<Database className="h-3.5 w-3.5" />}
                  label="data_engineering"
                  detail="Pipelines, ETL & Schemas"
                  status="ok"
                />
                <FlowConnector />
                <PipelineStep
                  icon={<Cpu className="h-3.5 w-3.5" />}
                  label="python_sql"
                  detail="Transformation & Automation"
                  status="active"
                />
              </div>
            </Panel>

            {/* log stream panel */}
            <Panel className="p-3 overflow-hidden h-40">
              <div className="flex items-center justify-between mb-2">
                <span className="mono text-[10px] uppercase tracking-[0.16em] text-faint">
                  log_stream
                </span>
                <span className="mono text-[10px] text-accent">live</span>
              </div>
              <DataStream />
            </Panel>
          </div>
        </div>
      </div>
    </section>
  );
}
