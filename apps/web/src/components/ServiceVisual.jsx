import React from 'react';
import {
  Check,
  Clock,
  Globe,
  Heart,
  MapPin,
  MessageCircle,
  Navigation,
  Phone,
  Play,
  Search,
  ShoppingBag,
  Star,
  TriangleAlert
} from 'lucide-react';
import { Tilt } from '@/components/Motion.jsx';
import { SERVICES } from '@/data/services.js';
import { toneOf } from '@/lib/tones.js';

/**
 * Decorative "what it looks like" pictures for page banners, drawn in code so
 * they stay sharp and light. They show how a service works with a made-up
 * business called "Your business": never real clients, numbers or results.
 */

const Panel = ({ title, children, className = '' }) => (
  <div
    className={`rounded-3xl border border-white/15 bg-slate-950/70 p-5 shadow-[0_40px_100px_-30px_rgba(0,0,0,0.8)] backdrop-blur-xl ${className}`}
  >
    {title && (
      <div className="mb-4 flex items-center gap-2">
        <span className="h-2.5 w-2.5 rounded-full bg-violet-400/80" />
        <span className="h-2.5 w-2.5 rounded-full bg-violet-300/80" />
        <span className="h-2.5 w-2.5 rounded-full bg-violet-400/80" />
        <span className="ml-2 truncate text-xs text-slate-400">{title}</span>
      </div>
    )}
    {children}
  </div>
);

const delay = (n) => ({ animationDelay: `${n}ms` });

const Bubble = ({ me, at = 0, children }) => (
  <div className={`pop flex ${me ? 'justify-end' : ''}`} style={delay(at)}>
    <p
      className={`max-w-[82%] rounded-2xl px-4 py-2.5 text-sm leading-snug ${
        me ? 'rounded-br-md bg-violet-600 text-white' : 'rounded-bl-md bg-white/10 text-slate-100'
      }`}
    >
      {children}
    </p>
  </div>
);

const Chat = ({ name = 'Your business', lines, slots }) => (
  <Panel>
    <div className="mb-4 flex items-center gap-3 border-b border-white/10 pb-4">
      <span className="flex h-10 w-10 items-center justify-center rounded-full bg-violet-600 text-white">
        <MessageCircle className="h-5 w-5" />
      </span>
      <span>
        <span className="block text-sm font-semibold text-white">{name}</span>
        <span className="block text-xs text-violet-300">online</span>
      </span>
    </div>
    <div className="space-y-3">
      <Bubble me at={500}>{lines[0]}</Bubble>
      <Bubble at={1500}>{lines[1]}</Bubble>
      {slots && (
        <div className="pop flex flex-wrap gap-2" style={delay(2100)}>
          {slots.map((s, i) => (
            <span
              key={s}
              className={`rounded-full border px-3 py-1.5 text-xs font-semibold ${
                i === 1 ? 'border-violet-400 bg-violet-400/20 text-violet-200' : 'border-white/20 text-slate-200'
              }`}
            >
              {s}
            </span>
          ))}
        </div>
      )}
      <Bubble me at={3200}>{lines[2]}</Bubble>
      <Bubble at={4300}>{lines[3]}</Bubble>
    </div>
  </Panel>
);

const Stars = () => (
  <span className="flex gap-0.5 text-violet-400">
    {[0, 1, 2, 3, 4].map((i) => (
      <Star key={i} className="h-4 w-4 fill-current" />
    ))}
  </span>
);

const Listing = ({ query = 'near me' }) => (
  <Panel>
    <div className="flex items-center gap-3 rounded-full bg-white px-4 py-3 text-sm text-slate-700">
      <Search className="h-4 w-4 text-slate-500" />
      {query}
    </div>
    <div className="relative mt-4 h-32 overflow-hidden rounded-2xl bg-[#dfe7f2]">
      <span className="absolute -left-4 top-14 h-3 w-[120%] -rotate-6 bg-white" />
      <span className="absolute left-24 -top-4 h-48 w-3 rotate-12 bg-white" />
      <span className="absolute right-20 -top-4 h-48 w-2 -rotate-[20deg] bg-white" />
      <span className="absolute bottom-3 right-6 h-10 w-16 rounded-xl bg-violet-200" />
      <span className="absolute left-1/2 top-1/2 flex h-11 w-11 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-violet-600 text-white shadow-lg">
        <MapPin className="h-5 w-5" />
      </span>
    </div>
    <div style={delay(900)} className="pop mt-4 rounded-2xl bg-white p-4">
      <p className="font-bold text-slate-900">Your business</p>
      <div className="mt-1 flex items-center gap-2 text-xs text-slate-600">
        <Stars />
        <span className="font-semibold text-violet-700">Open now</span>
      </div>
      <div className="mt-3 grid grid-cols-3 gap-2 text-center text-xs font-semibold text-violet-700">
        {[
          [Phone, 'Call'],
          [Navigation, 'Directions'],
          [Globe, 'Website']
        ].map(([Icon, label]) => (
          <span key={label} className="rounded-xl bg-violet-50 py-2">
            <Icon className="mx-auto mb-1 h-4 w-4" />
            {label}
          </span>
        ))}
      </div>
    </div>
  </Panel>
);

