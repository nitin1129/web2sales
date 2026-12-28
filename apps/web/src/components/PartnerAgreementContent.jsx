import React from 'react';
import {
  AGREEMENT_VERSION,
  PACKAGE_PRICE,
  agreementSections
} from '@/lib/partnerAgreement.js';

const PartnerAgreementContent = ({ showMasthead = true, className = '' }) => (
  <div className={className}>
    {showMasthead && (
      <>
        <p className="text-xs font-semibold uppercase tracking-[0.18em] text-slate-500 mb-1">
          Web2Sales Partner Agreement
        </p>
        <p className="text-xs text-slate-500 mb-6">
          web2sales.in · Internet Marketing Platform · Version {AGREEMENT_VERSION}
        </p>
      </>
    )}

    <div className="space-y-6">
      {agreementSections.map((section) => (
        <section key={section.title}>
          <h3 className="font-bold text-slate-900 mb-2">{section.title}</h3>
          <div className="space-y-2">
            {section.clauses.map((clause) => (
              <p key={clause}>{clause}</p>
            ))}
          </div>
        </section>
      ))}
    </div>

    <p className="mt-6 pt-4 border-t border-slate-200 text-xs text-slate-500">
      End of agreement. The customer package is currently {PACKAGE_PRICE} (inclusive of GST).
    </p>
  </div>
);

export default PartnerAgreementContent;
