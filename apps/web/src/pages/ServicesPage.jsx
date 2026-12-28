import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Sparkles } from 'lucide-react';
import SEO, { SITE_URL } from '@/components/SEO.jsx';
import PricingCard from '@/components/PricingCard.jsx';
import { BookCallButton, FinalCta } from '@/components/Cta.jsx';
import { Banner, PageHero, Section } from '@/components/PageSections.jsx';
import { ServiceTiles } from '@/components/ServiceVisual.jsx';
import { toneOf } from '@/lib/tones.js';
import { STARTER_IDS, getOffer, priceText } from '@/data/offers.js';
import { GROUPS, SERVICES, groupHref } from '@/data/services.js';

const jsonLd = {
  '@context': 'https://schema.org',
  '@type': 'ItemList',
  name: 'Web2Sales services',
  itemListElement: Object.values(SERVICES).map((s, i) => ({
    '@type': 'ListItem',
    position: i + 1,
    item: {
      '@type': 'Service',
      name: s.name,
      description: s.promise,
      url: `${SITE_URL}${s.href}`,
      areaServed: 'IN',
      provider: { '@type': 'Organization', name: 'Web2Sales', url: SITE_URL }
    }
  }))
};

const ServicesPage = () => (
  <>
    <SEO
      title="Services: Get Found, Get Leads and Keep Customers | Web2Sales"
      description="14 services with clear prices: Google Business Profile, SEO blogs, ads, websites, audits, Shopify, chatbots, WhatsApp booking, reviews, newsletters, website care, social media and branding."
      keywords="website design india, website development india, SEO services india, google business profile, whatsapp booking, website maintenance india, website audit"
      path="/services"
      jsonLd={jsonLd}
    />

    <PageHero
      eyebrow="Our services"
      icon={Sparkles}
      title="Everything your business needs to get found, get enquiries and keep customers."
      visual={<ServiceTiles />}
    >
      <div className="mt-9 flex flex-col gap-3 sm:flex-row">
        <BookCallButton />
        <Link to="/pricing" className="btn-ghost-light">See pricing</Link>
      </div>
    </PageHero>

    <Section title="Pick the result you want" eyebrow="4 outcomes, 14 services">
      <div className="grid gap-6 md:grid-cols-2">
        {GROUPS.map((group) => {
          const Icon = group.icon;
          const tone = toneOf(group.slug);
          return (
            <article key={group.slug} className={`relative flex h-full flex-col overflow-hidden rounded-[2rem] border border-slate-200/80 bg-white p-8 card-hover ${tone.hover}`}>
              <span aria-hidden className={`absolute -right-16 -top-16 h-56 w-56 rounded-full blur-3xl ${tone.glow}`} />
              <span className={`relative inline-flex h-16 w-16 items-center justify-center rounded-2xl ${tone.icon}`}>
                <Icon className="h-8 w-8" />
              </span>
              <h3 className="mt-6 text-3xl font-bold text-slate-900">{group.name}</h3>
              <p className="mt-2 text-lg text-slate-600">{group.promise}</p>
              <ul className="mt-6 flex flex-1 flex-wrap content-start gap-2">
                {group.services.map((slug) => (
                  <li key={slug}>
                    <Link
                      to={SERVICES[slug].href}
                      className={`inline-flex rounded-full px-4 py-2 text-sm font-semibold transition-opacity hover:opacity-75 ${tone.soft}`}
                    >
                      {SERVICES[slug].name}
                    </Link>
                  </li>
                ))}
              </ul>
              <Link
                to={groupHref(group.slug)}
                className="mt-6 inline-flex items-center gap-1.5 text-sm font-semibold text-primary hover:gap-2 transition-all"
              >
                See {group.name} services
                <ArrowRight className="h-4 w-4" />
              </Link>
            </article>
          );
        })}
      </div>
    </Section>

    <Section tone="tint" eyebrow="Starter offers" title="Three easy ways to begin">
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {STARTER_IDS.map((id) => (
          <PricingCard key={id} offerId={id} learnMore />
        ))}
      </div>
    </Section>

    <Section>
      <Banner
        eyebrow="For clinics"
        title="Clinic Growth Package"
        copy={`Website, Google listing, WhatsApp booking and reviews, run for you: ${priceText(getOffer('clinic-growth-package'))}, incl. GST.`}
      >
        <Link
          to="/industries/healthcare/clinics"
          className="inline-flex items-center justify-center rounded-full bg-white px-6 py-3 font-semibold text-primary transition hover:-translate-y-0.5"
        >
          See the clinic package
          <ArrowRight className="ml-2 h-4 w-4" />
        </Link>
      </Banner>
      <p className="mt-10 text-center">
        <Link to="/pricing" className="inline-flex items-center gap-2 font-semibold text-primary hover:underline">
          See every price on one page
          <ArrowRight className="h-4 w-4" />
        </Link>
      </p>
    </Section>

    <FinalCta />
  </>
);

export default ServicesPage;
