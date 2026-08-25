// src/app/layout.tsx
import type { Metadata } from 'next';
import { Inter } from 'next/font/google';
import Layout from '@/components/layout/Layout';
import './globals.css';

const inter = Inter({ 
  subsets: ['latin'],
  display: 'swap',
});

export const metadata: Metadata = {
  title: 'David Oshila | Digital Architect & Full-Stack Developer',
  description: 'Premium portfolio of David Oshila - Digital Architect specializing in AI, Full-Stack Development, Cloud Solutions, and UI/UX Design.',
  keywords: 'David Oshila, Full-Stack Developer, AI Engineer, Cloud Architect, UI/UX Designer, OshilaTech',
  authors: [{ name: 'David Oshila' }],
  openGraph: {
    title: 'David Oshila | Digital Architect',
    description: 'Building the future with AI, Cloud, and Full-Stack development.',
    url: 'https://oshilatech.com',
    siteName: 'OshilaTech',
    images: [{ url: '/og-image.jpg', width: 1200, height: 630 }],
    locale: 'en_US',
    type: 'website',
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className="scroll-smooth">
      <body className={inter.className}>
        <Layout>{children}</Layout>
      </body>
    </html>
  );
}