const Website = () => (
  <Panel title="yourbusiness.com">
    <div className="overflow-hidden rounded-2xl bg-white">
      <div className="flex items-center justify-between px-4 py-3">
        <span className="h-4 w-20 rounded bg-slate-900" />
        <span className="flex gap-2">
          <span className="h-2 w-8 rounded bg-slate-200" />
          <span className="h-2 w-8 rounded bg-slate-200" />
        </span>
      </div>
      <div className="bg-gradient-to-br from-violet-100 to-violet-50 px-4 py-6">
        <span className="block h-5 w-4/5 rounded bg-slate-800" />
        <span className="mt-2 block h-5 w-3/5 rounded bg-slate-800" />
        <span className="mt-3 block h-2 w-2/3 rounded bg-slate-300" />
        <div className="mt-5 flex flex-wrap gap-2 text-xs font-semibold text-white">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-primary px-3 py-2">
            <Phone className="h-3.5 w-3.5" /> Call now
          </span>
          <span className="inline-flex items-center gap-1.5 rounded-full bg-violet-600 px-3 py-2">
            <MessageCircle className="h-3.5 w-3.5" /> WhatsApp
          </span>
        </div>
      </div>
      <div className="grid grid-cols-3 gap-3 p-4">
        {[0, 1, 2].map((i) => (
          <span key={i} className="space-y-2">
            <span className="block h-12 rounded-lg bg-slate-100" />
            <span className="block h-2 rounded bg-slate-200" />
          </span>
        ))}
      </div>
    </div>
  </Panel>
);

const Checks = ({ title, rows }) => (
  <Panel title={title}>
    <ul className="space-y-3">
      {rows.map(([label, note, good], i) => (
        <li key={label} style={delay(400 + i * 350)} className="pop flex items-center gap-3 rounded-2xl border border-white/10 bg-white/5 p-4">
          <span
            className={`flex h-9 w-9 flex-shrink-0 items-center justify-center rounded-full ${
              good ? 'bg-violet-400/20 text-violet-300' : 'bg-violet-400/20 text-violet-300'
            }`}
          >
            {good ? <Check className="h-4 w-4" /> : <TriangleAlert className="h-4 w-4" />}
          </span>
          <span>
            <span className="block text-sm font-semibold text-white">{label}</span>
            <span className="block text-xs text-slate-400">{note}</span>
          </span>
        </li>
      ))}
    </ul>
  </Panel>
);

const Results = ({ query, items }) => (
  <Panel>
    <div className="flex items-center gap-3 rounded-full bg-white px-4 py-3 text-sm text-slate-700">
      <Search className="h-4 w-4 text-slate-500" />
      {query}
    </div>
    <div className="mt-4 space-y-3">
      {items.map(([tag, title], i) => (
        <div key={title} style={delay(400 + i * 300)} className={`pop rounded-2xl p-4 ${i === 0 ? 'bg-white' : 'bg-white/10'}`}>
          <p className={`text-xs ${i === 0 ? 'font-semibold text-violet-700' : 'text-slate-400'}`}>{tag}</p>
          <p className={`mt-1 text-sm font-semibold ${i === 0 ? 'text-violet-700' : 'text-slate-300'}`}>{title}</p>
          <span className={`mt-2 block h-2 w-5/6 rounded ${i === 0 ? 'bg-slate-200' : 'bg-white/10'}`} />
        </div>
      ))}
    </div>
  </Panel>
);

const Store = () => (
  <Panel title="yourstore.com">
    <div className="grid grid-cols-2 gap-3">
      {['from-violet-200 to-violet-100', 'from-violet-200 to-violet-100', 'from-violet-200 to-violet-100', 'from-violet-200 to-violet-100'].map(
        (c, i) => (
          <div key={c} style={delay(300 + i * 200)} className="pop rounded-2xl bg-white p-2.5">
            <span className={`flex h-20 items-center justify-center rounded-xl bg-gradient-to-br ${c}`}>
              <ShoppingBag className="h-6 w-6 text-slate-700/60" />
            </span>
            <span className="mt-2.5 block h-2 w-3/4 rounded bg-slate-200" />
            <span className="mt-2 block rounded-full bg-slate-900 py-1.5 text-center text-[11px] font-semibold text-white">
              Add to cart
            </span>
          </div>
        )
      )}
    </div>
  </Panel>
);

