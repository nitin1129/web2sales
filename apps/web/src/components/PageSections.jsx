import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, ArrowUpRight, PencilLine } from 'lucide-react';
import Breadcrumbs from '@/components/Breadcrumbs.jsx';
import Starfield from '@/components/Starfield.jsx';
import { BuyNowButton } from '@/components/Cta.jsx';
import { getOffer, priceText } from '@/data/offers.js';
import { getService } from '@/data/services.js';

// Building blocks shared by the pricing, service, industry and work pages.
// They reuse the site's existing styles (page-hero, eyebrow, section-heading…).

export const PageHero = ({ breadcrumb, eyebrow, icon: Icon, title, copy, children }) => (
  <section className="page-hero relative">
    <Starfield density={0.7} />
    <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-14 lg:py-20">
      {breadcrumb && <Breadcrumbs items={breadcrumb} className="mb-8" />}
      {eyebrow && (
        <span className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/10 px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.22em] text-accent backdrop-blur-sm">
          {Icon && <Icon className="h-3.5 w-3.5" />}
          {eyebrow}
        </span>
      )}
      <h1 className="mt-6 text-4xl md:text-5xl lg:text-6xl font-bold tracking-tight leading-[1.05]">
        {title}
      </h1>
      {copy && (
        <p className="mt-6 text-lg md:text-xl text-slate-300 max-w-3xl leading-relaxed">{copy}</p>
      )}
      {children}
    </div>
  </section>
);

export const Section = ({ id, eyebrow, title, copy, white = false, children }) => (
  <section
    id={id}
    className={`py-16 lg:py-20 ${white ? 'bg-white border-y border-slate-200/70' : ''}`}
  >
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      {title && (
        <div className="max-w-3xl mb-10">
          {eyebrow && <span className="eyebrow">{eyebrow}</span>}
          <h2 className="mt-3 text-3xl md:text-4xl font-bold tracking-tight text-slate-900">{title}</h2>
          {copy && <p className="section-copy mt-4">{copy}</p>}
        </div>
      )}
      {children}
    </div>
  </section>
);

/** Marks copy that still needs Nitin's approval. Never rendered on the live site. */
export const DraftBadge = ({ children = 'Draft: needs Nitin’s approval, hidden on the live site' }) => (
  <p className="mb-5 inline-flex items-center gap-2 rounded-full bg-amber-100 px-3 py-1 text-xs font-semibold text-amber-800 ring-1 ring-amber-200">
    <PencilLine className="h-3.5 w-3.5" />
    {children}
  </p>
);

/** `items` is [{ q, a, link? }]; link is { to, label }. */
export const FaqList = ({ items }) => (
  <div className="grid gap-4 md:grid-cols-2 items-start">
    {items.map((f) => (
      <details
        key={f.q}
        className="group rounded-3xl border border-slate-200/70 bg-white p-6 shadow-[0_16px_40px_-30px_rgba(15,23,42,0.2)] open:border-primary/30 transition-colors"
      >
        <summary className="flex cursor-pointer list-none items-start justify-between gap-4">
          <span className="text-base font-semibold text-slate-900">{f.q}</span>
          <span
            aria-hidden
            className="flex-shrink-0 inline-flex h-7 w-7 items-center justify-center rounded-full border border-slate-300 text-slate-500 text-lg leading-none transition-all group-open:bg-primary group-open:text-white group-open:border-primary group-open:rotate-45"
          >
            +
          </span>
        </summary>
        <p className="mt-4 text-sm text-slate-600 leading-relaxed">
          {f.a}
          {f.link && (
            <>
              {' '}
              <Link to={f.link.to} className="font-semibold text-primary hover:underline">
                {f.link.label}
              </Link>
            </>
          )}
        </p>
      </details>
    ))}
  </div>
);

