import React from 'react';
import { Link } from 'react-router-dom';
import { Check, ChevronDown, Clock, HeartPulse, Layers, Store } from 'lucide-react';
import { BookCallButton, BuyNowButton } from '@/components/Cta.jsx';
import { getOffer, priceText, rupees, separatePriceText } from '@/data/offers.js';
import { getService } from '@/data/services.js';
import { toneOf } from '@/lib/tones.js';

const BUNDLE_ICONS = {
  'clinic-growth-package': HeartPulse,
  'local-business-starter': Store,
  'growth-retainer': Layers
};

// The big number, its unit, and the smaller second part of the price.
const priceParts = (o) => {
  if (o.oneTime) return { from: o.from, main: o.oneTime, unit: 'one-time' };
  if (o.yearly) return { main: o.monthly, unit: 'a month', extra: `or ${rupees(o.yearly)} a year` };
  return { main: o.monthly, unit: 'a month', extra: o.setup ? `+ ${rupees(o.setup)} setup` : null };
};

/** The inclusions list; folded behind "What's included" on compact cards. */
const Included = ({ compact, children }) =>
  compact ? (
    <details className="group/inc mt-4 flex-1">
      <summary className="flex cursor-pointer list-none items-center gap-1.5 text-sm font-semibold underline-offset-4 hover:underline">
        What’s included
        <ChevronDown className="h-4 w-4 transition-transform group-open/inc:rotate-180" />
      </summary>
      <ul className="space-y-2.5 pt-3">{children}</ul>
    </details>
  ) : (
    <ul className="mt-5 flex-1 space-y-3">{children}</ul>
  );

/**
 * One offer: name, promise, price incl. GST, delivery, 3 to 5 inclusions and a
 * Buy now button. Used on /pricing, service pages, the home page and the
 * clinic page, so a price only ever changes in data/offers.js.
 */
const PricingCard = ({ offerId, badge, highlight = false, learnMore = false, compact = false, bookLabel }) => {
  const offer = getOffer(offerId);
  if (!offer) return null;

  const service = getService(offer.service);
  const href = offer.href || service?.href;
  const Icon = service?.icon || BUNDLE_ICONS[offerId];
  const tone = toneOf(service?.group.slug || (offerId === 'clinic-growth-package' ? 'convert-and-retain' : 'get-leads'));
  const separate = separatePriceText(offer);
  const price = priceParts(offer);
  const dark = highlight;
  const muted = dark ? 'text-slate-300' : 'text-slate-600';

  return (
    <article
      className={`group relative flex h-full flex-col overflow-hidden rounded-[1.75rem] p-7 transition-all duration-300 hover:-translate-y-1.5 ${
        dark
          ? 'dark-section shadow-[0_40px_90px_-35px_rgba(76,61,143,0.85)] ring-1 ring-white/10'
          : `border border-slate-200/80 bg-white shadow-[0_18px_50px_-35px_rgba(15,23,42,0.35)] hover:shadow-[0_35px_80px_-40px_rgba(76,61,143,0.45)] ${tone.hover}`
      }`}
    >
      {!dark && <span aria-hidden className={`absolute inset-x-0 top-0 h-1 bg-gradient-to-r ${tone.bar}`} />}
      <div className="flex items-start justify-between gap-3">
        <span className={`flex h-12 w-12 items-center justify-center rounded-2xl ${tone.icon}`}>
          <Icon className="h-6 w-6" />
        </span>
        {badge && (
          <span className="rounded-full bg-violet-300 px-3 py-1 text-right text-xs font-bold text-violet-950">{badge}</span>
        )}
      </div>

      <h3 className={`mt-5 text-xl font-bold leading-snug ${dark ? 'text-white' : 'text-slate-900'}`}>
        {href ? (
          <Link to={href} className="hover:underline underline-offset-4">
            {offer.name}
          </Link>
        ) : (
          offer.name
        )}
      </h3>
      <p className={`mt-2 text-sm leading-relaxed ${muted}`}>{offer.promise}</p>

      <div className={`mt-6 rounded-2xl p-5 ${dark ? 'bg-white/10 ring-1 ring-white/10' : 'bg-slate-50 ring-1 ring-slate-100'}`}>
        <p className={dark ? 'text-white' : 'text-slate-900'}>
          <span className="sr-only">{priceText(offer)}, incl. GST</span>
          <span aria-hidden className="flex flex-wrap items-baseline gap-x-2">
            {price.from && <span className="text-sm font-semibold">From</span>}
            <span className="text-4xl font-bold tracking-tight tabular-nums">{rupees(price.main)}</span>
            <span className={`text-sm ${muted}`}>{price.unit}</span>
          </span>
          {price.extra && (
            <span aria-hidden className="mt-1 block text-base font-semibold">
              {price.extra}
            </span>
          )}
        </p>
        <p className={`mt-1 text-xs ${muted}`}>
          Incl. GST{offer.minTerm ? ` · ${offer.minTerm}-month minimum` : ''}
        </p>
        {separate && (
          <p className={`mt-2 text-xs ${muted}`}>
            Bought separately: <s>{separate}</s>
          </p>
        )}
        {offer.priceNote && <p className={`mt-2 text-xs ${muted}`}>{offer.priceNote}</p>}
      </div>

      <p className={`mt-4 inline-flex items-center gap-2 text-sm font-semibold ${dark ? 'text-accent' : 'text-slate-700'}`}>
        <Clock className="h-4 w-4" />
        {offer.delivery}
      </p>

      <Included compact={compact}>
        {offer.includes.map((item) => (
          <li key={item} className={`flex items-start gap-3 text-sm ${dark ? 'text-slate-100' : 'text-slate-700'}`}>
            <span
              className={`mt-0.5 flex h-5 w-5 flex-shrink-0 items-center justify-center rounded-full ${
                dark ? 'bg-violet-400/20 text-violet-300' : 'bg-violet-100 text-violet-700'
              }`}
            >
              <Check className="h-3 w-3" strokeWidth={3} />
            </span>
            {item}
          </li>
        ))}
      </Included>

      <BuyNowButton
        offerId={offerId}
        name={offer.name}
        className={
          dark
            ? 'mt-7 inline-flex w-full items-center justify-center rounded-full bg-white px-6 py-3.5 font-semibold text-primary transition hover:bg-accent'
            : 'btn-primary mt-7 w-full py-3.5'
        }
      />
      <div className="mt-4 flex flex-wrap items-center justify-center gap-x-5 gap-y-2 text-sm font-semibold">
        <BookCallButton
          icon={false}
          label={bookLabel}
          className={dark ? 'text-slate-200 hover:text-white hover:underline' : 'text-slate-600 hover:text-primary hover:underline'}
        />
        {learnMore && href && (
          <Link to={href} className={`hover:underline ${dark ? 'text-accent' : 'text-primary'}`}>
            Learn more<span className="sr-only"> about {offer.name}</span>
          </Link>
        )}
      </div>
    </article>
  );
};

export default PricingCard;
