import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { ChevronDown } from 'lucide-react';
import PricingCard from '@/components/PricingCard.jsx';
import { getOffer, rupees } from '@/data/offers.js';
import { SERVICES } from '@/data/services.js';

// The lowest price for a service, in as few words as possible.
const startingPrice = (service) => {
  const offers = service.offers.map(getOffer);
  const amount = (o) => o.monthly || o.oneTime;
  const cheapest = offers.reduce((a, b) => (amount(b) < amount(a) ? b : a));
  return {
    from: offers.length > 1 || cheapest.from,
    amount: rupees(amount(cheapest)),
    unit: cheapest.monthly ? 'a month' : 'one-time',
    setup: cheapest.setup ? `+ ${rupees(cheapest.setup)} setup` : ''
  };
};

const Row = ({ slug, open, onToggle }) => {
  const service = SERVICES[slug];
  const Icon = service.icon;
  const price = startingPrice(service);
  return (
    <li
      className={`overflow-hidden rounded-3xl border bg-white transition-colors ${
        open ? 'border-primary/50' : 'border-slate-200/80 hover:border-violet-300'
      }`}
    >
      <button type="button" aria-expanded={open} onClick={onToggle} className="flex w-full items-center gap-4 p-5 text-left sm:gap-5 sm:p-6">
        <span
          className={`flex h-12 w-12 flex-shrink-0 items-center justify-center rounded-2xl transition-colors ${
            open ? 'bg-primary text-white' : 'bg-primary/10 text-primary'
          }`}
        >
          <Icon className="h-6 w-6" />
        </span>
        <span className="min-w-0 flex-1 sm:flex sm:items-center sm:gap-6">
          <span className="block min-w-0 flex-1">
            <span className="block text-lg font-bold leading-snug text-slate-900">{service.name}</span>
            <span className="mt-0.5 hidden text-slate-600 md:block">{service.promise}</span>
          </span>
          <span className="mt-1 block sm:mt-0 sm:w-48 sm:text-right">
            <span className="block text-slate-600">
              {price.from && 'From '}
              <strong className="text-xl text-slate-900">{price.amount}</strong> {price.unit}
            </span>
            <span className="block text-sm text-slate-500">{price.setup}</span>
          </span>
        </span>
        <ChevronDown className={`h-5 w-5 flex-shrink-0 text-primary transition-transform duration-300 ${open ? 'rotate-180' : ''}`} />
      </button>
      {open && (
        <motion.div
          initial={{ opacity: 0, y: -8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.25 }}
          className="border-t border-slate-100 bg-violet-50/50 p-5 sm:p-6"
        >
          <div className={`grid gap-6 ${service.offers.length > 1 ? 'md:grid-cols-2' : 'mx-auto max-w-lg'}`}>
            {service.offers.map((id) => (
              <PricingCard key={id} offerId={id} learnMore />
            ))}
          </div>
        </motion.div>
      )}
    </li>
  );
};

/** One calm line per service; tapping it opens the full price cards. */
const PriceRows = ({ slugs }) => {
  const [open, setOpen] = useState(null);
  return (
    <ul className="mx-auto max-w-5xl space-y-3">
      {slugs.map((slug) => (
        <Row key={slug} slug={slug} open={open === slug} onToggle={() => setOpen(open === slug ? null : slug)} />
      ))}
    </ul>
  );
};

export default PriceRows;
