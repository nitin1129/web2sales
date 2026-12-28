/**
 * Copy marked [Nitin] in the change brief must never reach the live site before
 * it is approved. Drafts show while developing (`npm run dev`) and on a staging
 * build made with VITE_SHOW_DRAFTS=true, each with a visible "Draft" label.
 *
 * To publish a draft, add its slug below and rebuild.
 */
const env = import.meta.env || {};
export const SHOW_DRAFTS = Boolean(env.DEV) || env.VITE_SHOW_DRAFTS === 'true';

// Service slugs whose "The problem it solves" points are approved.
export const APPROVED_PROBLEMS = [];

// Industry slugs whose adapted headline and "What goes wrong" points are approved.
export const APPROVED_INDUSTRIES = [];

/** 'approved' (show), 'draft' (show with a label, staging only) or 'hidden'. */
export const copyStatus = (approvedList, slug) => {
  if (approvedList.includes(slug)) return 'approved';
  return SHOW_DRAFTS ? 'draft' : 'hidden';
};
