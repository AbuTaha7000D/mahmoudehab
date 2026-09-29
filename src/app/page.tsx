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
    <main
      id="main-content"
      className="min-h-screen bg-surface text-primary relative selection:bg-accent selection:text-white"
    >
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

