import React, { useState } from 'react';
import { PageId } from '../types';
import { Logo } from './Logo';
import { OFFICIAL_PHONE_FORMATTED, OFFICIAL_WA_URL } from '../data/seoData';
import { Phone, MessageSquare, ShieldCheck, Search, Menu, X, HelpCircle, AlertTriangle } from 'lucide-react';

interface HeaderProps {
  activePage: PageId;
  onNavigate: (page: PageId) => void;
  onOpenSerpSimulator: () => void;
  onOpenSitemap: () => void;
}

export const Header: React.FC<HeaderProps> = ({
  activePage,
  onNavigate,
  onOpenSerpSimulator,
  onOpenSitemap
}) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const navItems: { id: PageId; label: string; badge?: string }[] = [
    { id: 'home', label: '1. KreditNavigator' },
    { id: 'call-center', label: '2. Call Center KreditNavigator', badge: '24 Jam' },
    { id: 'cs', label: '3. CS KreditNavigator', badge: 'Live' },
    { id: 'cara-membatalkan', label: '4. Cara Membatalkan Pinjaman', badge: 'Panduan' }
  ];

  const handleNavClick = (page: PageId) => {
    onNavigate(page);
    setMobileMenuOpen(false);
  };

  return (
    <header className="sticky top-0 z-40 bg-white/95 backdrop-blur border-b border-slate-200 shadow-xs">
      {/* Top Banner Notice */}
      <div className="bg-slate-900 text-slate-300 text-[11px] sm:text-xs py-1.5 px-4">
        <div className="max-w-7xl mx-auto flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <span className="flex h-2 w-2 rounded-full bg-emerald-400 animate-pulse"></span>
            <span className="font-medium text-white">Hotline Layanan Resmi:</span>
            <a
              href={`tel:${OFFICIAL_PHONE_FORMATTED.replace(/-/g, '')}`}
              className="font-bold text-emerald-400 hover:text-emerald-300 hover:underline flex items-center gap-1"
            >
              <Phone className="w-3 h-3" />
              {OFFICIAL_PHONE_FORMATTED}
            </a>
            <span className="hidden md:inline text-slate-500">|</span>
            <span className="hidden md:inline text-slate-400">Siaga 24 Jam Bebas Biaya Liar</span>
          </div>

          <div className="flex items-center gap-3">
            <button
              onClick={onOpenSerpSimulator}
              className="text-amber-300 hover:text-amber-200 font-semibold flex items-center gap-1 hover:underline transition"
            >
              <Search className="w-3 h-3" />
              Simulasi Google Peringkat #1
            </button>
            <span className="text-slate-600">|</span>
            <button
              onClick={onOpenSitemap}
              className="text-slate-300 hover:text-white transition hover:underline"
            >
              Sitemap XML
            </button>
          </div>
        </div>
      </div>

      {/* Main Navbar */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-18">
          {/* Logo */}
          <div
            onClick={() => onNavigate('home')}
            className="cursor-pointer py-1"
          >
            <Logo size="md" />
          </div>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center gap-1">
            {navItems.map((item) => {
              const isActive = activePage === item.id;
              return (
                <button
                  key={item.id}
                  onClick={() => handleNavClick(item.id)}
                  className={`relative px-3.5 py-2 rounded-xl text-xs font-semibold tracking-tight transition flex items-center gap-1.5 ${
                    isActive
                      ? 'bg-blue-900 text-white shadow-sm'
                      : 'text-slate-700 hover:text-blue-950 hover:bg-slate-100'
                  }`}
                >
                  <span>{item.label}</span>
                  {item.badge && (
                    <span
                      className={`text-[9px] px-1.5 py-0.5 rounded-full font-bold uppercase tracking-wider ${
                        isActive
                          ? 'bg-emerald-400 text-slate-950'
                          : 'bg-emerald-100 text-emerald-800'
                      }`}
                    >
                      {item.badge}
                    </span>
                  )}
                </button>
              );
            })}
          </nav>

          {/* Direct CTA */}
          <div className="hidden sm:flex items-center gap-2.5">
            <a
              href={OFFICIAL_WA_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-bold text-white bg-emerald-600 hover:bg-emerald-700 shadow-sm shadow-emerald-600/20 transition active:scale-95"
            >
              <MessageSquare className="w-4 h-4" />
              <span>WhatsApp CS</span>
            </a>
            <a
              href={`tel:${OFFICIAL_PHONE_FORMATTED.replace(/-/g, '')}`}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-bold text-blue-900 bg-blue-50 hover:bg-blue-100 border border-blue-200 transition active:scale-95"
            >
              <Phone className="w-4 h-4 text-blue-700" />
              <span>{OFFICIAL_PHONE_FORMATTED}</span>
            </a>
          </div>

          {/* Mobile Menu Trigger */}
          <div className="flex items-center gap-2 lg:hidden">
            <a
              href={`tel:${OFFICIAL_PHONE_FORMATTED.replace(/-/g, '')}`}
              className="p-2 rounded-lg bg-emerald-50 text-emerald-700 border border-emerald-200"
              title="Telepon Hotline"
            >
              <Phone className="w-4 h-4" />
            </a>
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2 rounded-lg text-slate-600 hover:bg-slate-100 focus:outline-none"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu Dropdown */}
      {mobileMenuOpen && (
        <div className="lg:hidden border-t border-slate-200 bg-white px-4 pt-3 pb-6 space-y-2 shadow-xl animate-in slide-in-from-top-2 duration-150">
          <div className="text-[11px] font-bold uppercase tracking-wider text-slate-400 px-2 py-1">
            Navigasi Halaman Utama
          </div>
          {navItems.map((item) => {
            const isActive = activePage === item.id;
            return (
              <button
                key={item.id}
                onClick={() => handleNavClick(item.id)}
                className={`w-full text-left px-3.5 py-3 rounded-xl text-sm font-semibold transition flex items-center justify-between ${
                  isActive
                    ? 'bg-blue-900 text-white'
                    : 'text-slate-800 hover:bg-slate-100'
                }`}
              >
                <span>{item.label}</span>
                {item.badge && (
                  <span
                    className={`text-[10px] px-2 py-0.5 rounded-full font-bold ${
                      isActive ? 'bg-emerald-400 text-slate-950' : 'bg-slate-100 text-slate-700'
                    }`}
                  >
                    {item.badge}
                  </span>
                )}
              </button>
            );
          })}

          <div className="pt-3 border-t border-slate-200 grid grid-cols-2 gap-2">
            <a
              href={`tel:${OFFICIAL_PHONE_FORMATTED.replace(/-/g, '')}`}
              className="flex items-center justify-center gap-2 py-2.5 px-3 rounded-xl text-xs font-bold bg-blue-900 text-white shadow-sm"
            >
              <Phone className="w-3.5 h-3.5" />
              Hubungi CS
            </a>
            <a
              href={OFFICIAL_WA_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-center gap-2 py-2.5 px-3 rounded-xl text-xs font-bold bg-emerald-600 text-white shadow-sm"
            >
              <MessageSquare className="w-3.5 h-3.5" />
              Chat WhatsApp
            </a>
          </div>

          <div className="pt-2 flex justify-between text-xs text-slate-500 px-1">
            <button onClick={() => { onOpenSerpSimulator(); setMobileMenuOpen(false); }} className="text-blue-600 underline">
              Preview Google #1
            </button>
            <button onClick={() => { onOpenSitemap(); setMobileMenuOpen(false); }} className="text-slate-600 underline">
              Lihat Sitemap XML
            </button>
          </div>
        </div>
      )}
    </header>
  );
};
