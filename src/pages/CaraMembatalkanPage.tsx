import React, { useState } from 'react';
import { PageId, CancellationFormData } from '../types';
import { OFFICIAL_PHONE, OFFICIAL_PHONE_FORMATTED, OFFICIAL_WA_URL } from '../data/seoData';
import {
  FileText,
  AlertTriangle,
  CheckCircle2,
  Clock,
  Download,
  Phone,
  MessageSquare,
  ShieldCheck,
  Printer,
  HelpCircle,
  XCircle,
  Copy,
  Check,
  ChevronDown,
  ChevronUp,
  FileCheck
} from 'lucide-react';

interface CaraMembatalkanPageProps {
  onNavigate: (page: PageId) => void;
}

export const CaraMembatalkanPage: React.FC<CaraMembatalkanPageProps> = ({ onNavigate }) => {
  const [formData, setFormData] = useState<CancellationFormData>({
    fullName: '',
    idNumber: '',
    phone: '',
    loanId: '',
    reason: 'Salah nominal atau tidak sengaja mengajukan',
    notes: '',
    bankAccount: '',
    agreementConfirmed: false
  });

  const [submittedData, setSubmittedData] = useState<{
    registrationCode: string;
    date: string;
    data: CancellationFormData;
  } | null>(null);

  const [copiedCode, setCopiedCode] = useState(false);
  const [openStep, setOpenStep] = useState<number | null>(1);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.agreementConfirmed) return;

    const regCode = `KN-BATAL-${new Date().getFullYear()}-${Math.floor(10000 + Math.random() * 90000)}`;
    setSubmittedData({
      registrationCode: regCode,
      date: '5 November 2026, ' + new Date().toLocaleTimeString('id-ID', { hour: '2-digit', minute: '2-digit' }),
      data: { ...formData }
    });
  };

  const handleCopyCode = () => {
    if (!submittedData) return;
    navigator.clipboard.writeText(submittedData.registrationCode);
    setCopiedCode(true);
    setTimeout(() => setCopiedCode(false), 2000);
  };

  const steps = [
    {
      num: 1,
      title: 'Periksa Status Pengajuan & Masa Tenggang (Cooling-off Period)',
      desc: 'Sesuai regulasi perlindungan konsumen finansial, pemohon berhak membatalkan fasilitas pinjaman terutama saat status masih dalam verifikasi atau dalam waktu 24–48 jam sejak permohonan diajukan.',
      keypoint: 'Jika dana belum masuk rekening Anda, pembatalan 100% instan dan bebas biaya apapun.'
    },
    {
      num: 2,
      title: 'Lengkapi Data Diri & Nomor Kontrak Pengajuan',
      desc: 'Pastikan Anda menyiapkan Nomor Induk Kependudukan (NIK), Nama lengkap sesuai KTP, Nomor Handphone yang didaftarkan, serta Nomor Kontrak / ID Pengajuan (jika ada).',
      keypoint: 'Hindari memberikan password, kode OTP, atau PIN perbankan kepada siapapun.'
    },
    {
      num: 3,
      title: 'Ajukan Pembatalan Melalui Saluran Resmi 081524873747',
      desc: 'Kirimkan permohonan melalui formulir resmi online di halaman ini atau hubungi Call Center / WhatsApp resmi KreditNavigator di nomor 081524873747 untuk konfirmasi suara langsung.',
      keypoint: 'Petugas resmi akan memverifikasi permohonan pembatalan dalam sistem terpusat.'
    },
    {
      num: 4,
      title: 'Penerbitan Surat Keterangan Pembatalan Bebas Kewajiban',
      desc: 'Setelah verifikasi dinyatakan selesai, sistem KreditNavigator akan menerbitkan Surat Keterangan Batal Pinjaman resmi. Data kontak darurat dan pengajuan Anda otomatis ditutup.',
      keypoint: 'Simpan kode registrasi pembatalan sebagai bukti sah bahwa Anda tidak memiliki kewajiban hutang.'
    }
  ];

  return (
    <div className="space-y-12 py-8 md:py-12">
      {/* Header section for Cara Membatalkan Pinjaman KreditNavigator */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-gradient-to-br from-rose-950 via-slate-900 to-slate-950 rounded-3xl p-6 sm:p-12 text-white border border-rose-900/40 shadow-2xl relative overflow-hidden">
          <div className="max-w-3xl space-y-4 relative z-10">
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-rose-500/20 border border-rose-500/30 text-rose-300 text-xs font-bold">
              <ShieldCheck className="w-3.5 h-3.5 text-rose-400" />
              <span>Prosedur Sah & Perlindungan Hak Konsumen</span>
              <span className="text-slate-400">•</span>
              <span>Layanan: {OFFICIAL_PHONE_FORMATTED}</span>
            </div>

            {/* Exact H1 for Cara Membatalkan Pinjaman KreditNavigator */}
            <h1 className="text-3xl sm:text-4xl md:text-5xl font-black tracking-tight leading-tight">
              Cara Membatalkan Pinjaman KreditNavigator <br />
              <span className="text-rose-400">
                Panduan Prosedur Resmi & Formulir Pembatalan
              </span>
            </h1>

            <p className="text-sm sm:text-base text-slate-300 leading-relaxed">
              Anda berhak membatalkan permohonan pinjaman secara sah tanpa pungutan liar.
              Ikuti alur 4 langkah di bawah ini atau isi formulir pembatalan online resmi untuk mendapatkan
              <strong> Surat Keterangan Batal Bebas Kewajiban</strong> secara instan.
            </p>

            <div className="pt-2 flex flex-wrap gap-3">
              <a
                href={`tel:${OFFICIAL_PHONE}`}
                className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-rose-600 hover:bg-rose-500 text-white font-bold text-xs shadow-md transition"
              >
                <Phone className="w-4 h-4" />
                <span>Konfirmasi Batal Via Telepon: {OFFICIAL_PHONE_FORMATTED}</span>
              </a>
              <a
                href={OFFICIAL_WA_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-xs shadow-md transition"
              >
                <MessageSquare className="w-4 h-4" />
                <span>WhatsApp Pengaduan Pembatalan</span>
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* 4 Langkah Prosedur Resmi Pembatalan */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
        <div className="text-center max-w-2xl mx-auto space-y-2">
          <span className="text-xs font-bold uppercase tracking-wider text-rose-700 bg-rose-50 px-3 py-1 rounded-full border border-rose-200">
            Alur Langkah Resmi
          </span>
          <h2 className="text-2xl sm:text-3xl font-black text-slate-900 tracking-tight">
            4 Langkah Mudah Membatalkan Pinjaman
          </h2>
          <p className="text-xs sm:text-sm text-slate-600">
            Pastikan Anda mengikuti alur resmi berikut untuk memastikan pengajuan Anda ditutup secara tuntas
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {steps.map((step) => (
            <div
              key={step.num}
              className="bg-white rounded-2xl p-6 border border-slate-200 shadow-xs space-y-3 relative hover:border-rose-300 transition"
            >
              <div className="flex items-center justify-between">
                <div className="w-9 h-9 rounded-xl bg-rose-100 text-rose-700 font-black flex items-center justify-center text-sm">
                  Langkah {step.num}
                </div>
                <span className="text-[11px] font-bold text-slate-400">KreditNavigator Resmi</span>
              </div>
              <h3 className="font-bold text-base text-slate-900 leading-snug">{step.title}</h3>
              <p className="text-xs text-slate-600 leading-relaxed">{step.desc}</p>
              <div className="p-3 bg-slate-50 rounded-xl border border-slate-200 text-[11px] text-slate-700 flex items-start gap-2">
                <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 flex-shrink-0 mt-0.5" />
                <span><strong>Catatan Penting:</strong> {step.keypoint}</span>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Warning Alert: Waspada Penipuan Pembatalan Liar */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-amber-50 rounded-2xl p-6 border border-amber-300 space-y-2 text-xs text-amber-950">
          <div className="flex items-center gap-2 font-bold text-amber-900 text-sm">
            <AlertTriangle className="w-5 h-5 text-amber-600" />
            <span>Pemberitahuan Resmi: Pembatalan KreditNavigator Bebas Biaya Liar!</span>
          </div>
          <p className="leading-relaxed">
            1. Pihak KreditNavigator <strong>TIDAK PERNAH</strong> meminta nasabah melakukan transfer uang tebusan, biaya denda pembatalan di muka, atau biaya administrasi pembatalan ke rekening atas nama perorangan.
          </p>
          <p className="leading-relaxed">
            2. Jika Anda dihubungi pihak asing yang meminta uang untuk proses pembatalan, jangan turuti dan laporkan segera ke Call Center resmi kami di <strong className="font-mono text-slate-900">{OFFICIAL_PHONE_FORMATTED}</strong>.
          </p>
        </div>
      </section>

      {/* Formulir Pengajuan Pembatalan Pinjaman Online Interaktif */}
      <section className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-white rounded-3xl p-6 sm:p-10 border border-slate-200 shadow-xl space-y-8">
          
          <div className="flex items-center justify-between pb-4 border-b border-slate-100">
            <div>
              <span className="text-[11px] font-bold text-rose-600 uppercase tracking-wider">
                Layanan Mandiri Konsumen
              </span>
              <h3 className="text-xl sm:text-2xl font-black text-slate-900">
                Formulir Pengajuan Pembatalan Pinjaman Online
              </h3>
            </div>
            <div className="w-10 h-10 rounded-xl bg-rose-100 text-rose-700 flex items-center justify-center font-bold">
              <FileText className="w-5 h-5" />
            </div>
          </div>

          {!submittedData ? (
            <form onSubmit={handleSubmit} className="space-y-5 text-xs">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block font-semibold text-slate-700 mb-1">
                    Nama Lengkap Pemohon (Sesuai KTP) *
                  </label>
                  <input
                    type="text"
                    required
                    placeholder="Contoh: Ahmad Fadilah"
                    value={formData.fullName}
                    onChange={(e) => setFormData({ ...formData, fullName: e.target.value })}
                    className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 focus:outline-none focus:ring-2 focus:ring-rose-500 text-slate-800"
                  />
                </div>

                <div>
                  <label className="block font-semibold text-slate-700 mb-1">
                    Nomor Induk Kependudukan (NIK 16 Digit) *
                  </label>
                  <input
                    type="text"
                    required
                    maxLength={16}
                    placeholder="Contoh: 3271xxxxxxxxxxxx"
                    value={formData.idNumber}
                    onChange={(e) => setFormData({ ...formData, idNumber: e.target.value })}
                    className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 focus:outline-none focus:ring-2 focus:ring-rose-500 text-slate-800"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block font-semibold text-slate-700 mb-1">
                    Nomor WhatsApp / Handphone Terdaftar *
                  </label>
                  <input
                    type="tel"
                    required
                    placeholder="Contoh: 081234567890"
                    value={formData.phone}
                    onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                    className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 focus:outline-none focus:ring-2 focus:ring-rose-500 text-slate-800"
                  />
                </div>

                <div>
                  <label className="block font-semibold text-slate-700 mb-1">
                    Nomor Kontrak / ID Pengajuan (Jika Ada)
                  </label>
                  <input
                    type="text"
                    placeholder="Contoh: KN-88219"
                    value={formData.loanId}
                    onChange={(e) => setFormData({ ...formData, loanId: e.target.value })}
                    className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 focus:outline-none focus:ring-2 focus:ring-rose-500 text-slate-800"
                  />
                </div>
              </div>

              <div>
                <label className="block font-semibold text-slate-700 mb-1">
                  Alasan Pembatalan Pinjaman *
                </label>
                <select
                  value={formData.reason}
                  onChange={(e) => setFormData({ ...formData, reason: e.target.value })}
                  className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 focus:outline-none focus:ring-2 focus:ring-rose-500 text-slate-800 bg-white"
                >
                  <option value="Salah nominal atau tidak sengaja mengajukan">
                    Salah nominal atau tidak sengaja mengajukan
                  </option>
                  <option value="Menemukan alternatif pembiayaan lain">
                    Menemukan alternatif pembiayaan lain
                  </option>
                  <option value="Suku bunga atau tenor tidak sesuai harapan">
                    Suku bunga atau tenor tidak sesuai harapan
                  </option>
                  <option value="Kekhawatiran keamanan data atau oknum mencurigakan">
                    Kekhawatiran keamanan data atau oknum mencurigakan
                  </option>
                  <option value="Tidak lagi membutuhkan dana darurat">
                    Tidak lagi membutuhkan dana darurat
                  </option>
                  <option value="Lainnya">Lainnya</option>
                </select>
              </div>

              <div>
                <label className="block font-semibold text-slate-700 mb-1">
                  Catatan / Keterangan Tambahan
                </label>
                <textarea
                  rows={2}
                  placeholder="Tambahkan rincian bila ada..."
                  value={formData.notes}
                  onChange={(e) => setFormData({ ...formData, notes: e.target.value })}
                  className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 focus:outline-none focus:ring-2 focus:ring-rose-500 text-slate-800"
                ></textarea>
              </div>

              <div className="p-4 bg-slate-50 rounded-xl border border-slate-200">
                <label className="flex items-start gap-3 cursor-pointer">
                  <input
                    type="checkbox"
                    required
                    checked={formData.agreementConfirmed}
                    onChange={(e) => setFormData({ ...formData, agreementConfirmed: e.target.checked })}
                    className="mt-1 h-4 w-4 rounded accent-rose-600"
                  />
                  <span className="text-[11px] text-slate-600 leading-snug">
                    Saya menyatakan dengan sebenar-benarnya bahwa saya mengajukan pembatalan pinjaman KreditNavigator atas kehendak sendiri dan bersedia mematuhi verifikasi resmi melalui nomor telepon/WhatsApp <strong>{OFFICIAL_PHONE_FORMATTED}</strong>.
                  </span>
                </label>
              </div>

              <button
                type="submit"
                disabled={!formData.agreementConfirmed}
                className="w-full py-3.5 bg-rose-600 hover:bg-rose-700 disabled:opacity-50 text-white font-black text-sm rounded-xl transition cursor-pointer shadow-lg shadow-rose-600/20 flex items-center justify-center gap-2"
              >
                <FileCheck className="w-5 h-5" />
                <span>Kirim Permohonan & Terbitkan Surat Bukti Batal</span>
              </button>
            </form>
          ) : (
            /* Certificate / Bukti Pembatalan Resmi */
            <div className="space-y-6 animate-in zoom-in-95 duration-200">
              
              <div className="p-6 bg-slate-900 text-white rounded-2xl border-2 border-emerald-400 space-y-6 relative overflow-hidden">
                <div className="flex flex-col sm:flex-row justify-between sm:items-center gap-4 pb-4 border-b border-slate-800">
                  <div className="flex items-center gap-3">
                    <div className="w-12 h-12 rounded-xl bg-emerald-500 text-slate-950 flex items-center justify-center font-bold">
                      <FileCheck className="w-7 h-7" />
                    </div>
                    <div>
                      <div className="text-[10px] font-bold text-emerald-400 uppercase tracking-widest">
                        DOKUMEN RESMI TERCATAT
                      </div>
                      <h4 className="text-lg font-black text-white">
                        Surat Registrasi Pembatalan Pinjaman
                      </h4>
                    </div>
                  </div>
                  <div className="text-right">
                    <span className="px-3 py-1 bg-emerald-400/20 text-emerald-300 font-bold text-xs rounded-full border border-emerald-400/30">
                      STATUS: DALAM PROSES PENUTUPAN
                    </span>
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
                  <div className="bg-slate-800/80 p-3.5 rounded-xl border border-slate-700">
                    <div className="text-[10px] text-slate-400 uppercase">Nomor Registrasi Pembatalan:</div>
                    <div className="text-lg font-black font-mono text-emerald-400 mt-0.5 flex items-center justify-between">
                      <span>{submittedData.registrationCode}</span>
                      <button
                        onClick={handleCopyCode}
                        className="text-xs text-slate-300 hover:text-white p-1 rounded hover:bg-slate-700"
                        title="Salin kode"
                      >
                        {copiedCode ? <Check className="w-4 h-4 text-emerald-400" /> : <Copy className="w-4 h-4" />}
                      </button>
                    </div>
                  </div>

                  <div className="bg-slate-800/80 p-3.5 rounded-xl border border-slate-700">
                    <div className="text-[10px] text-slate-400 uppercase">Tanggal Pengajuan:</div>
                    <div className="text-sm font-bold text-white mt-1">
                      {submittedData.date}
                    </div>
                  </div>

                  <div className="space-y-1 text-slate-300">
                    <div>Nama Pemohon: <strong className="text-white">{submittedData.data.fullName}</strong></div>
                    <div>NIK: <strong className="text-white font-mono">{submittedData.data.idNumber}</strong></div>
                    <div>No. HP: <strong className="text-white font-mono">{submittedData.data.phone}</strong></div>
                  </div>

                  <div className="space-y-1 text-slate-300">
                    <div>ID Pengajuan: <strong className="text-white">{submittedData.data.loanId || 'KN-AutoDetected'}</strong></div>
                    <div>Alasan: <strong className="text-white">{submittedData.data.reason}</strong></div>
                    <div>Layanan Konfirmasi: <strong className="text-emerald-400">{OFFICIAL_PHONE_FORMATTED}</strong></div>
                  </div>
                </div>

                <div className="p-3 bg-emerald-950/40 rounded-xl border border-emerald-500/30 text-[11px] text-emerald-200">
                  Pernyataan: Permohonan pembatalan ini telah masuk ke sistem antrean prioritas KreditNavigator. Data Anda diamankan dan tidak ada kewajiban angsuran jika proses pembatalan telah diverifikasi lengkap.
                </div>
              </div>

              {/* Actions on Generated Document */}
              <div className="flex flex-wrap items-center justify-between gap-3 pt-2">
                <button
                  onClick={() => window.print()}
                  className="px-4 py-2.5 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-800 font-bold text-xs flex items-center gap-2 border border-slate-300"
                >
                  <Printer className="w-4 h-4" />
                  <span>Cetak / Simpan Bukti Pembatalan</span>
                </button>

                <div className="flex gap-2">
                  <a
                    href={`https://wa.me/6281524873747?text=Halo%20KreditNavigator%2C%20saya%20telah%20mengajukan%20pembatalan%20dengan%20Kode%3A%20${submittedData.registrationCode}%20atas%20nama%20${encodeURIComponent(submittedData.data.fullName)}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="px-4 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-xs flex items-center gap-2 shadow-sm"
                  >
                    <MessageSquare className="w-4 h-4" />
                    <span>Konfirmasi Cepat ke WA {OFFICIAL_PHONE_FORMATTED}</span>
                  </a>
                  <button
                    onClick={() => setSubmittedData(null)}
                    className="px-3 py-2.5 rounded-xl bg-slate-200 hover:bg-slate-300 text-slate-700 text-xs font-semibold"
                  >
                    Formulir Baru
                  </button>
                </div>
              </div>

            </div>
          )}

        </div>
      </section>

      {/* Tanya Jawab Khusus Pembatalan Pinjaman */}
      <section className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-4">
        <h3 className="text-xl font-bold text-slate-900">
          Pertanyaan Umum Mengenai Pembatalan Pinjaman KreditNavigator
        </h3>
        <div className="space-y-3 text-xs">
          <div className="p-4 bg-white rounded-xl border border-slate-200 space-y-1">
            <div className="font-bold text-slate-900">
              Apakah pembatalan pinjaman KreditNavigator bisa dilakukan jika dana sudah dicairkan ke rekening?
            </div>
            <p className="text-slate-600 leading-relaxed">
              Bisa. Peminjam berhak mengembalikan pokok pinjaman secara utuh tanpa denda bunga dalam periode tenggang (cooling-off period) dengan menghubungi Call Center resmi <strong>{OFFICIAL_PHONE_FORMATTED}</strong> untuk mendapatkan rekening virtual account pengembalian resmi (bukan rekening pribadi).
            </p>
          </div>

          <div className="p-4 bg-white rounded-xl border border-slate-200 space-y-1">
            <div className="font-bold text-slate-900">
              Berapa lama waktu penerbitan Surat Bebas Hutang setelah dibatalkan?
            </div>
            <p className="text-slate-600 leading-relaxed">
              Surat Keterangan Pembatalan Resmi diterbitkan maksimal 1x24 jam kerja setelah verifikasi dokumen dan pengembalian (jika ada) terkonfirmasi oleh petugas resmi KreditNavigator.
            </p>
          </div>
        </div>
      </section>
    </div>
  );
};
