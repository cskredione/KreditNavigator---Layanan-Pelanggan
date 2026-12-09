import React, { useState } from 'react';
import { PageId } from '../types';
import { SEO_PAGE_CONFIGS } from '../data/seoData';
import { Network, ExternalLink, Copy, Check, Download, X } from 'lucide-react';

interface SitemapModalProps {
  isOpen: boolean;
  onClose: () => void;
  onNavigate: (page: PageId) => void;
}

export const SitemapModal: React.FC<SitemapModalProps> = ({
  isOpen,
  onClose,
  onNavigate
}) => {
  const [copied, setCopied] = useState(false);

  if (!isOpen) return null;

  const xmlContent = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"
        xmlns:xhtml="http://www.w3.org/1999/xhtml">
  <url>
    <loc>https://kreditnavigator.id/</loc>
    <lastmod>2026-11-05</lastmod>
    <changefreq>daily</changefreq>
    <priority>1.00</priority>
  </url>
  <url>
    <loc>https://kreditnavigator.id/#call-center</loc>
    <lastmod>2026-11-05</lastmod>
    <changefreq>daily</changefreq>
    <priority>0.95</priority>
  </url>
  <url>
    <loc>https://kreditnavigator.id/#cs</loc>
    <lastmod>2026-11-05</lastmod>
    <changefreq>daily</changefreq>
    <priority>0.95</priority>
  </url>
  <url>
    <loc>https://kreditnavigator.id/#cara-membatalkan-pinjaman</loc>
    <lastmod>2026-11-05</lastmod>
    <changefreq>daily</changefreq>
    <priority>0.95</priority>
  </url>
</urlset>`;

  const handleCopy = () => {
    navigator.clipboard.writeText(xmlContent);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleDownload = () => {
    const blob = new Blob([xmlContent], { type: 'application/xml' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'sitemap.xml';
    a.click();
    URL.revokeObjectURL(url);
  };

  const pages: { id: PageId; title: string; priority: string; desc: string }[] = [
    {
      id: 'home',
      title: 'Halaman 1: KreditNavigator (Beranda)',
      priority: '1.0 (Tertinggi)',
      desc: 'Halaman utama informasi, kalkulator kredit pintar, dan panduan fasilitas pinjaman.'
    },
    {
      id: 'call-center',
      title: 'Halaman 2: Call Center KreditNavigator',
      priority: '0.95 (Sangat Tinggi)',
      desc: 'Saluran siaga darurat 24 jam untuk aduan, hotline resmi 081524873747, dan bantuan fraud.'
    },
    {
      id: 'cs',
      title: 'Halaman 3: CS KreditNavigator',
      priority: '0.95 (Sangat Tinggi)',
      desc: 'Customer service interaktif, WhatsApp live chat resmi, dan pengaduan konsumen.'
    },
    {
      id: 'cara-membatalkan',
      title: 'Halaman 4: Cara Membatalkan Pinjaman KreditNavigator',
      priority: '0.95 (Sangat Tinggi)',
      desc: 'Panduan langkah demi langkah membatalkan pinjaman, formulir pembatalan online resmi.'
    }
  ];

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/70 p-4 backdrop-blur-sm animate-in fade-in duration-200">
      <div className="bg-white rounded-2xl shadow-2xl w-full max-w-3xl max-h-[90vh] flex flex-col overflow-hidden border border-slate-200">
        
        {/* Header */}
        <div className="px-6 py-4 bg-slate-900 text-white flex items-center justify-between border-b border-slate-800">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-lg bg-blue-500/20 text-blue-400 flex items-center justify-center font-bold">
              <Network className="w-4 h-4" />
            </div>
            <div>
              <h3 className="font-bold text-base sm:text-lg">
                Peta Situs Lengkap (Sitemap KreditNavigator)
              </h3>
              <p className="text-xs text-slate-400">
                Struktur URL resmi untuk pengindeksan Googlebot & Navigasi Pengguna
              </p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-1.5 rounded-lg text-slate-400 hover:text-white hover:bg-slate-800 transition"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Content */}
        <div className="p-6 overflow-y-auto space-y-6">
          {/* HTML Sitemap Cards */}
          <div>
            <h4 className="text-xs font-bold uppercase tracking-wider text-slate-500 mb-3">
              Daftar Halaman Utama & Prioritas Crawling
            </h4>
            <div className="grid grid-cols-1 gap-2.5">
              {pages.map((item) => (
                <div
                  key={item.id}
                  className="p-3.5 bg-slate-50 hover:bg-slate-100 rounded-xl border border-slate-200 flex items-center justify-between transition cursor-pointer"
                  onClick={() => {
                    onNavigate(item.id);
                    onClose();
                  }}
                >
                  <div className="space-y-0.5">
                    <div className="text-sm font-bold text-slate-800 flex items-center gap-2">
                      {item.title}
                      <span className="text-[11px] bg-emerald-100 text-emerald-800 font-semibold px-2 py-0.2 rounded-full">
                        Prioritas {item.priority}
                      </span>
                    </div>
                    <div className="text-xs text-slate-600">{item.desc}</div>
                    <div className="text-[11px] font-mono text-blue-600">
                      {SEO_PAGE_CONFIGS[item.id].canonical}
                    </div>
                  </div>
                  <ExternalLink className="w-4 h-4 text-slate-400 flex-shrink-0" />
                </div>
              ))}
            </div>
          </div>

          {/* Raw XML Preview */}
          <div className="space-y-2">
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold uppercase tracking-wider text-slate-500">
                Format Standar sitemap.xml
              </span>
              <div className="flex gap-2">
                <button
                  onClick={handleCopy}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium bg-slate-100 hover:bg-slate-200 text-slate-700 transition"
                >
                  {copied ? <Check className="w-3.5 h-3.5 text-emerald-600" /> : <Copy className="w-3.5 h-3.5" />}
                  {copied ? 'Tersalin' : 'Salin XML'}
                </button>
                <button
                  onClick={handleDownload}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium bg-blue-600 hover:bg-blue-700 text-white transition"
                >
                  <Download className="w-3.5 h-3.5" />
                  Unduh sitemap.xml
                </button>
              </div>
            </div>

            <pre className="p-4 bg-slate-900 text-emerald-400 rounded-xl text-xs font-mono overflow-x-auto max-h-56 leading-relaxed border border-slate-800">
              {xmlContent}
            </pre>
          </div>
        </div>

        {/* Footer */}
        <div className="px-6 py-3 bg-slate-100 border-t border-slate-200 flex justify-end">
          <button
            onClick={onClose}
            className="px-4 py-2 bg-slate-800 hover:bg-slate-900 text-white text-xs font-semibold rounded-lg transition"
          >
            Tutup
          </button>
        </div>

      </div>
    </div>
  );
};
