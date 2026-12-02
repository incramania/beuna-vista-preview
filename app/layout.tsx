import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'Beuna Vista | HR & Operations',
  description: 'Internal HR, Accounts and Office Operations preview dashboard.',
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
