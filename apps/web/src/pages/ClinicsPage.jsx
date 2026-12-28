import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight, CheckCircle, HeartPulse } from 'lucide-react';
import SEO, { SITE_URL } from '@/components/SEO.jsx';
import { BookCallButton, BuyNowButton, FinalCta, WhatsAppUsButton } from '@/components/Cta.jsx';
import { FaqList, PageHero, Section, StepGrid } from '@/components/PageSections.jsx';
import { CaseStudyCard } from '@/components/Proof.jsx';
import { getOffer, priceText, rupees, separatePriceText } from '@/data/offers.js';

const PACKAGE = getOffer('clinic-growth-package');
const AUDIT_LABEL = 'Book a free clinic audit';

const journey = [
  { title: 'Found on Google', text: 'Patients searching nearby see your clinic on Google and Maps.' },
  { title: 'Visits your website', text: 'They check doctors, timings and location on their phone.' },
  { title: 'Books on WhatsApp', text: 'They pick a slot and get reminders before the visit.' },
  { title: 'Leaves a review', text: 'A request goes out after the visit, and we reply to each review.' }
];

const included = [
  ['Standard website', 'Up to 6 pages, with doctor profiles, timings, a map and an enquiry form.'],
  ['Google Business Profile', 'Setup and monthly care.'],
  ['WhatsApp booking', 'With 24-hour and 2-hour reminders.'],
  ['Reviews', 'Requests after every visit, and replies to reviews.'],
  ['Website care', 'Care and maintenance every month.']
];

const addOns = [
  ['Social media and Reels', '/services/social-media-reels'],
  ['Health tips newsletter', '/services/email-newsletters'],
  ['AI chatbot', '/services/ai-chatbot'],
  ['Google ads', '/services/google-meta-ads']
];

const faqs = [
  { q: 'How long does setup take?', a: '10 to 14 working days. Most of that is waiting for Meta to approve WhatsApp.' },
  { q: 'Who owns the website?', a: 'You do. The website belongs to the clinic.' },
  { q: 'Do you follow health ad rules?', a: 'Yes. We follow Google’s and Meta’s healthcare policies.' },
  { q: 'What happens after 6 months?', a: 'The package continues month to month, with 30 days’ notice to stop.' },
  { q: 'Are patient details safe?', a: 'No patient data is shared in chats or groups.' }
];

const ClinicsPage = () => (
  <>
    <SEO
      title="Clinic Growth Package: Website, Google and WhatsApp Booking for Clinics in Ranchi | Web2Sales"
      description={`More patients from Google and WhatsApp. Website, Google listing, WhatsApp booking and reviews for clinics in Ranchi: ${priceText(PACKAGE)}, incl. GST.`}
      keywords="clinic website ranchi, clinic marketing ranchi, whatsapp appointment booking clinic, google business profile for doctors"
      path={PACKAGE.href}
      jsonLd={{
        '@context': 'https://schema.org',
        '@type': 'Service',
        name: PACKAGE.name,
        description: PACKAGE.promise,
        url: `${SITE_URL}${PACKAGE.href}`,
        areaServed: 'Ranchi',
        provider: { '@type': 'Organization', name: 'Web2Sales', url: SITE_URL }
      }}
    />

    <PageHero
      breadcrumb={[
        { name: 'Industries', path: '/industries' },
        { name: 'Healthcare', path: '/industries/healthcare' },
        { name: PACKAGE.name, path: PACKAGE.href }
      ]}
      eyebrow={PACKAGE.name}
      icon={HeartPulse}
      title="More patients from Google and WhatsApp, without hiring a marketing team."
      copy="For clinics in Ranchi: your website, Google listing, WhatsApp booking and reviews, set up and run for you."
    >
      <p className="mt-6 text-xl font-semibold text-white">{priceText(PACKAGE)}, incl. GST</p>
      <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
        <BuyNowButton offerId={PACKAGE.id} name={PACKAGE.name} />
        <BookCallButton label={AUDIT_LABEL} className="btn-ghost-light" />
        <WhatsAppUsButton className="btn-ghost-light" />
      </div>
    </PageHero>

    <Section eyebrow="The patient journey" title="From search to review, in 4 steps">
      <StepGrid steps={journey} />
    </Section>

    <Section white eyebrow="What’s included" title="Everything a clinic needs online">
      <div className="grid gap-10 lg:grid-cols-[1.2fr_1fr] items-start">
        <ul className="space-y-5">
          {included.map(([name, text]) => (
            <li key={name} className="flex items-start gap-3">
              <CheckCircle className="mt-0.5 h-5 w-5 flex-shrink-0 text-emerald-500" />
              <span className="text-slate-600">
                <strong className="block text-slate-900">{name}</strong>
                {text}
              </span>
            </li>
          ))}
        </ul>

        <div className="rounded-3xl border border-primary/40 bg-white p-8 ring-2 ring-primary/15">
          <h3 className="text-xl font-bold text-slate-900">{PACKAGE.name}</h3>
          <p className="mt-4 text-sm text-slate-500">
            <s>Bought separately: {separatePriceText(PACKAGE)}</s>
          </p>
          <dl className="mt-4 grid grid-cols-2 gap-4">
            <div>
              <dt className="text-sm text-slate-500">Setup</dt>
              <dd className="text-3xl font-bold text-slate-900">{rupees(PACKAGE.setup)}</dd>
            </div>
            <div>
              <dt className="text-sm text-slate-500">Monthly</dt>
              <dd className="text-3xl font-bold text-slate-900">{rupees(PACKAGE.monthly)}</dd>
            </div>
          </dl>
          <p className="mt-3 text-sm text-slate-600">Incl. GST. {PACKAGE.minTerm}-month minimum.</p>
          <p className="mt-2 text-sm text-slate-500">WhatsApp platform and Meta message fees are paid at cost.</p>
          <div className="mt-6 flex flex-wrap items-center gap-x-5 gap-y-3">
            <BuyNowButton offerId={PACKAGE.id} name={PACKAGE.name} />
            <BookCallButton
              icon={false}
              label={AUDIT_LABEL}
              className="text-sm font-semibold text-slate-600 hover:text-primary"
            />
          </div>
        </div>
      </div>
    </Section>

    <Section
      eyebrow="Add-ons"
      title="10% off for package clients"
      copy="Add any of these to your package and pay 10% less than the listed monthly fee."
    >
      <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {addOns.map(([name, to]) => (
          <li key={to}>
            <Link
              to={to}
              className="flex h-full items-center justify-between gap-3 rounded-2xl border border-slate-200/70 bg-white p-5 font-semibold text-slate-900 card-hover hover:text-primary"
            >
              {name}
              <ArrowUpRight className="h-4 w-4 flex-shrink-0 text-primary" />
            </Link>
          </li>
        ))}
      </ul>
    </Section>

    <Section white eyebrow="Proof" title="A doctor’s website we built in Ranchi">
      <div className="max-w-xl">
        <CaseStudyCard slug="dr-vishnu-pratap" />
      </div>
    </Section>

    <Section eyebrow="Questions" title="What clinics ask us">
      <FaqList items={faqs} />
    </Section>

    <FinalCta
      title="See what your clinic is missing online."
      copy="Book a free clinic audit, or send us a message on WhatsApp."
      bookLabel={AUDIT_LABEL}
    />
  </>
);

export default ClinicsPage;
