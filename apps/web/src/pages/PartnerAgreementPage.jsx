import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, FileText } from 'lucide-react';
import SEO from '@/components/SEO.jsx';
import PartnerAgreementContent from '@/components/PartnerAgreementContent.jsx';
import { AGREEMENT_VERSION } from '@/lib/partnerAgreement.js';

const PartnerAgreementPage = () => (
  <>
    <SEO
      title="Partner Agreement — Web2Sales Partner Network"
      description="The full Web2Sales Partner Network (WPN) referral agreement — reward terms, payout timelines, partner conduct rules, and governing law."
      keywords="web2sales partner agreement, wpn terms, referral program agreement india"
      path="/partner-agreement"
    />

    <div className="py-16 lg:py-24">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <div className="inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-primary/10 text-primary ring-1 ring-primary/15 mb-5">
            <FileText className="h-6 w-6" />
          </div>
          <h1 className="text-4xl md:text-5xl font-bold tracking-tight text-slate-900">
            Partner Agreement
          </h1>
          <p className="mt-4 text-slate-600">
            Version {AGREEMENT_VERSION} — the terms governing the Web2Sales Partner Network.
          </p>
        </div>

        <div className="rounded-3xl border border-slate-200/70 bg-white p-8 md:p-12 shadow-[0_30px_80px_-50px_rgba(15,23,42,0.2)]">
          <PartnerAgreementContent
            showMasthead={false}
            className="text-sm leading-relaxed text-slate-700"
          />

          <div className="mt-10 pt-8 border-t border-slate-200 text-center">
            <p className="text-sm text-slate-600 mb-5">
              Ready to join? You'll accept these terms as part of the registration form.
            </p>
            <Link
              to="/referral-program"
              className="inline-flex items-center gap-2 rounded-full bg-primary hover:bg-primary/90 px-6 py-3 text-sm font-semibold text-primary-foreground shadow-lg shadow-primary/25 transition-all hover:-translate-y-0.5"
            >
              Register as a partner
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </div>
    </div>
  </>
);

export default PartnerAgreementPage;
