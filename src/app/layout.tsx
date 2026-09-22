import type { Metadata } from 'next';
import { Inter, JetBrains_Mono } from 'next/font/google';
import './globals.css';
import { ThemeProvider } from '@/components/ThemeProvider';
import { profileData } from '@/data/profile';

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-inter',
  display: 'swap',
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ['latin'],
  variable: '--font-mono',
  display: 'swap',
});

export const metadata: Metadata = {
  metadataBase: new URL('https://abutaha7000d.github.io/'),
  title: {
    default: `Mahmoud Ehab — Data Analyst & Data Engineer`,
    template: `%s | Mahmoud Ehab`,
  },
  description:
    'Portfolio of Mahmoud Ehab — Data Analyst & Data Engineer. Specializing in Python, SQL, data processing workflows, ETL pipelines, and automation.',
  keywords: [
    'Mahmoud Ehab',
    'Data Analyst',
    'Data Engineer',
    'SQL',
    'Python',
    'Pandas',
    'Data Processing',
    'ETL Pipelines',
    'Data Pipelines',
    'Data Analytics',
    'PostgreSQL',
    'Relational Databases',
    'Automation',
    'Linux',
    'Port Said Egypt',
  ],
  authors: [{ name: profileData.name }],
  creator: profileData.name,
  openGraph: {
    type: 'website',
    locale: 'en_US',
    url: profileData.portfolio,
    siteName: 'Mahmoud Ehab — Data Analyst & Data Engineer',
    title: 'Mahmoud Ehab — Data Analyst & Data Engineer',
    description:
      'Portfolio of Mahmoud Ehab — Data Analyst & Data Engineer. Specializing in Python, SQL, data processing workflows, ETL pipelines, and automation.',
  },
  twitter: {
    card: 'summary',
    title: 'Mahmoud Ehab — Data Analyst & Data Engineer',
    description:
      'Portfolio of Mahmoud Ehab — Data Analyst & Data Engineer. Specializing in Python, SQL, data processing workflows, ETL pipelines, and automation.',
  },
  robots: {
    index: true,
    follow: true,
  },
};


export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" suppressHydrationWarning className="dark">
      <head>
        <meta name="theme-color" content="#0a0d0f" />
      </head>
      <body
        className={`${inter.variable} ${jetbrainsMono.variable} antialiased min-h-screen`}
      >
        <ThemeProvider>{children}</ThemeProvider>
      </body>
    </html>
  );
}
