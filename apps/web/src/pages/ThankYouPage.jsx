import React from 'react';
import { Link, useLocation, useSearchParams } from 'react-router-dom';
import { CheckCircle } from 'lucide-react';
import SEO from '@/components/SEO.jsx';
import Breadcrumbs from '@/components/Breadcrumbs.jsx';
import { WhatsAppUsButton } from '@/components/Cta.jsx';
import { getOffer } from '@/data/offers.js';
import { WHATSAPP_DISPLAY } from '@/lib/whatsapp.js';

const ThankYouPage = () => {
  const [params] = useSearchParams();
  const { state } = useLocation();
  const offer = getOffer(params.get('offer') || '');
  // Only a visit that comes straight from Razorpay carries a payment ID.
  const paymentId = state?.paymentId;

  return (
    <>
      <SEO title="Thank you" description="Send your payment screenshot to start your service." path="/checkout/thank-you" noindex />
      <div className="max-w-xl mx-auto px-4 sm:px-6 py-12 lg:py-16">
        <Breadcrumbs
          tone="light"
          jsonLd={false}
          className="mb-6"
          items={[
            { name: 'Pricing', path: '/pricing' },
            { name: 'Thank you', path: '/checkout/thank-you' }
          ]}
        />
        <div className="rounded-3xl border border-slate-200/70 bg-white p-8 md:p-10 text-center shadow-[0_30px_80px_-50px_rgba(15,23,42,0.3)]">
          <span className="inline-flex h-16 w-16 items-center justify-center rounded-full bg-emerald-100 text-emerald-600">
            <CheckCircle className="h-9 w-9" />
          </span>
          <h1 className="mt-5 text-3xl font-bold text-slate-900">
            {paymentId ? 'Payment received. One last step.' : 'One last step.'}
          </h1>
          {offer && <p className="mt-2 font-semibold text-primary">{offer.name}</p>}
          <p className="mt-4 text-lg text-slate-700 leading-relaxed">
            Send your payment screenshot on WhatsApp to{' '}
            <strong className="whitespace-nowrap">{WHATSAPP_DISPLAY}</strong> to start your service.
          </p>
          <WhatsAppUsButton className="btn-primary mt-7 w-full" />
          {paymentId && (
            <div className="mt-7 rounded-2xl bg-slate-50 p-4 text-left">
              <p className="text-xs font-semibold uppercase tracking-wider text-slate-500">Payment ID</p>
              <p className="mt-1 font-mono text-sm font-semibold text-slate-900 break-all">{paymentId}</p>
            </div>
          )}
          <Link to="/" className="mt-7 inline-block text-sm font-semibold text-slate-600 hover:text-primary">
            Back to home
          </Link>
        </div>
      </div>
    </>
  );
};

export default ThankYouPage;
