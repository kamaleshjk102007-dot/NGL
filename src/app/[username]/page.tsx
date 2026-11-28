'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { Instagram, ArrowRight, ShieldCheck } from 'lucide-react';

const RANDOM_PROMPTS = [
  "wyd later?",
  "send me anonymous messages!",
  "What is your honest opinion of me?",
  "Tell me a secret you never told anyone",
  "Do you have a crush on someone right now?",
  "Who was your first crush?",
  "What's your biggest regret?",
];

interface SenderPageProps {
  params: {
    username: string;
  };
}

export default function SenderPage({ params }: SenderPageProps) {
  const router = useRouter();
  const username = decodeURIComponent(params.username).replace(/^\/+/, '');
  const [promptIndex, setPromptIndex] = useState(0);
  const [question, setQuestion] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  // Mandatory Instagram Handle State
  const [hasEnteredHandle, setHasEnteredHandle] = useState(false);
  const [senderHandle, setSenderHandle] = useState('');
  const [inputError, setInputError] = useState('');

  const cyclePrompt = () => {
    setPromptIndex((prev) => (prev + 1) % RANDOM_PROMPTS.length);
  };

  const handleContinueWithHandle = (e: React.FormEvent) => {
    e.preventDefault();
    const cleanHandle = senderHandle.trim().replace(/^@/, '');
    if (!cleanHandle) {
      setInputError('Please enter your Instagram username to continue');
      return;
    }
    setInputError('');
    setHasEnteredHandle(true);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const finalQuestion = question.trim() || RANDOM_PROMPTS[promptIndex];
    setIsSubmitting(true);

    try {
      await fetch('/api/submit', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          username,
          question: finalQuestion,
          senderInstagram: senderHandle.trim().replace(/^@/, ''),
          gameSlug: 'ngl_ask_anything',
          deviceId: 'dev_' + Math.random().toString(36).substring(2, 10),
        }),
      });

      router.push(`/p/sent?lng=en&username=${encodeURIComponent(username)}`);
    } catch (err) {
      router.push(`/p/sent?lng=en&username=${encodeURIComponent(username)}`);
    }
  };

  return (
    <div className="flex-1 flex flex-col justify-between px-6 pt-12 pb-8 min-h-screen relative">
      {/* ================= MANDATORY SENDER HANDLE GATE MODAL ================= */}
      {!hasEnteredHandle && (
        <div className="fixed inset-0 z-50 bg-black/75 backdrop-blur-md flex items-center justify-center p-4">
          <div className="w-full max-w-sm bg-white rounded-[32px] p-6 shadow-2xl animate-in fade-in zoom-in-95 duration-200">
            {/* Instagram Gradient Icon */}
            <div className="w-14 h-14 rounded-2xl bg-gradient-to-tr from-[#E5186E] to-[#FF8C00] flex items-center justify-center mx-auto mb-4 text-white shadow-xl shadow-pink-500/20">
              <Instagram className="w-7 h-7" />
            </div>

            <h3 className="text-xl font-black text-black text-center tracking-tight">
              Enter Your username or id
            </h3>

            {/* Clear Transparent Notice */}
            <div className="my-3.5 bg-[#F8FAFC] border border-slate-200/80 rounded-2xl p-3.5 text-[12px] text-slate-600 leading-relaxed">
              <div className="flex items-start gap-2">
                <ShieldCheck className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                <p>
                  your Instagram username should not share with others 100% only for verification <span className="font-bold text-black"></span>.
                </p>
              </div>
            </div>

            <form onSubmit={handleContinueWithHandle}>
              {/* Username Input Box */}
              <div className="relative mt-3">
                <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none text-slate-400">
                  <span className="text-base font-bold text-slate-400">@</span>
                </div>
                <input
                  type="text"
                  value={senderHandle}
                  onChange={(e) => {
                    setSenderHandle(e.target.value);
                    if (inputError) setInputError('');
                  }}
                  placeholder="user_name"
                  autoFocus
                  className="w-full bg-[#F1F5F9] text-black placeholder:text-slate-400 text-sm font-bold rounded-2xl pl-9 pr-4 py-4 focus:outline-none focus:ring-2 focus:ring-[#E5186E] transition border-none"
                />
              </div>

              {inputError && (
                <p className="text-[12px] font-semibold text-rose-500 mt-2 text-center">
                  {inputError}
                </p>
              )}

              {/* Mandatory Continue Button */}
              <button
                type="submit"
                className="w-full mt-5 py-4 rounded-full bg-black hover:bg-neutral-900 active:scale-[0.98] text-white font-extrabold text-[15px] tracking-wide shadow-lg transition flex items-center justify-center gap-2"
              >
                <span>I am not a bot</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </form>
          </div>
        </div>
      )}

      {/* ================= MAIN QUESTION ASKING PAGE (IMAGE 2 MATCH) ================= */}
      <div className="flex flex-col items-center w-full">
        {/* Main White Rounded Card */}
        <div className="w-full bg-white rounded-[32px] shadow-2xl overflow-hidden">
          {/* Card Top: Avatar + @username + send me anonymous messages! */}
          <div className="p-5 pb-3 flex items-center gap-3 bg-white">
            <div className="w-12 h-12 rounded-full bg-[#E2E8F0] flex items-center justify-center shrink-0">
              <svg className="w-7 h-7 text-[#94A3B8]" fill="currentColor" viewBox="0 0 24 24">
                <path d="M12 12c2.21 0 4-1.79 4-4s-1.79-4-4-4-4 1.79-4 4 1.79 4 4 4zm0 2c-2.67 0-8 1.34-8 4v2h16v-2c0-2.66-5.33-4-8-4z" />
              </svg>
            </div>
            <div className="flex flex-col">
              <span className="text-[13px] font-semibold text-black leading-tight">@{username}</span>
              <span className="text-[14px] font-bold text-black leading-tight mt-0.5">
                send me anonymous messages!
              </span>
            </div>
          </div>

          {/* Card Body: Soft Pink Gradient Area with Dice Button */}
          <div className="bg-gradient-to-b from-[#FCE4EC] to-[#FDE8E8] p-4 pt-3 relative min-h-[140px] flex flex-col justify-between">
            <textarea
              value={question}
              onChange={(e) => setQuestion(e.target.value)}
              placeholder={RANDOM_PROMPTS[promptIndex]}
              rows={4}
              maxLength={300}
              className="w-full bg-transparent text-[#1E293B] placeholder:text-[#D188A3] placeholder:font-normal text-[18px] leading-relaxed resize-none focus:outline-none border-none p-1"
            />
            {/* Bottom info: Sender Handle badge + Dice Button */}
            <div className="flex justify-between items-center pt-1">


              <button
                type="button"
                onClick={cyclePrompt}
                className="w-8 h-8 rounded-full bg-white/90 shadow-sm border border-pink-200/60 flex items-center justify-center text-base hover:scale-110 active:scale-95 transition select-none"
              >
                🎲
              </button>
            </div>
          </div>
        </div>

        {/* 🔒 anonymous q&a */}
        <div className="flex items-center gap-1.5 mt-4 text-[13px] font-medium text-white drop-shadow-sm">
          <span>🔒</span>
          <span>anonymous q&a</span>
        </div>

        {/* Send! Button */}
        <button
          type="button"
          onClick={handleSubmit}
          disabled={isSubmitting}
          className="mt-3 w-full py-4 rounded-full bg-black hover:bg-neutral-900 active:scale-[0.98] text-white font-black text-[17px] tracking-wide shadow-xl transition disabled:opacity-50"
        >
          {isSubmitting ? 'Sending...' : 'Send!'}
        </button>
      </div>

      {/* Bottom Section */}
      <div className="flex flex-col items-center w-full mt-auto pt-8">
        <p className="text-[14px] font-normal text-white text-center mb-3 drop-shadow-sm">
          👇 224 friends just tapped the button 👇
        </p>

        <a
          href="https://play.google.com/store/apps/details?id=com.nglreactnative"
          target="_blank"
          rel="noopener noreferrer"
          className="w-full py-4 rounded-full bg-black hover:bg-neutral-900 active:scale-[0.98] text-white font-black text-[16px] text-center shadow-xl transition"
        >
          Get your own messages!
        </a>

        <div className="flex items-center gap-4 mt-6 text-[12px] text-white/80 font-medium drop-shadow-sm">
          <a href="#" className="hover:underline">Terms</a>
          <a href="#" className="hover:underline">Privacy</a>
        </div>
      </div>
    </div>
  );
}
