import React from 'react';
import { Link, Navigate, useParams } from 'react-router-dom';
import { ArrowRight, CheckCircle } from 'lucide-react';
import SEO, { SITE_URL } from '@/components/SEO.jsx';
import PaymentPanel from '@/components/PaymentPanel.jsx';
import PricingCard from '@/components/PricingCard.jsx';
import { BookCallButton, BuyNowButton, FinalCta, WhatsAppUsButton } from '@/components/Cta.jsx';
import {
  DraftBadge,
  FaqList,
  PageHero,
  ProblemGrid,
  Section,
  ServiceCard,
  StepGrid
} from '@/components/PageSections.jsx';
import { CaseStudyCard } from '@/components/Proof.jsx';
import { serviceFaqs } from '@/data/faqs.js';
import { ServiceTiles, ServiceVisual } from '@/components/ServiceVisual.jsx';
import { getOffer, priceText } from '@/data/offers.js';
import { getGroup, getService, groupHref } from '@/data/services.js';
import { APPROVED_PROBLEMS, copyStatus } from '@/lib/drafts.js';
import { ALL_INDUSTRIES } from '@/lib/tracks.js';

const GroupView = ({ group }) => {
  const bundles = group.bundles.map(getOffer);
  return (
    <>
      <SEO
        title={`${group.name}: Services and Prices | Web2Sales`}
        description={`${group.promise} ${group.services.map((s) => getService(s).name).join(', ')}, with prices including GST.`}
        path={groupHref(group.slug)}
      />
      <PageHero
        breadcrumb={[
          { name: 'Services', path: '/services' },
          { name: group.name, path: groupHref(group.slug) }
        ]}
        eyebrow="Services"
        icon={group.icon}
        title={`${group.name}.`}
        copy={group.promise}
        visual={<ServiceTiles slugs={group.services} />}
      >
        <div className="mt-9">
          <BookCallButton />
        </div>
      </PageHero>

      <Section eyebrow={`${group.services.length} services`} title="Pick what you need">
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {group.services.map((slug) => (
            <ServiceCard key={slug} slug={slug} buy />
          ))}
        </div>
        <p className="mt-10 rounded-2xl border border-primary/20 bg-primary/5 px-6 py-5 text-slate-700">
          <strong className="text-slate-900">Bundle tip:</strong> pay less when you take these services as part of the{' '}
          {bundles.map((b, i) => (
            <React.Fragment key={b.id}>
              {i > 0 && ' or the '}
              <Link
                to={b.id === 'clinic-growth-package' ? b.href : `/checkout/${b.id}`}
                className="font-semibold text-primary hover:underline"
              >
                {b.name}
              </Link>{' '}
              ({priceText(b)}, incl. GST)
            </React.Fragment>
          ))}
          .
        </p>
      </Section>

      <FinalCta />
    </>
  );
};

