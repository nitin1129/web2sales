/**
 * Old addresses that moved. Used by the router (links clicked inside the site)
 * and by the dev and preview servers. The live server sends the 301s from
 * public/.htaccess: change both files together.
 */
export const REDIRECTS = [
  { from: '/resources/case-studies', to: '/work' },
  { from: '/resources/seo-guides', to: '/resources/guides' },
  { from: '/resources/optimisation-tips', to: '/resources/guides' },
  { from: '/webinars', to: '/resources/guides' }
];

// Individual guides keep their last slug.
const GUIDE = /^\/resources\/(?:seo-guides|optimisation-tips)\/([^/]+)\/?$/;

export const redirectFor = (pathname) => {
  const guide = pathname.match(GUIDE);
  if (guide) return `/resources/guides/${guide[1]}`;
  const path = pathname.length > 1 ? pathname.replace(/\/$/, '') : pathname;
  return REDIRECTS.find((r) => r.from === path)?.to || null;
};
