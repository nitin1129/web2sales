import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, ArrowUpRight, PencilLine, X } from 'lucide-react';
import Breadcrumbs from '@/components/Breadcrumbs.jsx';
import Starfield from '@/components/Starfield.jsx';
import { BuyNowButton } from '@/components/Cta.jsx';
import { getOffer, priceText } from '@/data/offers.js';
import { getService } from '@/data/services.js';
import { toneOf } from '@/lib/tones.js';

// Building blocks shared by the pricing, service, industry and work pages.
// They reuse the site's existing styles (page-hero, eyebrow, section-heading…).

export const PageHero = ({ breadcrumb, eyebrow, icon: Icon, title, copy, visual, children }) => (
  <section className="page-hero relative">
    <Starfield density={0.7} />
    <div aria-hidden className="hero-grid !absolute inset-0 !z-0" />
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex min-h-[26rem] flex-col justify-center py-12 lg:min-h-[34rem] lg:py-16">
      {breadcrumb && <Breadcrumbs items={breadcrumb} />}
      <div className={`${breadcrumb ? 'mt-8' : ''} grid items-center gap-14 ${visual ? 'lg:grid-cols-[1.15fr_0.85fr]' : ''}`}>
        <div className={visual ? '' : 'mx-auto max-w-4xl text-center'}>
          {eyebrow && (
            <span className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/10 px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.18em] text-accent backdrop-blur-sm">
              {Icon && <Icon className="h-3.5 w-3.5" />}
              {eyebrow}
            </span>
          )}
          <h1 className="mt-6 text-balance text-4xl md:text-5xl lg:text-6xl font-bold tracking-tight leading-[1.05]">
            {title}
          </h1>
          {copy && (
            <p className={`mt-6 text-lg md:text-xl text-slate-300 max-w-2xl leading-relaxed ${visual ? '' : 'mx-auto'}`}>{copy}</p>
          )}
          {children}
        </div>
        {visual && <div className="hidden sm:block">{visual}</div>}
      </div>
    </div>
  </section>
);

/** `tone`: plain, white (or the `white` shorthand), tint or dark. */
export const Section = ({ id, eyebrow, title, copy, white = false, tone = white ? 'white' : 'plain', children }) => {
  const dark = tone === 'dark';
  const styles = {
    plain: '',
    white: 'bg-white border-y border-slate-200/70',
    tint: 'bg-gradient-to-b from-[#f3effa] to-white border-y border-violet-100',
    dark: 'dark-section'
  };
  return (
    <section id={id} className={`relative scroll-mt-32 py-16 lg:py-24 ${styles[tone]}`}>
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {title && (
          <div className="mb-12 max-w-3xl">
            {eyebrow && <span className={dark ? 'eyebrow-light' : 'eyebrow'}>{eyebrow}</span>}
            <h2
              className={`mt-3 text-balance text-3xl md:text-4xl lg:text-[2.75rem] lg:leading-[1.1] font-bold tracking-tight ${
                dark ? 'text-white' : 'text-slate-900'
              }`}
            >
              {title}
            </h2>
            {copy && <p className={`mt-4 text-lg leading-relaxed ${dark ? 'text-slate-300' : 'text-slate-600'}`}>{copy}</p>}
          </div>
        )}
        {children}
      </div>
    </section>
  );
};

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

