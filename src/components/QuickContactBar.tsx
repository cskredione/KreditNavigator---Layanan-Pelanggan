import React, { useState } from 'react';
import { OFFICIAL_PHONE, OFFICIAL_PHONE_FORMATTED, OFFICIAL_WA_URL } from '../data/seoData';
import { Phone, MessageSquare, Copy, Check, ChevronUp, ChevronDown, ShieldCheck } from 'lucide-react';

export const QuickContactBar: React.FC = () => {
  const [copied, setCopied] = useState(false);
  const [minimized, setMinimized] = useState(false);

  const handleCopy = () => {
    navigator.clipboard.writeText(OFFICIAL_PHONE);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <aside aria-label="Layanan Bantuan Cepat" className="fixed bottom-4 right-4 z-40 max-w-sm w-[calc(100vw-2rem)] sm:w-auto shadow-2xl transition-all duration-300">
      {minimized ? (
        <button
          onClick={() => setMinimized(false)}
          className="flex items-center gap-2 bg-slate-900 text-white px-4 py-2.5 rounded-full shadow-lg border border-slate-700 hover:bg-slate-800 transition text-xs font-bold"
        >
          <span className="w-2.5 h-2.5 rounded-full bg-emerald-400 animate-ping"></span>
          <span>Hubungi Bantuan: {OFFICIAL_PHONE_FORMATTED}</span>
          <ChevronUp className="w-4 h-4 text-slate-400" />
        </button>
      ) : (
        <div className="bg-slate-900 text-white rounded-2xl p-3.5 border border-slate-800 shadow-2xl backdrop-blur-md">
          {/* Header Row */}
          <div className="flex items-center justify-between gap-3 pb-2.5 border-b border-slate-800 text-xs">
            <div className="flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse"></span>
              <span className="font-bold text-slate-200">Layanan Bantuan Resmi 24 Jam</span>
            </div>
            <button
              onClick={() => setMinimized(true)}
              className="text-slate-400 hover:text-white p-1 rounded-md hover:bg-slate-800 transition"
              title="Kecilkan bar kontak"
            >
              <ChevronDown className="w-4 h-4" />
            </button>
          </div>

          {/* Number & Copy */}
          <div className="py-2.5 flex items-center justify-between gap-2">
            <div>
              <div className="text-[10px] text-slate-400 uppercase tracking-wider font-semibold">
                Nomor Layanan Resmi
              </div>
              <div className="text-base sm:text-lg font-black text-emerald-400 font-mono tracking-wider">
                {OFFICIAL_PHONE_FORMATTED}
              </div>
            </div>
            <button
              onClick={handleCopy}
              className="px-2.5 py-1.5 rounded-lg text-xs font-medium bg-slate-800 hover:bg-slate-700 text-slate-200 border border-slate-700 flex items-center gap-1 transition"
              title="Salin nomor"
            >
              {copied ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
              <span>{copied ? 'Tersalin' : 'Salin'}</span>
            </button>
          </div>

          {/* Actions */}
          <div className="grid grid-cols-2 gap-2 pt-1">
            <a
              href={`tel:${OFFICIAL_PHONE}`}
              className="flex items-center justify-center gap-1.5 py-2 px-3 rounded-xl bg-blue-600 hover:bg-blue-500 text-white text-xs font-bold transition shadow-sm"
            >
              <Phone className="w-3.5 h-3.5" />
              <span>Panggil CS</span>
            </a>
            <a
              href={OFFICIAL_WA_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-center gap-1.5 py-2 px-3 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-bold transition shadow-sm"
            >
              <MessageSquare className="w-3.5 h-3.5" />
              <span>Chat WA</span>
            </a>
          </div>

          <div className="mt-2 text-[10px] text-slate-400 text-center flex items-center justify-center gap-1">
            <ShieldCheck className="w-3 h-3 text-emerald-400" />
            <span>KreditNavigator Resmi • Perlindungan Nasabah</span>
          </div>
        </div>
      )}
    </aside>
  );
};
