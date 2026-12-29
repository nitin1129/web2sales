import React, { Suspense, lazy, useState } from 'react';
import { Helmet } from 'react-helmet';
import { Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowRight, CheckCircle, TrendingUp, Zap, Sparkles, ShieldCheck, Gauge } from 'lucide-react';
import StatCounter from '@/components/StatCounter.jsx';
import Starfield from '@/components/Starfield.jsx';
import PricingCard from '@/components/PricingCard.jsx';
import { BookCallButton, FinalCta, WhatsAppUsButton } from '@/components/Cta.jsx';
import { Tilt } from '@/components/Motion.jsx';
import { ServiceVisual } from '@/components/ServiceVisual.jsx';
import { Section, StepGrid } from '@/components/PageSections.jsx';
import { CaseStudyCard, TestimonialCard } from '@/components/Proof.jsx';
import { STARTER_IDS } from '@/data/offers.js';
import { GROUPS, SERVICES, groupHref } from '@/data/services.js';
import { CASE_STUDIES, TESTIMONIALS } from '@/data/work.js';
import { toneOf } from '@/lib/tones.js';
import { ALL_INDUSTRIES } from '@/lib/tracks.js';

// Loaded separately, so it doesn't slow the first screen.
const PlanBuilder = lazy(() => import('@/components/PlanBuilder.jsx'));

const stats = [
  { to: 100, suffix: '+', label: 'Websites Optimized' },
  { to: 3, suffix: '×', label: 'Average Conversion Increase' },
  { stat: '24/7', label: 'Lead Generation Automation' }
];

const link = (slug, label) => ({ to: SERVICES[slug].href, label });
const funnelSteps = [
  {
    title: 'Found on Google',
    text: 'People nearby see you when they search.',
    links: [
      link('google-business-profile', 'Google Business Profile'),
      link('seo-blog-writing', 'SEO'),
      link('google-meta-ads', 'Ads')
    ]
  },
  {
    title: 'Enquiry',
    text: 'Your site answers questions and collects details.',
    links: [link('lead-generating-website', 'Website'), link('ai-chatbot', 'Chatbot')]
  },
  {
    title: 'Booked',
    text: 'They pick a slot and get reminders.',
    links: [link('whatsapp-booking', 'WhatsApp booking')]
  },
  {
    title: 'Review',
    text: 'Happy customers bring the next ones.',
    links: [link('review-management', 'Review management')]
  }
];

