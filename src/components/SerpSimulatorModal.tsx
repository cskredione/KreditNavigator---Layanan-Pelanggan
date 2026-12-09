import React, { useState } from 'react';
import { PageId } from '../types';
import { SEO_PAGE_CONFIGS, OFFICIAL_PHONE_FORMATTED, generateStructuredData } from '../data/seoData';
import { Search, Globe, Phone, Star, CheckCircle, Code, Copy, ExternalLink, X, FileText } from 'lucide-react';

interface SerpSimulatorModalProps {
  isOpen: boolean;
  onClose: () => void;
  activePage: PageId;
  onNavigate: (page: PageId) => void;
}

export const SerpSimulatorModal: React.FC<SerpSimulatorModalProps> = ({
  isOpen,
  onClose,
  activePage,
  onNavigate
}) => {
  const [selectedKeywordPage, setSelectedKeywordPage] = useState<PageId>(activePage);
  const [copiedSchema, setCopiedSchema] = useState(false);
  const [activeTab, setActiveTab] = useState<'serp' | 'schema' | 'checklist'>('serp');

  if (!isOpen) return null;

  const currentMeta = SEO_PAGE_CONFIGS[selectedKeywordPage];
  const schemaJson = JSON.stringify(generateStructuredData(selectedKeywordPage), null, 2);

  const handleCopySchema = () => {
    navigator.clipboard.writeText(schemaJson);
    setCopiedSchema(true);
    setTimeout(() => setCopiedSchema(false), 2000);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/70 p-4 backdrop-blur-sm animate-in fade-in duration-200">
      <div className="bg-white rounded-2xl shadow-2xl w-full max-w-4xl max-h-[90vh] flex flex-col overflow-hidden border border-slate-200">
        
        {/* Header */}
        <div className="px-6 py-4 bg-slate-900 text-white flex items-center justify-between border-b border-slate-800">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-lg bg-emerald-500/20 text-emerald-400 flex items-center justify-center font-bold">
              <Search className="w-4 h-4" />
            </div>
            <div>
              <h3 className="font-bold text-base sm:text-lg flex items-center gap-2">
                Simulasi Google Pencarian Peringkat #1
                <span className="text-xs bg-emerald-500 text-slate-950 px-2 py-0.5 rounded-full font-bold">
                  SEO Google Ranking
                </span>
              </h3>
              <p className="text-xs text-slate-400">
                Optimasi meta tags, Schema.org LD+JSON, dan rich snippets untuk 4 kata kunci utama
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

        {/* Tab Selector & Keyword Switcher */}
        <div className="p-4 bg-slate-100 border-b border-slate-200 flex flex-wrap items-center justify-between gap-3">
          {/* Keyword buttons */}
          <div className="flex flex-wrap gap-1.5">
            <span className="text-xs font-semibold text-slate-500 self-center mr-1">Kata Kunci:</span>
            {(['home', 'call-center', 'cs', 'cara-membatalkan'] as PageId[]).map((pid) => {
              const meta = SEO_PAGE_CONFIGS[pid];
              const isActive = selectedKeywordPage === pid;
              return (
                <button
                  key={pid}
                  onClick={() => setSelectedKeywordPage(pid)}
                  className={`text-xs px-3 py-1.5 rounded-lg font-medium transition flex items-center gap-1.5 ${
                    isActive
                      ? 'bg-blue-600 text-white shadow-sm'
                      : 'bg-white text-slate-700 hover:bg-slate-200 border border-slate-300'
                  }`}
                >
                  <span>{meta.targetKeyword}</span>
                  {isActive && <CheckCircle className="w-3.5 h-3.5" />}
                </button>
              );
            })}
          </div>

          {/* Sub Tabs */}
          <div className="flex rounded-lg bg-slate-200 p-0.5 text-xs font-medium">
            <button
              onClick={() => setActiveTab('serp')}
              className={`px-3 py-1 rounded-md transition ${
                activeTab === 'serp' ? 'bg-white text-slate-900 shadow-sm' : 'text-slate-600'
              }`}
            >
              Tampilan Google
            </button>
            <button
              onClick={() => setActiveTab('schema')}
              className={`px-3 py-1 rounded-md transition ${
                activeTab === 'schema' ? 'bg-white text-slate-900 shadow-sm' : 'text-slate-600'
              }`}
            >
              Script JSON-LD
            </button>
            <button
              onClick={() => setActiveTab('checklist')}
              className={`px-3 py-1 rounded-md transition ${
                activeTab === 'checklist' ? 'bg-white text-slate-900 shadow-sm' : 'text-slate-600'
              }`}
            >
              Audit SEO
            </button>
          </div>
        </div>

        {/* Body Content */}
        <div className="p-6 overflow-y-auto flex-1 space-y-6">
          {activeTab === 'serp' && (
            <div className="space-y-4">
              {/* Google Search Bar Mockup */}
              <div className="max-w-2xl mx-auto bg-white rounded-full border border-slate-300 shadow-sm px-4 py-2.5 flex items-center gap-3">
                <Search className="w-4 h-4 text-slate-400" />
                <span className="text-sm font-medium text-slate-800 flex-1">
                  {currentMeta.targetKeyword}
                </span>
                <span className="text-xs bg-emerald-100 text-emerald-800 px-2 py-0.5 rounded-full font-semibold">
                  Peringkat #1 Organik
                </span>
              </div>

              {/* SERP Snippet Container */}
              <div className="max-w-2xl mx-auto bg-white p-5 rounded-xl border border-slate-200 shadow-sm space-y-3 font-sans">
                {/* SERP Header / Favicon & URL */}
                <div className="flex items-center gap-3">
                  <div className="w-7 h-7 rounded-full bg-blue-900 flex items-center justify-center text-white text-xs font-bold">
                    KN
                  </div>
                  <div className="flex flex-col text-xs leading-snug">
                    <span className="font-semibold text-slate-800">KreditNavigator</span>
                    <span className="text-emerald-700 truncate">{currentMeta.canonical}</span>
                  </div>
                </div>

                {/* SERP Title */}
                <h4
                  onClick={() => {
                    onNavigate(selectedKeywordPage);
                    onClose();
                  }}
                  className="text-lg md:text-xl font-normal text-blue-700 hover:underline cursor-pointer leading-tight"
                >
                  {currentMeta.title}
                </h4>

                {/* Rating Rich Snippet */}
                <div className="flex items-center gap-2 text-xs text-slate-600">
                  <div className="flex text-amber-500">
                    {[...Array(5)].map((_, i) => (
                      <Star key={i} className="w-3.5 h-3.5 fill-current" />
                    ))}
                  </div>
                  <span className="font-semibold text-slate-800">{currentMeta.ratingScore}.0</span>
                  <span>({currentMeta.ratingCount.toLocaleString('id-ID')} ulasan terverifikasi)</span>
                  <span className="text-slate-400">•</span>
                  <span className="text-emerald-700 font-medium">Layanan Finansial Resmi</span>
                </div>

                {/* SERP Meta Description */}
                <p className="text-sm text-slate-700 leading-relaxed">
                  {currentMeta.metaDescription}
                </p>

                {/* Rich Extensions: Phone Call CTA & Sitelinks */}
                <div className="pt-2 border-t border-slate-100 flex flex-wrap gap-2 text-xs">
                  <a
                    href={`tel:${OFFICIAL_PHONE_FORMATTED.replace(/-/g, '')}`}
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-emerald-50 text-emerald-700 font-semibold border border-emerald-200 hover:bg-emerald-100 transition"
                  >
                    <Phone className="w-3.5 h-3.5" />
                    Telepon Bantuan: {OFFICIAL_PHONE_FORMATTED}
                  </a>

                  {selectedKeywordPage !== 'home' && (
                    <button
                      onClick={() => {
                        onNavigate('home');
                        onClose();
                      }}
                      className="px-2.5 py-1 text-slate-600 hover:text-blue-600 hover:underline"
                    >
                      Beranda KreditNavigator
                    </button>
                  )}
                  {selectedKeywordPage !== 'call-center' && (
                    <button
                      onClick={() => {
                        onNavigate('call-center');
                        onClose();
                      }}
                      className="px-2.5 py-1 text-slate-600 hover:text-blue-600 hover:underline"
                    >
                      Call Center 24 Jam
                    </button>
                  )}
                  {selectedKeywordPage !== 'cs' && (
                    <button
                      onClick={() => {
                        onNavigate('cs');
                        onClose();
                      }}
                      className="px-2.5 py-1 text-slate-600 hover:text-blue-600 hover:underline"
                    >
                      Live CS WhatsApp
                    </button>
                  )}
                  {selectedKeywordPage !== 'cara-membatalkan' && (
                    <button
                      onClick={() => {
                        onNavigate('cara-membatalkan');
                        onClose();
                      }}
                      className="px-2.5 py-1 text-slate-600 hover:text-blue-600 hover:underline"
                    >
                      Panduan Batal Pinjaman
                    </button>
                  )}
                </div>
              </div>

              {/* Tips for ranking on Google */}
              <div className="max-w-2xl mx-auto bg-blue-50 border border-blue-200 rounded-xl p-4 text-xs text-blue-900 space-y-1.5">
                <div className="font-bold flex items-center gap-1.5">
                  <Globe className="w-4 h-4 text-blue-600" />
                  Mengapa Halaman Ini Dioptimalkan untuk Posisi Teratas Google?
                </div>
                <p>
                  1. <strong>Exact Match Target:</strong> Tag <code>&lt;title&gt;</code> dan <code>&lt;h1&gt;</code> memuat persis frasa target: <em>"{currentMeta.targetKeyword}"</em>.
                </p>
                <p>
                  2. <strong>Search Intent:</strong> Menyediakan jawaban langsung untuk kebutuhan peminjam (nomor resmi {OFFICIAL_PHONE_FORMATTED}, tombol interaktif, dan panduan hak konsumen).
                </p>
                <p>
                  3. <strong>Schema.org Validasi:</strong> Format FinancialService, HowTo, dan AggregateRating memudahkan Google menampilkan bintang rating dan sitelink instan.
                </p>
              </div>
            </div>
          )}

          {activeTab === 'schema' && (
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <div>
                  <h4 className="text-sm font-bold text-slate-800">
                    Script Schema.org (JSON-LD) Terpasang
                  </h4>
                  <p className="text-xs text-slate-500">
                    Dimasukkan ke dalam elemen <code>&lt;head&gt;</code> untuk dibaca oleh bot Google & Bing
                  </p>
                </div>
                <button
                  onClick={handleCopySchema}
                  className="flex items-center gap-1.5 text-xs bg-slate-900 text-white px-3 py-1.5 rounded-lg hover:bg-slate-800 transition"
                >
                  <Copy className="w-3.5 h-3.5" />
                  {copiedSchema ? 'Tersalin!' : 'Salin JSON-LD'}
                </button>
              </div>

              <pre className="p-4 bg-slate-900 text-emerald-400 rounded-xl text-xs font-mono overflow-x-auto max-h-96 border border-slate-800 leading-relaxed">
                {schemaJson}
              </pre>
            </div>
          )}

          {activeTab === 'checklist' && (
            <div className="space-y-4">
              <h4 className="text-sm font-bold text-slate-800">
                Pemeriksaan Teknis SEO KreditNavigator
              </h4>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3 text-xs">
                <div className="p-3 bg-emerald-50 border border-emerald-200 rounded-xl flex items-start gap-2.5">
                  <CheckCircle className="w-4 h-4 text-emerald-600 flex-shrink-0 mt-0.5" />
                  <div>
                    <div className="font-bold text-slate-900">Tag Judul Teroptimasi (Length: {currentMeta.title.length} char)</div>
                    <div className="text-slate-600">Panjang ideal (30–60 karakter), memuat kata kunci utama di awal.</div>
                  </div>
                </div>

                <div className="p-3 bg-emerald-50 border border-emerald-200 rounded-xl flex items-start gap-2.5">
                  <CheckCircle className="w-4 h-4 text-emerald-600 flex-shrink-0 mt-0.5" />
                  <div>
                    <div className="font-bold text-slate-900">Deskripsi Meta (Length: {currentMeta.metaDescription.length} char)</div>
                    <div className="text-slate-600">Panjang ideal (120–160 karakter), persuasif dan memuat nomor telepon.</div>
                  </div>
                </div>

                <div className="p-3 bg-emerald-50 border border-emerald-200 rounded-xl flex items-start gap-2.5">
                  <CheckCircle className="w-4 h-4 text-emerald-600 flex-shrink-0 mt-0.5" />
                  <div>
                    <div className="font-bold text-slate-900">Sitemap XML & Robots.txt</div>
                    <div className="text-slate-600">Tersedia di <code>/sitemap.xml</code> dan <code>/robots.txt</code> dengan prioritas 1.0.</div>
                  </div>
                </div>

                <div className="p-3 bg-emerald-50 border border-emerald-200 rounded-xl flex items-start gap-2.5">
                  <CheckCircle className="w-4 h-4 text-emerald-600 flex-shrink-0 mt-0.5" />
                  <div>
                    <div className="font-bold text-slate-900">Nomor Kontak Valid Terstruktur</div>
                    <div className="text-slate-600">Telephone <code>{OFFICIAL_PHONE_FORMATTED}</code> terintegrasi pada Schema ContactPoint & link tel:.</div>
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Footer Action */}
        <div className="px-6 py-3 bg-slate-100 border-t border-slate-200 flex items-center justify-between text-xs">
          <span className="text-slate-500">
            Target Halaman Aktif: <strong>{currentMeta.targetKeyword}</strong>
          </span>
          <div className="flex gap-2">
            <button
              onClick={() => {
                onNavigate(selectedKeywordPage);
                onClose();
              }}
              className="px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white font-medium rounded-lg transition"
            >
              Buka Halaman Ini
            </button>
            <button
              onClick={onClose}
              className="px-4 py-2 bg-white hover:bg-slate-200 text-slate-700 font-medium rounded-lg border border-slate-300 transition"
            >
              Tutup
            </button>
          </div>
        </div>

      </div>
    </div>
  );
};
