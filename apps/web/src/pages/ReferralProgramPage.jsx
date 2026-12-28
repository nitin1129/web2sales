import React, { useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowDown,
  CircleAlert,
  CircleCheck,
  ExternalLink,
  FileText,
  Handshake,
  LoaderCircle,
  Send,
  ShieldCheck
} from 'lucide-react';
import SEO from '@/components/SEO.jsx';
import PartnerAgreementContent from '@/components/PartnerAgreementContent.jsx';
import SearchableSelect from '@/components/SearchableSelect.jsx';
import { Button } from '@/components/ui/button';
import { Checkbox } from '@/components/ui/checkbox';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle
} from '@/components/ui/dialog';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { useToast } from '@/components/ui/use-toast';
import api from '@/lib/apiClient';
import { searchStates } from '@/lib/indianStates.js';
import { AGREEMENT_VERSION, REWARD_AMOUNT } from '@/lib/partnerAgreement.js';
import { normalisePhone, validatePartnerForm, validators } from '@/lib/partnerValidation.js';

// Each registration is saved through the API (admin → Partners) and also
// emailed to this address via FormSubmit. FormSubmit is a third party, so never
// put the Aadhaar or bank account number in the email — they are in the admin.
const PARTNER_EMAIL = 'nitin@gmdstech.com';
const FORMSUBMIT_ENDPOINT = `https://formsubmit.co/ajax/${PARTNER_EMAIL}`;

const EMPTY_FORM = {
  fullName: '',
  phone: '',
  email: '',
  address1: '',
  city: '',
  state: '',
  pin: '',
  upiId: '',
  bankAccount: '',
  ifsc: '',
  aadhaar: '',
  agreed: false
};

const FIELDS = [
  {
    name: 'fullName',
    label: 'Full Name',
    type: 'text',
    placeholder: 'As printed on your bank records',
    autoComplete: 'name'
  },
  {
    name: 'phone',
    label: 'Phone',
    type: 'tel',
    placeholder: '+91 98765 43210',
    autoComplete: 'tel',
    inputMode: 'tel'
  },
  {
    name: 'email',
    label: 'Email Address',
    type: 'email',
    placeholder: 'you@example.com',
    autoComplete: 'email'
  },
  {
    name: 'address1',
    label: 'Address (Line 1)',
    type: 'text',
    placeholder: 'House / street / locality',
    autoComplete: 'address-line1'
  },
  {
    name: 'city',
    label: 'City',
    type: 'text',
    placeholder: 'Ranchi',
    autoComplete: 'address-level2'
  },
  {
    name: 'state',
    label: 'State',
    control: 'state-select',
    placeholder: 'Search states…'
  },
  {
    name: 'pin',
    label: 'PIN Code',
    type: 'text',
    placeholder: '834001',
    inputMode: 'numeric',
    autoComplete: 'postal-code'
  },
  {
    name: 'upiId',
    label: 'UPI ID',
    type: 'text',
    placeholder: 'yourname@okhdfcbank',
    hint: 'Rewards are sent here first.'
  },
  {
    name: 'bankAccount',
    label: 'Bank Account Number',
    type: 'text',
    placeholder: '9 to 18 digits',
    inputMode: 'numeric'
  },
  {
    name: 'ifsc',
    label: 'IFSC Code',
    type: 'text',
    placeholder: 'HDFC0001234',
    uppercase: true
  },
  {
    name: 'aadhaar',
    label: 'Aadhaar Number',
    type: 'text',
    placeholder: '12 digits',
    inputMode: 'numeric',
    hint: 'Required for TDS reporting under Clause 3.5.'
  }
];

