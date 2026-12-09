import React from 'react';
import { PageId } from '../types';
import { Logo } from './Logo';
import { OFFICIAL_PHONE_FORMATTED, OFFICIAL_EMAIL } from '../data/seoData';
import { Phone, Mail, MapPin, ShieldCheck, CheckCircle2, Lock, ArrowUpRight } from 'lucide-react';

interface FooterProps {
  onNavigate: (page: PageId) => void;
  onOpenSerpSimulator: () => void;
  onOpenSitemap: () => void;
}

export const Footer: React.FC<FooterProps> = ({
  onNavigate,
  onOpenSerpSimulator,
  onOpenSitemap
}) => {
  return (
    <footer className="bg-slate-950 text-slate-300 border-t border-slate-800 text-sm">
      {/* Trust & Guarantee Banner */}
      <div className="bg-slate-900 border-b border-slate-800 py-6 px-4">
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-6 text-xs">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-emerald-500/10 text-emerald-400 flex items-center justify-center flex-shrink-0">
              <ShieldCheck className="w-5 h-5" />
            </div>
            <div>
              <div className="font-bold text-white text-sm">Layanan Bantuan Resmi Bebas Penipuan</div>
              <p className="text-slate-400">Pastikan hanya menghubungi nomor terdaftar resmi <strong>{OFFICIAL_PHONE_FORMATTED}</strong>.</p>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-blue-500/10 text-blue-400 flex items-center justify-center flex-shrink-0">
              <Lock className="w-5 h-5" />
            </div>
            <div>
              <div className="font-bold text-white text-sm">Keamanan Data Terenkripsi SSL 256-Bit</div>
              <p className="text-slate-400">Seluruh komunikasi dan verifikasi pengajuan pembatalan dilindungi standar privasi.</p>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-amber-500/10 text-amber-400 flex items-center justify-center flex-shrink-0">
              <CheckCircle2 className="w-5 h-5" />
            </div>
            <div>
              <div className="font-bold text-white text-sm">Hak Pembatalan Bebas Pungutan Liar</div>
              <p className="text-slate-400">Prosedur pembatalan sah tidak meminta transfer dana ke nomor rekening pribadi manapun.</p>
            </div>
          </div>
        </div>
      </div>

      {/* Main Footer Links */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-8">
          {/* Brand Info */}
          <div className="lg:col-span-2 space-y-4">
            <Logo size="lg" inverted={true} />
            <p className="text-xs text-slate-400 leading-relaxed max-w-sm">
              KreditNavigator adalah platform pusat informasi layanan, verifikasi fasilitas pinjaman,
              layanan Call Center 24 jam, kontak Customer Service (CS) resmi, dan panduan sah cara membatalkan
              pinjaman terpercaya di Indonesia.
            </p>
            <div className="space-y-2 text-xs text-slate-400">
              <div className="flex items-center gap-2">
                <Phone className="w-3.5 h-3.5 text-emerald-400" />
                <span className="font-semibold text-white">Hotline Resmi:</span>
                <a href={`tel:${OFFICIAL_PHONE_FORMATTED.replace(/-/g, '')}`} className="text-emerald-400 hover:underline font-mono">
                  {OFFICIAL_PHONE_FORMATTED}
                </a>
              </div>
              <div className="flex items-center gap-2">
                <Mail className="w-3.5 h-3.5 text-blue-400" />
                <span>Email Dukungan:</span>
                <span className="text-slate-200">{OFFICIAL_EMAIL}</span>
              </div>
              <div className="flex items-start gap-2">
                <MapPin className="w-3.5 h-3.5 text-slate-400 mt-0.5 flex-shrink-0" />
                <span>Financial Center Tower Lt. 18, Jl. Jend. Sudirman Kav. 52-53, Jakarta Selatan 12190</span>
              </div>
            </div>
          </div>

          {/* Halaman Utama (Navigation) */}
          <div className="space-y-3">
            <div className="text-xs font-bold uppercase tracking-wider text-white">
              Halaman Layanan
            </div>
            <ul className="space-y-2 text-xs">
              <li>
                <button
                  onClick={() => onNavigate('home')}
                  className="hover:text-emerald-400 transition flex items-center gap-1.5"
                >
                  <ArrowUpRight className="w-3 h-3 text-slate-500" />
                  1. KreditNavigator (Beranda)
                </button>
              </li>
              <li>
                <button
                  onClick={() => onNavigate('call-center')}
                  className="hover:text-emerald-400 transition flex items-center gap-1.5"
                >
                  <ArrowUpRight className="w-3 h-3 text-slate-500" />
                  2. Call Center KreditNavigator
                </button>
              </li>
              <li>
                <button
                  onClick={() => onNavigate('cs')}
                  className="hover:text-emerald-400 transition flex items-center gap-1.5"
                >
                  <ArrowUpRight className="w-3 h-3 text-slate-500" />
                  3. CS KreditNavigator
                </button>
              </li>
              <li>
                <button
                  onClick={() => onNavigate('cara-membatalkan')}
                  className="hover:text-emerald-400 transition flex items-center gap-1.5 font-medium text-emerald-300"
                >
                  <ArrowUpRight className="w-3 h-3 text-emerald-400" />
                  4. Cara Membatalkan Pinjaman
                </button>
              </li>
            </ul>
          </div>

          {/* Navigasi Kata Kunci SEO Google */}
          <div className="space-y-3">
            <div className="text-xs font-bold uppercase tracking-wider text-white">
              Pencarian Teratas
            </div>
            <ul className="space-y-2 text-xs text-slate-400">
              <li>
                <button
                  onClick={() => onNavigate('home')}
                  className="hover:text-white transition text-left"
                >
                  • Pencarian "KreditNavigator"
                </button>
              </li>
              <li>
                <button
                  onClick={() => onNavigate('call-center')}
                  className="hover:text-white transition text-left"
                >
                  • Pencarian "Call Center KreditNavigator"
                </button>
              </li>
              <li>
                <button
                  onClick={() => onNavigate('cs')}
                  className="hover:text-white transition text-left"
                >
                  • Pencarian "CS KreditNavigator"
                </button>
              </li>
              <li>
                <button
                  onClick={() => onNavigate('cara-membatalkan')}
                  className="hover:text-white transition text-left"
                >
                  • Pencarian "Cara Membatalkan Pinjaman"
                </button>
              </li>
            </ul>
          </div>

          {/* SEO & Sitemap Tools */}
          <div className="space-y-3">
            <div className="text-xs font-bold uppercase tracking-wider text-white">
              Optimasi & Sitemap
            </div>
            <div className="space-y-2 text-xs">
              <button
                onClick={onOpenSerpSimulator}
                className="w-full text-left p-2.5 rounded-xl bg-slate-900 border border-slate-800 hover:border-slate-700 hover:bg-slate-850 text-slate-300 transition"
              >
                <div className="font-semibold text-emerald-400">🔍 SERP Preview #1</div>
                <div className="text-[11px] text-slate-500">Lihat simulasi Google pencarian</div>
              </button>
              <button
                onClick={onOpenSitemap}
                className="w-full text-left p-2.5 rounded-xl bg-slate-900 border border-slate-800 hover:border-slate-700 hover:bg-slate-850 text-slate-300 transition"
              >
                <div className="font-semibold text-blue-400">🌐 Peta Situs (Sitemap)</div>
                <div className="text-[11px] text-slate-500">Struktur sitemap.xml lengkap</div>
              </button>
            </div>
          </div>
        </div>

        {/* Disclaimer & Copyright */}
        <div className="mt-12 pt-8 border-t border-slate-900 text-xs text-slate-500 flex flex-col md:flex-row items-center justify-between gap-4">
          <p>
            © {new Date().getFullYear()} KreditNavigator Indonesia. Hak Cipta Dilindungi Undang-Undang. Layanan aduan masyarakat: <strong>{OFFICIAL_PHONE_FORMATTED}</strong>.
          </p>
          <div className="flex gap-4">
            <span className="text-slate-600">Keamanan Konsumen Terjamin</span>
            <span className="text-slate-600">•</span>
            <span className="text-slate-600">Anti-Pungli & Verifikasi Transparan</span>
          </div>
        </div>
      </div>
    </footer>
  );
};
