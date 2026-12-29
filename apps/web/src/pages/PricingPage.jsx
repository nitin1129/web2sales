import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Tag } from 'lucide-react';
import SEO from '@/components/SEO.jsx';
import PlanBuilder from '@/components/PlanBuilder.jsx';
import PricingCard from '@/components/PricingCard.jsx';
import { BookCallButton, FinalCta } from '@/components/Cta.jsx';
import { Banner, FaqList, PageHero, Section } from '@/components/PageSections.jsx';
import { ServiceTiles } from '@/components/ServiceVisual.jsx';
import { PRICING_FAQS } from '@/data/faqs.js';
import { BUNDLE_IDS, OFFERS, checkoutPath, getOffer, priceText, rupees, separatePriceText } from '@/data/offers.js';
import { getService } from '@/data/services.js';

const MONTHLY = [
  'seo',
  'seo-growth',
  'google-business-profile',
  'social-media-starter',
  'social-media-growth',
  'google-meta-ads',
  'review-management',
  'email-newsletters',
  'website-maintenance',
  'conversion-optimisation'
];
const ONE_TIME = ['ai-chatbot', 'whatsapp-booking', 'logo', 'brand-kit', 'shopify-store'];

const HelpTile = ({ className = '' }) => (
  <div
    className={`flex h-full flex-col items-start justify-center rounded-[1.75rem] border-2 border-dashed border-primary/30 bg-primary/5 p-8 ${className}`}
  >
    <h3 className="text-2xl font-bold text-slate-900">Not sure which one you need?</h3>
    <p className="mt-2 max-w-md text-slate-600">
      Tell us what you want more of. We’ll suggest the smallest plan that gets you there.
    </p>
    <BookCallButton className="btn-primary mt-6" />
  </div>
);

const CardGrid = ({ ids, badges = {}, children }) => (
  <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
    {ids.map((id) => (
      <PricingCard key={id} offerId={id} badge={badges[id]} highlight={Boolean(badges[id])} />
    ))}
    {children}
  </div>
);

const Table = ({ head, children }) => (
  <div className="overflow-x-auto rounded-3xl border border-slate-200/70 bg-white shadow-[0_24px_60px_-40px_rgba(15,23,42,0.25)]">
    <table className="w-full min-w-[44rem] text-left text-sm">
      <thead>
        <tr className="bg-slate-900 text-white">
          {head.map((h) => (
            <th key={h} scope="col" className="p-4 font-semibold">
              {h}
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

const PricingPage = () => (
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

    <nav aria-label="Price sections" className="sticky top-20 z-30 border-b border-slate-200/80 bg-white/95 backdrop-blur">
      <ul className="mx-auto flex max-w-7xl gap-2 overflow-x-auto px-4 py-3 sm:px-6 lg:px-8">
        {[
          ['build', 'Build your plan'],
          ['start', 'Start here'],
          ['bundles', 'Bundles'],
          ['monthly', 'Monthly plans'],
          ['one-time', 'One-time setups'],
          ['all', 'Full price list'],
          ['questions', 'Questions']
        ].map(([id, label]) => (
          <li key={id}>
            <a
              href={`#${id}`}
              className="block whitespace-nowrap rounded-full px-4 py-2 text-sm font-semibold text-slate-700 transition-colors hover:bg-primary/10 hover:text-primary"
            >
              {label}
            </a>
          </li>
        ))}
      </ul>
    </nav>

    <Section
      id="build"
      tone="tint"
      eyebrow="Build your plan"
      title="Tap what you need. See the price."
      copy="Mix any services and watch the total change. If a bundle is cheaper, we’ll tell you."
    >
      <PlanBuilder />
    </Section>

    <Section id="start" eyebrow="Start here" title="A small first step">
      <CardGrid ids={['audit', 'website', 'website-pro']} />
    </Section>

    <Section
      id="bundles"
      tone="tint"
      eyebrow="Bundles"
      title="Everything working together, for less"
      copy="Each bundle costs less than buying the same services one by one."
    >
      <CardGrid ids={BUNDLE_IDS} badges={{ 'clinic-growth-package': 'Most popular for clinics' }} />
      <h3 className="mt-14 mb-5 text-2xl font-bold text-slate-900">Compare the bundles</h3>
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
    </Section>

    <Section id="monthly" eyebrow="Monthly plans" title="Growth that runs every month">
      <CardGrid ids={MONTHLY}>
        <HelpTile className="lg:col-span-2" />
      </CardGrid>
    </Section>

    <Section id="one-time" tone="tint" eyebrow="One-time setups" title="Set up once, use every day">
      <CardGrid ids={ONE_TIME}>
        <HelpTile />
      </CardGrid>
    </Section>

    <Section id="all" eyebrow="Full price list" title="Every service on one table">
      <Table head={['Service', 'Price, incl. GST', 'Delivery', '']}>
        {Object.values(OFFERS)
          .filter((o) => !o.bundle)
          .map((o) => (
            <tr key={o.id} className="align-top">
              <th scope="row" className="p-4 font-semibold text-slate-900">
                <Link to={getService(o.service).href} className="hover:text-primary">{o.name}</Link>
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

      <div className="mt-12">
        <Banner
          eyebrow="Custom quote"
          title="Need something bigger than these cards?"
          copy="Larger stores, multi-site or multi-language projects and full redesigns get a written scope and a fixed quote within 24 hours of a 20-minute call."
        >
          <BookCallButton className="inline-flex items-center justify-center rounded-full bg-white px-6 py-3 font-semibold text-primary transition hover:-translate-y-0.5" />
        </Banner>
      </div>
    </Section>

    <Section id="questions" white eyebrow="Questions" title="Before you buy">
      <FaqList items={PRICING_FAQS} />
      <p className="mt-10 text-center">
        <Link
          to="/referral-program"
          className="inline-flex items-center gap-2 font-semibold text-primary hover:underline"
        >
          Earn ₹2,000 for every website project you refer
          <ArrowRight className="h-4 w-4" />
        </Link>
      </p>
    </Section>

    <div className="pt-16 lg:pt-20">
      <FinalCta title="Not sure where to start?" copy="Tell us what you need on a free call and we’ll point you to the smallest thing that helps." />
    </div>
  </>
);

export default PricingPage;
