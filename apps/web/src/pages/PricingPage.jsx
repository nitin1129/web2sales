import React, { useEffect } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowRight, ChevronDown, Layers, ListPlus, Repeat, Rocket, Tag, Wrench } from 'lucide-react';
import SEO from '@/components/SEO.jsx';
import PlanBuilder from '@/components/PlanBuilder.jsx';
import PriceRows from '@/components/PriceRows.jsx';
import PricingCard from '@/components/PricingCard.jsx';
import { BookCallButton, FinalCta } from '@/components/Cta.jsx';
import { Banner, FaqList, PageHero, Section } from '@/components/PageSections.jsx';
import { ServiceTiles } from '@/components/ServiceVisual.jsx';
import { PRICING_FAQS } from '@/data/faqs.js';
import { BUNDLE_IDS, OFFERS, checkoutPath, getOffer, priceText, rupees, separatePriceText } from '@/data/offers.js';
import { getService } from '@/data/services.js';

const MONTHLY = [
  'google-business-profile',
  'seo-blog-writing',
  'social-media-reels',
  'google-meta-ads',
  'review-management',
  'email-newsletters',
  'website-maintenance',
  'conversion-optimisation'
];
const ONE_TIME = ['ai-chatbot', 'whatsapp-booking', 'branding-graphics', 'shopify-store'];

const TABS = [
  { id: 'start', label: 'Start here', icon: Rocket, title: 'A small first step', copy: 'New to us? Begin with one of these.' },
  {
    id: 'bundles',
    label: 'Bundles',
    icon: Layers,
    title: 'Everything working together, for less',
    copy: 'Each bundle costs less than buying the same services one by one.'
  },
  {
    id: 'monthly',
    label: 'Monthly plans',
    icon: Repeat,
    title: 'Growth that runs every month',
    copy: 'Tap a service to see what you get.'
  },
  {
    id: 'one-time',
    label: 'One-time setups',
    icon: Wrench,
    title: 'Set up once, use every day',
    copy: 'Tap a service to see what you get.'
  },
  {
    id: 'builder',
    label: 'Build your own',
    icon: ListPlus,
    title: 'Tap what you need. See the price.',
    copy: 'Mix any services and watch the total change. If a bundle is cheaper, we’ll tell you.'
  }
];

const CardGrid = ({ ids, badges = {} }) => (
  <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
    {ids.map((id) => (
      <PricingCard key={id} offerId={id} badge={badges[id]} highlight={Boolean(badges[id])} learnMore />
    ))}
  </div>
);

/** Extra detail that stays folded until someone wants it. */
const Fold = ({ title, children }) => (
  <details className="group mt-8 rounded-3xl border border-slate-200/80 bg-white p-5 sm:p-6">
    <summary className="flex cursor-pointer list-none items-center justify-between gap-4 text-lg font-bold text-slate-900">
      {title}
      <ChevronDown className="h-5 w-5 flex-shrink-0 text-primary transition-transform group-open:rotate-180" />
    </summary>
    <div className="pt-5">{children}</div>
  </details>
);

const Table = ({ head, children }) => (
  <div className="overflow-x-auto rounded-3xl border border-slate-200/70 bg-white shadow-[0_24px_60px_-40px_rgba(15,23,42,0.25)]">
    <table className="w-full min-w-[44rem] text-left text-sm">
      <thead>
        <tr className="bg-violet-50 text-slate-900">
          {head.map((h) => (
            <th key={h} scope="col" className="p-4 font-semibold">
              {h || <span className="sr-only">Buy</span>}
            </th>
          ))}
        </tr>
      </thead>
      <tbody className="divide-y divide-slate-100 text-slate-700">{children}</tbody>
    </table>
  </div>
);

const BuyLink = ({ offer }) => (
  <Link
    to={checkoutPath(offer.id)}
    aria-label={`Buy now: ${offer.name}`}
    className="font-semibold text-primary hover:underline whitespace-nowrap"
  >
    Buy now
  </Link>
);

