import React, { useState, useEffect } from 'react';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import LightboxModal from './components/LightboxModal';
import QuickConnectModal from './components/QuickConnectModal';
import ToastNotification from './components/ToastNotification';

import HomePage from './pages/HomePage';
import AboutPage from './pages/AboutPage';
import ServicesPage from './pages/ServicesPage';
import ProjectsPage from './pages/ProjectsPage';
import ProjectDetailPage from './pages/ProjectDetailPage';
import ProcessPage from './pages/ProcessPage';
import ContactPage from './pages/ContactPage';
import ConsultationPage from './pages/ConsultationPage';
import PrivacyPage from './pages/PrivacyPage';
import TermsPage from './pages/TermsPage';

import { CRAFTWELL_DATA } from './data/craftwellData';

export default function App() {
  const [currentPage, setCurrentPage] = useState('home');
  const [selectedProjectId, setSelectedProjectId] = useState('the-aurora-penthouse');

  // Modals & Notifications
  const [lightbox, setLightbox] = useState({ isOpen: false, imageUrl: '', title: '' });
  const [quickConnect, setQuickConnect] = useState({ isOpen: false, waUrl: '' });
  const [toast, setToast] = useState(null);

  // Synchronize hash / routing if needed
  useEffect(() => {
    const handleHash = () => {
      const hash = window.location.hash.replace('#/', '').replace('#', '');
      if (hash.startsWith('project/')) {
        const pId = hash.replace('project/', '');
        setSelectedProjectId(pId);
        setCurrentPage('project-detail');
      } else if (hash && ['home', 'about', 'services', 'projects', 'process', 'contact', 'consultation', 'privacy', 'terms'].includes(hash)) {
        setCurrentPage(hash);
      }
    };

    window.addEventListener('hashchange', handleHash);
    handleHash();
    return () => window.removeEventListener('hashchange', handleHash);
  }, []);

  const navigateTo = (pageId) => {
    setCurrentPage(pageId);
    window.location.hash = `#/${pageId}`;
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleSelectProject = (projectId) => {
    setSelectedProjectId(projectId);
    setCurrentPage('project-detail');
    window.location.hash = `#/project/${projectId}`;
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleOpenLightbox = (imageUrl, title) => {
    setLightbox({ isOpen: true, imageUrl, title });
  };

  const handleCloseLightbox = () => {
    setLightbox({ isOpen: false, imageUrl: '', title: '' });
  };

  const handleFormSubmitSuccess = ({ title, message, waUrl }) => {
    setToast({ title, message, isSuccess: true });
    setQuickConnect({ isOpen: true, waUrl });
    setTimeout(() => {
      setToast(null);
    }, 7000);
  };

  // Render current active page component
  const renderPage = () => {
    switch (currentPage) {
      case 'home':
        return (
          <HomePage
            onNavigate={navigateTo}
            onSelectProject={handleSelectProject}
            onOpenLightbox={handleOpenLightbox}
          />
        );
      case 'about':
        return <AboutPage onNavigate={navigateTo} />;
      case 'services':
        return <ServicesPage onNavigate={navigateTo} />;
      case 'projects':
        return (
          <ProjectsPage
            onSelectProject={handleSelectProject}
            onOpenLightbox={handleOpenLightbox}
          />
        );
      case 'project-detail':
        return (
          <ProjectDetailPage
            projectId={selectedProjectId}
            onSelectProject={handleSelectProject}
            onNavigate={navigateTo}
            onOpenLightbox={handleOpenLightbox}
          />
        );
      case 'process':
        return <ProcessPage onNavigate={navigateTo} />;
      case 'contact':
        return <ContactPage onFormSubmitSuccess={handleFormSubmitSuccess} />;
      case 'consultation':
        return <ConsultationPage onFormSubmitSuccess={handleFormSubmitSuccess} />;
      case 'privacy':
        return <PrivacyPage />;
      case 'terms':
        return <TermsPage />;
      default:
        return (
          <HomePage
            onNavigate={navigateTo}
            onSelectProject={handleSelectProject}
            onOpenLightbox={handleOpenLightbox}
          />
        );
    }
  };

  return (
    <div className="cw-app-container">
      {/* Sticky Navigation Bar */}
      <Navbar currentPage={currentPage} onNavigate={navigateTo} />

      {/* Main Dynamic View */}
      <main>{renderPage()}</main>

      {/* Luxury Dark Footer */}
      <Footer onNavigate={navigateTo} />

      {/* Floating WhatsApp Quick Connect Button */}
      <a
        href={`https://wa.me/${CRAFTWELL_DATA.company.whatsappNumber}?text=${encodeURIComponent("Hello Craftwel Interiors, I would like to enquire about your interior design services.")}`}
        target="_blank"
        rel="noopener noreferrer"
        className="cw-whatsapp-floating"
        aria-label="Chat directly on WhatsApp"
      >
        <i className="bi bi-whatsapp"></i>
      </a>

      {/* Full-screen Lightbox Modal */}
      <LightboxModal
        isOpen={lightbox.isOpen}
        imageUrl={lightbox.imageUrl}
        title={lightbox.title}
        onClose={handleCloseLightbox}
      />

      {/* Instant WhatsApp Handoff Modal */}
      <QuickConnectModal
        isOpen={quickConnect.isOpen}
        waUrl={quickConnect.waUrl}
        onClose={() => setQuickConnect({ isOpen: false, waUrl: '' })}
      />

      {/* Toast Notification */}
      <ToastNotification
        toast={toast}
        onClose={() => setToast(null)}
      />
    </div>
  );
}
