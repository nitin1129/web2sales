import React from 'react';
import { Link } from 'react-router-dom';
import { CheckCircle, Clock } from 'lucide-react';
import { BookCallButton, BuyNowButton } from '@/components/Cta.jsx';
import { getOffer, priceText, separatePriceText } from '@/data/offers.js';
import { getService } from '@/data/services.js';

/**
 * One offer: name, promise, price incl. GST, delivery, 3 to 5 inclusions and a
 * Buy now button. Used on /pricing, service pages, the home page and the
 * clinic page, so a price only ever changes in data/offers.js.
 */
const PricingCard = ({ offerId, badge, highlight = false, learnMore = false, bookLabel }) => {
  const offer = getOffer(offerId);
  if (!offer) return null;

  const href = offer.href || getService(offer.service)?.href;
  const separate = separatePriceText(offer);

  return (
    <article
      className={`relative flex h-full flex-col rounded-3xl border bg-white p-7 card-hover ${
        highlight ? 'border-primary/40 ring-2 ring-primary/15' : 'border-slate-200/70'
      }`}
    >
      {badge && (
        <span className="mb-4 inline-flex w-fit items-center rounded-full bg-primary px-3 py-1 text-[11px] font-semibold uppercase tracking-wider text-primary-foreground">
          {badge}
        </span>
      )}
      <h3 className="text-xl font-bold text-slate-900">
        {href ? (
          <Link to={href} className="hover:text-primary transition-colors">
            {offer.name}
          </Link>
        ) : (
          offer.name
        )}
      </h3>
      <p className="mt-2 text-sm text-slate-600 leading-relaxed">{offer.promise}</p>

      <div className="mt-5">
        {separate && (
          <p className="text-xs text-slate-500">
            Bought separately: <s>{separate}</s>
          </p>
        )}
        <p className="mt-1 text-2xl font-bold leading-tight text-slate-900">
          {priceText(offer)}{' '}
          <span className="whitespace-nowrap text-xs font-normal text-slate-500">incl. GST</span>
        </p>
        {offer.priceNote && <p className="mt-1.5 text-xs text-slate-500">{offer.priceNote}</p>}
        {offer.minTerm && (
          <p className="mt-1.5 text-xs font-medium text-slate-600">{offer.minTerm}-month minimum</p>
        )}
        <p className="mt-3 inline-flex items-center gap-1.5 text-xs font-semibold text-slate-600">
          <Clock className="h-3.5 w-3.5 text-primary" />
          {offer.delivery}
        </p>
      </div>

      <ul className="mt-5 flex-1 space-y-2.5 border-t border-slate-100 pt-5">
        {offer.includes.map((item) => (
          <li key={item} className="flex items-start gap-2 text-sm text-slate-700">
            <CheckCircle className="mt-0.5 h-4 w-4 flex-shrink-0 text-emerald-500" />
            <span>{item}</span>
          </li>
        ))}
      </ul>

      <div className="mt-7 flex flex-wrap items-center gap-x-5 gap-y-3">
        <BuyNowButton offerId={offerId} name={offer.name} className="btn-primary text-sm" />
        <BookCallButton
          icon={false}
          label={bookLabel}
          className="text-sm font-semibold text-slate-600 hover:text-primary transition-colors"
        />
        {learnMore && href && (
          <Link
            to={href}
            aria-label={`Learn more about ${offer.name}`}
            className="text-sm font-semibold text-primary hover:underline"
          >
            Learn more
          </Link>
        )}
      </div>
    </article>
  );
};

export default PricingCard;
