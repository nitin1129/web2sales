import { GROUPS, SERVICES, getService } from '@/data/services.js';

/**
 * Links every blog post and guide to the one service it supports, and through
 * it to one of the 4 service groups. Worked out from the title, so the posts
 * themselves don't need editing.
 *
 * To override a post, set its Category in the admin to a group name ("Get
 * found") or a service name ("Review management").
 */
const TITLE_RULES = [
  [/local seo guide/i, 'google-business-profile'],
  [/\breviews?\b(?!.*\bcode\b)|testimonial|reputation/i, 'review-management'],
  [/whatsapp|appointment|booking|bookings|no-shows?/i, 'whatsapp-booking'],
  [/chatbot|ai chat/i, 'ai-chatbot'],
  [/newsletter|email marketing|email list/i, 'email-newsletters'],
  [/google business|google maps?|local seo|near me|local pack|citations?/i, 'google-business-profile'],
  [/google ads|meta ads|facebook ads|instagram ads|\bads\b|\bppc\b|ad spend/i, 'google-meta-ads'],
  [/shopify|woocommerce|e-?commerce|online store|marketplace/i, 'shopify-store'],
  [/^(?!.*website).*(instagram|reels|social media)/i, 'social-media-reels'],
  [/\blogo\b|branding|brand kit|brand identity/i, 'branding-graphics'],
  [/maintenance|backup|website security|hacked|\bssl\b/i, 'website-maintenance'],
  [/audit/i, 'website-audit'],
  [/conversion|checkout|cart|\bcta|landing page|lead form|product page|bounce/i, 'conversion-optimisation'],
  [/\bseo\b|schema|keyword|rank|search console|sitemap|answer engine|blog(ging)?\b|content (plan|strategy|marketing)|internal link/i, 'seo-blog-writing']
];

const DEFAULT_SERVICE = 'lead-generating-website';
const same = (a, b) => String(a || '').trim().toLowerCase() === String(b).toLowerCase();

const serviceFromTitle = (title) => {
  const rule = TITLE_RULES.find(([pattern]) => pattern.test(title || ''));
  return getService(rule ? rule[1] : DEFAULT_SERVICE);
};

export const postService = (post) => {
  const named = Object.values(SERVICES).find((s) => same(post?.category, s.name));
  if (named) return named;

  const guess = serviceFromTitle(post?.title);
  const group = GROUPS.find((g) => same(post?.category, g.name));
  if (group && guess.group !== group) return getService(group.services[0]);
  return guess;
};

export const postGroup = (post) => postService(post).group;
