import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'NGL',
  description: 'send me anonymous messages!',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className="antialiased min-h-screen">
        <main className="max-w-[420px] mx-auto min-h-screen relative flex flex-col bg-gradient-to-b from-[#E5186E] via-[#FF5533] to-[#FF8C00]">
          {children}
        </main>
      </body>
    </html>
  );
}
