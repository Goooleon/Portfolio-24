import { Inter, Alegreya } from 'next/font/google';
import './globals.css';
import React from 'react';
import AppShell from './Components/app-shell';
import { SpeedInsights } from '@vercel/speed-insights/next';

const inter = Inter({
 subsets: ['latin'],
 display: 'swap',
 variable: '--next-font-inter',
});

const alegreya = Alegreya({
 subsets: ['latin'],
 display: 'swap',
 variable: '--next-font-alegreya',
});

export default function RootLayout({
 children,
}: Readonly<{
 children: React.ReactNode;
}>) {
 return (
   <html lang="en" className={`${inter.variable} ${alegreya.variable}`} suppressHydrationWarning>
     <body>
       <AppShell>{children}</AppShell>
       <SpeedInsights />
     </body>
   </html>
 );
}