const PricingPage = () => {
  const { hash } = useLocation();
  const navigate = useNavigate();
  const tab = TABS.find((t) => `#${t.id}` === hash) || TABS[0];
  const choose = (id) => navigate(`#${id}`, { replace: true });

  // A link such as /pricing#bundles opens that tab and brings it into view.
  // Only on arrival: switching tabs must not move the page.
  useEffect(() => {
    if (window.location.hash) document.getElementById('prices')?.scrollIntoView();
  }, []);

  const onKeyDown = (e) => {
    const step = { ArrowRight: 1, ArrowLeft: -1 }[e.key];
    if (!step) return;
    const next = TABS[(TABS.indexOf(tab) + step + TABS.length) % TABS.length];
    choose(next.id);
    document.getElementById(`tab-${next.id}`)?.focus();
  };

  return (
    <>
      <SEO
        title="Pricing: Websites, SEO, Ads, WhatsApp Booking and More | Web2Sales"
        description="Clear prices for every Web2Sales service, including GST. Website audit ₹2,360, websites from ₹14,160, monthly plans from ₹1,770, and bundles for clinics and local businesses."
        keywords="website price india, seo package price, google business profile service price, whatsapp booking price, clinic marketing package"
        path="/pricing"
      />

      <PageHero
        eyebrow="Pricing"
        icon={Tag}
        title="Clear prices. Start small, add more when it works."
        copy="All prices include GST. Ad spend, WhatsApp message fees and software plans are paid by you at cost."
        visual={<ServiceTiles />}
      />

      <section id="prices" className="scroll-mt-20 bg-gradient-to-b from-[#f3effa] to-white py-12 lg:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div
            role="tablist"
            aria-label="Prices"
            onKeyDown={onKeyDown}
            className="mx-auto flex max-w-5xl gap-1 overflow-x-auto rounded-3xl border border-violet-100 bg-white p-1.5 shadow-[0_20px_50px_-35px_rgba(76,61,143,0.6)]"
          >
            {TABS.map(({ id, label, icon: Icon }) => {
              const active = tab.id === id;
              return (
                <button
                  key={id}
                  id={`tab-${id}`}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  aria-controls="price-panel"
                  tabIndex={active ? 0 : -1}
                  onClick={() => choose(id)}
                  className={`relative flex min-w-[9.5rem] flex-1 items-center justify-center gap-2 whitespace-nowrap rounded-2xl px-3 py-3.5 text-sm font-semibold transition-colors ${
                    active ? 'text-white' : 'text-slate-600 hover:text-primary'
                  }`}
                >
                  {active && (
                    <motion.span
                      layoutId="price-tab"
                      transition={{ type: 'spring', stiffness: 380, damping: 34 }}
                      className="absolute inset-0 rounded-2xl bg-primary"
                    />
                  )}
                  <Icon className="relative h-4 w-4" />
                  <span className="relative">{label}</span>
                </button>
              );
            })}
          </div>

          <motion.div
            key={tab.id}
            id="price-panel"
            role="tabpanel"
            aria-labelledby={`tab-${tab.id}`}
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3 }}
            className="mt-12"
          >
            <div className="mx-auto mb-10 max-w-2xl text-center">
              <h2 className="text-balance text-3xl font-bold tracking-tight text-slate-900 md:text-4xl">{tab.title}</h2>
              <p className="mt-3 text-lg text-slate-600">{tab.copy}</p>
            </div>
            {tab.id === 'start' && <CardGrid ids={['audit', 'website', 'website-pro']} />}
            {tab.id === 'bundles' && (
              <>
                <CardGrid ids={BUNDLE_IDS} badges={{ 'clinic-growth-package': 'Most popular for clinics' }} />
                <Fold title="Compare the bundles">
                  <Table head={['Bundle', 'Includes', 'Setup', 'Monthly', 'Bought separately', 'Minimum term']}>
                    {BUNDLE_IDS.map((id) => {
                      const o = getOffer(id);
                      return (
                        <tr key={id} className="align-top">
                          <th scope="row" className="p-4 font-semibold text-slate-900">{o.name}</th>
                          <td className="p-4">{o.includes.join(', ')}</td>
                          <td className="p-4 whitespace-nowrap">{o.setup ? rupees(o.setup) : 'None'}</td>
                          <td className="p-4 whitespace-nowrap">{rupees(o.monthly)}</td>
                          <td className="p-4">{separatePriceText(o)}</td>
                          <td className="p-4 whitespace-nowrap">{o.minTerm} months</td>
                        </tr>
                      );
                    })}
                  </Table>
                </Fold>
              </>
            )}
            {tab.id === 'monthly' && <PriceRows key="monthly" slugs={MONTHLY} />}
            {tab.id === 'one-time' && <PriceRows key="one-time" slugs={ONE_TIME} />}
            {tab.id === 'builder' && <PlanBuilder />}
          </motion.div>
        </div>
      </section>

      <Section white>
        <Banner
          eyebrow="Custom quote"
          title="Need something bigger, or not sure which one?"
          copy="Larger stores, multi-site projects and full redesigns get a written scope and a fixed quote within 24 hours of a 20-minute call."
        >
          <BookCallButton className="inline-flex items-center justify-center rounded-full bg-white px-6 py-3 font-semibold text-primary transition hover:-translate-y-0.5" />
        </Banner>
        <Fold title="See every price in one list">
          <Table head={['Service', 'Price, incl. GST', 'Delivery', '']}>
            {Object.values(OFFERS)
              .map((o) => (
                <tr key={o.id} className="align-top">
                  <th scope="row" className="p-4 font-semibold text-slate-900">
                    <Link to={o.href || getService(o.service).href} className="hover:text-primary">{o.name}</Link>
                  </th>
                  <td className="p-4">
                    {priceText(o)}
                    {o.minTerm && `, ${o.minTerm}-month minimum`}
                    {o.priceNote && <span className="block text-xs text-slate-500">{o.priceNote}</span>}
                  </td>
                  <td className="p-4">{o.delivery}</td>
                  <td className="p-4"><BuyLink offer={o} /></td>
                </tr>
              ))}
          </Table>
        </Fold>
      </Section>

      <Section id="questions" eyebrow="Questions" title="Before you buy">
        <FaqList items={PRICING_FAQS} />
        <p className="mt-10 text-center">
          <Link to="/referral-program" className="inline-flex items-center gap-2 font-semibold text-primary hover:underline">
            Earn ₹2,000 for every website project you refer
            <ArrowRight className="h-4 w-4" />
          </Link>
        </p>
      </Section>

      <FinalCta title="Not sure where to start?" copy="Tell us what you need on a free call and we’ll point you to the smallest thing that helps." />
    </>
  );
};

export default PricingPage;