/** Numbered steps joined by a line. Set `dark` on dark sections. */
export const StepGrid = ({ steps, dark = false }) => (
  <ol className={`relative grid gap-5 sm:grid-cols-2 ${steps.length === 3 ? 'lg:grid-cols-3' : 'lg:grid-cols-4'}`}>
    <span
      aria-hidden
      className={`absolute left-[8%] right-[8%] top-[3.4rem] hidden h-0.5 lg:block bg-gradient-to-r ${
        dark ? 'from-violet-400/60 via-violet-400/60 to-violet-400/60' : 'from-violet-300 via-violet-400 to-violet-300'
      }`}
    />
    <span aria-hidden className="absolute left-[8%] right-[8%] top-[3.4rem] hidden lg:block motion-reduce:!hidden">
      <span className="absolute -top-[5px] h-3 w-3 -translate-x-1/2 animate-[travel_5s_ease-in-out_infinite] rounded-full bg-violet-300 shadow-[0_0_18px_5px_rgba(167,139,250,0.75)]" />
    </span>
    {steps.map((step, i) => (
      <li
        key={step.title}
        data-spot
        className={`relative rounded-[1.75rem] p-7 transition-transform duration-300 hover:-translate-y-1 ${
          dark
            ? 'border border-white/10 bg-[#2a2150]/90 backdrop-blur-sm'
            : 'border border-slate-200/80 bg-white shadow-[0_18px_50px_-38px_rgba(15,23,42,0.4)]'
        }`}
      >
        <span className="flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br from-violet-500 to-[#4b3d8f] text-xl font-bold text-white shadow-lg shadow-violet-900/30">
          {i + 1}
        </span>
        {step.when && (
          <p className={`mt-5 text-sm font-semibold ${dark ? 'text-accent' : 'text-primary'}`}>{step.when}</p>
        )}
        <h3 className={`${step.when ? 'mt-1' : 'mt-5'} text-xl font-bold ${dark ? 'text-white' : 'text-slate-900'}`}>
          {step.title}
        </h3>
        <p className={`mt-2 leading-relaxed ${dark ? 'text-slate-300' : 'text-slate-600'}`}>{step.text}</p>
        {step.links && (
          <ul className="mt-5 flex flex-wrap gap-2">
            {step.links.map((link) => (
              <li key={link.to}>
                <Link
                  to={link.to}
                  className={`inline-flex items-center gap-1 rounded-full px-3 py-1.5 text-sm font-semibold transition-colors ${
                    dark ? 'bg-white/10 text-white hover:bg-white/20' : 'bg-primary/10 text-primary hover:bg-primary/20'
                  }`}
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
      <li
        key={p.title || p}
        data-spot
        className="relative rounded-[1.75rem] border border-violet-100 bg-gradient-to-b from-violet-50 to-white p-7"
      >
        <span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-violet-100 text-violet-600">
          <X className="h-5 w-5" strokeWidth={2.5} />
        </span>
        {p.title && <h3 className="mt-5 text-lg font-bold text-slate-900">{p.title}</h3>}
        <p className={`leading-relaxed text-slate-700 ${p.title ? 'mt-1.5' : 'mt-5 text-lg'}`}>{p.text || p}</p>
      </li>
    ))}
  </ul>
);

/** Small service card: name, promise, price, link; Buy now when `buy` is set. */
export const ServiceCard = ({ slug, buy = false }) => {
  const service = getService(slug);
  const Icon = service.icon;
  const tone = toneOf(service.group.slug);
  const offers = service.offers.map(getOffer);
  return (
    <article
      className={`group relative flex h-full flex-col overflow-hidden rounded-[1.75rem] border border-slate-200/80 bg-white p-7 shadow-[0_18px_50px_-38px_rgba(15,23,42,0.4)] transition-all duration-300 hover:-translate-y-1.5 ${tone.hover}`}
    >
      <span aria-hidden className={`absolute -right-14 -top-14 h-36 w-36 rounded-full blur-2xl ${tone.glow}`} />
      <span className={`relative inline-flex h-14 w-14 items-center justify-center rounded-2xl ${tone.icon}`}>
        <Icon className="h-6 w-6" />
      </span>
      <h3 className="mt-6 text-xl font-bold leading-snug text-slate-900">
        <Link to={service.href} className="hover:text-primary transition-colors">
          {service.name}
        </Link>
      </h3>
      <p className="mt-2 flex-1 text-slate-600 leading-relaxed">{service.promise}</p>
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
        className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-primary group-hover:gap-2 transition-all"
      >
        Learn more<span className="sr-only"> about {service.name}</span>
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
