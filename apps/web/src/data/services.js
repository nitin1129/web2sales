import {
  Bot,
  Clapperboard,
  ClipboardCheck,
  Mail,
  MapPin,
  Megaphone,
  MessageCircle,
  MonitorSmartphone,
  Palette,
  PenLine,
  RefreshCw,
  Search,
  ShoppingCart,
  Sparkles,
  Star,
  Target,
  TrendingUp,
  Wrench
} from 'lucide-react';

/**
 * The 4 outcome groups and 14 services. One entry = one page at
 * /services/<slug>. Prices live in data/offers.js.
 *
 * `problems` is copy marked [Nitin] in the change brief. It shows on staging
 * with a "Draft" label and stays off the live site until the service slug is
 * added to APPROVED_PROBLEMS in lib/drafts.js.
 */
export const GROUPS = [
  {
    slug: 'get-found',
    name: 'Get found',
    icon: Search,
    promise: 'Show up when people near you search for what you do.',
    bundles: ['clinic-growth-package', 'growth-retainer'],
    services: ['google-business-profile', 'seo-blog-writing', 'google-meta-ads']
  },
  {
    slug: 'get-leads',
    name: 'Get leads',
    icon: Target,
    promise: 'Turn visitors into calls, forms and WhatsApp enquiries.',
    bundles: ['local-business-starter'],
    services: [
      'lead-generating-website',
      'website-audit',
      'conversion-optimisation',
      'shopify-store',
      'ai-chatbot'
    ]
  },
  {
    slug: 'convert-and-retain',
    name: 'Convert and retain',
    icon: RefreshCw,
    promise: 'Turn enquiries into booked visits and visits into repeat customers.',
    bundles: ['clinic-growth-package'],
    services: ['whatsapp-booking', 'review-management', 'email-newsletters', 'website-maintenance']
  },
  {
    slug: 'brand-and-content',
    name: 'Brand and content',
    icon: Sparkles,
    promise: 'Posts, Reels and visuals that make people trust you before they call.',
    bundles: ['growth-retainer'],
    services: ['social-media-reels', 'branding-graphics']
  }
];

