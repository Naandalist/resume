import type React from 'react';
import { JetBrains_Mono } from 'next/font/google';
import './globals.css';
import { Metadata } from 'next';

const mono = JetBrains_Mono({ subsets: ['latin'] });

export const metadata: Metadata = {
  metadataBase: new URL('https://resume.nandalist.com'),
  title: 'resume',
  description:
    'Professional Resume',
  openGraph: {
    images: '/og.png',
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        {/* {process.env.NODE_ENV === "development" && (
        <script
          crossOrigin="anonymous"
          src="//unpkg.com/react-scan/dist/auto.global.js"
        />
      )} */}
        {/* rest of your scripts go under */}
      </head>
      <body className={`${mono.className} min-h-screen flex flex-col`}>
        <main className="flex-1 flex flex-col">{children}</main>
      </body>
    </html>
  );
}