const Reviews = () => (
  <Panel>
    <div className="rounded-2xl bg-violet-600 p-4 text-sm text-white">
      Thanks for visiting today! Could you take a minute to leave us a Google review?
    </div>
    <div style={delay(1200)} className="pop mt-4 rounded-2xl bg-white p-4">
      <div className="flex items-center gap-3">
        <span className="h-9 w-9 rounded-full bg-gradient-to-br from-violet-300 to-violet-500" />
        <Stars />
      </div>
      <span className="mt-3 block h-2 w-full rounded bg-slate-200" />
      <span className="mt-2 block h-2 w-2/3 rounded bg-slate-200" />
      <div className="mt-4 rounded-xl border-l-4 border-violet-500 bg-slate-50 p-3 text-xs text-slate-700">
        <strong className="block text-slate-900">Reply from the owner</strong>
        Thank you for your kind words. See you next time!
      </div>
    </div>
  </Panel>
);

const Newsletter = () => (
  <Panel title="Inbox">
    <div className="rounded-2xl bg-white p-4">
      <p className="text-xs text-slate-500">From: Your business</p>
      <p className="mt-1 font-bold text-slate-900">5 tips for this month</p>
      <span className="mt-4 block h-24 rounded-xl bg-gradient-to-br from-violet-200 via-violet-100 to-violet-100" />
      <span className="mt-4 block h-2 w-full rounded bg-slate-200" />
      <span className="mt-2 block h-2 w-4/5 rounded bg-slate-200" />
      <span className="mt-4 inline-block rounded-full bg-violet-700 px-4 py-2 text-xs font-semibold text-white">Read more</span>
    </div>
  </Panel>
);

const Social = () => (
  <Panel title="This month’s calendar">
    <div className="grid grid-cols-3 gap-3">
      {[
        'from-violet-500 to-violet-500',
        'from-violet-300 to-violet-500',
        'from-violet-500 to-violet-600',
        'from-violet-400 to-violet-600',
        'from-violet-400 to-violet-600',
        'from-violet-400 to-violet-600'
      ].map((c, i) => (
        <span key={c} style={delay(300 + i * 150)} className={`pop relative flex aspect-[4/5] items-center justify-center rounded-2xl bg-gradient-to-br ${c}`}>
          {i % 2 === 0 ? (
            <span className="flex h-9 w-9 items-center justify-center rounded-full bg-white/90 text-slate-900">
              <Play className="ml-0.5 h-4 w-4 fill-current" />
            </span>
          ) : (
            <Heart className="h-6 w-6 fill-white text-white" />
          )}
          <span className="absolute bottom-2 left-2 text-[10px] font-semibold text-white">{i % 2 === 0 ? 'Reel' : 'Post'}</span>
        </span>
      ))}
    </div>
  </Panel>
);

const Brand = () => (
  <Panel title="Your brand kit">
    <div className="grid grid-cols-2 gap-3">
      <span className="flex h-32 items-center justify-center rounded-2xl bg-white">
        <span className="flex h-16 w-16 rotate-45 items-center justify-center rounded-2xl bg-gradient-to-br from-violet-500 to-violet-600">
          <span className="h-6 w-6 rounded-full bg-white" />
        </span>
      </span>
      <span className="flex h-32 flex-col justify-center rounded-2xl bg-violet-600 px-5 text-white">
        <span className="text-4xl font-bold">Aa</span>
        <span className="text-xs">Headline and body fonts</span>
      </span>
    </div>
    <div className="mt-3 grid grid-cols-5 gap-2">
      {['bg-violet-600', 'bg-violet-500', 'bg-violet-300', 'bg-slate-900', 'bg-violet-100'].map((c) => (
        <span key={c} className={`h-14 rounded-xl ${c}`} />
      ))}
    </div>
  </Panel>
);

