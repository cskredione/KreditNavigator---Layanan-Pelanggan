import React, { useState, useEffect } from 'react';
import { PageId } from './types';
import { SEO_PAGE_CONFIGS, generateStructuredData } from './data/seoData';
import { Header } from './components/Header';
import { Footer } from './components/Footer';
import { QuickContactBar } from './components/QuickContactBar';
import { SerpSimulatorModal } from './components/SerpSimulatorModal';
import { SitemapModal } from './components/SitemapModal';
import { HomePage } from './pages/HomePage';
import { CallCenterPage } from './pages/CallCenterPage';
import { CustomerServicePage } from './pages/CustomerServicePage';
import { CaraMembatalkanPage } from './pages/CaraMembatalkanPage';

export default function App() {
  const [activePage, setActivePage] = useState<PageId>('home');
  const [isSerpModalOpen, setIsSerpModalOpen] = useState(false);
  const [isSitemapModalOpen, setIsSitemapModalOpen] = useState(false);

  // Sync hash routing on initial load and hashchange
  useEffect(() => {
    const handleHashChange = () => {
      const hash = window.location.hash.toLowerCase();
      if (hash === '#call-center' || hash === '#callcenter') {
        setActivePage('call-center');
      } else if (hash === '#cs' || hash === '#customer-service' || hash === '#chat') {
        setActivePage('cs');
      } else if (
        hash === '#cara-membatalkan' ||
        hash === '#cara-membatalkan-pinjaman' ||
        hash === '#batal' ||
        hash === '#batalkan'
      ) {
        setActivePage('cara-membatalkan');
      } else {
        setActivePage('home');
      }
    };

    handleHashChange();
    window.addEventListener('hashchange', handleHashChange);
    return () => window.removeEventListener('hashchange', handleHashChange);
  }, []);

  // Dynamically update document title, meta tags, and JSON-LD schema on page switch
  useEffect(() => {
    const currentMeta = SEO_PAGE_CONFIGS[activePage];
    
    // 1. Update Title
    document.title = currentMeta.title;

    // 2. Update Meta Description
    let metaDesc = document.querySelector('meta[name="description"]');
    if (!metaDesc) {
      metaDesc = document.createElement('meta');
      metaDesc.setAttribute('name', 'description');
      document.head.appendChild(metaDesc);
    }
    metaDesc.setAttribute('content', currentMeta.metaDescription);

    // 3. Update Meta Keywords
    let metaKeywords = document.querySelector('meta[name="keywords"]');
    if (!metaKeywords) {
      metaKeywords = document.createElement('meta');
      metaKeywords.setAttribute('name', 'keywords');
      document.head.appendChild(metaKeywords);
    }
    metaKeywords.setAttribute('content', currentMeta.keywords.join(', '));

    // 4. Update Canonical Link
    let canonicalLink = document.querySelector('link[rel="canonical"]');
    if (!canonicalLink) {
      canonicalLink = document.createElement('link');
      canonicalLink.setAttribute('rel', 'canonical');
      document.head.appendChild(canonicalLink);
    }
    canonicalLink.setAttribute('href', currentMeta.canonical);

    // 5. Update OpenGraph Tags
    let ogTitle = document.querySelector('meta[property="og:title"]');
    if (ogTitle) ogTitle.setAttribute('content', currentMeta.title);

    let ogDesc = document.querySelector('meta[property="og:description"]');
    if (ogDesc) ogDesc.setAttribute('content', currentMeta.metaDescription);

    let ogUrl = document.querySelector('meta[property="og:url"]');
    if (ogUrl) ogUrl.setAttribute('content', currentMeta.canonical);

    // 6. Update Structured Data Schema JSON-LD
    let scriptTag = document.getElementById('kreditnavigator-schema') as HTMLScriptElement | null;
    if (!scriptTag) {
      scriptTag = document.createElement('script');
      scriptTag.id = 'kreditnavigator-schema';
      scriptTag.type = 'application/ld+json';
      document.head.appendChild(scriptTag);
    }
    scriptTag.textContent = JSON.stringify(generateStructuredData(activePage), null, 2);

    // Scroll to top
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [activePage]);

  const handleNavigate = (page: PageId) => {
    setActivePage(page);
    const targetHash = {
      home: '',
      'call-center': '#call-center',
      cs: '#cs',
      'cara-membatalkan': '#cara-membatalkan-pinjaman'
    }[page];

    if (window.location.hash !== targetHash) {
      window.history.pushState(null, '', targetHash || window.location.pathname);
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-slate-50 text-slate-800 font-sans">
      {/* Header with Navigation and Hotline */}
      <Header
        activePage={activePage}
        onNavigate={handleNavigate}
        onOpenSerpSimulator={() => setIsSerpModalOpen(true)}
        onOpenSitemap={() => setIsSitemapModalOpen(true)}
      />

      {/* Main Content Rendered According to Active Page */}
      <main className="flex-1">
        {activePage === 'home' && (
          <HomePage
            onNavigate={handleNavigate}
            onOpenSerpSimulator={() => setIsSerpModalOpen(true)}
          />
        )}
        {activePage === 'call-center' && (
          <CallCenterPage onNavigate={handleNavigate} />
        )}
        {activePage === 'cs' && (
          <CustomerServicePage onNavigate={handleNavigate} />
        )}
        {activePage === 'cara-membatalkan' && (
          <CaraMembatalkanPage onNavigate={handleNavigate} />
        )}
      </main>

      {/* Floating Quick Contact Bar */}
      <QuickContactBar />

      {/* Interactive Google SERP Preview Modal */}
      <SerpSimulatorModal
        isOpen={isSerpModalOpen}
        onClose={() => setIsSerpModalOpen(false)}
        activePage={activePage}
        onNavigate={handleNavigate}
      />

      {/* Comprehensive Sitemap Modal */}
      <SitemapModal
        isOpen={isSitemapModalOpen}
        onClose={() => setIsSitemapModalOpen(false)}
        onNavigate={handleNavigate}
      />

      {/* Footer */}
      <Footer
        onNavigate={handleNavigate}
        onOpenSerpSimulator={() => setIsSerpModalOpen(true)}
        onOpenSitemap={() => setIsSitemapModalOpen(true)}
      />
    </div>
  );
}