const ReferralProgramPage = () => {
  const { toast } = useToast();
  const [form, setForm] = useState(EMPTY_FORM);
  const [errors, setErrors] = useState({});
  const [touched, setTouched] = useState({});
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [agreementOpen, setAgreementOpen] = useState(false);
  const [reachedEnd, setReachedEnd] = useState(false);
  const fieldRefs = useRef({});
  const agreementBoxRef = useRef(null);

  const handleChange = (name, rawValue) => {
    const field = FIELDS.find((f) => f.name === name);
    const value = field?.uppercase ? String(rawValue).toUpperCase() : rawValue;
    setForm((prev) => ({ ...prev, [name]: value }));
    if (touched[name]) {
      setErrors((prev) => ({ ...prev, [name]: validators[name](value) }));
    }
  };

  const handleBlur = (name) => {
    setTouched((prev) => ({ ...prev, [name]: true }));
    setErrors((prev) => ({ ...prev, [name]: validators[name](form[name]) }));
  };

  const openAgreement = () => {
    setReachedEnd(false);
    setAgreementOpen(true);
  };

  // If the text fits without scrolling there is no "end" to reach.
  const attachAgreementBox = (el) => {
    agreementBoxRef.current = el;
    if (el && el.scrollHeight <= el.clientHeight + 24) setReachedEnd(true);
  };

  const handleAgreementScroll = () => {
    const el = agreementBoxRef.current;
    if (!el || reachedEnd) return;
    if (el.scrollHeight - el.scrollTop - el.clientHeight <= 24) setReachedEnd(true);
  };

  const acceptAgreement = () => {
    setForm((prev) => ({ ...prev, agreed: true }));
    setTouched((prev) => ({ ...prev, agreed: true }));
    setErrors((prev) => ({ ...prev, agreed: '' }));
    setAgreementOpen(false);
    toast({
      title: 'Agreement accepted',
      description: `You accepted version ${AGREEMENT_VERSION}. You can submit your application now.`
    });
  };

  // Ticking the box never accepts directly — it opens the agreement first.
  const handleAgreedChange = (checked) => {
    if (checked && !form.agreed) {
      openAgreement();
      return;
    }
    if (!checked) {
      setForm((prev) => ({ ...prev, agreed: false }));
      setErrors((prev) => ({ ...prev, agreed: validators.agreed(false) }));
    }
  };

  const buildPayload = () => ({
    fullName: form.fullName.trim(),
    phone: normalisePhone(form.phone),
    email: form.email.trim(),
    address1: form.address1.trim(),
    city: form.city.trim(),
    state: form.state.trim(),
    pin: form.pin.replace(/\D/g, ''),
    upiId: form.upiId.trim(),
    bankAccount: form.bankAccount.trim(),
    ifsc: form.ifsc.trim().toUpperCase(),
    aadhaar: form.aadhaar.replace(/\D/g, ''),
    agreementVersion: AGREEMENT_VERSION,
    acceptedAt: new Date().toISOString()
  });

  const sendEmail = async (payload) => {
    const res = await fetch(FORMSUBMIT_ENDPOINT, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Accept: 'application/json'
      },
      body: JSON.stringify({
        _subject: `WPN partner registration — ${payload.fullName}`,
        _template: 'table',
        _captcha: 'false',
        'Full Name': payload.fullName,
        Phone: payload.phone,
        Email: payload.email,
        Address: payload.address1,
        City: payload.city,
        State: payload.state,
        'PIN Code': payload.pin,
        'UPI ID': payload.upiId,
        IFSC: payload.ifsc,
        'Agreement Version': payload.agreementVersion,
        'Accepted At': payload.acceptedAt
      })
    });

    if (!res.ok) {
      const text = await res.text().catch(() => '');
      throw new Error(text || `FormSubmit returned ${res.status}`);
    }

    return res.json().catch(() => ({}));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (submitting) return;

    const { errors: formErrors, firstInvalid, isValid } = validatePartnerForm(form);
    setErrors(formErrors);
    setTouched(
      Object.fromEntries([...FIELDS.map((f) => f.name), 'agreed'].map((name) => [name, true]))
    );

    if (!isValid) {
      if (firstInvalid === 'agreed') {
        openAgreement();
        return;
      }
      const el = fieldRefs.current[firstInvalid];
      if (el?.focus) el.focus();
      else el?.scrollIntoView?.({ behavior: 'smooth', block: 'center' });
      toast({
        title: 'Please fix the highlighted fields',
        description: formErrors[firstInvalid],
        variant: 'destructive'
      });
      return;
    }

    setSubmitting(true);
    const payload = buildPayload();

    // Save and email independently, so one failing doesn't lose the application.
    const [saveResult, emailResult] = await Promise.allSettled([
      api.createPartner(payload),
      sendEmail(payload)
    ]);
    const saved = saveResult.status === 'fulfilled';
    const emailed = emailResult.status === 'fulfilled';
    if (!saved) console.error('Partner dashboard save failed:', saveResult.reason);
    if (!emailed) console.error('Partner email failed:', emailResult.reason);

    setSubmitting(false);

    if (saveResult.reason?.status === 409) {
      toast({
        title: 'Already registered',
        description:
          saveResult.reason.data?.error || 'A partner is already registered with these details.',
        variant: 'destructive'
      });
      return;
    }

    if (saveResult.reason?.status === 400 && saveResult.reason.data?.fields) {
      const fieldErrors = saveResult.reason.data.fields;
      setErrors((prev) => ({ ...prev, ...fieldErrors }));
      toast({
        title: 'Please check your details',
        description: Object.values(fieldErrors)[0],
        variant: 'destructive'
      });
      return;
    }

    if (!saved && !emailed) {
      toast({
        title: 'Submission failed',
        description:
          'We could not reach our servers. Please check your connection and try again, or email contact@gmdstech.com.',
        variant: 'destructive'
      });
      return;
    }

    setSubmitted(true);
    setForm(EMPTY_FORM);
    setTouched({});
    setErrors({});
    toast({
      title: 'Application received',
      description: saved
        ? 'Our team will verify your details and share your referral code shortly.'
        : 'Your details reached our team by email. We will be in touch shortly.'
    });
  };

  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'WebPage',
    name: 'Web2Sales Partner Network — Referral Program',
    url: 'https://web2sales.in/referral-program',
    description: `Earn ${REWARD_AMOUNT} for every website project you refer to Web2Sales. No joining fee, no targets, paid within 7 business days.`,
    publisher: { '@type': 'Organization', name: 'Web2Sales' }
  };

  const showAgreedError = errors.agreed && touched.agreed;

  return (
    <>
      <SEO
        title="Referral Program — Web2Sales Partner Network"
        description={`Join the Web2Sales Partner Network and earn ${REWARD_AMOUNT} for every website project you refer. No joining fee, no targets, no cap on earnings. Paid within 7 business days.`}
        keywords="web2sales referral program, website referral partner india, wpn partner network, earn by referring websites, referral commission india"
        path="/referral-program"
        jsonLd={jsonLd}
      />

      <div className="py-16 lg:py-24">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-10">
            <div className="inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-primary/10 text-primary ring-1 ring-primary/15 mb-5">
              <Handshake className="h-6 w-6" />
            </div>
            <p className="text-xs font-semibold uppercase tracking-[0.22em] text-primary mb-3">
              Web2Sales Partner Network
            </p>
            <h1 className="text-4xl md:text-5xl font-bold tracking-tight text-slate-900">
              Referral Program
            </h1>
            <p className="mt-4 text-slate-600 leading-relaxed">
              Introduce a business that needs a website. When the project is completed and paid for, you earn{' '}
              <span className="font-semibold text-slate-900">{REWARD_AMOUNT}</span>.
            </p>
          </div>

          {submitted ? (
            <div className="rounded-3xl border border-emerald-200 bg-emerald-50/60 p-10 md:p-14 text-center">
              <div className="inline-flex h-14 w-14 items-center justify-center rounded-2xl bg-emerald-100 text-emerald-600 ring-1 ring-emerald-200 mb-5">
                <CircleCheck className="h-7 w-7" />
              </div>
              <h2 className="text-2xl font-bold text-slate-900">Application received</h2>
              <p className="mt-3 text-slate-600 leading-relaxed max-w-md mx-auto">
                Thanks for joining the Web2Sales Partner Network. We'll verify your details and email your unique referral code and dashboard access shortly.
              </p>
              <Button
                type="button"
                onClick={() => {
                  setSubmitted(false);
                  window.scrollTo({ top: 0, behavior: 'smooth' });
                }}
                className="mt-7 rounded-full bg-white border border-slate-300 text-slate-800 hover:bg-slate-50 px-6"
              >
                Register another partner
              </Button>
            </div>
          ) : (
            <div className="rounded-3xl border border-slate-200/70 bg-white p-8 md:p-12 shadow-[0_30px_80px_-50px_rgba(15,23,42,0.2)]">
              <form onSubmit={handleSubmit} noValidate className="space-y-6">
                <div>
                  <h2 className="text-xl md:text-2xl font-bold text-slate-900">Partner Details</h2>
                  <p className="mt-1 text-sm text-slate-600">
                    All fields are required. These are the details we use to pay your rewards, so please double-check them.
                  </p>
                </div>

                <div className="grid gap-5 sm:grid-cols-2">
                  {FIELDS.map((field) => {
                    const hasError = Boolean(errors[field.name] && touched[field.name]);
                    const fullWidth = field.name === 'address1';
                    return (
                      <div key={field.name} className={fullWidth ? 'sm:col-span-2' : undefined}>
                        <Label htmlFor={field.name}>
                          {field.label} <span className="text-rose-500">*</span>
                        </Label>

                        {field.control === 'state-select' ? (
                          <div className="mt-1">
                            <SearchableSelect
                              id={field.name}
                              value={form.state}
                              onChange={(value) => {
                                setForm((prev) => ({ ...prev, state: value }));
                                setTouched((prev) => ({ ...prev, state: true }));
                                setErrors((prev) => ({ ...prev, state: validators.state(value) }));
                              }}
                              onBlur={() => handleBlur('state')}
                              search={searchStates}
                              placeholder={field.placeholder}
                              invalid={hasError}
                              inputRef={{
                                set current(el) {
                                  fieldRefs.current.state = el;
                                },
                                get current() {
                                  return fieldRefs.current.state;
                                }
                              }}
                              ariaDescribedBy={hasError ? `${field.name}-error` : undefined}
                            />
                          </div>
                        ) : (
                          <Input
                            id={field.name}
                            name={field.name}
                            type={field.type}
                            inputMode={field.inputMode}
                            autoComplete={field.autoComplete}
                            placeholder={field.placeholder}
                            value={form[field.name]}
                            onChange={(e) => handleChange(field.name, e.target.value)}
                            onBlur={() => handleBlur(field.name)}
                            ref={(el) => {
                              fieldRefs.current[field.name] = el;
                            }}
                            aria-invalid={hasError}
                            aria-describedby={
                              hasError
                                ? `${field.name}-error`
                                : field.hint
                                  ? `${field.name}-hint`
                                  : undefined
                            }
                            className={`mt-1 ${hasError ? 'border-rose-400 focus:ring-rose-400' : ''}`}
                          />
                        )}

                        {hasError ? (
                          <p
                            id={`${field.name}-error`}
                            className="mt-1.5 flex items-center gap-1.5 text-xs font-medium text-rose-600"
                          >
                            <CircleAlert className="h-3.5 w-3.5 flex-shrink-0" />
                            {errors[field.name]}
                          </p>
                        ) : (
                          field.hint && (
                            <p id={`${field.name}-hint`} className="mt-1.5 text-xs text-slate-500">
                              {field.hint}
                            </p>
                          )
                        )}
                      </div>
                    );
                  })}
                </div>

                <div
                  ref={(el) => {
                    fieldRefs.current.agreed = el;
                  }}
                  className={`rounded-2xl border p-4 transition-colors ${
                    showAgreedError
                      ? 'border-rose-300 bg-rose-50/60'
                      : form.agreed
                        ? 'border-emerald-200 bg-emerald-50/50'
                        : 'border-slate-200 bg-slate-50/70'
                  }`}
                >
                  <div className="flex items-start gap-3">
                    <Checkbox
                      id="agreed"
                      checked={form.agreed}
                      onCheckedChange={handleAgreedChange}
                      aria-describedby="agreed-desc"
                      className="mt-0.5"
                    />
                    <div className="flex-1 min-w-0">
                      <Label
                        htmlFor="agreed"
                        className="text-sm font-semibold leading-snug text-slate-900 cursor-pointer"
                      >
                        I have read and accept the Partner Agreement{' '}
                        <span className="text-rose-500">*</span>
                      </Label>
                      <p id="agreed-desc" className="mt-1 text-xs text-slate-500">
                        {form.agreed
                          ? `Accepted — version ${AGREEMENT_VERSION}.`
                          : 'Ticking this opens the agreement so you can read it in full.'}
                      </p>
                      <div className="mt-2.5 flex flex-wrap items-center gap-x-4 gap-y-1.5">
                        <button
                          type="button"
                          onClick={openAgreement}
                          className="inline-flex items-center gap-1.5 text-xs font-semibold text-primary hover:underline"
                        >
                          <FileText className="h-3.5 w-3.5" />
                          {form.agreed ? 'Read it again' : 'Read the Partner Agreement'}
                        </button>
                        <Link
                          to="/partner-agreement"
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1.5 text-xs font-medium text-slate-500 hover:text-primary"
                        >
                          <ExternalLink className="h-3 w-3" />
                          Open as a page
                        </Link>
                      </div>
                    </div>
                  </div>
                  {showAgreedError && (
                    <p className="mt-2 flex items-center gap-1.5 text-xs font-medium text-rose-600">
                      <CircleAlert className="h-3.5 w-3.5 flex-shrink-0" />
                      {errors.agreed}
                    </p>
                  )}
                </div>

                <div className="flex items-start gap-2.5 rounded-2xl border border-slate-200 bg-slate-50/70 p-4 text-xs text-slate-600">
                  <ShieldCheck className="h-4 w-4 flex-shrink-0 text-primary mt-0.5" />
                  <p className="leading-relaxed">
                    Your details are used solely to verify your enrolment and transfer referral rewards, and are handled in line with our{' '}
                    <a href="/privacy" className="text-primary hover:underline font-medium">
                      Privacy Policy
                    </a>{' '}
                    and the Digital Personal Data Protection Act, 2023.
                  </p>
                </div>

                <Button
                  type="submit"
                  disabled={submitting}
                  className="w-full bg-primary hover:bg-primary/90 text-primary-foreground font-semibold py-6 rounded-full shadow-lg shadow-primary/20 transition-all hover:shadow-primary/30 hover:-translate-y-0.5 disabled:opacity-60 disabled:hover:translate-y-0"
                >
                  {submitting ? (
                    <>
                      <LoaderCircle className="mr-2 h-4 w-4 animate-spin" />
                      Submitting...
                    </>
                  ) : (
                    <>
                      <Send className="mr-2 h-4 w-4" />
                      Submit application
                    </>
                  )}
                </Button>

                <p className="text-xs text-slate-500 text-center">
                  Questions? Email{' '}
                  <a
                    href="mailto:contact@gmdstech.com"
                    className="text-primary hover:underline font-medium"
                  >
                    contact@gmdstech.com
                  </a>{' '}
                  or call +91 85951 13841.
                </p>
              </form>
            </div>
          )}
        </div>
      </div>

      <Dialog open={agreementOpen} onOpenChange={setAgreementOpen}>
        <DialogContent className="max-w-2xl p-0 gap-0 max-h-[88vh] flex flex-col">
          <DialogHeader className="px-6 pt-6 pb-4 border-b border-slate-200">
            <DialogTitle className="text-xl font-bold text-slate-900 pr-8">
              Web2Sales Partner Agreement
            </DialogTitle>
            <DialogDescription className="text-sm text-slate-600">
              Version {AGREEMENT_VERSION} — scroll to the end to accept.
            </DialogDescription>
          </DialogHeader>

          <div className="relative flex-1 min-h-0">
            <div
              ref={attachAgreementBox}
              onScroll={handleAgreementScroll}
              tabIndex={0}
              role="region"
              aria-label="Partner Agreement text"
              className="h-full max-h-[52vh] overflow-y-auto px-6 py-5 text-sm leading-relaxed text-slate-700 focus:outline-none focus:ring-2 focus:ring-inset focus:ring-primary/40"
            >
              <PartnerAgreementContent showMasthead={false} />
            </div>
            {!reachedEnd && (
              <div className="pointer-events-none absolute inset-x-0 bottom-0 flex items-end justify-center bg-gradient-to-t from-white via-white/85 to-transparent pb-2 pt-10">
                <span className="inline-flex items-center gap-1.5 rounded-full bg-slate-900/85 px-3 py-1 text-[11px] font-semibold text-white">
                  <ArrowDown className="h-3 w-3" />
                  Scroll to the end to accept
                </span>
              </div>
            )}
          </div>

          <div className="flex flex-col-reverse sm:flex-row sm:justify-end gap-2 px-6 py-4 border-t border-slate-200 bg-slate-50/70">
            <Button
              type="button"
              variant="ghost"
              onClick={() => setAgreementOpen(false)}
              className="rounded-full border border-slate-300 bg-white px-5 text-sm font-semibold text-slate-700 hover:bg-slate-50"
            >
              Close
            </Button>
            <Button
              type="button"
              onClick={acceptAgreement}
              disabled={!reachedEnd}
              className="rounded-full bg-primary hover:bg-primary/90 px-6 text-sm font-semibold text-primary-foreground disabled:opacity-50 disabled:cursor-not-allowed"
            >
              <CircleCheck className="mr-2 h-4 w-4" />I agree and accept
            </Button>
          </div>
        </DialogContent>
      </Dialog>
    </>
  );
};

export default ReferralProgramPage;
