import type { Metadata } from 'next';
import { Inter, IBM_Plex_Sans_Arabic, JetBrains_Mono } from 'next/font/google';
import './globals.css';

const inter = Inter({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  variable: '--font-inter',
  display: 'swap',
});

const ibmPlexArabic = IBM_Plex_Sans_Arabic({
  subsets: ['arabic', 'latin'],
  weight: ['400', '500', '600', '700'],
  variable: '--font-ibm-plex-arabic',
  display: 'swap',
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  variable: '--font-jetbrains-mono',
  display: 'swap',
});

export const metadata: Metadata = {
  title: 'Arabic AI Evaluation Suite',
  description:
    'A dark AI evaluation workbench for Arabic LLMs featuring dialect detection, side-by-side rubric evaluation, benchmark heatmaps, RAG grounding checks, synthetic datasets, and exportable reports.',
  openGraph: {
    title: 'Arabic AI Evaluation Suite',
    description:
      'A dark AI evaluation workbench for Arabic LLMs featuring dialect detection, side-by-side rubric evaluation, benchmark heatmaps, RAG grounding checks, synthetic datasets, and exportable reports.',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Arabic AI Evaluation Suite',
    description:
      'A dark AI evaluation workbench for Arabic LLMs featuring dialect detection, side-by-side rubric evaluation, benchmark heatmaps, RAG grounding checks, synthetic datasets, and exportable reports.',
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html
      lang="en"
      dir="ltr"
      className={`${inter.variable} ${ibmPlexArabic.variable} ${jetbrainsMono.variable} dark`}
      suppressHydrationWarning
    >
      <body className="antialiased selection:bg-violet-500/35 selection:text-white" suppressHydrationWarning>
        {children}
      </body>
    </html>
  );
}
