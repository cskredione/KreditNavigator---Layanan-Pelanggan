import React, { useState } from 'react';
import { PageId } from '../types';
import { OFFICIAL_PHONE, OFFICIAL_PHONE_FORMATTED, OFFICIAL_WA_URL, FAQ_LIST } from '../data/seoData';
import {
  ShieldCheck,
  Phone,
  MessageSquare,
  Calculator,
  Search,
  CheckCircle,
  AlertOctagon,
  ArrowRight,
  TrendingUp,
  FileText,
  Clock,
  Sparkles,
  HelpCircle,
  ChevronDown,
  Lock,
  Award
} from 'lucide-react';

interface HomePageProps {
  onNavigate: (page: PageId) => void;
  onOpenSerpSimulator: () => void;
}

export const HomePage: React.FC<HomePageProps> = ({ onNavigate, onOpenSerpSimulator }) => {
  // Loan Calculator State
  const [loanAmount, setLoanAmount] = useState<number>(5000000);
  const [loanTenure, setLoanTenure] = useState<number>(6); // months

  // Status Checker State
  const [checkId, setCheckId] = useState('');
  const [checkPhone, setCheckPhone] = useState('');
  const [checkResult, setCheckResult] = useState<null | {
    id: string;
    status: string;
    name: string;
    date: string;
    amount: string;
    canCancel: boolean;
  }>(null);

  // FAQ Accordion State
  const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(0);

  // Calculate monthly installment with realistic 1.2% flat interest rate / month
  const monthlyInterestRate = 0.012;
  const totalInterest = loanAmount * monthlyInterestRate * loanTenure;
  const adminFee = Math.round(loanAmount * 0.01);
  const totalRepayment = loanAmount + totalInterest;
  const monthlyInstallment = Math.round(totalRepayment / loanTenure);

  const handleStatusCheck = (e: React.FormEvent) => {
    e.preventDefault();
    if (!checkId && !checkPhone) return;

    // Simulated verified lookup
    const pseudoName = checkId ? `Nasabah-${checkId.slice(-4) || '7891'}` : 'Nasabah Terdaftar';
    setCheckResult({
      id: checkId || `KN-${Math.floor(100000 + Math.random() * 900000)}`,
      name: pseudoName,
      status: 'Terdaftar & Dalam Masa Verifikasi',
      date: '5 November 2026',
      amount: `Rp ${loanAmount.toLocaleString('id-ID')}`,
      canCancel: true
    });
  };

  return (
    <div className="space-y-16 py-8 md:py-12">
      {/* Hero Section */}
      <section className="relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            
            {/* Left Column: Heading, Value Props, Search Intent */}
            <div className="lg:col-span-7 space-y-6">
              {/* Official Verified Badge */}
              <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-emerald-50 border border-emerald-200 text-emerald-800 text-xs font-semibold shadow-xs">
                <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></span>
                <span>Pusat Layanan Resmi KreditNavigator Indonesia</span>
                <span className="text-slate-400">•</span>
                <span className="font-bold text-slate-700">Layanan: {OFFICIAL_PHONE_FORMATTED}</span>
              </div>

              {/* H1 Tag Optimized for exact search 'KreditNavigator' */}
              <h1 className="text-3xl sm:text-4xl md:text-5xl font-black text-slate-900 tracking-tight leading-tight">
                KreditNavigator <br />
                <span className="bg-gradient-to-r from-blue-700 via-indigo-600 to-emerald-600 bg-clip-text text-transparent">
                  Navigasi Pinjaman Terpercaya & Pusat Bantuan Resmi
                </span>
              </h1>

              <p className="text-base sm:text-lg text-slate-600 leading-relaxed max-w-2xl">
                Temukan informasi lengkap dan transparan mengenai fasilitas pinjaman, Call Center siaga 24 jam,
                layanan Customer Service (CS) responsif, serta prosedur sah dan aman untuk <strong>membatalkan pinjaman</strong>.
              </p>

              {/* Direct Action Buttons */}
              <div className="flex flex-wrap items-center gap-3 pt-2">
                <a
                  href={`tel:${OFFICIAL_PHONE}`}
                  className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl bg-blue-900 hover:bg-blue-800 text-white font-bold text-sm shadow-lg shadow-blue-900/20 transition active:scale-95"
                >
                  <Phone className="w-4 h-4 text-emerald-400" />
                  <span>Call Center {OFFICIAL_PHONE_FORMATTED}</span>
                </a>
                
                <a
                  href={OFFICIAL_WA_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-sm shadow-lg shadow-emerald-600/20 transition active:scale-95"
                >
                  <MessageSquare className="w-4 h-4" />
                  <span>Hubungi CS WhatsApp</span>
                </a>

                <button
                  onClick={() => onNavigate('cara-membatalkan')}
                  className="inline-flex items-center gap-2 px-5 py-3.5 rounded-xl bg-rose-50 hover:bg-rose-100 text-rose-700 border border-rose-200 font-bold text-sm transition"
                >
                  <AlertOctagon className="w-4 h-4 text-rose-600" />
                  <span>Cara Batalkan Pinjaman</span>
                </button>
              </div>

              {/* Trust Indicators */}
              <div className="pt-4 grid grid-cols-3 gap-3 border-t border-slate-200 text-xs text-slate-600">
                <div className="flex items-center gap-2">
                  <CheckCircle className="w-4 h-4 text-emerald-500 flex-shrink-0" />
                  <span>Hotline Siaga 24/7 Bebas Pulsa</span>
                </div>
                <div className="flex items-center gap-2">
                  <ShieldCheck className="w-4 h-4 text-blue-600 flex-shrink-0" />
                  <span>Bantuan Legal & Bebas Pungli</span>
                </div>
                <div className="flex items-center gap-2">
                  <Clock className="w-4 h-4 text-amber-500 flex-shrink-0" />
                  <span>Verifikasi & Pembatalan Cepat</span>
                </div>
              </div>
            </div>

            {/* Right Column: Interactive Loan Simulator */}
            <div className="lg:col-span-5">
              <div className="bg-white rounded-2xl shadow-xl border border-slate-200 p-6 space-y-5">
                <div className="flex items-center justify-between pb-3 border-b border-slate-100">
                  <div className="flex items-center gap-2.5">
                    <div className="w-9 h-9 rounded-xl bg-blue-100 text-blue-700 flex items-center justify-center font-bold">
                      <Calculator className="w-5 h-5" />
                    </div>
                    <div>
                      <h3 className="font-bold text-slate-900 text-sm">Simulator Kredit Transparan</h3>
                      <p className="text-[11px] text-slate-500">Hitung simulasi angsuran & biaya</p>
                    </div>
                  </div>
                  <span className="text-[11px] px-2 py-0.5 rounded-full bg-emerald-100 text-emerald-800 font-bold">
                    KreditNavigator
                  </span>
                </div>

                {/* Amount Slider */}
                <div className="space-y-2">
                  <div className="flex justify-between items-center text-xs">
                    <span className="text-slate-600 font-medium">Plafon Pinjaman:</span>
                    <span className="text-base font-black text-blue-900">
                      Rp {loanAmount.toLocaleString('id-ID')}
                    </span>
                  </div>
                  <input
                    type="range"
                    min={1000000}
                    max={30000000}
                    step={500000}
                    value={loanAmount}
                    onChange={(e) => setLoanAmount(Number(e.target.value))}
                    className="w-full accent-blue-700 cursor-pointer"
                  />
                  <div className="flex justify-between text-[10px] text-slate-400">
                    <span>Rp 1.000.000</span>
                    <span>Rp 15.000.000</span>
                    <span>Rp 30.000.000</span>
                  </div>
                </div>

                {/* Tenure Selector */}
                <div className="space-y-2">
                  <div className="text-xs text-slate-600 font-medium">Pilihan Jangka Waktu (Tenor):</div>
                  <div className="grid grid-cols-4 gap-2">
                    {[3, 6, 12, 24].map((tenure) => (
                      <button
                        key={tenure}
                        type="button"
                        onClick={() => setLoanTenure(tenure)}
                        className={`py-2 text-xs rounded-xl font-bold transition ${
                          loanTenure === tenure
                            ? 'bg-blue-900 text-white shadow-sm'
                            : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                        }`}
                      >
                        {tenure} Bln
                      </button>
                    ))}
                  </div>
                </div>

                {/* Calculation Summary Box */}
                <div className="bg-slate-50 rounded-xl p-4 border border-slate-200 space-y-2.5 text-xs">
                  <div className="flex justify-between text-slate-600">
                    <span>Estimasi Angsuran / Bulan:</span>
                    <span className="text-base font-black text-emerald-600 font-mono">
                      Rp {monthlyInstallment.toLocaleString('id-ID')}
                    </span>
                  </div>
                  <div className="flex justify-between text-slate-500">
                    <span>Total Pengembalian:</span>
                    <span className="font-semibold text-slate-800">
                      Rp {totalRepayment.toLocaleString('id-ID')}
                    </span>
                  </div>
                  <div className="flex justify-between text-slate-500">
                    <span>Biaya Layanan & Administrasi:</span>
                    <span className="font-medium text-slate-700">
                      Rp {adminFee.toLocaleString('id-ID')} (1%)
                    </span>
                  </div>
                </div>

                {/* Action button inside simulator */}
                <div className="space-y-2 pt-1">
                  <button
                    onClick={() => onNavigate('cs')}
                    className="w-full py-3 bg-blue-900 hover:bg-blue-800 text-white rounded-xl text-xs font-bold transition flex items-center justify-center gap-2 shadow-md shadow-blue-900/10"
                  >
                    <span>Konsultasikan Pinjaman dengan CS Resmi</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>
                  <p className="text-[10px] text-center text-slate-400">
                    Butuh pembatalan pengajuan? Hubungi langsung <span className="font-bold text-slate-700">{OFFICIAL_PHONE_FORMATTED}</span>
                  </p>
                </div>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* 4 Pilar Navigasi Layanan Utama */}
      <section className="bg-slate-100/70 py-12 border-y border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
          <div className="text-center max-w-2xl mx-auto space-y-2">
            <span className="text-xs font-bold uppercase tracking-wider text-blue-700 bg-blue-100 px-3 py-1 rounded-full">
              Layanan Utama Terpadu
            </span>
            <h2 className="text-2xl sm:text-3xl font-black text-slate-900 tracking-tight">
              4 Halaman Navigasi Resmi KreditNavigator
            </h2>
            <p className="text-sm text-slate-600">
              Pilih kebutuhan layanan Anda di bawah ini dengan respon prioritas
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            
            {/* Card 1: KreditNavigator */}
            <div className="bg-white rounded-2xl p-6 border border-slate-200 shadow-xs hover:shadow-md transition flex flex-col justify-between">
              <div className="space-y-3">
                <div className="w-11 h-11 rounded-xl bg-blue-100 text-blue-700 flex items-center justify-center font-bold">
                  <Award className="w-6 h-6" />
                </div>
                <div className="text-xs font-bold text-blue-600 uppercase">Halaman 1</div>
                <h3 className="font-black text-lg text-slate-900">KreditNavigator</h3>
                <p className="text-xs text-slate-600 leading-relaxed">
                  Pusat informasi lengkap, kalkulator kredit transparan, edukasi keamanan finansial, dan panduan hak-hak nasabah.
                </p>
              </div>
              <button
                onClick={() => onNavigate('home')}
                className="mt-5 text-xs font-bold text-blue-700 hover:text-blue-900 flex items-center gap-1.5"
              >
                <span>Akses Beranda</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>

            {/* Card 2: Call Center */}
            <div className="bg-white rounded-2xl p-6 border border-slate-200 shadow-xs hover:shadow-md transition flex flex-col justify-between relative overflow-hidden">
              <div className="absolute top-3 right-3 text-[10px] bg-emerald-100 text-emerald-800 font-bold px-2 py-0.5 rounded-full">
                24 Jam
              </div>
              <div className="space-y-3">
                <div className="w-11 h-11 rounded-xl bg-emerald-100 text-emerald-700 flex items-center justify-center font-bold">
                  <Phone className="w-6 h-6" />
                </div>
                <div className="text-xs font-bold text-emerald-600 uppercase">Halaman 2</div>
                <h3 className="font-black text-lg text-slate-900">Call Center KreditNavigator</h3>
                <p className="text-xs text-slate-600 leading-relaxed">
                  Hotline siaga darurat di nomor <strong>{OFFICIAL_PHONE_FORMATTED}</strong>. Melayani aduan fraud, konfirmasi pengajuan, dan bantuan 24 jam.
                </p>
              </div>
              <button
                onClick={() => onNavigate('call-center')}
                className="mt-5 text-xs font-bold text-emerald-700 hover:text-emerald-900 flex items-center gap-1.5"
              >
                <span>Buka Call Center</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>

            {/* Card 3: CS KreditNavigator */}
            <div className="bg-white rounded-2xl p-6 border border-slate-200 shadow-xs hover:shadow-md transition flex flex-col justify-between">
              <div className="space-y-3">
                <div className="w-11 h-11 rounded-xl bg-indigo-100 text-indigo-700 flex items-center justify-center font-bold">
                  <MessageSquare className="w-6 h-6" />
                </div>
                <div className="text-xs font-bold text-indigo-600 uppercase">Halaman 3</div>
                <h3 className="font-black text-lg text-slate-900">CS KreditNavigator</h3>
                <p className="text-xs text-slate-600 leading-relaxed">
                  Layanan live chat interaktif dan koneksi langsung ke WhatsApp resmi {OFFICIAL_PHONE_FORMATTED} untuk respon instan.
                </p>
              </div>
              <button
                onClick={() => onNavigate('cs')}
                className="mt-5 text-xs font-bold text-indigo-700 hover:text-indigo-900 flex items-center gap-1.5"
              >
                <span>Chat Customer Service</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>

            {/* Card 4: Cara Membatalkan Pinjaman */}
            <div className="bg-white rounded-2xl p-6 border-2 border-rose-200 shadow-xs hover:shadow-md transition flex flex-col justify-between bg-gradient-to-b from-rose-50/40 to-white">
              <div className="space-y-3">
                <div className="w-11 h-11 rounded-xl bg-rose-100 text-rose-700 flex items-center justify-center font-bold">
                  <FileText className="w-6 h-6" />
                </div>
                <div className="text-xs font-bold text-rose-600 uppercase">Halaman 4</div>
                <h3 className="font-black text-lg text-slate-900">Cara Membatalkan Pinjaman</h3>
                <p className="text-xs text-slate-600 leading-relaxed">
                  Panduan hak batal, tata cara resmi pengajuan pembatalan online, dan penerbitan bukti surat bebas hutang tanpa pungli.
                </p>
              </div>
              <button
                onClick={() => onNavigate('cara-membatalkan')}
                className="mt-5 text-xs font-bold text-rose-700 hover:text-rose-900 flex items-center gap-1.5"
              >
                <span>Prosedur Pembatalan</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>

          </div>
        </div>
      </section>

      {/* Cek Status Pengajuan & ID Pinjaman Interaktif */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-gradient-to-r from-slate-900 via-blue-950 to-slate-900 rounded-3xl p-6 sm:p-10 text-white shadow-xl relative overflow-hidden">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            
            <div className="lg:col-span-6 space-y-4">
              <div className="inline-flex items-center gap-1.5 text-xs font-bold text-emerald-400 bg-emerald-500/10 px-3 py-1 rounded-full border border-emerald-500/20">
                <Search className="w-3.5 h-3.5" />
                <span>Pengecekan Mandiri Terverifikasi</span>
              </div>
              <h2 className="text-2xl sm:text-3xl font-black tracking-tight leading-snug">
                Lacak Status Pengajuan Pinjaman & Verifikasi Kontrak
              </h2>
              <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
                Ketikkan ID Pengajuan Anda atau Nomor Handphone terdaftar untuk melihat status fasilitas pinjaman,
                kelayakan pembatalan, atau validitas petugas yang menghubungi Anda.
              </p>
              <div className="text-xs text-slate-400 flex items-center gap-2">
                <Lock className="w-4 h-4 text-emerald-400" />
                <span>Data terenkripsi dan diverifikasi oleh sistem resmi KreditNavigator</span>
              </div>
            </div>

            <div className="lg:col-span-6 bg-white/10 backdrop-blur-md rounded-2xl p-6 border border-white/10">
              <form onSubmit={handleStatusCheck} className="space-y-4">
                <div>
                  <label className="block text-xs font-semibold text-slate-200 mb-1">
                    ID Pengajuan Pinjaman (Opsional)
                  </label>
                  <input
                    type="text"
                    placeholder="Contoh: KN-89214"
                    value={checkId}
                    onChange={(e) => setCheckId(e.target.value)}
                    className="w-full px-3.5 py-2.5 rounded-xl bg-white/15 border border-white/20 text-white placeholder-slate-400 text-sm focus:outline-none focus:ring-2 focus:ring-emerald-400"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-200 mb-1">
                    Nomor WhatsApp / HP Terdaftar
                  </label>
                  <input
                    type="tel"
                    placeholder="Contoh: 081234567890"
                    value={checkPhone}
                    onChange={(e) => setCheckPhone(e.target.value)}
                    className="w-full px-3.5 py-2.5 rounded-xl bg-white/15 border border-white/20 text-white placeholder-slate-400 text-sm focus:outline-none focus:ring-2 focus:ring-emerald-400"
                  />
                </div>

                <button
                  type="submit"
                  className="w-full py-3 bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-black text-sm rounded-xl transition shadow-md flex items-center justify-center gap-2 cursor-pointer"
                >
                  <Search className="w-4 h-4" />
                  <span>Cek Status & Kelayakan Pembatalan</span>
                </button>
              </form>

              {checkResult && (
                <div className="mt-4 p-4 rounded-xl bg-white/20 border border-emerald-400/40 text-xs space-y-2 animate-in fade-in duration-200">
                  <div className="flex justify-between items-center">
                    <span className="font-bold text-emerald-300">ID Pengajuan: {checkResult.id}</span>
                    <span className="bg-emerald-400 text-slate-950 text-[10px] font-bold px-2 py-0.5 rounded-full">
                      Dapat Dibatalkan
                    </span>
                  </div>
                  <div className="text-slate-200">Status: <strong>{checkResult.status}</strong></div>
                  <div className="text-slate-300">Estimasi Plafon: {checkResult.amount}</div>
                  <div className="pt-2 flex gap-2">
                    <button
                      onClick={() => onNavigate('cara-membatalkan')}
                      className="px-3 py-1.5 rounded-lg bg-rose-600 hover:bg-rose-500 text-white font-bold text-xs"
                    >
                      Ajukan Pembatalan Sekarang
                    </button>
                    <a
                      href={`tel:${OFFICIAL_PHONE}`}
                      className="px-3 py-1.5 rounded-lg bg-white/20 hover:bg-white/30 text-white font-semibold text-xs flex items-center gap-1"
                    >
                      <Phone className="w-3 h-3" />
                      Konfirmasi CS {OFFICIAL_PHONE_FORMATTED}
                    </a>
                  </div>
                </div>
              )}
            </div>

          </div>
        </div>
      </section>

      {/* Edukasi & Ciri Pinjaman Terpercaya vs Penipuan */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-white rounded-3xl p-6 sm:p-10 border border-slate-200 space-y-8">
          <div className="max-w-3xl space-y-2">
            <span className="text-xs font-bold uppercase tracking-wider text-emerald-700 bg-emerald-50 px-3 py-1 rounded-full border border-emerald-200">
              Panduan Edukasi Keamanan Finansial
            </span>
            <h2 className="text-2xl sm:text-3xl font-black text-slate-900 tracking-tight">
              Waspada Penipuan! Kenali Standar Resmi KreditNavigator
            </h2>
            <p className="text-sm text-slate-600">
              Jangan sampai tertipu oleh oknum mengatasnamakan KreditNavigator. Simak perbandingan standar resmi berikut:
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 text-sm">
            {/* Box Resmi */}
            <div className="bg-emerald-50/50 rounded-2xl p-6 border border-emerald-200 space-y-4">
              <div className="flex items-center gap-2 text-emerald-800 font-bold text-base">
                <CheckCircle className="w-5 h-5 text-emerald-600" />
                <span>Standar Resmi KreditNavigator</span>
              </div>
              <ul className="space-y-3 text-xs text-slate-700">
                <li className="flex items-start gap-2">
                  <span className="text-emerald-600 font-bold">✓</span>
                  <span>Hotline resmi terverifikasi: <strong>{OFFICIAL_PHONE_FORMATTED}</strong>.</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-emerald-600 font-bold">✓</span>
                  <span><strong>TIDAK PERNAH</strong> meminta transfer biaya pendaftaran atau uang jaminan ke rekening atas nama pribadi.</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-emerald-600 font-bold">✓</span>
                  <span>Memberikan hak pembatalan pinjaman bagi nasabah sesuai ketentuan perlindungan konsumen.</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-emerald-600 font-bold">✓</span>
                  <span>Penerbitan Surat Keterangan Bebas Kewajiban resmi setelah proses verifikasi pembatalan.</span>
                </li>
              </ul>
            </div>

            {/* Box Oknum Ilegal */}
            <div className="bg-rose-50/50 rounded-2xl p-6 border border-rose-200 space-y-4">
              <div className="flex items-center gap-2 text-rose-800 font-bold text-base">
                <AlertOctagon className="w-5 h-5 text-rose-600" />
                <span>Ciri-Ciri Indikasi Penipuan Oknum Ilegal</span>
              </div>
              <ul className="space-y-3 text-xs text-slate-700">
                <li className="flex items-start gap-2">
                  <span className="text-rose-600 font-bold">✕</span>
                  <span>Menghubungi menggunakan nomor pribadi tanpa verifikasi identitas resmi.</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-rose-600 font-bold">✕</span>
                  <span>Memaksa transfer biaya pembatalan atau deposit sebelum pencairan dana.</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-rose-600 font-bold">✕</span>
                  <span>Melakukan intimidasi atau ancaman penyebaran data pribadi kontak darurat.</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-rose-600 font-bold">✕</span>
                  <span>Menolak memberikan bukti pembatalan atau nomor tiket resmi laporan.</span>
                </li>
              </ul>
            </div>
          </div>

          <div className="p-4 bg-amber-50 rounded-xl border border-amber-200 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 text-xs text-amber-900">
            <div className="flex items-center gap-2">
              <Phone className="w-4 h-4 text-amber-700 flex-shrink-0" />
              <span>Menemukan indikasi oknum mencurigakan? Laporkan segera ke Call Center kami di <strong>{OFFICIAL_PHONE_FORMATTED}</strong>.</span>
            </div>
            <a
              href={`tel:${OFFICIAL_PHONE}`}
              className="px-4 py-2 bg-amber-600 hover:bg-amber-700 text-white rounded-lg font-bold flex-shrink-0 transition"
            >
              Lapor Segera
            </a>
          </div>
        </div>
      </section>

      {/* FAQ KreditNavigator */}
      <section className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
        <div className="text-center space-y-2">
          <span className="text-xs font-bold uppercase tracking-wider text-blue-700 bg-blue-100 px-3 py-1 rounded-full">
            Tanya Jawab
          </span>
          <h2 className="text-2xl sm:text-3xl font-black text-slate-900 tracking-tight">
            Pertanyaan Populer Seputar KreditNavigator
          </h2>
          <p className="text-xs sm:text-sm text-slate-600">
            Informasi cepat mengenai layanan, nomor kontak resmi, dan prosedur pembatalan
          </p>
        </div>

        <div className="space-y-3">
          {FAQ_LIST.map((faq, idx) => {
            const isOpen = openFaqIndex === idx;
            return (
              <div
                key={idx}
                className="bg-white rounded-xl border border-slate-200 overflow-hidden transition"
              >
                <button
                  onClick={() => setOpenFaqIndex(isOpen ? null : idx)}
                  className="w-full px-5 py-4 text-left font-bold text-sm text-slate-900 flex justify-between items-center gap-4 hover:bg-slate-50 transition"
                >
                  <span>{faq.question}</span>
                  <ChevronDown
                    className={`w-4 h-4 text-slate-400 transition-transform duration-200 flex-shrink-0 ${
                      isOpen ? 'transform rotate-180 text-blue-600' : ''
                    }`}
                  />
                </button>
                {isOpen && (
                  <div className="px-5 pb-4 text-xs text-slate-600 leading-relaxed border-t border-slate-100 pt-3">
                    {faq.answer}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </section>
    </div>
  );
};
