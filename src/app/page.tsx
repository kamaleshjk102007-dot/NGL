import Link from 'next/link';
import { MessageSquare, Shield, Sparkles, Smartphone, ArrowRight } from 'lucide-react';

export default function Home() {
  return (
    <div className="flex-1 flex flex-col justify-between p-6 text-center">
      {/* Header */}
      <div className="pt-8">
        <div className="inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-gradient-to-tr from-pink-500 to-amber-500 shadow-lg shadow-pink-500/20 mb-6">
          <MessageSquare className="w-8 h-8 text-white" />
        </div>
        <h1 className="text-4xl font-extrabold tracking-tight bg-gradient-to-r from-pink-500 via-rose-500 to-amber-500 bg-clip-text text-transparent">
          ngl.link
        </h1>
        <p className="mt-2 text-sm text-slate-400 font-medium">
          Anonymous Q&A for Instagram Stories
        </p>
      </div>

      {/* Feature Pills */}
      <div className="space-y-3 my-8">
        <div className="bg-[#1A1B26] border border-[#2E334D] p-4 rounded-2xl flex items-center gap-4 text-left">
          <div className="w-10 h-10 rounded-xl bg-pink-500/10 flex items-center justify-center shrink-0">
            <Sparkles className="w-5 h-5 text-pink-500" />
          </div>
          <div>
            <h3 className="font-semibold text-white text-sm">Send Anonymously</h3>
            <p className="text-xs text-slate-400">Ask anything without revealing who you are</p>
          </div>
        </div>

        <div className="bg-[#1A1B26] border border-[#2E334D] p-4 rounded-2xl flex items-center gap-4 text-left">
          <div className="w-10 h-10 rounded-xl bg-amber-500/10 flex items-center justify-center shrink-0">
            <Smartphone className="w-5 h-5 text-amber-500" />
          </div>
          <div>
            <h3 className="font-semibold text-white text-sm">Pro Hints Engine</h3>
            <p className="text-xs text-slate-400">See device type & city/region location</p>
          </div>
        </div>

        <div className="bg-[#1A1B26] border border-[#2E334D] p-4 rounded-2xl flex items-center gap-4 text-left">
          <div className="w-10 h-10 rounded-xl bg-blue-500/10 flex items-center justify-center shrink-0">
            <Shield className="w-5 h-5 text-blue-500" />
          </div>
          <div>
            <h3 className="font-semibold text-white text-sm">Private Recipient Inbox</h3>
            <p className="text-xs text-slate-400">Manage, organize, and reply in private</p>
          </div>
        </div>
      </div>

      {/* Actions */}
      <div className="space-y-3 pb-8">
        <Link
          href="/jk"
          className="w-full inline-flex items-center justify-center gap-2 py-4 px-6 rounded-2xl bg-gradient-to-r from-pink-500 to-amber-500 hover:opacity-95 font-bold text-white shadow-lg shadow-pink-500/25 transition active:scale-[0.98]"
        >
          Try the sender view
          <ArrowRight className="w-5 h-5" />
        </Link>
        <Link
          href="/inbox"
          className="w-full inline-flex items-center justify-center py-3.5 px-6 rounded-2xl bg-[#1A1B26] hover:bg-[#24283B] text-slate-300 font-semibold text-sm border border-[#2E334D] transition"
        >
          Open Recipient Inbox
        </Link>
      </div>
    </div>
  );
}

