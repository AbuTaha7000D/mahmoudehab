import { profileData } from '@/data/profile';
import { Database } from 'lucide-react';

export function Footer() {
  return (
    <footer className="border-t border-line bg-surface">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="flex items-center gap-3">
            <div className="w-7 h-7 rounded bg-card border border-line flex items-center justify-center text-accent">
              <Database className="w-3.5 h-3.5" />
            </div>
            <div>
              <span className="text-primary font-bold block">
                {profileData.name}
              </span>
              <span className="text-[10px] text-faint">
                Data Analyst & Data Engineer
              </span>
            </div>
          </div>

          <a
            href="#system"
            className="hover:text-accent transition-colors text-faint"
          >
            BACK TO TOP ↑
          </a>
        </div>

        <div className="mt-6 pt-6 border-t border-soft flex flex-col sm:flex-row items-center justify-between gap-4 text-[10px] text-faint">
          <p>
            &copy; {new Date().getFullYear()} {profileData.name}. All rights
            reserved.
          </p>
          <div className="flex items-center gap-3">
            <span>Next.js</span>
            <span>&bull;</span>
            <span>React</span>
            <span>&bull;</span>
            <span>Tailwind CSS</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
