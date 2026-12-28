import { useEffect, useState } from 'react';
import api from '@/lib/apiClient';

// Videos joins the Work menu once there are at least this many to watch.
const MIN_VIDEOS = 3;

let cached = null;

export const useHasVideos = () => {
  const [hasVideos, setHasVideos] = useState(cached === true);

  useEffect(() => {
    if (cached !== null) return undefined;
    let cancelled = false;
    // Wait until the page has settled: this only decides one menu item.
    const timer = setTimeout(async () => {
      try {
        const list = await api.listVideos();
        cached = (list || []).length >= MIN_VIDEOS;
        if (!cancelled) setHasVideos(cached);
      } catch {
        /* leave Videos out of the menu */
      }
    }, 2500);
    return () => {
      cancelled = true;
      clearTimeout(timer);
    };
  }, []);

  return hasVideos;
};