const ServiceView = ({ service }) => {
  const { group } = service;
  const offers = service.offers.map(getOffer);
  const problems = copyStatus(APPROVED_PROBLEMS, service.slug);
  const industries = ALL_INDUSTRIES.filter((i) => service.industries.includes(i.slug));

  return (
    <>
      <SEO
        title={`${service.name}: Price and What’s Included | Web2Sales`}
        description={`${service.promise} ${offers.map(priceText).join(' or ')}, incl. GST.`}
        path={service.href}
        jsonLd={{
          '@context': 'https://schema.org',
          '@type': 'Service',
          name: service.name,
          description: service.promise,
          url: `${SITE_URL}${service.href}`,
          areaServed: 'IN',
          provider: { '@type': 'Organization', name: 'Web2Sales', url: SITE_URL }
        }}
      />

      <PageHero
        breadcrumb={[
          { name: 'Services', path: '/services' },
          { name: group.name, path: groupHref(group.slug) },
          { name: service.name, path: service.href }
        ]}
        eyebrow={group.name}
        icon={service.icon}
        title={service.name}
        copy={service.promise}
        visual={<ServiceVisual slug={service.slug} />}
      >
        <p className="mt-5 max-w-3xl text-slate-300">
          <strong className="text-white">Who it’s for:</strong> {service.whoFor}
        </p>
        <ul className="mt-5 space-y-1 text-lg font-semibold text-white">
          {offers.map((o) => (
            <li key={o.id}>
              {offers.length > 1 && <span className="font-normal text-slate-300">{o.tier}: </span>}
              {priceText(o)}
              {o.minTerm && `, ${o.minTerm}-month minimum`}{' '}
              <span className="text-sm font-normal text-slate-400">incl. GST</span>
            </li>
          ))}
        </ul>
        <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
          <BuyNowButton offerId={offers[0].id} name={offers[0].name} />
          <BookCallButton className="btn-ghost-light" />
          <WhatsAppUsButton className="btn-ghost-light" />
        </div>
      </PageHero>

      {problems !== 'hidden' && (
        <Section eyebrow="The problem it solves" title="Does this sound familiar?">
          {problems === 'draft' && <DraftBadge />}
          <ProblemGrid problems={service.problems} />
        </Section>
      )}

      <Section white eyebrow="What’s included" title="What you get">
        <ul className="grid gap-4 md:grid-cols-2">
          {service.included.map((item) => (
            <li key={item} className="flex items-start gap-3 rounded-2xl border border-slate-200/70 bg-slate-50/70 p-4 text-slate-800">
              <CheckCircle className="mt-0.5 h-5 w-5 flex-shrink-0 text-emerald-500" />
              <span>{item}</span>
            </li>
          ))}
        </ul>
        {service.approach && (
          <div className="mt-12 grid gap-6 md:grid-cols-2">
            {service.approach.map((part) => (
              <div key={part.title} className="rounded-3xl border border-slate-200/70 bg-slate-50/70 p-7">
                <h3 className="text-lg font-bold text-slate-900">{part.title}</h3>
                <p className="mt-2 text-sm text-slate-600 leading-relaxed">{part.text}</p>
                {part.points && (
                  <ul className="mt-4 list-disc space-y-1.5 pl-5 text-sm text-slate-600 marker:text-primary/60">
                    {part.points.map((p) => (
                      <li key={p}>{p}</li>
                    ))}
                  </ul>
                )}
              </div>
            ))}
          </div>
        )}
      </Section>

      <Section tone="dark" eyebrow="How it works" title="From payment to results">
        <StepGrid steps={service.steps} dark />
      </Section>

      <Section tone="tint" id="pricing" eyebrow="Pricing" title="What it costs">
        <div className={`grid gap-6 ${offers.length > 1 ? 'md:grid-cols-2' : 'lg:grid-cols-[1fr_1.5fr]'}`}>
          {offers.map((o) => (
            <PricingCard key={o.id} offerId={o.id} />
          ))}
          {offers.length === 1 && <PaymentPanel offerId={offers[0].id} />}
        </div>
      </Section>

      {service.caseStudy && (
        <Section eyebrow="Proof" title="See it on a real project">
          <CaseStudyCard slug={service.caseStudy} wide />
        </Section>
      )}

      <Section white={Boolean(service.caseStudy)} eyebrow="Works best with" title="Goes well together">
        <div className="grid gap-6 md:grid-cols-2">
          {service.worksWith.map((slug) => (
            <ServiceCard key={slug} slug={slug} />
          ))}
        </div>
        <h3 className="mt-12 text-sm font-semibold uppercase tracking-[0.18em] text-slate-500">Industries it fits</h3>
        <ul className="mt-4 flex flex-wrap gap-2">
          {industries.map((i) => (
            <li key={i.slug}>
              <Link
                to={i.href}
                className="inline-flex rounded-full border border-slate-200 bg-white px-4 py-2 text-sm font-semibold text-slate-700 transition-colors hover:border-primary/40 hover:text-primary"
              >
                {i.label}
              </Link>
            </li>
          ))}
        </ul>
      </Section>

      <Section white={!service.caseStudy} eyebrow="Questions" title="Good to know">
        <FaqList items={serviceFaqs(service)} />
        <p className="mt-10">
          <Link
            to={groupHref(group.slug)}
            className="inline-flex items-center gap-2 font-semibold text-primary hover:underline"
          >
            See all {group.name} services
            <ArrowRight className="h-4 w-4" />
          </Link>
        </p>
      </Section>

      <div className="pt-16">
        <FinalCta />
      </div>
    </>
  );
};

/** /services/:slug is either one of the 4 groups or one of the 14 services. */
const ServicePage = () => {
  const { slug } = useParams();
  const group = getGroup(slug);
  if (group) return <GroupView key={slug} group={group} />;
  const service = getService(slug);
  if (service) return <ServiceView key={slug} service={service} />;
  return <Navigate to="/services" replace />;
};

export default ServicePage;
