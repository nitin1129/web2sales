/**
 * Sales content for the industry pages. Labels, icons and article tracks stay
 * in lib/tracks.js. `headline` and `problems` are drafts for Nitin to approve
 * (see lib/drafts.js); until then the live site shows the approved general copy.
 */
export const GENERAL_HEADLINE = 'You’re new online and want enquiries, not just a website.';
export const GENERAL_PROBLEMS = [
  { title: 'Not found on Google', text: 'People search for what you do and see someone else first.' },
  { title: 'No easy way to enquire or book', text: 'Visitors can’t call, message or book in one tap.' },
  { title: 'No time to post or follow up', text: 'Running the business comes first, so marketing waits.' }
];

export const INDUSTRY_CONTENT = {
  'local-businesses': {
    whatsapp: 'I run a local business and want more customers.',
    services: ['google-business-profile', 'lead-generating-website', 'review-management', 'whatsapp-booking', 'social-media-reels'],
    bundle: 'local-business-starter',
    caseStudy: 'shri-jai-balaji',
    headline: 'People nearby are searching, but they’re not finding you.',
    problems: [
      { title: 'Missing from Google Maps', text: 'Nearby customers search and call the shop that shows up.' },
      { title: 'No quick way to enquire', text: 'There’s no button to call, message or book.' },
      { title: 'Too few reviews', text: 'New customers pick the place with more stars.' },
      { title: 'No time to post', text: 'Your pages go quiet whenever business gets busy.' }
    ]
  },
  d2c: {
    whatsapp: 'I run a D2C business and want more customers.',
    services: ['shopify-store', 'google-meta-ads', 'social-media-reels', 'email-newsletters', 'conversion-optimisation'],
    headline: 'You have a product people like, but no store of your own that sells it.',
    problems: [
      { title: 'Marketplaces own your customer', text: 'You pay a cut on every order and never get their details.' },
      { title: 'Nobody finds your store', text: 'Without search or ads, a new store gets no visitors.' },
      { title: 'Visitors don’t check out', text: 'People browse, add to cart and leave.' },
      { title: 'One order, then silence', text: 'There’s no follow-up to bring buyers back.' }
    ]
  },
  'real-estate': {
    whatsapp: 'I run a real estate business and want more customers.',
    services: ['lead-generating-website', 'google-meta-ads', 'ai-chatbot', 'google-business-profile', 'social-media-reels'],
    headline: 'You have good properties, but buyers enquire somewhere else.',
    problems: [
      { title: 'Portals get the lead first', text: 'Your listing sits next to ten competitors.' },
      { title: 'Slow, photo-heavy pages', text: 'Buyers on phones leave before the photos load.' },
      { title: 'Enquiries go cold', text: 'Nobody replies until the next day.' }
    ]
  },
  education: {
    whatsapp: 'I run an education business and want more customers.',
    services: ['lead-generating-website', 'google-business-profile', 'google-meta-ads', 'seo-blog-writing', 'whatsapp-booking'],
    headline: 'Parents and students are looking, but few of them apply.',
    problems: [
      { title: 'Not found in searches', text: 'Parents search for courses nearby and don’t see you.' },
      { title: 'Hard to enquire', text: 'Fees, timings and the enquiry form are difficult to find.' },
      { title: 'No follow-up', text: 'Counsellors can’t chase every enquiry in admission season.' }
    ]
  },
  startups: {
    whatsapp: 'I run a startup and want more customers.',
    services: ['lead-generating-website', 'branding-graphics', 'seo-blog-writing', 'google-meta-ads', 'conversion-optimisation'],
    headline: 'You’re ready to launch, but your website isn’t.',
    problems: [
      { title: 'No credible first impression', text: 'Customers and investors open your site before they reply.' },
      { title: 'Nobody knows you exist', text: 'There’s no search presence and no plan to build one.' },
      { title: 'No way to capture interest', text: 'Early visitors leave without joining a list or booking a call.' }
    ]
  },
  consultants: {
    whatsapp: 'I run a consulting business and want more customers.',
    services: ['lead-generating-website', 'google-business-profile', 'seo-blog-writing', 'whatsapp-booking', 'branding-graphics'],
    bundle: 'local-business-starter',
    headline: 'Your work comes from referrals, and you want it to come from Google too.',
    problems: [
      { title: 'Invisible beyond your network', text: 'People who need your advice can’t find you in a search.' },
      { title: 'No easy way to book time', text: 'Fixing one meeting takes several messages.' },
      { title: 'Nothing shows your expertise', text: 'A visitor can’t tell why they should choose you.' }
    ]
  }
};