const HomePage = () => {
  const [activeSolution, setActiveSolution] = useState(0);
  const outcome = GROUPS[activeSolution];

  const painPoints = [
    {
      icon: TrendingUp,
      title: 'Low Conversion Rates',
      description: 'Your website gets traffic, but visitors leave without taking action. No inquiries, no sales.'
    },
    {
      icon: Zap,
      title: 'Missing Lead Capture',
      description: 'You have no system to capture visitor information, losing potential customers forever.'
    },
    {
      icon: CheckCircle,
      title: 'Zero SEO Visibility',
      description: 'Your website is invisible on Google. No organic traffic means no free leads or sales.'
    },
    {
      icon: Gauge,
      title: 'Slow Performance',
      description: 'Every extra second of load time loses 20% of your visitors before they even see your offer.'
    }
  ];

  const howItWorks = [
    {
      title: 'Audit & Strategy',
      text: 'We analyze your current website performance, identify conversion blockers, and create a strategic roadmap for improvement.'
    },
    {
      title: 'Optimize & Build',
      text: 'We redesign your website with conversion-focused elements, lead capture forms, and SEO optimization to attract and convert visitors.'
    },
    {
      title: 'Drive Traffic & Convert',
      text: 'Through strategic SEO content and ongoing optimization, we drive qualified traffic that converts into paying customers.'
    }
  ];

  const faqs = [
    {
      q: 'How long does a typical website project take?',
      a: 'Most business websites launch within 10 days. Complex projects with custom integrations take 3-4 weeks. Our audit reports are delivered within 5 business days.'
    },
    {
      q: 'Do I own the website and code after it’s built?',
      a: 'Yes — on final payment the site, code, design files, and hosting accounts are fully transferred to you. No lock-in, no ongoing fees.'
    },
    {
      q: 'What if I already have a website?',
      a: 'Start with our Website Audit. We pinpoint the exact blockers costing you conversions and hand you a prioritized fix list — whether we build it or your team does.'
    },
    {
      q: 'How do you measure success?',
      a: 'We track conversion rate, qualified leads, bounce rate, Core Web Vitals, and keyword rankings. You get a monthly report showing the numbers that actually move revenue.'
    }
  ];

  return (
    <>
      <Helmet>
        <title>Web2Sales — Turn Your Website Into a 24×7 Sales Machine | GMDS Technologies</title>
        <meta
          name="description"
          content="Stop losing customers to poorly designed websites. Web2Sales transforms your business website into a lead-generating sales machine with proven conversion strategies."
        />
      </Helmet>

      {/* Hero Section */}
      <section className="page-hero relative">
        <Starfield />

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 lg:py-28">
          <div className="grid gap-16 lg:grid-cols-[1.1fr_0.9fr] items-center">
            <div>
              <motion.span
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5 }}
                className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/10 px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.22em] text-accent backdrop-blur-sm"
              >
                <Sparkles className="h-3.5 w-3.5" />
                Websites that pay for themselves
              </motion.span>
              <motion.h1
                initial={false}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.7, delay: 0.05 }}
                className="mt-6 text-4xl font-bold tracking-tight text-white sm:text-5xl lg:text-6xl xl:text-7xl leading-[1.05]"
              >
                Your best salesperson should be your{' '}
                <span className="text-gradient">website</span>.
              </motion.h1>
              <motion.p
                initial={false}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.7, delay: 0.15 }}
                className="mt-6 max-w-xl text-lg leading-8 text-slate-300"
              >
                We engineer conversion-first websites that load in under a second, speak directly to
                your buyer, and turn strangers into qualified leads — while you sleep, eat, or ship
                the next thing.
              </motion.p>
              <motion.div
                initial={{ opacity: 0, y: 24 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.7, delay: 0.25 }}
                className="mt-10 flex flex-col gap-3 sm:flex-row sm:items-center"
              >
                <BookCallButton />
                <Link to="/pricing" className="btn-ghost-light">
                  See pricing
                </Link>
              </motion.div>

              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.7, delay: 0.4 }}
                className="mt-10 flex flex-wrap items-center gap-x-6 gap-y-3 text-sm text-slate-400"
              >
                <div className="flex items-center gap-2">
                  <CheckCircle className="h-4 w-4 text-accent" />
                  Sub-second load time
                </div>
                <div className="flex items-center gap-2">
                  <CheckCircle className="h-4 w-4 text-accent" />
                  SEO-ready on day one
                </div>
                <div className="flex items-center gap-2">
                  <CheckCircle className="h-4 w-4 text-accent" />
                  Owned code, no lock-in
                </div>
              </motion.div>
            </div>

            {/* Browser-mockup visual */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.3 }}
              className="relative"
            >
              <motion.div
                animate={{ y: [0, -10, 0] }}
                transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }}
                className="absolute -top-10 -right-10 h-48 w-48 rounded-full bg-accent/30 blur-3xl"
              />
              <motion.div
                animate={{ y: [0, 8, 0] }}
                transition={{ duration: 7, repeat: Infinity, ease: 'easeInOut', delay: 1 }}
                className="absolute -bottom-10 -left-10 h-48 w-48 rounded-full bg-primary/50 blur-3xl"
              />

              <Tilt className="relative rounded-[1.75rem] border border-white/15 bg-slate-900/80 backdrop-blur-xl shadow-[0_40px_120px_-40px_rgba(0,0,0,0.7)]">
                {/* browser chrome */}
                <div className="flex items-center justify-between gap-3 px-5 py-3.5 border-b border-white/10">
                  <div className="flex items-center gap-1.5">
                    <span className="h-2.5 w-2.5 rounded-full bg-white/25" />
                    <span className="h-2.5 w-2.5 rounded-full bg-white/25" />
                    <span className="h-2.5 w-2.5 rounded-full bg-white/25" />
                  </div>
                  <div className="flex-1 max-w-[220px] rounded-full bg-white/5 border border-white/10 px-3 py-1 text-center">
                    <span className="text-[11px] font-mono text-slate-400">
                      yourbusiness.com
                    </span>
                  </div>
                  <div className="flex items-center gap-1">
                    <span className="relative inline-flex h-2 w-2">
                      <motion.span
                        animate={{ scale: [1, 2, 1], opacity: [0.6, 0, 0.6] }}
                        transition={{ duration: 1.8, repeat: Infinity, ease: 'easeOut' }}
                        className="absolute inset-0 rounded-full bg-violet-400"
                      />
                      <span className="relative inline-flex h-2 w-2 rounded-full bg-violet-400 shadow-[0_0_10px_rgba(52,211,153,0.8)]" />
                    </span>
                    <span className="text-[10px] font-semibold uppercase tracking-wider text-violet-300">
                      Live
                    </span>
                  </div>
                </div>

                {/* browser body */}
                <div className="p-6 space-y-5">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="eyebrow-light">Launch report</p>
                      <p className="mt-1.5 text-2xl font-bold text-white">Your site, scored</p>
                    </div>
                    <span className="inline-flex items-center gap-1.5 rounded-full bg-violet-400/10 border border-violet-400/20 px-3 py-1 text-[11px] font-semibold text-violet-300">
                      <ShieldCheck className="h-3 w-3" /> A+ grade
                    </span>
                  </div>

                  {/* Score bars */}
                  <div className="rounded-2xl border border-white/10 bg-white/[0.03] p-5 space-y-3.5">
                    {[
                      { label: 'Performance', score: 98, color: 'from-emerald-400 to-accent' },
                      { label: 'SEO', score: 100, color: 'from-accent to-primary' },
                      { label: 'Accessibility', score: 96, color: 'from-primary to-fuchsia-400' },
                      { label: 'Best practices', score: 100, color: 'from-fuchsia-400 to-rose-400' },
                    ].map((row, i) => (
                      <div key={row.label}>
                        <div className="flex items-center justify-between text-[11px] mb-1.5">
                          <span className="text-slate-300 font-medium">{row.label}</span>
                          <span className="font-mono font-semibold text-white tabular-nums">
                            <StatCounter to={row.score} duration={1.2} />
                          </span>
                        </div>
                        <div className="h-1.5 rounded-full bg-white/10 overflow-hidden">
                          <motion.div
                            initial={{ width: 0 }}
                            animate={{ width: `${row.score}%` }}
                            transition={{ duration: 1.1, delay: 0.5 + i * 0.12, ease: 'easeOut' }}
                            className={`h-full bg-gradient-to-r ${row.color} rounded-full`}
                          />
                        </div>
                      </div>
                    ))}
                  </div>

                  {/* stat tiles */}
                  <div className="grid grid-cols-2 gap-3">
                    <div className="rounded-2xl border border-white/10 bg-white/[0.03] p-4">
                      <p className="text-[10px] font-semibold uppercase tracking-wider text-slate-400">
                        Largest paint
                      </p>
                      <p className="mt-1.5 text-xl font-bold text-white">0.6s</p>
                      <p className="mt-0.5 text-[11px] text-violet-300">↓ from 3.2s</p>
                    </div>
                    <div className="rounded-2xl border border-white/10 bg-white/[0.03] p-4">
                      <p className="text-[10px] font-semibold uppercase tracking-wider text-slate-400">
                        Bundle size
                      </p>
                      <p className="mt-1.5 text-xl font-bold text-white">48 kB</p>
                      <p className="mt-0.5 text-[11px] text-violet-300">↓ 84% smaller</p>
                    </div>
                  </div>

                  {/* status row */}
                  <div className="flex items-center gap-3 rounded-2xl border border-white/10 bg-white/[0.03] px-4 py-3">
                    <span className="inline-flex flex-shrink-0 h-6 w-6 items-center justify-center rounded-full bg-violet-400/15 text-violet-300 ring-1 ring-violet-400/30">
                      <CheckCircle className="h-3.5 w-3.5" />
                    </span>
                    <div className="min-w-0 flex-1">
                      <p className="text-xs text-slate-300 truncate">
                        All pages pass <span className="text-white font-semibold">Core Web Vitals</span>
                      </p>
                    </div>
                    <span className="text-[10px] font-mono text-slate-500 flex-shrink-0">mobile · desktop</span>
                  </div>
                </div>
              </Tilt>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Trust strip */}
      <section aria-label="Results" className="border-b border-slate-200/70 bg-white">
        <dl className="max-w-7xl mx-auto grid gap-6 px-4 py-10 text-center sm:grid-cols-3 sm:px-6 lg:px-8">
          {stats.map((item) => (
            <div key={item.label} className="flex flex-col-reverse">
              <dt className="mt-1 text-sm text-slate-600">{item.label}</dt>
              <dd className="bg-gradient-to-br from-primary to-violet-400 bg-clip-text text-5xl font-bold text-transparent">{item.stat || <StatCounter to={item.to} suffix={item.suffix} />}</dd>
            </div>
          ))}
        </dl>
        <div aria-hidden className="overflow-hidden border-t border-slate-200/70 py-5 [mask-image:linear-gradient(to_right,transparent,black_12%,black_88%,transparent)]">
          <div className="marquee flex w-max animate-[marquee_45s_linear_infinite] hover:[animation-play-state:paused]">
            {[0, 1].map((copy) =>
              Object.values(SERVICES).map(({ slug, name, icon: Icon }) => (
                <span key={slug + copy} className="flex items-center gap-2.5 whitespace-nowrap px-7 font-semibold text-slate-500">
                  <Icon className="h-5 w-5 text-primary" />
                  {name}
                </span>
              ))
            )}
          </div>
        </div>
      </section>

      {/* The problem */}
      <section className="py-16 lg:py-24">
        <div className="max-w-7xl mx-auto grid gap-12 px-4 sm:px-6 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16 lg:px-8">
          <div className="lg:sticky lg:top-32 lg:self-start">
            <span className="eyebrow">The problem</span>
            <h2 className="section-heading mt-3 text-balance">Why most websites don't generate business</h2>
            <p className="section-copy mt-5">
              These critical mistakes are quietly costing you customers and revenue every single day.
            </p>
            <Link to="/services/website-audit" className="btn-secondary mt-8">
              Find out what yours is missing
              <ArrowRight className="ml-2 h-4 w-4" />
            </Link>
          </div>
          <ul className="grid gap-5 sm:grid-cols-2">
            {painPoints.map((point, index) => {
              const Icon = point.icon;
              return (
                <li
                  key={point.title}
                  data-spot
                  className={`relative rounded-[1.75rem] border border-violet-100 bg-gradient-to-br from-violet-50 via-white to-white p-7 shadow-[0_18px_50px_-38px_rgba(190,18,60,0.5)] transition-transform duration-300 hover:-translate-y-1.5 ${
                    index % 2 ? 'sm:translate-y-8 sm:hover:translate-y-6' : ''
                  }`}
                >
                  <span className="inline-flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br from-violet-500 to-violet-500 text-white shadow-lg shadow-violet-500/25">
                    <Icon className="h-7 w-7" />
                  </span>
                  <h3 className="mt-6 text-xl font-bold text-slate-900">{point.title}</h3>
                  <p className="mt-2 leading-relaxed text-slate-600">{point.description}</p>
                </li>
              );
            })}
          </ul>
        </div>
      </section>

      {/* Pick your outcome */}
      <section className="border-y border-violet-100 bg-gradient-to-b from-[#f3effa] to-white py-16 lg:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-3xl text-center">
            <span className="eyebrow">Solutions</span>
            <h2 className="section-heading mt-3 text-balance">
              Pick the outcome that <span className="text-primary">moves your business</span>.
            </h2>
            <p className="mt-5 text-lg text-slate-600">
              Choose the result you want. Each one shows the services that get you there.
            </p>
          </div>

          <div role="tablist" aria-label="Outcomes" className="mt-12 grid grid-cols-2 gap-3 lg:grid-cols-4">
            {GROUPS.map((group, index) => {
              const Icon = group.icon;
              const active = activeSolution === index;
              return (
                <button
                  key={group.slug}
                  type="button"
                  role="tab"
                  id={`tab-${group.slug}`}
                  aria-selected={active}
                  aria-controls="outcome-panel"
                  onClick={() => setActiveSolution(index)}
                  className={`flex flex-col items-start gap-3 rounded-2xl border p-4 text-left transition-all duration-300 sm:flex-row sm:items-center ${
                    active
                      ? 'relative border-transparent bg-white shadow-[0_20px_45px_-25px_rgba(76,61,143,0.6)]'
                      : 'border-slate-200 bg-white/60 hover:bg-white hover:shadow-lg'
                  }`}
                >
                  {active && (
                    <motion.span
                      layoutId="outcome-ring"
                      transition={{ type: 'spring', stiffness: 350, damping: 32 }}
                      className="absolute inset-0 rounded-2xl ring-2 ring-primary"
                    />
                  )}
                  <span className={`inline-flex h-11 w-11 flex-shrink-0 items-center justify-center rounded-xl ${toneOf(group.slug).icon}`}>
                    <Icon className="h-5 w-5" />
                  </span>
                  <span className="font-bold text-slate-900">{group.name}</span>
                </button>
              );
            })}
          </div>

          <AnimatePresence mode="wait">
            <motion.div
              key={outcome.slug}
              id="outcome-panel"
              role="tabpanel"
              aria-labelledby={`tab-${outcome.slug}`}
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.22 }}
              className="dark-section mt-6 rounded-[2.25rem] shadow-[0_50px_100px_-50px_rgba(76,61,143,0.9)]"
            >
              <div className="grid items-center gap-12 p-7 sm:p-10 lg:grid-cols-[1.1fr_0.9fr] lg:p-14">
                <div>
                  <h3 className="text-3xl font-bold tracking-tight md:text-4xl">{outcome.name}.</h3>
                  <p className="mt-4 text-lg text-slate-300">{outcome.promise}</p>
                  <ul className="mt-8 space-y-3">
                    {outcome.services.map((slug) => (
                      <li key={slug}>
                        <Link
                          to={SERVICES[slug].href}
                          className="group flex items-center gap-3 rounded-2xl border border-white/10 bg-white/5 px-4 py-3 font-semibold transition-colors hover:bg-white/15"
                        >
                          <CheckCircle className="h-5 w-5 flex-shrink-0 text-violet-300" />
                          {SERVICES[slug].name}
                          <ArrowRight className="ml-auto h-4 w-4 flex-shrink-0 opacity-50 transition-transform group-hover:translate-x-1" />
                        </Link>
                      </li>
                    ))}
                  </ul>
                  <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                    <Link to={groupHref(outcome.slug)} className="btn-primary">
                      See {outcome.name} services
                    </Link>
                    <BookCallButton className="btn-ghost-light" />
                  </div>
                </div>
                <div className="hidden lg:block">
                  <ServiceVisual slug={outcome.services[0]} />
                </div>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </section>

      {/* One partner for the whole funnel */}
      <Section
        tone="dark"
        eyebrow="Start to finish"
        title="One partner for the whole funnel"
        copy="From the first search to the five-star review, one team looks after every step."
      >
        <StepGrid steps={funnelSteps} dark />
      </Section>

      {/* Starter offers */}
      <Section tone="tint" eyebrow="Starter offers" title="Pick a place to start">
        <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-4">
          {[...STARTER_IDS, 'clinic-growth-package'].map((id) => (
            <PricingCard
              key={id}
              offerId={id}
              learnMore
              highlight={id === 'clinic-growth-package'}
              badge={id === 'clinic-growth-package' ? 'For clinics' : undefined}
            />
          ))}
        </div>
        <p className="mt-10 flex flex-wrap items-center gap-x-8 gap-y-4">
          <a href="#plan" className="btn-primary">
            Build your own plan
            <ArrowRight className="ml-2 h-4 w-4" />
          </a>
          <Link to="/pricing" className="inline-flex items-center gap-2 font-semibold text-primary hover:underline">
            See all prices
            <ArrowRight className="h-4 w-4" />
          </Link>
        </p>
      </Section>

      {/* Interactive plan builder */}
      <Section
        id="plan"
        eyebrow="Build your plan"
        title="Tap what you need. See the price."
        copy="Mix any services and watch the total change. If a bundle is cheaper, we’ll tell you."
      >
        <Suspense fallback={<div className="min-h-[40rem]" />}>
          <PlanBuilder />
        </Suspense>
      </Section>
      {/* Industries */}
      <Section eyebrow="Industries" title="Made for businesses like yours">
        <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {ALL_INDUSTRIES.map((industry) => {
            const Icon = industry.icon;
            const lead = industry.slug === 'healthcare';
            return (
              <li key={industry.slug} className={lead ? 'sm:col-span-2' : ''}>
                <Link
                  to={industry.href}
                  className={`group flex h-full flex-col rounded-[1.75rem] p-7 transition-all duration-300 hover:-translate-y-1.5 ${
                    lead
                      ? 'dark-section shadow-[0_30px_70px_-35px_rgba(76,61,143,0.8)]'
                      : 'border border-slate-200/80 bg-white shadow-[0_18px_50px_-38px_rgba(15,23,42,0.4)] hover:border-violet-300'
                  }`}
                >
                  <span className="flex items-center justify-between gap-3">
                    <span className="inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br from-violet-500 to-[#4b3d8f] text-white shadow-lg shadow-violet-900/25">
                      <Icon className="h-6 w-6" />
                    </span>
                    {lead && (
                      <span className="rounded-full bg-violet-300 px-3 py-1 text-xs font-bold text-violet-950">
                        Clinic Growth Package
                      </span>
                    )}
                  </span>
                  <span className={`mt-6 font-bold ${lead ? 'text-2xl text-white' : 'text-lg text-slate-900'}`}>
                    {industry.label}
                  </span>
                  <span className={`mt-1.5 ${lead ? 'text-slate-300' : 'text-sm text-slate-600'}`}>{industry.tagline}.</span>
                </Link>
              </li>
            );
          })}
        </ul>
      </Section>

      {/* Proof */}
      <Section
        eyebrow="Proof it works"
        title="Founders who stopped settling for pretty websites."
        copy="Real teams, real revenue. Here's what they say after switching to a conversion-focused site."
      >
        <div className="grid gap-6 md:grid-cols-3">
          {TESTIMONIALS.slice(0, 3).map((t) => (
            <TestimonialCard key={t.name} testimonial={t} />
          ))}
        </div>
        <div className="mt-6 grid gap-6 md:grid-cols-2">
          {CASE_STUDIES.slice(0, 2).map((c) => (
            <CaseStudyCard key={c.slug} slug={c.slug} />
          ))}
        </div>
        <p className="mt-10">
          <Link to="/work" className="inline-flex items-center gap-2 font-semibold text-primary hover:underline">
            See our work
            <ArrowRight className="h-4 w-4" />
          </Link>
        </p>
      </Section>

      {/* How we work */}
      <Section
        tone="tint"
        eyebrow="The method"
        title="How Web2Sales works"
        copy="Our proven 3-step system turns your website into a lead-generating machine."
      >
        <StepGrid steps={howItWorks} />
        <p className="mt-10">
          <Link to="/process" className="inline-flex items-center gap-2 font-semibold text-primary hover:underline">
            See the full process
            <ArrowRight className="h-4 w-4" />
          </Link>
        </p>
      </Section>

      {/* FAQ */}
      <section className="py-16 lg:py-24">
        <div className="max-w-7xl mx-auto grid gap-10 px-4 sm:px-6 lg:grid-cols-[0.7fr_1.3fr] lg:gap-16 lg:px-8">
          <div>
            <span className="eyebrow">Frequently asked</span>
            <h2 className="section-heading mt-3">Answers before you ask.</h2>
            <p className="mt-5 text-lg text-slate-600">Can’t find yours? Message us and we’ll reply on WhatsApp.</p>
            <WhatsAppUsButton className="btn-secondary mt-7" />
          </div>
          <div className="space-y-4">
            {faqs.map((f, i) => (
              <details
                key={f.q}
                open={i === 0}
                className="group rounded-[1.5rem] border border-slate-200/80 bg-white p-6 shadow-[0_18px_50px_-40px_rgba(15,23,42,0.4)] open:border-violet-300"
              >
                <summary className="flex cursor-pointer list-none items-center justify-between gap-4 text-lg font-bold text-slate-900">
                  {f.q}
                  <span
                    aria-hidden
                    className="flex h-9 w-9 flex-shrink-0 items-center justify-center rounded-full bg-primary/10 text-xl leading-none text-primary transition-all group-open:rotate-45 group-open:bg-primary group-open:text-white"
                  >
                    +
                  </span>
                </summary>
                <p className="mt-4 max-w-2xl leading-relaxed text-slate-600">{f.a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      <FinalCta title="Ready to turn your website into a sales machine?" />
    </>
  );
};

export default HomePage;
