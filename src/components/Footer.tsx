'use client';

import React from 'react';
import { profileData } from '@/data/profile';
import { Database } from 'lucide-react';

export function Footer() {
  return (
    <footer className="py-12 border-t border-[var(--border-color)] bg-[var(--bg-primary)] text-xs font-mono-code text-[var(--text-muted)]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6">

          <div className="flex items-center gap-3">
            <div className="w-7 h-7 rounded bg-[var(--bg-card)] border border-[var(--border-color)] flex items-center justify-center text-[var(--accent-cyan)]">
              <Database className="w-3.5 h-3.5" />
            </div>
            <div>
              <span className="text-[var(--text-primary)] font-bold block">
                {profileData.name}
              </span>
              <span className="text-[10px]">
                Data Analyst & Data Engineer
              </span>
            </div>
          </div>

          <a href="#system" className="hover:text-[var(--accent-cyan)] transition-colors">
            BACK TO TOP ↑
          </a>
        </div>

        <div className="mt-8 pt-6 border-t border-[var(--border-color)] flex flex-col sm:flex-row items-center justify-between gap-4 text-[10px]">
          <p>© {new Date().getFullYear()} {profileData.name}. All rights reserved.</p>
          <div className="flex items-center gap-3">
            <span>Next.js</span>
            <span>•</span>
            <span>React</span>
            <span>•</span>
            <span>Tailwind CSS</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
