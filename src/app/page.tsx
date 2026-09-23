'use client';

import React from 'react';
import { Navbar } from '@/components/Navbar';
import { SectionProgressRail } from '@/components/SectionProgressRail';
import { HeroPipeline } from '@/components/HeroPipeline';
import { AboutSqlQuery } from '@/components/AboutSqlQuery';
import { StackArchitectureMap } from '@/components/StackArchitectureMap';
import { ProjectsSection } from '@/components/ProjectsSection';
import { ExperienceSystemLog } from '@/components/ExperienceSystemLog';
import { LeadershipSection } from '@/components/LeadershipSection';
import { EducationSection } from '@/components/EducationSection';
import { ContactApiRequest } from '@/components/ContactApiRequest';
import { Footer } from '@/components/Footer';

export default function Home() {
  return (
    <main className="min-h-screen bg-[var(--bg-primary)] text-[var(--text-primary)] relative selection:bg-[var(--accent-cyan)] selection:text-slate-950">
      <Navbar />
      <SectionProgressRail />

      <HeroPipeline />
      <AboutSqlQuery />
      <StackArchitectureMap />
      <ProjectsSection />
      <ExperienceSystemLog />
      <LeadershipSection />
      <EducationSection />
      <ContactApiRequest />

      <Footer />
    </main>
  );
}

