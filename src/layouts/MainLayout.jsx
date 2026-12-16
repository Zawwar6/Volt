import { useState } from 'react';
import { Outlet } from 'react-router-dom';
import AnnouncementBar from '../components/common/AnnouncementBar.jsx';
import Navbar from '../components/common/Navbar.jsx';
import Footer from '../components/common/Footer.jsx';
import ScrollToTop from '../components/common/ScrollToTop.jsx';
import PageTransition from '../components/common/PageTransition.jsx';
import AgeGate from '../components/common/AgeGate.jsx';

export default function MainLayout() {
  const [ageStatus, setAgeStatus] = useState(() => {
    const savedStatus = sessionStorage.getItem('volt-age-gate');
    return savedStatus === 'accepted' || savedStatus === 'denied'
      ? savedStatus
      : 'unconfirmed';
  });

  const confirmAge = () => {
    sessionStorage.setItem('volt-age-gate', 'accepted');
    setAgeStatus('accepted');
  };

  const denyAge = () => {
    sessionStorage.setItem('volt-age-gate', 'denied');
    setAgeStatus('denied');
  };

  if (ageStatus !== 'accepted') {
    return <AgeGate status={ageStatus} onConfirm={confirmAge} onDeny={denyAge} />;
  }

  return (
    <div className="min-h-screen flex flex-col">
      <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:top-2 focus:left-2 focus:z-[100] bg-volt text-ink px-4 py-2">Skip to content</a>
      <ScrollToTop />
      <AnnouncementBar />
      <Navbar />
      <main id="main" className="flex-1">
        <PageTransition><Outlet /></PageTransition>
      </main>
      <Footer />
    </div>
  );
}
