import type { Metadata, Viewport } from 'next';
import './globals.css';

export const viewport: Viewport = {
  themeColor: '#ffffff',
  width: 'device-width',
  initialScale: 1,
  maximumScale: 5,
};

export const metadata: Metadata = {
  title: 'RJ GROUP Technology | Websites, AI Agents & Digital Solutions',
  description:
    'RJ GROUP Technology, founded by Abhay Maurya, provides modern website design, AI agents, UI/UX and digital solutions for businesses.',
  keywords: [
    'RJ GROUP Technology',
    'Abhay Maurya',
    'Website Design',
    'Web Development',
    'AI Agents',
    'Digital Solutions',
    'Landing Pages',
    'UI/UX Design',
    'Digital Automation',
  ],
  authors: [{ name: 'Abhay Maurya' }],
  creator: 'Abhay Maurya',
  openGraph: {
    title: 'RJ GROUP Technology | Websites, AI Agents & Digital Solutions',
    description:
      'RJ GROUP Technology, founded by Abhay Maurya, provides modern website design, AI agents, UI/UX and digital solutions for businesses.',
    type: 'website',
    siteName: 'RJ GROUP Technology',
    locale: 'en_US',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'RJ GROUP Technology | Websites, AI Agents & Digital Solutions',
    description:
      'RJ GROUP Technology, founded by Abhay Maurya, provides modern website design, AI agents, UI/UX and digital solutions for businesses.',
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className="scroll-smooth">
      <body className="bg-white text-neutral-900 antialiased selection:bg-blue-600 selection:text-white min-h-screen">
        {children}
      </body>
    </html>
  );
}