export const SERVICES = {
  'google-business-profile': {
    name: 'Google Business Profile and local SEO',
    icon: MapPin,
    promise: 'Show up on Google Maps when people nearby search for you.',
    whoFor: 'Clinics, shops and local services that want calls and visits from nearby customers.',
    offers: ['google-business-profile'],
    included: [
      'Profile claimed or cleaned up',
      'Categories, services, hours and booking link set',
      '10 to 15 new photos',
      '4 posts a month',
      'Replies to every review and question',
      '10 local citations in the first month (Justdial, Practo or your industry’s own directories)',
      'Monthly report of calls, direction requests and searches'
    ],
    steps: [
      { when: 'Days 1 to 5', title: 'Setup', text: 'We claim or clean up your profile and fill in every detail.' },
      { when: 'Month 1', title: 'Posts and citations', text: 'Photos, weekly posts and 10 local citations go live.' },
      { when: 'Day 30', title: 'First report', text: 'You see calls, direction requests and searches.' },
      { when: 'Days 60 to 90', title: 'Rankings move', text: 'Ranking changes usually show in this window.' }
    ],
    worksWith: ['review-management', 'lead-generating-website'],
    industries: ['healthcare', 'local-businesses', 'education', 'real-estate', 'consultants'],
    problems: [
      'People nearby search for what you do, and Google shows them someone else.',
      'Your hours, phone number or photos on Google are missing or out of date.',
      'Reviews and questions sit there without a reply.'
    ]
  },
  'seo-blog-writing': {
    name: 'Monthly SEO blog writing',
    icon: PenLine,
    promise: 'Four Google-ready blog posts a month that bring free visitors.',
    whoFor: 'Businesses with a website that want steady visitors from Google without paying for ads.',
    offers: ['seo', 'seo-growth'],
    included: [
      '4 posts a month of about 1,000 words (8 on Growth)',
      'Keyword research for every post',
      'Meta titles and internal links',
      'A cover image for every post',
      'Growth: on-page fixes to 5 existing pages',
      'Growth: a monthly keyword ranking report'
    ],
    steps: [
      { when: 'Day 3', title: 'Topic plan', text: 'We research keywords and share the list of topics.' },
      { when: 'Day 7', title: 'First posts', text: 'The first posts are written, checked and published.' },
      { when: 'Every week', title: 'Steady publishing', text: 'New posts go out weekly after that.' }
    ],
    approach: [
      {
        title: 'SEO that lasts',
        text: 'Technical SEO baked into every build, plus on-page content work to climb Google’s first page — and stay there.'
      }
    ],
    worksWith: ['google-business-profile', 'website-maintenance'],
    industries: ['healthcare', 'd2c', 'real-estate', 'education', 'startups', 'consultants'],
    problems: [
      'Your website never shows up when people search for what you sell.',
      'You mean to write posts, but there is never time.',
      'Visitors stop the day you stop paying for ads.'
    ]
  },
  'google-meta-ads': {
    name: 'Google and Meta ads',
    icon: Megaphone,
    promise: 'Ads on Google and Instagram that bring enquiries, with a flat monthly fee.',
    whoFor: 'Businesses that want enquiries now and have a monthly budget for ads.',
    offers: ['google-meta-ads'],
    included: [
      'Account and pixel or conversion tracking setup',
      '1 Google search campaign and 1 Meta lead campaign',
      '4 ad creatives a month',
      'Ad copy',
      'Weekly bid and budget checks',
      'Monthly report of leads and cost per lead',
      'Health ads that follow Google’s and Meta’s healthcare ad rules'
    ],
    steps: [
      { when: 'Week 1', title: 'Accounts and tracking', text: 'We set up accounts, tracking, creatives and copy.' },
      { when: 'Day 7', title: 'Campaigns live', text: 'Your Google and Meta campaigns start running.' },
      { when: 'Day 14', title: 'First optimisation', text: 'We move budget to what is bringing enquiries.' },
      { when: 'Every month', title: 'Report', text: 'You see leads and what each one cost.' }
    ],
    worksWith: ['lead-generating-website', 'ai-chatbot'],
    industries: ['d2c', 'real-estate', 'education', 'healthcare', 'startups'],
    problems: [
      'You boost posts, but you can’t tell which ones bring enquiries.',
      'Ad money goes to clicks from people who will never buy.',
      'Agencies quote a percentage of spend that makes no sense at your size.'
    ]
  },
  'lead-generating-website': {
    name: 'Lead-generating website',
    icon: MonitorSmartphone,
    promise: 'A fast website that turns visitors into calls and WhatsApp enquiries.',
    whoFor: 'Businesses that need their first website, or one that finally brings enquiries.',
    offers: ['website', 'website-pro'],
    included: [
      'Mobile-first design, up to 6 pages (12 on Pro)',
      'Enquiry form, WhatsApp and call buttons',
      'Google Maps',
      'Basic on-page SEO and speed setup',
      'Google Analytics and Search Console',
      '2 revision rounds (3 on Pro)',
      '1 month of free care',
      'Pro: a blog, doctor or team profiles and an online booking widget',
      'Pro: copywriting for every page'
    ],
    steps: [
      { when: 'Start', title: 'Content and access', text: 'You send your logo, photos, services and timings.' },
      { when: 'Build', title: 'Design and build', text: 'We design mobile-first and share previews as we go.' },
      { when: 'Review', title: 'Your changes', text: '2 revision rounds on Standard, 3 on Pro.' },
      { when: 'Day 10, or day 21 on Pro', title: 'Go live', text: 'Your site launches with analytics in place.' }
    ],
    approach: [
      {
        title: 'Website design',
        text: 'Brand-aligned, conversion-focused UI/UX. Wireframes through to high-fidelity comps that feel premium without sacrificing clarity.',
        points: [
          'Wireframes + design system',
          'Mobile-first responsive layouts',
          'Brand-consistent UI components',
          'Information architecture built to convert'
        ]
      },
      {
        title: 'Website development',
        text: 'Hand-coded, performant, owned by you. No template bloat, no platform lock-in, sub-second load times on real devices.',
        points: [
          'Custom React / static-site builds',
          'Sub-second Core Web Vitals',
          'Source code you own outright',
          'Deploy + DNS configuration done'
        ]
      }
    ],
    worksWith: ['google-business-profile', 'website-maintenance'],
    industries: ['healthcare', 'local-businesses', 'real-estate', 'education', 'startups', 'consultants'],
    caseStudy: 'dr-vishnu-pratap',
    problems: [
      'People find your business but have no quick way to call, message or enquire.',
      'Your site is slow or hard to use on a phone.',
      'You paid for a website and it has not brought a single enquiry.'
    ]
  },
  'website-audit': {
    name: 'Website audit',
    icon: ClipboardCheck,
    promise:
      'Find out in 5 days why your website isn’t bringing enquiries. Fee credited if you buy a website within 30 days.',
    whoFor: 'Businesses that already have a website and want to know what to fix first.',
    offers: ['audit'],
    included: [
      'Speed, mobile, SEO and lead-capture check',
      'Recorded video walkthrough',
      'Prioritised fix list',
      '30-minute call',
      'Full fee credited if you buy a website or conversion rate optimisation within 30 days'
    ],
    steps: [
      { when: 'Day 1', title: 'You share your link', text: 'Tell us what the site should be doing for you.' },
      { when: 'Days 2 to 4', title: 'We check everything', text: 'Speed, mobile, SEO and how enquiries are captured.' },
      { when: 'Day 5', title: 'Your report', text: 'A video walkthrough, a fix list in order, and a 30-minute call.' }
    ],
    worksWith: ['lead-generating-website', 'conversion-optimisation'],
    industries: ['healthcare', 'd2c', 'real-estate', 'education', 'local-businesses', 'startups', 'consultants'],
    problems: [
      'People visit your website, but almost nobody enquires.',
      'Everyone has an opinion on what to change, and nobody has evidence.',
      'You don’t want to pay for a new site if a few fixes would do.'
    ]
  },
  'conversion-optimisation': {
    name: 'Conversion rate optimisation',
    icon: TrendingUp,
    promise: 'More enquiries from the visitors you already have.',
    whoFor: 'Businesses whose website already gets visitors but too few enquiries or orders.',
    offers: ['conversion-optimisation'],
    included: [
      'Heatmap and analytics setup',
      '2 page or form changes tested each month',
      'Monthly report showing enquiry rate before and after',
      'Suggestions drafted with AI help, then checked and built by our team'
    ],
    steps: [
      { when: 'Week 1', title: 'Measure', text: 'We set up heatmaps and analytics to see where people drop off.' },
      { when: 'Day 14', title: 'First changes live', text: 'The first page or form changes go live.' },
      { when: 'Every 30 days', title: 'Read the result', text: 'We compare enquiry rates and plan the next test.' }
    ],
    approach: [
      {
        title: 'Same traffic, more customers',
        text: 'We strip funnel friction, sharpen messaging, and re-test until the numbers move.'
      }
    ],
    worksWith: ['website-audit', 'google-meta-ads'],
    industries: ['d2c', 'education', 'real-estate', 'startups'],
    problems: [
      'You pay for visitors, and most leave without doing anything.',
      'People start your form and don’t finish it.',
      'You change the site often but never know what helped.'
    ]
  },
  'shopify-store': {
    name: 'Shopify store build',
    icon: ShoppingCart,
    promise: 'A Shopify store with payments, shipping and GST set up, ready to sell.',
    whoFor: 'Brands ready to sell from their own store, with up to 50 products.',
    offers: ['shopify-store'],
    included: [
      'Theme setup and branding',
      'Up to 50 products loaded',
      'Payment gateway',
      'Shipping and GST settings',
      'WhatsApp and email order alerts',
      'Basic SEO',
      'A training video'
    ],
    steps: [
      { when: 'Start', title: 'Products and access', text: 'You share product details, photos and your Shopify access.' },
      { when: 'Build', title: 'Store setup', text: 'Theme, products, payments, shipping and GST.' },
      { when: 'Review', title: 'Your changes', text: 'You check the store and place test orders.' },
      { when: 'Days 15 to 21', title: 'Open for orders', text: 'The store goes live with a training video for your team.' }
    ],
    worksWith: ['social-media-reels', 'google-meta-ads'],
    industries: ['d2c', 'local-businesses', 'startups'],
    problems: [
      'Marketplaces take a cut of every order and keep the customer.',
      'Taking orders by message takes hours and mistakes slip in.',
      'Payments, shipping and GST settings are holding up your launch.'
    ]
  },
  'ai-chatbot': {
    name: 'AI chatbot',
    icon: Bot,
    promise: 'A chatbot that answers questions and collects enquiries day and night.',
    whoFor: 'Businesses that get the same questions every day, or enquiries after hours.',
    offers: ['ai-chatbot'],
    included: [
      'A bot trained on your services, prices, timings and FAQs',
      'Lead capture to email or Google Sheets',
      'Handover to WhatsApp or a phone call',
      'Monthly chat log review',
      'Hosting, updates and up to 1,000 chats a month'
    ],
    steps: [
      { when: 'Start', title: 'Your answers', text: 'You share services, prices, timings and common questions.' },
      { when: 'Build', title: 'Training and testing', text: 'We train the bot and test it with real questions.' },
      { when: 'Days 7 to 10', title: 'Live on your site', text: 'The bot starts answering and collecting enquiries.' },
      { when: 'Every month', title: 'Chat review', text: 'We read the chat logs and improve the answers.' }
    ],
    worksWith: ['whatsapp-booking', 'lead-generating-website'],
    industries: ['healthcare', 'education', 'real-estate', 'd2c'],
    problems: [
      'Your team answers the same five questions all day.',
      'Enquiries that arrive at night wait until morning.',
      'Visitors leave when they can’t find a quick answer.'
    ]
  },
  'whatsapp-booking': {
    name: 'WhatsApp booking and reminders',
    icon: MessageCircle,
    promise: 'Patients and customers book on WhatsApp and get reminders automatically.',
    whoFor: 'Clinics and appointment-based businesses that take bookings by phone today.',
    offers: ['whatsapp-booking'],
    included: [
      'WhatsApp Business API number, and green-tick application where eligible',
      'Booking flow with doctor, date and slot',
      'Confirmation, 24-hour and 2-hour reminders',
      'Post-visit follow-up and review request',
      'A Google Sheet or dashboard of bookings',
      '1 template change a month'
    ],
    steps: [
      { when: 'Start', title: 'Your booking rules', text: 'You share doctors or staff, timings and slots.' },
      { when: 'Build', title: 'Booking flow', text: 'We build the flow, reminders and bookings sheet.' },
      { when: 'Approval', title: 'Meta approval', text: 'Meta approves your number and message templates.' },
      { when: 'Days 10 to 14', title: 'Bookings open', text: 'Customers can book and get reminders on WhatsApp.' }
    ],
    worksWith: ['review-management', 'ai-chatbot'],
    industries: ['healthcare', 'local-businesses', 'education', 'consultants'],
    problems: [
      'The phone rings while your front desk is busy, and the caller tries someone else.',
      'People forget appointments and slots go empty.',
      'Bookings live in a register, so nobody follows up after the visit.'
    ]
  },
  'review-management': {
    name: 'Review management',
    icon: Star,
    promise: 'More Google reviews after every visit, and a reply to each one.',
    whoFor: 'Clinics, shops and services that customers choose by their Google rating.',
    offers: ['review-management'],
    included: [
      'Review-request link and QR card for the reception desk',
      'Review requests by WhatsApp or SMS after each visit',
      'Replies to every Google review within 48 hours',
      'Monthly count of new reviews and average rating',
      'Replies drafted with AI help and checked before they are posted',
      'No paid or fake reviews'
    ],
    steps: [
      { when: 'Start', title: 'Access', text: 'You add us as a manager on your Google profile.' },
      { when: 'Day 5', title: 'Requests live', text: 'Your QR card and review requests are ready to use.' },
      { when: 'Every month', title: 'Replies and report', text: 'We reply within 48 hours and share the monthly count.' }
    ],
    worksWith: ['google-business-profile', 'whatsapp-booking'],
    industries: ['healthcare', 'local-businesses', 'education'],
    problems: [
      'Happy customers leave without a review because nobody asks.',
      'One old bad review sits at the top without a reply.',
      'Competitors with more reviews get the call.'
    ]
  },
  'email-newsletters': {
    name: 'Email newsletters',
    icon: Mail,
    promise: 'Two newsletters a month that keep customers coming back.',
    whoFor: 'Businesses with past customers they rarely stay in touch with.',
    offers: ['email-newsletters'],
    included: [
      'Brevo account, sign-up form and double opt-in',
      'A branded template',
      '2 newsletters a month, written and designed',
      'Monthly open and click report'
    ],
    steps: [
      { when: 'Start', title: 'Account and list', text: 'We set up Brevo, the sign-up form and your list.' },
      { when: 'Week 1', title: 'Template and topics', text: 'You approve the design and the first topics.' },
      { when: 'Day 10', title: 'First send', text: 'Your first newsletter goes out.' },
      { when: 'Every month', title: 'Two sends and a report', text: 'You see who opened and clicked.' }
    ],
    worksWith: ['social-media-reels', 'seo-blog-writing'],
    industries: ['d2c', 'healthcare', 'education', 'consultants'],
    problems: [
      'Customers buy once and never hear from you again.',
      'You have a list of emails and no plan for it.',
      'Every repeat sale depends on someone remembering you.'
    ]
  },
  'website-maintenance': {
    name: 'Website care and maintenance',
    icon: Wrench,
    promise: 'Backups, updates and small edits, so your site never breaks.',
    whoFor: 'Businesses with a live website and nobody in-house to look after it.',
    offers: ['website-maintenance'],
    included: [
      'Weekly backups',
      'Plugin, theme and security updates',
      'Uptime checks',
      'Up to 1 hour of content changes a month',
      'Renewal reminders for domain and hosting'
    ],
    steps: [
      { when: 'Day 1', title: 'Handover', text: 'You give us access, and care starts the same day.' },
      { when: 'Every week', title: 'Backups and checks', text: 'We back up the site, update it and check it is online.' },
      { when: 'Every month', title: 'Your edits', text: 'Send us up to 1 hour of content changes.' }
    ],
    approach: [
      {
        title: 'Fast, secure and current',
        text: 'Keep your site fast, secure, and current. Monthly retainer covering uptime, updates, performance, and content tweaks.'
      }
    ],
    worksWith: ['lead-generating-website', 'conversion-optimisation'],
    industries: ['local-businesses', 'healthcare', 'education', 'real-estate', 'consultants'],
    problems: [
      'Nobody has updated the site since it launched.',
      'If it broke tonight, you wouldn’t know who to call.',
      'A small text change takes weeks to get done.'
    ]
  },
  'social-media-reels': {
    name: 'Social media and Reels',
    icon: Clapperboard,
    promise: 'Posts and Reels every week, shot, edited and published for you.',
    whoFor: 'Businesses that know they should post regularly but don’t have the time.',
    offers: ['social-media-starter', 'social-media-growth'],
    included: [
      'Starter: 12 posts a month on Instagram and Facebook, 4 of them Reels',
      'Growth: 20 posts a month with 8 Reels',
      'Growth: a third platform, YouTube Shorts or LinkedIn',
      'Captions and hashtags',
      'Monthly content calendar for your approval',
      'One 2-hour shoot at your place each month',
      'Growth: replies to comments and messages on working days',
      'Growth: a monthly performance report'
    ],
    steps: [
      { when: 'Day 5', title: 'Content calendar', text: 'You approve the month’s plan before anything goes out.' },
      { when: 'Week 1', title: 'Shoot and edit', text: 'We film at your place and edit the posts and Reels.' },
      { when: 'Day 7', title: 'First posts', text: 'Publishing starts, then repeats every month.' }
    ],
    worksWith: ['branding-graphics', 'google-meta-ads'],
    industries: ['d2c', 'healthcare', 'local-businesses', 'education', 'real-estate'],
    problems: [
      'Your last post was months ago, and new customers notice.',
      'Reels take a whole day to shoot and edit.',
      'You post, but there is no plan behind it.'
    ]
  },
  'branding-graphics': {
    name: 'Branding and graphics',
    icon: Palette,
    promise: 'A logo and brand kit that make you look as good as you are.',
    whoFor: 'New businesses, and older ones whose logo and materials no longer match.',
    offers: ['logo', 'brand-kit'],
    included: [
      'Logo: 3 concepts and 2 revision rounds',
      'Logo: final files in PNG, SVG and PDF',
      'Brand kit: colour palette, fonts and a 1-page brand guide',
      'Brand kit: business card and letterhead',
      'Brand kit: WhatsApp and Google profile images',
      'Brand kit: 10 editable social post templates',
      'Extra graphics at ₹590 each, incl. GST'
    ],
    steps: [
      { when: 'Start', title: 'Brief', text: 'You tell us what you do and which styles you like.' },
      { when: 'Concepts', title: '3 logo concepts', text: 'You pick one and we refine it over 2 rounds.' },
      { when: 'Day 7, or day 14 for the kit', title: 'Final files', text: 'You get every file, ready to use.' }
    ],
    worksWith: ['social-media-reels', 'lead-generating-website'],
    industries: ['startups', 'd2c', 'local-businesses', 'consultants'],
    problems: [
      'Your logo looks different on your board, your card and your WhatsApp.',
      'Everything you post looks like it came from a different business.',
      'You only have a blurry logo file, and printers keep asking for a better one.'
    ]
  }
};

Object.entries(SERVICES).forEach(([slug, service]) => {
  service.slug = slug;
  service.href = `/services/${slug}`;
  service.group = GROUPS.find((g) => g.services.includes(slug));
});

export const getService = (slug) => (Object.hasOwn(SERVICES, slug) ? SERVICES[slug] : null);
export const getGroup = (slug) => GROUPS.find((g) => g.slug === slug) || null;
export const groupHref = (slug) => `/services/${slug}`;
