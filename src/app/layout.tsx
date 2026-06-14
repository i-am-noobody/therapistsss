import type { Metadata } from 'next';
import '../globals.css';

export const metadata: Metadata = {
  title: 'Jamuna App',
  description: 'Next.js 15 App Router placeholder application',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
