import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { useLocation } from 'react-router-dom';

/**
 * Thin progress bar along the top on every client-side route change. The page
 * itself fades in (see .page-in in index.css) and is never covered.
 * Complements AppLoader which only fires on initial full page load.
 */
const RouteLoader = () => {
  const location = useLocation();
  const [visible, setVisible] = useState(false);
  const [firstRender, setFirstRender] = useState(true);

  useEffect(() => {
    // Skip the very first render — AppLoader covers initial load.
    if (firstRender) {
      setFirstRender(false);
      return undefined;
    }

    setVisible(true);
    const t = setTimeout(() => setVisible(false), 650);
    return () => clearTimeout(t);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [location.pathname]);

  return (
    <AnimatePresence>
      {visible && (
        <>
          {/* Top progress bar */}
          <motion.div
            key="bar"
            initial={{ scaleX: 0, opacity: 1 }}
            animate={{ scaleX: 1, opacity: 1 }}
            exit={{ scaleX: 1, opacity: 0 }}
            transition={{ duration: 0.55, ease: 'easeOut' }}
            style={{ transformOrigin: 'left' }}
            className="fixed inset-x-0 top-0 z-[9998] h-[3px] bg-gradient-to-r from-primary via-primary/80 to-accent"
          />

        </>
      )}
    </AnimatePresence>
  );
};

export default RouteLoader;
