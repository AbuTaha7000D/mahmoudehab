'use client';

import React, { useEffect, useState } from 'react';
import { useTheme } from './ThemeProvider';
import { navigationData } from '@/data/navigation';
import { profileData } from '@/data/profile';
import { Sun, Moon, Menu, X, Database } from 'lucide-react';

export function Navbar() {
	const { theme, toggleTheme } = useTheme();
	const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

	useEffect(() => {
		if (!mobileMenuOpen) return;
		const handleKeyDown = (event: KeyboardEvent) => {
			if (event.key === 'Escape') setMobileMenuOpen(false);
		};
		window.addEventListener('keydown', handleKeyDown);
		return () => window.removeEventListener('keydown', handleKeyDown);
	}, [mobileMenuOpen]);

	return (
		<header className="sticky top-0 z-40 w-full backdrop-blur-md bg-surface/80 border-b border-line transition-colors duration-200">
			<div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">

				{/* Brand */}
				<a
					href="#system"
					className="flex items-center gap-2.5 group focus:outline-none focus:ring-2 focus:ring-[var(--accent-cyan)] rounded px-1"
				>
					<div className="w-8 h-8 rounded bg-[var(--border-color)] border border-[var(--border-accent)] flex items-center justify-center text-[var(--accent-cyan)] transition-transform group-hover:scale-105">
						<Database className="w-4 h-4" />
					</div>
					<div className="flex flex-col">
						<span className="font-mono-code text-sm font-bold tracking-tight text-[var(--text-primary)]">
							{profileData.firstName}.Ehab
						</span>
						<span className="font-mono-code text-[10px] text-[var(--text-muted)] tracking-wider">
							{profileData.role}
						</span>
					</div>
				</a>


				{/* Desktop Nav Links */}
				<nav aria-label="Primary navigation" className="hidden lg:flex items-center gap-1 font-mono-code text-xs">
					{navigationData.map((item) => (
						<a
							key={item.label}
							href={item.href}
							className="px-2.5 py-1.5 rounded text-[var(--text-secondary)] hover:text-[var(--text-primary)] hover:bg-[var(--bg-card-hover)] transition-colors focus:outline-none focus:ring-1 focus:ring-[var(--accent-cyan)]"
						>
							{item.label}
						</a>
					))}
				</nav>

				{/* Right Action Controls */}
				<div className="flex items-center gap-2">
					<button
						onClick={toggleTheme}
						className="grid h-10 w-10 place-items-center rounded bg-[var(--bg-card)] border border-[var(--border-color)] text-[var(--text-secondary)] hover:text-[var(--accent-cyan)] hover:border-[var(--border-accent)] transition-all focus:outline-none focus:ring-2 focus:ring-[var(--accent-cyan)]"
						aria-label={theme === 'dark' ? 'Switch to Light Mode' : 'Switch to Dark Mode'}
						title={theme === 'dark' ? 'Switch to Light Mode' : 'Switch to Dark Mode'}
					>
						{theme === 'dark' ? (
							<Sun className="w-4 h-4 text-amber-400" />
						) : (
							<Moon className="w-4 h-4 text-slate-700" />
						)}
					</button>

					<button
						onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
						className="lg:hidden grid h-10 w-10 place-items-center rounded bg-[var(--bg-card)] border border-[var(--border-color)] text-[var(--text-secondary)] hover:text-[var(--text-primary)] focus:outline-none focus:ring-2 focus:ring-[var(--accent-cyan)]"
						aria-label="Toggle mobile menu"
						aria-expanded={mobileMenuOpen}
						aria-controls="mobile-menu"
					>
						{mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
					</button>
				</div>
			</div>

			{/* Mobile Drawer Menu */}
			{mobileMenuOpen && (
				<nav
					id="mobile-menu"
					aria-label="Mobile navigation"
					className="lg:hidden border-b border-[var(--border-color)] bg-[var(--bg-primary)] px-4 pt-2 pb-4 space-y-1 font-mono-code text-sm"
				>
					{navigationData.map((item) => (
						<a
							key={item.label}
							href={item.href}
							onClick={() => setMobileMenuOpen(false)}
							className="block px-3 py-2 rounded text-[var(--text-secondary)] hover:text-[var(--text-primary)] hover:bg-[var(--bg-card-hover)] focus:outline-none focus:ring-1 focus:ring-[var(--accent-cyan)]"
						>
							{item.label}
						</a>
					))}
				</nav>
			)}
		</header>
	);
}
