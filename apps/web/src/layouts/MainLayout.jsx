import React, { Suspense, useEffect, useRef } from 'react';
import { Outlet, useLocation } from 'react-router-dom';
import Header from '@/components/Header.jsx';
import Footer from '@/components/Footer.jsx';
import WhatsAppButton from '@/components/WhatsAppButton.jsx';
import { Toaster } from '@/components/ui/toaster';
import { startMotion } from '@/lib/motion.js';
import { trackContactClicks } from '@/lib/whatsapp.js';

const MainLayout = () => {
  useEffect(trackContactClicks, []);
  useEffect(startMotion, []);

  // Fade each new page in, but show the first one straight away.
  const { pathname } = useLocation();
  const firstPath = useRef(pathname);
  if (firstPath.current !== pathname) firstPath.current = null;

  return (
    <div className="flex flex-col min-h-screen">
      <Header />
      <main className="flex-1">
        <Suspense fallback={<div className="min-h-screen" />}>
          <div key={pathname} className={firstPath.current ? '' : 'page-in'}>
            <Outlet />
          </div>
        </Suspense>
      </main>
      <Footer />
      <WhatsAppButton />
      <Toaster />
    </div>
  );
};

export default MainLayout;