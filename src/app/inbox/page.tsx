'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { 
  Inbox as InboxIcon, 
  Smartphone, 
  MapPin, 
  Clock, 
  Star, 
  Trash2, 
  Share2, 
  Sparkles, 
  Check, 
  Copy,
  ChevronRight,
  Filter
} from 'lucide-react';

interface Message {
  id: string;
  content: string;
  game_slug: string;
  is_read: number;
  is_favorite: number;
  category?: string;
  notes?: string;
  created_at: string;
  device_type: string;
  city?: string;
  region?: string;
  country?: string;
  time_hint: string;
}

export default function InboxPage() {
  const [messages, setMessages] = useState<Message[]>([]);
  const [loading, setLoading] = useState(true);
  const [selectedMessage, setSelectedMessage] = useState<Message | null>(null);
  const [showHintsModal, setShowHintsModal] = useState(false);
  const [filter, setFilter] = useState<'all' | 'unread' | 'favorites'>('all');
  const [copiedLink, setCopiedLink] = useState(false);

  const fetchMessages = async () => {
    try {
      const res = await fetch(`/api/messages?filter=${filter}`);
      const data = await res.json();
      if (Array.isArray(data)) {
        setMessages(data);
      }
    } catch (err) {
      console.error('Error fetching messages:', err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchMessages();
    const interval = setInterval(fetchMessages, 4000); // Poll for real-time messages
    return () => clearInterval(interval);
  }, [filter]);

  const toggleFavorite = async (id: string, current: number, e?: React.MouseEvent) => {
    if (e) e.stopPropagation();
    try {
      await fetch('/api/messages', {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ id, is_favorite: current === 1 ? 0 : 1 }),
      });
      fetchMessages();
      if (selectedMessage?.id === id) {
        setSelectedMessage((prev) => prev ? { ...prev, is_favorite: current === 1 ? 0 : 1 } : null);
      }
    } catch (err) {
      console.error(err);
    }
  };

  const deleteMessage = async (id: string, e?: React.MouseEvent) => {
    if (e) e.stopPropagation();
    try {
      await fetch(`/api/messages?id=${id}`, { method: 'DELETE' });
      fetchMessages();
      if (selectedMessage?.id === id) setSelectedMessage(null);
    } catch (err) {
      console.error(err);
    }
  };

  const openMessage = (msg: Message) => {
    setSelectedMessage(msg);
    if (msg.is_read === 0) {
      fetch('/api/messages', {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ id: msg.id, is_read: 1 }),
      });
      fetchMessages();
    }
  };

  const copyShareLink = () => {
    navigator.clipboard.writeText(`${window.location.origin}/jk`);
    setCopiedLink(true);
    setTimeout(() => setCopiedLink(false), 2000);
  };

  return (
    <div className="flex-1 flex flex-col h-screen overflow-hidden">
      {/* Top App Header */}
      <div className="p-4 bg-[#1A1B26] border-b border-[#2E334D] flex items-center justify-between shrink-0">
        <div className="flex items-center gap-2">
          <div className="w-9 h-9 rounded-xl bg-gradient-to-tr from-pink-500 to-amber-500 flex items-center justify-center font-bold text-white shadow-md">
            N
          </div>
          <div>
            <h1 className="text-sm font-extrabold text-white">NGL Inbox</h1>
            <p className="text-[11px] text-slate-400">@jk</p>
          </div>
        </div>
        <button
          onClick={copyShareLink}
          className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-pink-500/10 hover:bg-pink-500/20 text-pink-400 text-xs font-semibold border border-pink-500/20 transition"
        >
          {copiedLink ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
          <span>{copiedLink ? 'Copied' : 'Copy Link'}</span>
        </button>
      </div>

      {/* Filter Tabs */}
      <div className="flex gap-2 p-3 bg-[#0D0E15] border-b border-[#2E334D] text-xs font-semibold shrink-0">
        <button
          onClick={() => setFilter('all')}
          className={`flex-1 py-1.5 rounded-lg transition ${
            filter === 'all' ? 'bg-[#24283B] text-white' : 'text-slate-400 hover:text-slate-200'
          }`}
        >
          All ({messages.length})
        </button>
        <button
          onClick={() => setFilter('unread')}
          className={`flex-1 py-1.5 rounded-lg transition ${
            filter === 'unread' ? 'bg-[#24283B] text-white' : 'text-slate-400 hover:text-slate-200'
          }`}
        >
          Unread
        </button>
        <button
          onClick={() => setFilter('favorites')}
          className={`flex-1 py-1.5 rounded-lg transition ${
            filter === 'favorites' ? 'bg-[#24283B] text-white' : 'text-slate-400 hover:text-slate-200'
          }`}
        >
          Favorites
        </button>
      </div>

      {/* Message List */}
      <div className="flex-1 overflow-y-auto p-4 space-y-3">
        {loading ? (
          <div className="text-center py-12 text-slate-500 text-sm">Loading messages...</div>
        ) : messages.length === 0 ? (
          <div className="text-center py-16 px-4">
            <div className="w-16 h-16 rounded-2xl bg-[#1A1B26] border border-[#2E334D] flex items-center justify-center mx-auto mb-4 text-slate-500">
              <InboxIcon className="w-8 h-8" />
            </div>
            <h3 className="text-base font-bold text-white">No messages yet</h3>
            <p className="text-xs text-slate-400 mt-1 max-w-xs mx-auto">
              Share your link on your Instagram story to start receiving anonymous messages!
            </p>
            <button
              onClick={copyShareLink}
              className="mt-5 inline-flex items-center gap-2 py-2.5 px-5 rounded-xl bg-gradient-to-r from-pink-500 to-amber-500 text-white font-bold text-xs shadow-md transition"
            >
              <Share2 className="w-3.5 h-3.5" />
              <span>Copy Link to Share</span>
            </button>
          </div>
        ) : (
          messages.map((msg) => (
            <div
              key={msg.id}
              onClick={() => openMessage(msg)}
              className={`p-4 rounded-2xl border transition cursor-pointer relative overflow-hidden flex flex-col justify-between ${
                msg.is_read === 0
                  ? 'bg-gradient-to-br from-[#1E1B4B] to-[#1A1B26] border-pink-500/40 shadow-lg shadow-pink-500/5'
                  : 'bg-[#1A1B26] border-[#2E334D] hover:border-slate-600'
              }`}
            >
              <div className="flex items-start justify-between gap-3">
                <p className="text-sm font-semibold text-white line-clamp-2 leading-snug">
                  {msg.content}
                </p>
                <button
                  onClick={(e) => toggleFavorite(msg.id, msg.is_favorite, e)}
                  className="p-1 rounded-lg text-slate-500 hover:text-amber-400 transition shrink-0"
                >
                  <Star
                    className={`w-4 h-4 ${
                      msg.is_favorite === 1 ? 'fill-amber-400 text-amber-400' : ''
                    }`}
                  />
                </button>
              </div>

              <div className="flex items-center justify-between mt-3 text-[11px] text-slate-400">
                <span className="flex items-center gap-1 font-medium">
                  <Clock className="w-3 h-3 text-slate-500" />
                  {new Date(msg.created_at).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                </span>
                <span className="flex items-center gap-1 text-pink-400 font-semibold">
                  <span>View Details</span>
                  <ChevronRight className="w-3.5 h-3.5" />
                </span>
              </div>
            </div>
          ))
        )}
      </div>

      {/* Message Detail & Hints Modal */}
      {selectedMessage && (
        <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-end sm:items-center justify-center p-0 sm:p-4">
          <div className="w-full max-w-md bg-[#1A1B26] border border-[#2E334D] rounded-t-3xl sm:rounded-3xl p-6 max-h-[90vh] overflow-y-auto animate-in slide-in-from-bottom duration-200">
            {/* Header Actions */}
            <div className="flex items-center justify-between mb-4 pb-2 border-b border-[#2E334D]">
              <span className="text-xs font-bold uppercase tracking-wider text-slate-400">
                Message Detail
              </span>
              <div className="flex items-center gap-2">
                <button
                  onClick={() => toggleFavorite(selectedMessage.id, selectedMessage.is_favorite)}
                  className="p-2 rounded-xl bg-[#24283B] text-slate-300 hover:text-amber-400"
                >
                  <Star
                    className={`w-4 h-4 ${
                      selectedMessage.is_favorite === 1 ? 'fill-amber-400 text-amber-400' : ''
                    }`}
                  />
                </button>
                <button
                  onClick={() => deleteMessage(selectedMessage.id)}
                  className="p-2 rounded-xl bg-[#24283B] text-slate-300 hover:text-rose-400"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
                <button
                  onClick={() => {
                    setSelectedMessage(null);
                    setShowHintsModal(false);
                  }}
                  className="px-3 py-1.5 rounded-xl bg-[#24283B] text-xs font-bold text-slate-300 hover:text-white"
                >
                  Close
                </button>
              </div>
            </div>

            {/* Sticker Message Card */}
            <div className="rounded-3xl p-6 bg-gradient-to-b from-[#F43F5E] to-[#FB923C] text-white shadow-2xl mb-6 text-center">
              <span className="text-xs uppercase tracking-wider font-extrabold text-white/80 block mb-2">
                Anonymous Q&A
              </span>
              <p className="text-xl font-black leading-snug drop-shadow-md">
                "{selectedMessage.content}"
              </p>
              <span className="text-[11px] text-white/70 block mt-4 font-medium">
                {new Date(selectedMessage.created_at).toLocaleString()}
              </span>
            </div>

            {/* "Who sent this?" Hint Panel */}
            <div className="bg-[#0D0E15] border border-[#2E334D] rounded-2xl p-4 mb-4">
              <div className="flex items-center justify-between mb-3">
                <div className="flex items-center gap-2">
                  <Sparkles className="w-4 h-4 text-pink-500" />
                  <h4 className="text-xs font-bold text-white uppercase tracking-wider">
                    Sender Hints (NGL Pro Engine)
                  </h4>
                </div>
                <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-emerald-500/20 text-emerald-400 border border-emerald-500/30">
                  REVEALED
                </span>
              </div>

              <div className="grid grid-cols-2 gap-3 text-xs">
                <div className="bg-[#1A1B26] p-3 rounded-xl border border-[#2E334D]/60">
                  <div className="flex items-center gap-1.5 text-slate-400 mb-1">
                    <Smartphone className="w-3.5 h-3.5 text-pink-400" />
                    <span className="text-[11px] font-semibold">Device Type</span>
                  </div>
                  <p className="font-bold text-white text-sm">
                    {selectedMessage.device_type || 'Unknown'}
                  </p>
                </div>

                <div className="bg-[#1A1B26] p-3 rounded-xl border border-[#2E334D]/60">
                  <div className="flex items-center gap-1.5 text-slate-400 mb-1">
                    <MapPin className="w-3.5 h-3.5 text-amber-400" />
                    <span className="text-[11px] font-semibold">Location</span>
                  </div>
                  <p className="font-bold text-white text-sm">
                    {selectedMessage.city || 'Chennai'}, {selectedMessage.country || 'India'}
                  </p>
                </div>
              </div>

              <div className="mt-3 bg-[#1A1B26] p-2.5 rounded-xl border border-[#2E334D]/60 text-[11px] text-slate-400 flex items-center justify-between">
                <span>Instagram Username:</span>
                <span className="font-semibold text-slate-300 italic">Not available from NGL (100% anonymous)</span>
              </div>
            </div>

            {/* Share to Story CTA */}
            <button
              onClick={() => {
                alert('Card ready! In production, this copies the 9:16 high-res sticker directly to your Instagram Stories clipboard.');
              }}
              className="w-full py-3.5 px-4 rounded-xl bg-gradient-to-r from-pink-500 to-amber-500 hover:opacity-95 font-bold text-white text-xs tracking-wide flex items-center justify-center gap-2 shadow-lg shadow-pink-500/20 transition active:scale-[0.98]"
            >
              <Share2 className="w-4 h-4" />
              <span>Share Response to Instagram Story</span>
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

