import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Sparkles } from 'lucide-react';
import SEO, { SITE_URL } from '@/components/SEO.jsx';
import PricingCard from '@/components/PricingCard.jsx';
import { BookCallButton, FinalCta } from '@/components/Cta.jsx';
import { Banner, PageHero, Section } from '@/components/PageSections.jsx';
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
          return (
            <article key={group.slug} className="flex h-full flex-col rounded-3xl border border-slate-200/70 bg-white p-8 card-hover">
              <span className="inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-primary text-primary-foreground shadow-md shadow-primary/25">
                <Icon className="h-6 w-6" />
              </span>
              <h3 className="mt-5 text-2xl font-bold text-slate-900">{group.name}</h3>
              <p className="mt-2 text-slate-600">{group.promise}</p>
              <ul className="mt-5 flex-1 space-y-2 border-t border-slate-100 pt-5">
                {group.services.map((slug) => (
                  <li key={slug}>
                    <Link
                      to={SERVICES[slug].href}
                      className="text-sm font-medium text-slate-700 hover:text-primary hover:underline"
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

    <Section white eyebrow="Starter offers" title="Three easy ways to begin">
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
