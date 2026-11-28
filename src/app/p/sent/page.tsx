'use client';

import Link from 'next/link';
import { useRouter } from 'next/navigation';

interface SentPageProps {
  searchParams: {
    username?: string;
  };
}

export default function SentPage({ searchParams }: SentPageProps) {
  const router = useRouter();
  const username = searchParams.username || 'user';

  return (
    <div className="flex-1 flex flex-col justify-between px-6 pt-6 pb-12 min-h-screen">
      {/* Top Bar: Back Arrow `<` in white */}
      <div className="w-full">
        <button
          onClick={() => router.back()}
          className="p-1 -ml-1 text-white hover:opacity-75 transition active:scale-95"
          aria-label="Back"
        >
          <svg className="w-6 h-6 stroke-[3]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" d="M15 19l-7-7 7-7" />
          </svg>
        </button>
      </div>

      {/* Center Section: White Circle with Pink/Red Checkmark + Sent! + Friends tapped */}
      <div className="flex flex-col items-center justify-center my-auto">
        {/* Solid White Circle with Pink Checkmark */}
        <div className="w-24 h-24 rounded-full bg-white flex items-center justify-center mb-6 shadow-xl">
          <svg className="w-13 h-13 text-[#E5186E] stroke-[3.5]" fill="none" stroke="currentColor" viewBox="0 0 24 24" style={{ width: '48px', height: '48px' }}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
          </svg>
        </div>

        {/* Sent! */}
        <h1 className="text-[36px] font-black text-white tracking-tight mb-2 drop-shadow-sm">
          Sent!
        </h1>

        {/* 👇 257 friends just tapped the button 👇 */}
        <p className="text-[21px] font-normal text-white text-center leading-snug max-w-[280px] drop-shadow-sm">
          👇 257 friends just tapped the button 👇
        </p>

        {/* Big Black Button: Get your own messages! */}
        <a
          href="https://play.google.com/store/apps/details?id=com.nglreactnative"
          target="_blank"
          rel="noopener noreferrer"
          className="mt-8 w-full py-4 rounded-full bg-black hover:bg-neutral-900 active:scale-[0.98] text-white font-black text-[16px] text-center shadow-2xl transition"
        >
          Get your own messages!
        </a>

        {/* Underlined White Text: Send another message */}
        <Link
          href={`/${encodeURIComponent(username)}`}
          className="mt-5 text-[15px] font-bold text-white underline underline-offset-4 hover:opacity-80 transition drop-shadow-sm"
        >
          Send another message
        </Link>
      </div>

      {/* Bottom spacer */}
      <div className="h-6" />
    </div>
  );
}
