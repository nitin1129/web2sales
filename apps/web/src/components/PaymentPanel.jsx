import React from 'react';
import { MessageCircle, Rocket, Wallet } from 'lucide-react';
import { buildCheckout, getOffer, rupees } from '@/data/offers.js';
import { WHATSAPP_DISPLAY } from '@/lib/whatsapp.js';

/** Sits beside a single price card: what is due today, what comes later, and how it starts. */
const PaymentPanel = ({ offerId }) => {
  const offer = getOffer(offerId);
  const checkout = buildCheckout(offerId);
  const today = checkout ? checkout.total : offer.oneTime || offer.monthly;
  const steps = [
    { icon: Wallet, title: 'Pay online', text: 'Secure checkout with Razorpay. You see the full breakdown first.' },
    { icon: MessageCircle, title: 'Send the screenshot', text: `Share your payment screenshot on WhatsApp: ${WHATSAPP_DISPLAY}.` },
    { icon: Rocket, title: 'We start', text: 'We ask for the access and content we need, then get to work.' }
  ];

  return (
    <div className="flex h-full flex-col rounded-[1.75rem] border border-violet-100 bg-white/70 p-7 lg:p-9">
      <h3 className="text-2xl font-bold text-slate-900">What you pay, and when</h3>
      <dl className="mt-6 rounded-2xl bg-slate-900 p-6 text-white">
        <div className="flex flex-wrap items-baseline justify-between gap-3">
          <dt className="font-semibold">Due today, incl. GST</dt>
          <dd className="text-3xl font-bold tabular-nums">{rupees(today)}</dd>
        </div>
        {checkout?.dueNow.length > 1 &&
          checkout.dueNow.map((row) => (
            <div key={row.label} className="mt-2 flex justify-between gap-3 text-sm text-slate-300">
              <dt>{row.label}</dt>
              <dd className="tabular-nums">{rupees(row.amount)}</dd>
            </div>
          ))}
      </dl>
      {checkout?.dueLater.length > 0 && (
        <ul className="mt-5 list-disc space-y-1.5 pl-5 text-slate-700 marker:text-primary">
          {checkout.dueLater.map((line) => (
            <li key={line}>{line}</li>
          ))}
        </ul>
      )}
      <ol className="mt-8 grid flex-1 content-start gap-5 border-t border-violet-100 pt-7 sm:grid-cols-3">
        {steps.map(({ icon: Icon, title, text }) => (
          <li key={title}>
            <span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-primary/10 text-primary">
              <Icon className="h-5 w-5" />
            </span>
            <p className="mt-3 font-bold text-slate-900">{title}</p>
            <p className="mt-1 text-sm leading-relaxed text-slate-600">{text}</p>
          </li>
        ))}
      </ol>
    </div>
  );
};

export default PaymentPanel;
