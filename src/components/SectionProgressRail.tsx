'use client';

import React, { useEffect, useState } from 'react';
import { sectionRailData } from '@/data/navigation';

export function SectionProgressRail() {
  const [activeId, setActiveId] = useState<string>(
    sectionRailData[0]?.href.slice(1) ?? ''
  );

  useEffect(() => {
    if (typeof IntersectionObserver === 'undefined') return;

    const sections = sectionRailData
      .map((item) => document.getElementById(item.href.slice(1)))
      .filter((el): el is HTMLElement => el !== null);

    if (sections.length === 0) return;

    const visibility = new Map<string, boolean>();

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          visibility.set(entry.target.id, entry.isIntersecting);
        }

        const current = sections.find((section) => visibility.get(section.id));
        if (current) {
          setActiveId(current.id);
        }
      },
      { rootMargin: '-45% 0px -45% 0px', threshold: 0 }
    );

    for (const section of sections) {
      observer.observe(section);
    }

    return () => observer.disconnect();
  }, []);

  const handleClick = (
    event: React.MouseEvent<HTMLAnchorElement>,
    href: string
  ) => {
    const target = document.getElementById(href.slice(1));
    if (!target) return;

    event.preventDefault();

    const reduceMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches;

    target.scrollIntoView({
      behavior: reduceMotion ? 'auto' : 'smooth',
      block: 'start',
    });

    window.history.replaceState(null, '', href);
  };

  return (
    <nav
      aria-label="Section progress"
      className="fixed right-1.5 top-1/2 z-30 hidden -translate-y-1/2 md:block"
    >
      <div className="relative flex flex-col items-center">
        <span
          aria-hidden="true"
          className="absolute left-1/2 top-3 bottom-3 w-px -translate-x-1/2 bg-[var(--border-color)]"
        />
        <ul className="relative flex flex-col items-center gap-1">
          {sectionRailData.map((item) => {
            const id = item.href.slice(1);
            const isActive = activeId === id;

            return (
              <li key={item.href}>
                <a
                  href={item.href}
                  aria-current={isActive ? 'true' : undefined}
                  onClick={(event) => handleClick(event, item.href)}
                  className="group relative flex h-6 w-6 items-center justify-center rounded-full focus:outline-none focus-visible:ring-1 focus-visible:ring-[var(--accent-cyan)]"
                >
                  <span className="sr-only">{item.label}</span>
                  <span
                    aria-hidden="true"
                    className={`rounded-full transition-all duration-200 ${
                      isActive
                        ? 'h-2 w-2 bg-[var(--accent-cyan)] shadow-[0_0_8px_var(--glow-color)]'
                        : 'h-1.5 w-1.5 bg-[var(--border-subtle)] group-hover:bg-[var(--text-muted)]'
                    }`}
                  />
                  <span
                    aria-hidden="true"
                    className="pointer-events-none absolute right-full top-1/2 mr-2 -translate-y-1/2 whitespace-nowrap rounded border border-[var(--border-color)] bg-[var(--bg-card)] px-2 py-1 font-mono-code text-[10px] tracking-wider text-[var(--text-secondary)] opacity-0 shadow-sm transition-opacity duration-150 group-hover:opacity-100 group-focus-visible:opacity-100"
                  >
                    {item.label}
                  </span>
                </a>
              </li>
            );
          })}
        </ul>
      </div>
    </nav>
  );
}
