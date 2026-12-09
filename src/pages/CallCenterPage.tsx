import React, { useState, useEffect } from 'react';
import { PageId } from '../types';
import { OFFICIAL_PHONE, OFFICIAL_PHONE_FORMATTED, OFFICIAL_WA_URL } from '../data/seoData';
import {
  Phone,
  PhoneCall,
  PhoneOff,
  Copy,
  Check,
  ShieldAlert,
  Clock,
  Headphones,
  CheckCircle2,
  AlertTriangle,
  UserCheck,
  Volume2,
  FileText,
  ArrowRight,
  MessageSquare
} from 'lucide-react';

interface CallCenterPageProps {
  onNavigate: (page: PageId) => void;
}

export const CallCenterPage: React.FC<CallCenterPageProps> = ({ onNavigate }) => {
  const [copied, setCopied] = useState(false);
  const [simulatedCallActive, setSimulatedCallActive] = useState(false);
  const [callDuration, setCallDuration] = useState(0);
  const [ivrStep, setIvrStep] = useState<'connecting' | 'menu' | 'connected_agent'>('connecting');

  const handleCopy = () => {
    navigator.clipboard.writeText(OFFICIAL_PHONE);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  // Timer for simulated call
  useEffect(() => {
    let interval: NodeJS.Timeout;
    if (simulatedCallActive) {
      interval = setInterval(() => {
        setCallDuration((prev) => prev + 1);
      }, 1000);
    } else {
      setCallDuration(0);
      setIvrStep('connecting');
    }
    return () => clearInterval(interval);
  }, [simulatedCallActive]);

  const startSimulatedCall = () => {
    setSimulatedCallActive(true);
    setIvrStep('connecting');
    setTimeout(() => {
      setIvrStep('menu');
    }, 2000);
  };

  const endSimulatedCall = () => {
    setSimulatedCallActive(false);
  };

  const formatCallTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  };

  return (
    <div className="space-y-12 py-8 md:py-12">
      {/* Hero / Header Section for Call Center */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-gradient-to-br from-slate-900 via-blue-950 to-slate-900 rounded-3xl p-6 sm:p-12 text-white border border-slate-800 shadow-2xl relative overflow-hidden">
          {/* Subtle background glow */}
          <div className="absolute -top-24 -right-24 w-96 h-96 bg-emerald-500/10 rounded-full blur-3xl pointer-events-none"></div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center relative z-10">
            <div className="lg:col-span-7 space-y-6">
              
              <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-emerald-500/20 border border-emerald-500/30 text-emerald-300 text-xs font-bold">
                <span className="w-2.5 h-2.5 rounded-full bg-emerald-400 animate-ping"></span>
                <span>Call Center Siaga 24 Jam • Respon Cepat</span>
              </div>

              {/* Exact H1 for Call Center KreditNavigator */}
              <h1 className="text-3xl sm:text-4xl md:text-5xl font-black tracking-tight leading-tight">
                Call Center KreditNavigator <br />
                <span className="text-emerald-400 font-mono">
                  {OFFICIAL_PHONE_FORMATTED}
                </span>
              </h1>

              <p className="text-sm sm:text-base text-slate-300 leading-relaxed max-w-xl">
                Saluran resmi komunikasi langsung dengan petugas terverifikasi KreditNavigator. Siap membantu
                verifikasi pinjaman, aduan kendala transaksi, laporan penipuan, hingga <strong>prosedur pembatalan pinjaman</strong>.
              </p>

              {/* Primary Call & Copy Actions */}
              <div className="flex flex-wrap items-center gap-3 pt-2">
                <a
                  href={`tel:${OFFICIAL_PHONE}`}
                  className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-black text-sm shadow-lg shadow-emerald-500/25 transition active:scale-95 cursor-pointer"
                >
                  <PhoneCall className="w-5 h-5" />
                  <span>Panggil Sekarang: {OFFICIAL_PHONE_FORMATTED}</span>
                </a>

                <button
                  onClick={handleCopy}
                  className="inline-flex items-center gap-2 px-4 py-3.5 rounded-xl bg-white/10 hover:bg-white/20 text-white font-semibold text-sm border border-white/20 transition cursor-pointer"
                >
                  {copied ? <Check className="w-4 h-4 text-emerald-400" /> : <Copy className="w-4 h-4" />}
                  <span>{copied ? 'Nomor Tersalin!' : 'Salin Nomor'}</span>
                </button>
              </div>

              <div className="pt-2 flex flex-wrap items-center gap-4 text-xs text-slate-300">
                <span className="flex items-center gap-1.5">
                  <Clock className="w-4 h-4 text-emerald-400" /> Bebas Pulsa & 24/7
                </span>
                <span>•</span>
                <span className="flex items-center gap-1.5">
                  <Headphones className="w-4 h-4 text-blue-400" /> Antrean Rata-rata &lt; 30 Detik
                </span>
                <span>•</span>
                <span className="flex items-center gap-1.5">
                  <UserCheck className="w-4 h-4 text-amber-400" /> Agen Resmi Bersertifikasi
                </span>
              </div>

            </div>

            {/* Right Column: Status Board & Interactive Call Simulator */}
            <div className="lg:col-span-5 space-y-4">
              <div className="bg-white/10 backdrop-blur-md rounded-2xl p-5 border border-white/10 space-y-4 text-xs">
                
                <div className="flex justify-between items-center pb-2 border-b border-white/10">
                  <span className="font-bold text-white text-sm">Status Saluran Telepon</span>
                  <span className="px-2 py-0.5 rounded-full bg-emerald-400/20 text-emerald-300 font-mono text-[10px] font-bold">
                    ONLINE AKTIF
                  </span>
                </div>

                <div className="space-y-2">
                  <div className="flex justify-between items-center bg-white/5 p-2 rounded-lg">
                    <span className="text-slate-300">Line 1 (Layanan Umum & Konsultasi)</span>
                    <span className="text-emerald-400 font-bold">Tersedia</span>
                  </div>
                  <div className="flex justify-between items-center bg-white/5 p-2 rounded-lg">
                    <span className="text-slate-300">Line 2 (Unit Pembatalan Pinjaman)</span>
                    <span className="text-emerald-400 font-bold">Siaga Cepat</span>
                  </div>
                  <div className="flex justify-between items-center bg-white/5 p-2 rounded-lg">
                    <span className="text-slate-300">Line 3 (Emergency Fraud Desk)</span>
                    <span className="text-emerald-400 font-bold">Prioritas</span>
                  </div>
                </div>

                {/* Simulated Web Call */}
                <div className="pt-2 border-t border-white/10 space-y-2">
                  <div className="font-semibold text-slate-200">
                    Coba Uji Saluran (Simulasi Web Call KreditNavigator):
                  </div>

                  {!simulatedCallActive ? (
                    <button
                      onClick={startSimulatedCall}
                      className="w-full py-2.5 rounded-xl bg-blue-600 hover:bg-blue-500 text-white font-bold transition flex items-center justify-center gap-2 cursor-pointer shadow-md"
                    >
                      <PhoneCall className="w-4 h-4" />
                      <span>Uji Panggilan Simulator (Bebas Biaya)</span>
                    </button>
                  ) : (
                    <div className="bg-slate-950 p-4 rounded-xl border border-emerald-500/50 space-y-3">
                      <div className="flex justify-between items-center">
                        <div className="flex items-center gap-2">
                          <span className="w-2.5 h-2.5 rounded-full bg-emerald-400 animate-ping"></span>
                          <span className="font-bold text-emerald-400 font-mono">
                            Terhubung: {formatCallTime(callDuration)}
                          </span>
                        </div>
                        <Volume2 className="w-4 h-4 text-emerald-400 animate-pulse" />
                      </div>

                      {ivrStep === 'connecting' && (
                        <p className="text-slate-300 italic text-[11px]">
                          Menyambungkan ke sistem Call Center KreditNavigator {OFFICIAL_PHONE_FORMATTED}...
                        </p>
                      )}

                      {ivrStep === 'menu' && (
                        <div className="space-y-1.5 text-[11px] text-slate-200">
                          <p className="font-semibold text-white">
                            "Selamat datang di Call Center KreditNavigator. Silakan pilih menu bantuan:"
                          </p>
                          <div className="grid grid-cols-1 gap-1.5 pt-1">
                            <button
                              onClick={() => {
                                onNavigate('cara-membatalkan');
                                endSimulatedCall();
                              }}
                              className="text-left px-2.5 py-1.5 bg-rose-900/60 hover:bg-rose-900 rounded-lg text-rose-200 font-medium"
                            >
                              Tekan 1: Bantuan Pembatalan Pinjaman
                            </button>
                            <button
                              onClick={() => setIvrStep('connected_agent')}
                              className="text-left px-2.5 py-1.5 bg-blue-900/60 hover:bg-blue-900 rounded-lg text-blue-200 font-medium"
                            >
                              Tekan 2: Bicara dengan Customer Care
                            </button>
                          </div>
                        </div>
                      )}

                      {ivrStep === 'connected_agent' && (
                        <div className="space-y-2 text-[11px]">
                          <div className="p-2 bg-emerald-950/60 rounded-lg border border-emerald-800 text-emerald-200">
                            <strong>CS Bayu (ID: KN-774):</strong> "Halo, terima kasih telah menghubungi Call Center KreditNavigator resmi di 081524873747. Ada yang bisa kami bantu terkait fasilitas atau pembatalan pinjaman Anda?"
                          </div>
                          <a
                            href={OFFICIAL_WA_URL}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="block text-center py-1.5 bg-emerald-500 text-slate-950 font-bold rounded-lg"
                          >
                            Lanjutkan Chat via WhatsApp Resmi
                          </a>
                        </div>
                      )}

                      <button
                        onClick={endSimulatedCall}
                        className="w-full py-1.5 bg-rose-600 hover:bg-rose-700 text-white font-bold rounded-lg flex items-center justify-center gap-1.5 cursor-pointer"
                      >
                        <PhoneOff className="w-3.5 h-3.5" />
                        <span>Akhiri Simulasi</span>
                      </button>
                    </div>
                  )}
                </div>

              </div>
            </div>

          </div>
        </div>
      </section>

      {/* Alur Eskalasi Layanan Call Center */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        <div className="text-center max-w-2xl mx-auto space-y-2">
          <span className="text-xs font-bold uppercase tracking-wider text-blue-700 bg-blue-100 px-3 py-1 rounded-full">
            Standar Operasional Prosedur (SOP)
          </span>
          <h2 className="text-2xl sm:text-3xl font-black text-slate-900 tracking-tight">
            Alur Penanganan Laporan di Call Center KreditNavigator
          </h2>
          <p className="text-xs sm:text-sm text-slate-600">
            Setiap telepon ke nomor <strong>{OFFICIAL_PHONE_FORMATTED}</strong> ditangani melalui protokol berjenjang yang aman
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="bg-white rounded-2xl p-6 border border-slate-200 space-y-3 relative shadow-xs">
            <div className="w-10 h-10 rounded-xl bg-blue-100 text-blue-700 font-black flex items-center justify-center text-lg">
              1
            </div>
            <h3 className="font-bold text-slate-900 text-base">Verifikasi Identitas & Tiket</h3>
            <p className="text-xs text-slate-600 leading-relaxed">
              Petugas menerima panggilan, mencocokkan data NIK dan nomor kontrak peminjam, serta menerbitkan Nomor Tiket Pengaduan resmi untuk pelacakan.
            </p>
            <div className="text-[11px] text-blue-700 font-semibold">Estimasi waktu: 1–2 Menit</div>
          </div>

          <div className="bg-white rounded-2xl p-6 border border-slate-200 space-y-3 relative shadow-xs">
            <div className="w-10 h-10 rounded-xl bg-emerald-100 text-emerald-700 font-black flex items-center justify-center text-lg">
              2
            </div>
            <h3 className="font-bold text-slate-900 text-base">Eskalasi Unit Spesialis</h3>
            <p className="text-xs text-slate-600 leading-relaxed">
              Jika laporan berkaitan dengan pembatalan pinjaman atau indikasi penipuan, panggilan langsung dialihkan ke Tim Resolusi Hak Konsumen atau Tim Investigasi.
            </p>
            <div className="text-[11px] text-emerald-700 font-semibold">Tindakan pencegahan instan</div>
          </div>

          <div className="bg-white rounded-2xl p-6 border border-slate-200 space-y-3 relative shadow-xs">
            <div className="w-10 h-10 rounded-xl bg-indigo-100 text-indigo-700 font-black flex items-center justify-center text-lg">
              3
            </div>
            <h3 className="font-bold text-slate-900 text-base">Penerbitan Bukti & Penutupan</h3>
            <p className="text-xs text-slate-600 leading-relaxed">
              Hasil penyelesaian, termasuk Surat Keterangan Batal Pinjaman atau Berita Acara, dikirimkan secara tertulis ke WhatsApp/Email nasabah yang sah.
            </p>
            <div className="text-[11px] text-indigo-700 font-semibold">Surat resmi bebas kewajiban</div>
          </div>
        </div>
      </section>

      {/* Emergency Fraud Desk Card */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-rose-50 border-2 border-rose-200 rounded-3xl p-6 sm:p-8 flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="flex items-start gap-4">
            <div className="w-12 h-12 rounded-2xl bg-rose-600 text-white flex items-center justify-center flex-shrink-0 shadow-md">
              <ShieldAlert className="w-6 h-6" />
            </div>
            <div className="space-y-1">
              <div className="text-xs font-bold text-rose-800 uppercase tracking-wider">
                Unit Tanggap Darurat (Emergency Fraud Desk)
              </div>
              <h3 className="text-xl font-black text-slate-900">
                Merasa Ditipu atau Dihubungi Debt Collector Liar?
              </h3>
              <p className="text-xs text-slate-700 max-w-2xl leading-relaxed">
                KreditNavigator berkomitmen memberantas praktik penipuan finansial. Segera hubungi Call Center di nomor{' '}
                <strong className="text-rose-700">{OFFICIAL_PHONE_FORMATTED}</strong> untuk pembekuan data dan pendampingan hukum gratis.
              </p>
            </div>
          </div>

          <div className="flex flex-col sm:flex-row gap-3 w-full md:w-auto flex-shrink-0">
            <a
              href={`tel:${OFFICIAL_PHONE}`}
              className="px-5 py-3 rounded-xl bg-rose-600 hover:bg-rose-700 text-white font-bold text-xs text-center transition shadow-sm"
            >
              Telepon Darurat 24 Jam
            </a>
            <button
              onClick={() => onNavigate('cara-membatalkan')}
              className="px-5 py-3 rounded-xl bg-white hover:bg-slate-100 text-slate-900 border border-slate-300 font-bold text-xs text-center transition"
            >
              Batalkan Pengajuan
            </button>
          </div>
        </div>
      </section>
    </div>
  );
};
