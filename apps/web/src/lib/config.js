// Single source of truth for the API base URL.
// Read from VITE_API_URL at build time, with a smart fallback so the
// site keeps working even if the env var wasn't set during build.
//
// The website and the API normally run as one app on one address, so leave
// VITE_API_URL unset. Set it only if the API lives on a different address.
//
// IMPORTANT: Vite bakes env vars in at BUILD time. Set VITE_API_URL
// in your host's env-vars UI BEFORE the build runs and trigger a
// rebuild after changing it.

const env = import.meta.env || {};

const isLocalhost =
  typeof window !== 'undefined' &&
  (window.location.hostname === 'localhost' ||
    window.location.hostname === '127.0.0.1');

// Priority:
//   1. VITE_API_URL  (production override — preferred)
//   2. http://localhost:3001  (local dev)
//   3. Same address as the page  (the single app, locally and live)
const resolveApiUrl = () => {
  const fromEnv = (env.VITE_API_URL || '').replace(/\/$/, '');
  if (fromEnv) return fromEnv;
  // `npm run dev:web` serves the pages on port 3000 and the API runs on 3001.
  if (isLocalhost && env.DEV) return 'http://localhost:3001';
  if (typeof window !== 'undefined') return window.location.origin;
  return '';
};

export const API_URL = resolveApiUrl();
