import './globals.css';
import { Space_Grotesk, Inter } from 'next/font/google';
import { PROFILE } from '@/lib/data';

const head = Space_Grotesk({ subsets: ['latin'], variable: '--font-head', display: 'swap' });
const body = Inter({ subsets: ['latin'], variable: '--font-body', display: 'swap' });

export const metadata = {
  title: `${PROFILE.name} | ${PROFILE.role}`,
  description: `${PROFILE.name}: ${PROFILE.role}. ${PROFILE.intro}`,
};

export const viewport = {
  themeColor: '#05030d',
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={`${head.variable} ${body.variable}`}>
      <body>{children}</body>
    </html>
  );
}
