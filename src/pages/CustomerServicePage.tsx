import React, { useState, useRef, useEffect } from 'react';
import { PageId, SupportTicket } from '../types';
import { OFFICIAL_PHONE, OFFICIAL_PHONE_FORMATTED, OFFICIAL_WA_URL } from '../data/seoData';
import {
  MessageSquare,
  Send,
  User,
  ShieldCheck,
  CheckCircle2,
  Clock,
  Phone,
  Paperclip,
  FileText,
  AlertCircle,
  HelpCircle,
  CornerDownRight,
  ExternalLink
} from 'lucide-react';

interface CustomerServicePageProps {
  onNavigate: (page: PageId) => void;
}

interface ChatMessage {
  id: string;
  sender: 'user' | 'agent';
  text: string;
  time: string;
  action?: {
    label: string;
    targetPage?: PageId;
    url?: string;
  };
}

export const CustomerServicePage: React.FC<CustomerServicePageProps> = ({ onNavigate }) => {
  // Live Chat State
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: '1',
      sender: 'agent',
      text: 'Halo! Selamat datang di layanan Customer Service (CS) resmi KreditNavigator. Saya Siti dari Tim Konsumen. Ada yang bisa kami bantu hari ini terkait layanan atau prosedur pembatalan pinjaman?',
      time: '09:00'
    }
  ]);
  const [inputText, setInputText] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  // Form Ticket State
  const [ticketName, setTicketName] = useState('');
  const [ticketPhone, setTicketPhone] = useState('');
  const [ticketCategory, setTicketCategory] = useState('Pembatalan Pinjaman');
  const [ticketSubject, setTicketSubject] = useState('');
  const [ticketMessage, setTicketMessage] = useState('');
  const [submittedTicket, setSubmittedTicket] = useState<SupportTicket | null>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages, isTyping]);

  const handleSendMessage = (textToSend?: string) => {
    const text = textToSend || inputText;
    if (!text.trim()) return;

    const userMsg: ChatMessage = {
      id: Date.now().toString(),
      sender: 'user',
      text: text,
      time: new Date().toLocaleTimeString('id-ID', { hour: '2-digit', minute: '2-digit' })
    };

    setMessages((prev) => [...prev, userMsg]);
    if (!textToSend) setInputText('');
    setIsTyping(true);

    // Dynamic smart responses
    setTimeout(() => {
      let replyText = 'Terima kasih atas pesan Anda. Tim CS KreditNavigator siap memberikan solusi terbaik.';
      let replyAction: ChatMessage['action'] | undefined = undefined;

      const lower = text.toLowerCase();
      if (lower.includes('batal') || lower.includes('cancel') || lower.includes('membatalkan')) {
        replyText =
          'Untuk pembatalan pinjaman KreditNavigator, Anda berhak mengajukan pembatalan secara resmi tanpa dipungut biaya liar. Anda dapat langsung mengisi formulir pembatalan online atau konfirmasi langsung dengan kami.';
        replyAction = {
          label: 'Buka Formulir Pembatalan Resmi',
          targetPage: 'cara-membatalkan'
        };
      } else if (lower.includes('nomor') || lower.includes('telepon') || lower.includes('hotline') || lower.includes('kontak')) {
        replyText = `Nomor resmi layanan dan Call Center KreditNavigator adalah ${OFFICIAL_PHONE_FORMATTED}. Saluran ini beroperasi 24 jam setiap hari bebas pulsa.`;
        replyAction = {
          label: `Hubungi Call Center ${OFFICIAL_PHONE_FORMATTED}`,
          url: `tel:${OFFICIAL_PHONE}`
        };
      } else if (lower.includes('wa') || lower.includes('whatsapp') || lower.includes('chat')) {
        replyText = `Anda juga dapat terhubung langsung ke WhatsApp resmi Customer Service KreditNavigator di nomor ${OFFICIAL_PHONE_FORMATTED} untuk respon kilat.`;
        replyAction = {
          label: 'Lanjutkan ke WhatsApp CS Resmi',
          url: OFFICIAL_WA_URL
        };
      } else if (lower.includes('biaya') || lower.includes('denda') || lower.includes('gratis')) {
        replyText =
          'Pengajuan pembatalan resmi di KreditNavigator TIDAK dikenakan biaya apapun bila dana belum dicairkan. Waspada bila ada pihak yang meminta transfer uang jaminan ke rekening perseorangan.';
      } else {
        replyText = `Baik, pesan Anda kami catat. Untuk verifikasi data akun KreditNavigator Anda lebih lanjut, silakan sampaikan nomor kontrak atau hubungi Call Center di ${OFFICIAL_PHONE_FORMATTED}.`;
      }

      setMessages((prev) => [
        ...prev,
        {
          id: (Date.now() + 1).toString(),
          sender: 'agent',
          text: replyText,
          time: new Date().toLocaleTimeString('id-ID', { hour: '2-digit', minute: '2-digit' }),
          action: replyAction
        }
      ]);
      setIsTyping(false);
    }, 1200);
  };

  const handleTicketSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!ticketName || !ticketPhone || !ticketMessage) return;

    const newTicket: SupportTicket = {
      ticketId: `KN-CS-${Math.floor(10000 + Math.random() * 90000)}`,
      name: ticketName,
      phone: ticketPhone,
      subject: ticketSubject || 'Permohonan Layanan Konsumen',
      category: ticketCategory,
      message: ticketMessage,
      createdAt: '5 November 2026, ' + new Date().toLocaleTimeString('id-ID', { hour: '2-digit', minute: '2-digit' }),
      status: 'Diproses'
    };

    setSubmittedTicket(newTicket);
  };

  return (
    <div className="space-y-12 py-8 md:py-12">
      {/* Header section for CS KreditNavigator */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto space-y-4">
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-emerald-50 border border-emerald-200 text-emerald-800 text-xs font-bold">
            <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></span>
            <span>Customer Service Online Siaga 24 Jam</span>
            <span className="text-slate-400">•</span>
            <span>Hotline: {OFFICIAL_PHONE_FORMATTED}</span>
          </div>

          {/* Exact H1 for CS KreditNavigator */}
          <h1 className="text-3xl sm:text-4xl md:text-5xl font-black text-slate-900 tracking-tight leading-tight">
            CS KreditNavigator <br />
            <span className="bg-gradient-to-r from-blue-700 via-indigo-600 to-emerald-600 bg-clip-text text-transparent">
              Live Chat & Layanan Pelanggan Resmi
            </span>
          </h1>

          <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
            Terhubung langsung dengan tim Customer Service (CS) resmi KreditNavigator melalui obrolan langsung,
            WhatsApp hotline di <strong>{OFFICIAL_PHONE_FORMATTED}</strong>, atau kirimkan tiket bantuan dengan resolusi cepat.
          </p>
        </div>
      </section>

      {/* Main Dual Area: Interactive Live Chat & Ticket Form */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          
          {/* Left Column: Interactive CS Live Chat Window */}
          <div className="lg:col-span-7 bg-white rounded-3xl shadow-xl border border-slate-200 overflow-hidden flex flex-col h-[600px]">
            {/* Chat Header */}
            <div className="bg-slate-900 text-white p-4 flex items-center justify-between border-b border-slate-800">
              <div className="flex items-center gap-3">
                <div className="relative">
                  <div className="w-10 h-10 rounded-full bg-gradient-to-tr from-emerald-500 to-blue-500 flex items-center justify-center text-white font-bold text-sm">
                    CS
                  </div>
                  <span className="absolute bottom-0 right-0 w-3 h-3 bg-emerald-400 rounded-full border-2 border-slate-900"></span>
                </div>
                <div>
                  <div className="font-bold text-sm flex items-center gap-2">
                    <span>Siti - CS KreditNavigator</span>
                    <span className="text-[10px] bg-emerald-500/20 text-emerald-300 font-semibold px-2 py-0.2 rounded-full">
                      Petugas Resmi
                    </span>
                  </div>
                  <div className="text-[11px] text-slate-400 flex items-center gap-1">
                    <Clock className="w-3 h-3 text-emerald-400" />
                    <span>Aktif Sekarang • Nomor Resmi: {OFFICIAL_PHONE_FORMATTED}</span>
                  </div>
                </div>
              </div>

              <a
                href={OFFICIAL_WA_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="hidden sm:inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-bold transition shadow-xs"
              >
                <MessageSquare className="w-3.5 h-3.5" />
                <span>Buka WhatsApp</span>
              </a>
            </div>

            {/* Quick Prompt Chips */}
            <div className="p-2.5 bg-slate-50 border-b border-slate-200 flex flex-wrap gap-1.5 text-[11px]">
              <span className="text-slate-500 self-center font-medium mr-1">Pertanyaan Cepat:</span>
              <button
                onClick={() => handleSendMessage('Bagaimana cara membatalkan pinjaman saya?')}
                className="px-2.5 py-1 rounded-full bg-white text-slate-700 hover:bg-slate-200 border border-slate-300 transition"
              >
                Cara Batalkan Pinjaman
              </button>
              <button
                onClick={() => handleSendMessage('Berapa nomor Call Center resmi KreditNavigator?')}
                className="px-2.5 py-1 rounded-full bg-white text-slate-700 hover:bg-slate-200 border border-slate-300 transition"
              >
                Nomor Hotline Resmi
              </button>
              <button
                onClick={() => handleSendMessage('Apakah pembatalan dikenakan biaya admin?')}
                className="px-2.5 py-1 rounded-full bg-white text-slate-700 hover:bg-slate-200 border border-slate-300 transition"
              >
                Biaya Pembatalan?
              </button>
            </div>

            {/* Messages Body */}
            <div className="flex-1 p-4 overflow-y-auto space-y-4 bg-slate-50/50 text-xs">
              {messages.map((msg) => {
                const isUser = msg.sender === 'user';
                return (
                  <div
                    key={msg.id}
                    className={`flex flex-col ${isUser ? 'items-end' : 'items-start'} space-y-1`}
                  >
                    <div
                      className={`max-w-[82%] p-3.5 rounded-2xl ${
                        isUser
                          ? 'bg-blue-900 text-white rounded-br-none shadow-sm'
                          : 'bg-white text-slate-800 border border-slate-200 rounded-bl-none shadow-xs'
                      }`}
                    >
                      <p className="leading-relaxed whitespace-pre-wrap">{msg.text}</p>
                      
                      {/* Action button inside message */}
                      {msg.action && (
                        <div className="mt-2.5 pt-2 border-t border-slate-100">
                          {msg.action.targetPage ? (
                            <button
                              onClick={() => onNavigate(msg.action!.targetPage!)}
                              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-rose-600 hover:bg-rose-700 text-white font-bold text-[11px] transition"
                            >
                              <span>{msg.action.label}</span>
                              <CornerDownRight className="w-3.5 h-3.5" />
                            </button>
                          ) : msg.action.url ? (
                            <a
                              href={msg.action.url}
                              target={msg.action.url.startsWith('tel') ? '_self' : '_blank'}
                              rel="noopener noreferrer"
                              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-[11px] transition"
                            >
                              <span>{msg.action.label}</span>
                              <ExternalLink className="w-3.5 h-3.5" />
                            </a>
                          ) : null}
                        </div>
                      )}
                    </div>
                    <span className="text-[10px] text-slate-400 px-1">{msg.time}</span>
                  </div>
                );
              })}

              {isTyping && (
                <div className="flex items-center gap-2 text-slate-500 bg-white p-2.5 rounded-xl border border-slate-200 max-w-fit shadow-xs">
                  <div className="flex gap-1">
                    <span className="w-1.5 h-1.5 bg-emerald-500 rounded-full animate-bounce"></span>
                    <span className="w-1.5 h-1.5 bg-emerald-500 rounded-full animate-bounce delay-100"></span>
                    <span className="w-1.5 h-1.5 bg-emerald-500 rounded-full animate-bounce delay-200"></span>
                  </div>
                  <span className="text-[11px]">CS KreditNavigator sedang mengetik...</span>
                </div>
              )}
              <div ref={messagesEndRef} />
            </div>

            {/* Chat Input Bar */}
            <form
              onSubmit={(e) => {
                e.preventDefault();
                handleSendMessage();
              }}
              className="p-3 bg-white border-t border-slate-200 flex items-center gap-2"
            >
              <input
                type="text"
                placeholder="Ketik pertanyaan Anda ke CS KreditNavigator..."
                value={inputText}
                onChange={(e) => setInputText(e.target.value)}
                className="flex-1 px-4 py-2.5 rounded-xl bg-slate-100 border border-slate-200 text-xs focus:outline-none focus:ring-2 focus:ring-blue-600 focus:bg-white text-slate-800"
              />
              <button
                type="submit"
                disabled={!inputText.trim()}
                className="p-2.5 rounded-xl bg-blue-900 hover:bg-blue-800 disabled:opacity-40 text-white transition cursor-pointer"
                title="Kirim pesan"
              >
                <Send className="w-4 h-4" />
              </button>
            </form>
          </div>

          {/* Right Column: Ticket Submission & WhatsApp Connect */}
          <div className="lg:col-span-5 space-y-6">
            
            {/* Direct WhatsApp Callout Banner */}
            <div className="bg-emerald-600 rounded-3xl p-6 text-white shadow-xl space-y-4">
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 rounded-2xl bg-white/20 flex items-center justify-center font-bold text-white">
                  <MessageSquare className="w-6 h-6" />
                </div>
                <div>
                  <h3 className="font-black text-lg">WhatsApp Resmi CS</h3>
                  <p className="text-xs text-emerald-100">Koneksi chat langsung dan tersimpan</p>
                </div>
              </div>

              <div className="bg-slate-950/20 rounded-2xl p-4 space-y-1">
                <div className="text-[10px] uppercase font-bold text-emerald-200">Nomor Layanan CS</div>
                <div className="text-xl font-mono font-black">{OFFICIAL_PHONE_FORMATTED}</div>
                <div className="text-[11px] text-emerald-100">Jam Layanan: 24 Jam Non-stop</div>
              </div>

              <a
                href={OFFICIAL_WA_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full py-3 bg-white text-emerald-800 hover:bg-emerald-50 rounded-xl font-black text-xs text-center transition flex items-center justify-center gap-2 shadow-md"
              >
                <span>Mulai Chat di WhatsApp</span>
                <ExternalLink className="w-4 h-4" />
              </a>
            </div>

            {/* Formulir Pengaduan / Tiket Layanan */}
            <div className="bg-white rounded-3xl p-6 border border-slate-200 shadow-md space-y-4">
              <div className="flex items-center justify-between pb-3 border-b border-slate-100">
                <div className="flex items-center gap-2">
                  <FileText className="w-4 h-4 text-blue-700" />
                  <h3 className="font-bold text-slate-900 text-sm">Formulir Tiket Aduan CS</h3>
                </div>
                <span className="text-[10px] bg-blue-50 text-blue-800 font-bold px-2 py-0.5 rounded-full">
                  Dokumen Resmi
                </span>
              </div>

              {!submittedTicket ? (
                <form onSubmit={handleTicketSubmit} className="space-y-3 text-xs">
                  <div>
                    <label className="block font-semibold text-slate-700 mb-1">Nama Lengkap</label>
                    <input
                      type="text"
                      required
                      placeholder="Masukkan nama lengkap Anda"
                      value={ticketName}
                      onChange={(e) => setTicketName(e.target.value)}
                      className="w-full px-3 py-2 rounded-xl border border-slate-300 focus:outline-none focus:ring-2 focus:ring-blue-600 text-slate-800"
                    />
                  </div>

                  <div>
                    <label className="block font-semibold text-slate-700 mb-1">Nomor WhatsApp / HP</label>
                    <input
                      type="tel"
                      required
                      placeholder="Contoh: 081234567890"
                      value={ticketPhone}
                      onChange={(e) => setTicketPhone(e.target.value)}
                      className="w-full px-3 py-2 rounded-xl border border-slate-300 focus:outline-none focus:ring-2 focus:ring-blue-600 text-slate-800"
                    />
                  </div>

                  <div>
                    <label className="block font-semibold text-slate-700 mb-1">Kategori Masalah</label>
                    <select
                      value={ticketCategory}
                      onChange={(e) => setTicketCategory(e.target.value)}
                      className="w-full px-3 py-2 rounded-xl border border-slate-300 focus:outline-none focus:ring-2 focus:ring-blue-600 text-slate-800 bg-white"
                    >
                      <option value="Pembatalan Pinjaman">Pembatalan Pinjaman</option>
                      <option value="Kendala Pencairan">Kendala Pencairan</option>
                      <option value="Laporan Oknum Penipuan">Laporan Oknum Penipuan</option>
                      <option value="Verifikasi Data Akun">Verifikasi Data Akun</option>
                      <option value="Konsultasi Lainnya">Konsultasi Lainnya</option>
                    </select>
                  </div>

                  <div>
                    <label className="block font-semibold text-slate-700 mb-1">Detail Aduan / Pesan</label>
                    <textarea
                      required
                      rows={3}
                      placeholder="Jelaskan kendala Anda secara rinci..."
                      value={ticketMessage}
                      onChange={(e) => setTicketMessage(e.target.value)}
                      className="w-full px-3 py-2 rounded-xl border border-slate-300 focus:outline-none focus:ring-2 focus:ring-blue-600 text-slate-800"
                    ></textarea>
                  </div>

                  <button
                    type="submit"
                    className="w-full py-2.5 bg-blue-900 hover:bg-blue-800 text-white font-bold rounded-xl transition cursor-pointer shadow-sm"
                  >
                    Kirim Tiket ke CS KreditNavigator
                  </button>
                </form>
              ) : (
                <div className="p-4 bg-emerald-50 rounded-2xl border border-emerald-200 space-y-3 text-xs animate-in fade-in">
                  <div className="flex items-center gap-2 text-emerald-800 font-bold">
                    <CheckCircle2 className="w-5 h-5 text-emerald-600" />
                    <span>Tiket CS Berhasil Terdaftar!</span>
                  </div>
                  <div className="p-2.5 bg-white rounded-xl border border-emerald-200 space-y-1">
                    <div className="text-[10px] text-slate-500">Nomor Registrasi Tiket:</div>
                    <div className="text-base font-black font-mono text-emerald-700">
                      {submittedTicket.ticketId}
                    </div>
                    <div className="text-slate-700">Pemohon: <strong>{submittedTicket.name}</strong></div>
                    <div className="text-slate-600">Kategori: {submittedTicket.category}</div>
                    <div className="text-slate-500 text-[10px]">Waktu: {submittedTicket.createdAt}</div>
                  </div>
                  <p className="text-[11px] text-slate-600">
                    Petugas CS kami sedang meninjau tiket Anda. Konfirmasi lanjutan akan dikirim via WhatsApp ke <strong>{submittedTicket.phone}</strong>.
                  </p>
                  <button
                    onClick={() => setSubmittedTicket(null)}
                    className="w-full py-2 bg-slate-900 text-white rounded-xl font-bold hover:bg-slate-800 transition"
                  >
                    Buat Tiket Baru
                  </button>
                </div>
              )}
            </div>

          </div>

        </div>
      </section>
    </div>
  );
};