const VISUALS = {
  'google-business-profile': <Listing query="your service near me" />,
  'seo-blog-writing': (
    <Results
      query="how to choose a good clinic"
      items={[
        ['yourbusiness.com', 'How to choose a clinic: a simple checklist'],
        ['another-site.com', 'Clinics in your city'],
        ['directory.com', 'List of clinics']
      ]}
    />
  ),
  'google-meta-ads': (
    <Results
      query="book a dentist today"
      items={[
        ['Sponsored · yourbusiness.com', 'Same-day appointments. Call or book now'],
        ['another-site.com', 'Dentists in your city'],
        ['directory.com', 'Compare dentists']
      ]}
    />
  ),
  'lead-generating-website': <Website />,
  'website-audit': (
    <Checks
      title="Your audit"
      rows={[
        ['Speed', 'Fix first: images are too large', false],
        ['Mobile', 'Works well on phones', true],
        ['SEO', 'Fix next: page titles are missing', false],
        ['Lead capture', 'Enquiry form is easy to find', true]
      ]}
    />
  ),
  'conversion-optimisation': (
    <Checks
      title="This month’s tests"
      rows={[
        ['Shorter enquiry form', 'Live now, result after 30 days', true],
        ['Call button on every page', 'Live now, result after 30 days', true],
        ['Checkout page', 'Next: visitors stop here', false]
      ]}
    />
  ),
  'shopify-store': <Store />,
  'ai-chatbot': (
    <Chat
      lines={[
        'Are you open on Sunday?',
        'Yes, 10 am to 2 pm. Would you like me to take your details?',
        'Yes please, it’s about a new booking.',
        'Done. Our team will call you, or you can continue on WhatsApp.'
      ]}
    />
  ),
  'whatsapp-booking': (
    <Chat
      name="Your clinic"
      lines={[
        'Hi, I’d like to see the doctor tomorrow.',
        'Sure. Here are the free slots:',
        '11:00 works for me.',
        'Booked for 11:00. We’ll remind you 24 hours and 2 hours before.'
      ]}
      slots={['10:30', '11:00', '5:15']}
    />
  ),
  'review-management': <Reviews />,
  'email-newsletters': <Newsletter />,
  'website-maintenance': (
    <Checks
      title="Website care"
      rows={[
        ['Weekly backup', 'Saved', true],
        ['Security updates', 'Installed', true],
        ['Uptime check', 'Site is online', true],
        ['Your edits this month', 'Done', true]
      ]}
    />
  ),
  'social-media-reels': <Social />,
  'branding-graphics': <Brand />
};

const Frame = ({ children, glow = 'bg-violet-400/20' }) => (
  <div aria-hidden className="relative mx-auto w-full max-w-md select-none">
    <span className={`absolute -right-10 -top-10 h-56 w-56 rounded-full blur-3xl ${glow}`} />
    <span className="absolute -bottom-12 -left-10 h-56 w-56 rounded-full bg-primary/40 blur-3xl" />
    <Tilt className="relative">
      <div className="relative motion-safe:animate-[w2sfloat_7s_ease-in-out_infinite]">{children}</div>
    </Tilt>
  </div>
);

export const ServiceVisual = ({ slug }) => (
  <Frame glow={toneOf(SERVICES[slug].group.slug).glow}>{VISUALS[slug]}</Frame>
);

/** Clinic page: the booking chat with a reminder peeking out below. */
export const ClinicVisual = () => (
  <Frame glow="bg-violet-400/20">
    {VISUALS['whatsapp-booking']}
    <div style={delay(5400)} className="pop absolute -bottom-16 -left-10 hidden items-center gap-3 rounded-2xl bg-white p-4 shadow-2xl sm:flex">
      <span className="flex h-10 w-10 items-center justify-center rounded-full bg-violet-100 text-violet-700">
        <Clock className="h-5 w-5" />
      </span>
      <span className="text-sm text-slate-600">
        <strong className="block text-slate-900">Reminder sent</strong>
        Your visit is in 2 hours
      </span>
    </div>
  </Frame>
);

/** Tiles of service icons: all 14, or only the ones in `slugs`. */
export const ServiceTiles = ({ slugs = Object.keys(SERVICES) }) => (
  <Frame>
    <div className={`grid gap-3 ${slugs.length > 6 ? 'grid-cols-5' : 'grid-cols-2'}`}>
      {slugs.map((slug, i) => {
        const { icon: Icon, name, group } = SERVICES[slug];
        const wide = slugs.length <= 6;
        return (
          <span
            key={slug}
            style={delay(150 + i * 60)}
            className={`pop flex rounded-2xl border border-white/15 bg-white/[0.07] backdrop-blur-md ${
              wide ? 'flex-col gap-4 p-5' : 'aspect-square items-center justify-center'
            }`}
          >
            <span
              className={`flex items-center justify-center rounded-xl ${wide ? 'h-12 w-12' : 'h-10 w-10'} ${toneOf(group.slug).icon}`}
            >
              <Icon className={wide ? 'h-6 w-6' : 'h-5 w-5'} />
            </span>
            {wide && <span className="text-sm font-semibold leading-snug text-white">{name}</span>}
          </span>
        );
      })}
    </div>
  </Frame>
);
