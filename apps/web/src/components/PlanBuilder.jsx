import React, { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Check, MessageCircle, Plus, Sparkles, X } from 'lucide-react';
import { BookCallButton, BuyNowButton } from '@/components/Cta.jsx';
import { RollingNumber } from '@/components/Motion.jsx';
import { BUNDLE_IDS, getOffer, priceText, rupees } from '@/data/offers.js';
import { GROUPS, SERVICES } from '@/data/services.js';
import { bestBundle, planMessage, planTotals, withBundle } from '@/lib/plan.js';
import { WHATSAPP_PHONE } from '@/lib/whatsapp.js';

const isBundle = (id) => BUNDLE_IDS.includes(id);

/** Tap services, see the price change live, and get told when a bundle costs less. */
const PlanBuilder = () => {
  const [ids, setIds] = useState(['website', 'google-business-profile']);
  const ref = useRef(null);
  const totals = planTotals(ids);
  const bundle = ids.some(isBundle) ? null : bestBundle(ids);

  useEffect(() => {
    if (window.location.hash === '#builder') ref.current.scrollIntoView();
  }, []);

  // One option per service: picking another tier swaps it.
  const toggle = (id) => {
    const { service } = getOffer(id);
    setIds((now) =>
      now.includes(id) ? now.filter((x) => x !== id) : [...now.filter((x) => getOffer(x).service !== service || isBundle(x)), id]
    );
  };

  return (
    <div ref={ref} id="builder" className="scroll-mt-40">
      <div className="mb-8 flex flex-wrap items-center gap-2">
        <span className="mr-1 text-sm font-semibold text-slate-600">Start from a bundle:</span>
        {BUNDLE_IDS.map((id) => (
          <button
            key={id}
            type="button"
            aria-pressed={ids.length === 1 && ids[0] === id}
            onClick={() => setIds([id])}
            className="rounded-full border border-violet-200 bg-white px-4 py-2 text-sm font-semibold text-primary transition hover:-translate-y-0.5 hover:border-primary aria-pressed:bg-primary aria-pressed:text-white"
          >
            {getOffer(id).name}
          </button>
        ))}
      </div>

      <div className="grid items-start gap-8 lg:grid-cols-[1.45fr_1fr]">
        <div className="space-y-7">
          {GROUPS.map((group) => (
            <fieldset key={group.slug}>
              <legend className="mb-3 text-lg font-bold text-slate-900">{group.name}</legend>
              <div className="grid gap-3 sm:grid-cols-2">
                {group.services.flatMap((slug) => SERVICES[slug].offers).map((id) => {
                  const offer = getOffer(id);
                  const Icon = SERVICES[offer.service].icon;
                  const on = ids.includes(id);
                  return (
                    <button
                      key={id}
                      type="button"
                      data-spot
                      aria-pressed={on}
                      onClick={() => toggle(id)}
                      className={`flex h-[5.25rem] items-center gap-3 rounded-2xl border p-4 text-left transition-all duration-200 active:scale-[0.98] ${
                        on
                          ? 'border-primary bg-primary/10 ring-1 ring-primary'
                          : 'border-slate-200 bg-white hover:border-violet-300'
                      }`}
                    >
                      <span
                        className={`flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-xl transition-colors ${
                          on ? 'bg-primary text-white' : 'bg-primary/10 text-primary'
                        }`}
                      >
                        <Icon className="h-5 w-5" />
                      </span>
                      <span className="min-w-0 flex-1">
                        <span className="line-clamp-2 text-sm font-bold leading-tight text-slate-900">{offer.name}</span>
                        <span className="mt-0.5 block truncate text-xs text-slate-600">{priceText(offer)}</span>
                      </span>
                      <span
                        className={`flex h-6 w-6 flex-shrink-0 items-center justify-center rounded-full transition-all ${
                          on ? 'bg-primary text-white' : 'bg-slate-100 text-slate-500'
                        }`}
                      >
                        {on ? <Check className="h-3.5 w-3.5" strokeWidth={3} /> : <Plus className="h-3.5 w-3.5" />}
                      </span>
                    </button>
                  );
                })}
              </div>
            </fieldset>
          ))}
        </div>

        <aside
          aria-label="Your plan"
          className="dark-section rounded-[2rem] p-7 shadow-[0_40px_90px_-40px_rgba(76,61,143,0.9)] lg:!sticky lg:top-40"
        >
          <h3 className="text-2xl font-bold">Your plan</h3>
          <ul className="mt-5 min-h-[6rem] space-y-2">
            <AnimatePresence initial={false} mode="popLayout">
              {ids.map((id) => (
                <motion.li
                  key={id}
                  layout
                  initial={{ opacity: 0, x: 24 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -24 }}
                  transition={{ duration: 0.25 }}
                  className="flex items-center gap-3 rounded-xl bg-white/10 px-4 py-2.5 text-sm font-semibold"
                >
                  <span className="flex-1">{getOffer(id).name}</span>
                  <button
                    type="button"
                    onClick={() => setIds((now) => now.filter((x) => x !== id))}
                    aria-label={`Remove ${getOffer(id).name}`}
                    className="flex h-7 w-7 items-center justify-center rounded-full text-slate-300 hover:bg-white/15 hover:text-white"
                  >
                    <X className="h-4 w-4" />
                  </button>
                </motion.li>
              ))}
            </AnimatePresence>
            {ids.length === 0 && (
              <li className="rounded-xl border border-dashed border-white/25 px-4 py-6 text-center text-sm text-slate-300">
                Tap a service to add it here.
              </li>
            )}
          </ul>

          <AnimatePresence>
            {bundle && (
              <motion.div
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: 'auto' }}
                exit={{ opacity: 0, height: 0 }}
                className="overflow-hidden"
              >
                <div className="mt-4 rounded-2xl bg-accent p-5 text-violet-950">
                  <p className="flex items-center gap-2 font-bold">
                    <Sparkles className="h-4 w-4" />
                    Cheaper as a bundle
                  </p>
                  <p className="mt-1.5 text-sm">
                    The {getOffer(bundle.id).name} covers these and saves you{' '}
                    {[bundle.once > 0 && `${rupees(bundle.once)} upfront`, `${rupees(bundle.monthly)} a month`]
                      .filter(Boolean)
                      .join(' and ')}
                    . {getOffer(bundle.id).minTerm}-month minimum.
                  </p>
                  <button
                    type="button"
                    onClick={() => setIds((now) => withBundle(now, bundle.id))}
                    className="mt-3 rounded-full bg-violet-950 px-5 py-2.5 text-sm font-semibold text-white transition hover:-translate-y-0.5"
                  >
                    Switch and save
                  </button>
                </div>
              </motion.div>
            )}
          </AnimatePresence>

          <dl className="mt-6 space-y-3 border-t border-white/15 pt-6">
            {[
              ['One-time and setup', totals.once],
              ['Every month', totals.monthly]
            ].map(([label, value]) => (
              <div key={label} className="flex items-baseline justify-between gap-4">
                <dt className="text-slate-300">{label}</dt>
                <dd className="text-xl font-bold tabular-nums">
                  <RollingNumber value={value} format={rupees} />
                </dd>
              </div>
            ))}
            <div className="flex items-baseline justify-between gap-4 pt-1">
              <dt className="font-semibold">To start today</dt>
              <dd className="text-4xl font-bold tabular-nums">
                <RollingNumber value={totals.today} format={rupees} />
              </dd>
            </div>
          </dl>
          <p className="mt-2 text-xs text-slate-300">Incl. GST. Ad spend and platform fees are paid separately, at cost.</p>

          <div className="mt-6 space-y-3">
            {ids.length === 1 && (
              <BuyNowButton
                offerId={ids[0]}
                name={getOffer(ids[0]).name}
                className="inline-flex w-full items-center justify-center rounded-full bg-white px-6 py-3.5 font-semibold text-primary transition hover:bg-accent"
              />
            )}
            {ids.length > 0 && (
              <a
                href={`https://wa.me/${WHATSAPP_PHONE}?text=${encodeURIComponent(planMessage(ids))}`}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-primary w-full py-3.5"
              >
                <MessageCircle className="mr-2 h-4 w-4" />
                Send this plan on WhatsApp
              </a>
            )}
            <BookCallButton className="btn-ghost-light w-full" />
          </div>
        </aside>
      </div>
    </div>
  );
};

export default PlanBuilder;
