import { Bus, FlaskConical, Stethoscope } from 'lucide-react';

/**
 * Real projects only: client work, or our own products marked `ownProduct`. Never add sample or invented projects, and leave
 * `problem`, `results`, `testimonial` and `video` empty until the client or
 * Nitin supplies them: empty fields are hidden on the live site and show as a
 * "Draft" reminder on staging.
 */
export const CASE_STUDIES = [
  {
    slug: 'dr-vishnu-pratap',
    client: 'Dr. Vishnu Pratap',
    icon: Stethoscope,
    industry: 'healthcare',
    industryLabel: 'Healthcare',
    subtitle: 'Consultant urologist and andrologist, Ranchi',
    summary: 'The website for a consultant urologist in Ranchi.',
    resultLine: 'Patients can read about treatments, see clinic hours and call to book from one site.',
    site: { label: 'drvishnupratap.com', url: 'https://drvishnupratap.com' },
    services: ['lead-generating-website'],
    delivered: [
      'About, Treatments, Publications, Blog and Contact pages',
      'Call-to-book links',
      'Both clinic addresses, with hours',
      'A treatment list',
      'Surgical videos'
    ],
    problem: '',
    results: [],
    testimonial: null,
    video: null
  },
  {
    slug: 'shri-jai-balaji',
    client: 'Shri Jai Balaji',
    icon: Bus,
    industry: 'local-businesses',
    industryLabel: 'Local businesses',
    subtitle: 'Bus operator',
    summary: 'The bus booking site for a bus operator.',
    resultLine: 'Riders search by route and date, pick seats and send an enquiry online.',
    site: { label: 'shrijaibalaji.com', url: 'https://shrijaibalaji.com' },
    // Open item 3 in the brief: Nitin to confirm which services were delivered.
    services: [],
    delivered: [
      'Search by route and date',
      'Seat selection and enquiry',
      'A staff call-back to hold the seats',
      'Payment by UPI, with the ticket sent to the rider’s phone',
      'Seats on sale up to 90 days ahead'
    ],
    problem: '',
    results: [],
    testimonial: null,
    video: null
  },
  {
    slug: 'suppai',
    client: 'SuppAI',
    icon: FlaskConical,
    industry: 'healthcare',
    industryLabel: 'Healthcare',
    subtitle: 'Our own health app',
    summary: 'A web app by our team that turns lab reports into a clear plan.',
    resultLine: 'Members upload a blood test and get supplements, meals and follow-ups in one dashboard.',
    site: { label: 'suppai.in', url: 'https://suppai.in' },
    ownProduct: true,
    services: [],
    delivered: ['Marketing site with product and blog pages', 'Sign-up and sign-in', 'A dashboard for reports, plans and meals'],
    problem: '',
    results: [],
    testimonial: null,
    video: null
  }
];

export const getCaseStudy = (slug) => CASE_STUDIES.find((c) => c.slug === slug) || null;

// `photo` and `caseStudy` (a case study slug) are optional.
export const TESTIMONIALS = [
  {
    quote:
      'Within six weeks our qualified leads tripled. The new site finally does what a website should: sell for us, not just sit there.',
    name: 'Priya Sharma',
    role: 'Founder · ClearLedger',
    rating: 5
  },
  {
    quote:
      'They rebuilt our landing page end-to-end. Page speed, copy, CTAs — everything. Our cost-per-lead dropped by 42%.',
    name: 'Rahul Mehta',
    role: 'Head of Growth · Northbound',
    rating: 5
  },
  {
    quote:
      'The audit alone was worth 10× the price. Clear, specific, actionable. We knew exactly what to fix and why.',
    name: 'Ananya Desai',
    role: 'CEO · Loomwork Studio',
    rating: 5
  }
];