export const StepGrid = ({ steps }) => (
  <ol className={`grid gap-5 sm:grid-cols-2 ${steps.length === 3 ? 'lg:grid-cols-3' : 'lg:grid-cols-4'}`}>
    {steps.map((step, i) => (
      <li key={step.title} className="rounded-3xl border border-slate-200/70 bg-white p-6">
        <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-primary font-bold text-primary-foreground">
          {i + 1}
        </span>
        {step.when && (
          <p className="mt-4 text-xs font-semibold uppercase tracking-wider text-primary">{step.when}</p>
        )}
        <h3 className="mt-2 text-lg font-bold text-slate-900">{step.title}</h3>
        <p className="mt-1.5 text-sm text-slate-600 leading-relaxed">{step.text}</p>
        {step.links && (
          <ul className="mt-4 space-y-1.5">
            {step.links.map((link) => (
              <li key={link.to}>
                <Link
                  to={link.to}
                  className="inline-flex items-center gap-1 text-sm font-semibold text-primary hover:underline"
                >
                  {link.label}
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </Link>
              </li>
            ))}
          </ul>
        )}
      </li>
    ))}
  </ol>
);

export const ProblemGrid = ({ problems }) => (
  <ul className={`grid gap-5 sm:grid-cols-2 ${problems.length === 4 ? 'lg:grid-cols-4' : 'lg:grid-cols-3'}`}>
    {problems.map((p) => (
      <li key={p.title || p} className="rounded-3xl border border-slate-200/70 bg-white p-6">
        {p.title && <h3 className="text-lg font-bold text-slate-900">{p.title}</h3>}
        <p className={`text-slate-600 leading-relaxed ${p.title ? 'mt-1.5 text-sm' : ''}`}>
          {p.text || p}
        </p>
      </li>
    ))}
  </ul>
);

/** Small service card: name, promise, price, link; Buy now when `buy` is set. */
export const ServiceCard = ({ slug, buy = false }) => {
  const service = getService(slug);
  const Icon = service.icon;
  const offers = service.offers.map(getOffer);
  return (
    <article className="group relative flex h-full flex-col rounded-3xl border border-slate-200/70 bg-white p-7 card-hover">
      <span className="inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-primary/10 text-primary ring-1 ring-primary/15">
        <Icon className="h-6 w-6" />
      </span>
      <h3 className="mt-5 text-lg font-bold text-slate-900">
        <Link to={service.href} className="hover:text-primary transition-colors">
          {service.name}
        </Link>
      </h3>
      <p className="mt-2 flex-1 text-sm text-slate-600 leading-relaxed">{service.promise}</p>
      <ul className="mt-5 space-y-3 border-t border-slate-100 pt-4">
        {offers.map((offer) => (
          <li key={offer.id} className="flex flex-wrap items-center justify-between gap-x-4 gap-y-2">
            <span className="text-sm font-semibold text-slate-900">
              {offer.tier && offers.length > 1 && (
                <span className="font-normal text-slate-500">{offer.tier}: </span>
              )}
              {priceText(offer)}{' '}
              <span className="text-xs font-normal text-slate-500">incl. GST</span>
            </span>
            {buy && (
              <BuyNowButton
                offerId={offer.id}
                name={offer.name}
                className="inline-flex items-center rounded-full bg-primary px-4 py-2 text-xs font-semibold text-primary-foreground transition hover:bg-primary/90"
              />
            )}
          </li>
        ))}
      </ul>
      <Link
        to={service.href}
        aria-label={`Learn more about ${service.name}`}
        className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-primary group-hover:gap-2 transition-all"
      >
        Learn more
        <ArrowRight className="h-4 w-4" />
      </Link>
    </article>
  );
};

/** Dark strip used for the Clinic Growth Package on several pages. */
export const Banner = ({ eyebrow, title, copy, children }) => (
  <div className="relative overflow-hidden rounded-3xl border border-white/15 bg-gradient-to-br from-[#1a1330] via-primary to-[#3d3175] p-8 md:p-10 text-white shadow-[0_30px_80px_-40px_rgba(98,85,164,0.55)]">
    <div className="absolute -right-16 -top-16 h-56 w-56 rounded-full bg-white/10 blur-3xl" />
    <div className="relative flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
      <div className="max-w-2xl">
        {eyebrow && <span className="eyebrow-light">{eyebrow}</span>}
        <h2 className="mt-2 text-2xl md:text-3xl font-bold tracking-tight">{title}</h2>
        {copy && <p className="mt-3 text-white/80 leading-relaxed">{copy}</p>}
      </div>
      <div className="flex flex-shrink-0 flex-wrap items-center gap-3">{children}</div>
    </div>
  </div>
);
