import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Star } from 'lucide-react';
import { getCaseStudy } from '@/data/work.js';
import { getService } from '@/data/services.js';

/** Screenshot of the client's live site in a browser frame. */
export const SiteShot = ({ study, className = '' }) => (
  <div className={`overflow-hidden rounded-2xl border border-slate-200 bg-slate-100 shadow-lg ${className}`}>
    <div aria-hidden className="flex items-center gap-1.5 px-3 py-2">
      <span className="h-2 w-2 rounded-full bg-violet-400" />
      <span className="h-2 w-2 rounded-full bg-violet-400" />
      <span className="h-2 w-2 rounded-full bg-violet-400" />
      <span className="ml-2 text-xs text-slate-600">{study.site.label}</span>
    </div>
    <img
      src={`/client-sites/${study.slug}.webp`}
      alt={`Home page of ${study.site.label}`}
      width="1280"
      height="800"
      loading="lazy"
      className="w-full transition-transform duration-700 group-hover:scale-[1.03]"
    />
  </div>
);

/** `wide` puts the screenshot beside the text, for a project shown on its own. */
export const CaseStudyThumb = ({ slug }) => {
  const study = getCaseStudy(slug);
  return (
    <Link to={`/work/${slug}`} data-reveal className="group relative block overflow-hidden rounded-[1.75rem] border border-slate-200/80 bg-white p-3 card-hover">
      <div className="h-52 overflow-hidden rounded-2xl">
        <SiteShot study={study} className="border-0 shadow-none" />
      </div>
      <span className="flex items-center justify-between gap-3 px-3 pb-2 pt-4">
        <span>
          <span className="block font-bold text-slate-900">{study.client}</span>
          <span className="block text-sm text-slate-600">{study.subtitle}</span>
        </span>
        <ArrowRight className="h-5 w-5 flex-shrink-0 text-primary transition-transform group-hover:translate-x-1" />
      </span>
    </Link>
  );
};

export const CaseStudyCard = ({ slug, wide = false }) => {
  const study = getCaseStudy(slug);
  const Icon = study.icon;
  return (
    <article
      className={`group h-full rounded-[1.75rem] border border-slate-200/80 bg-white p-5 sm:p-6 text-slate-900 card-hover ${
        wide ? 'grid items-center gap-8 lg:grid-cols-[1.2fr_1fr] lg:gap-12 lg:p-8' : 'flex flex-col'
      }`}
    >
      <SiteShot study={study} />
      <div className={wide ? '' : 'mt-6 flex flex-1 flex-col'}>
      <div className="flex items-center gap-4">
        <span className="inline-flex h-12 w-12 flex-shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br from-primary to-[#3d3175] text-white">
          <Icon className="h-6 w-6" />
        </span>
        <div>
          <p className="text-xs font-semibold uppercase tracking-wider text-primary">
            {study.industryLabel}
            {study.ownProduct && ' · Our own product'}
          </p>
          <h3 className="text-lg font-bold text-slate-900">{study.client}</h3>
        </div>
      </div>
      <p className="mt-4 text-slate-600 leading-relaxed">{study.summary}</p>
      <p className="mt-3 flex-1 font-medium text-slate-900 leading-relaxed">{study.resultLine}</p>
      {study.services.length > 0 && (
        <p className="mt-4 flex flex-wrap gap-2">
          {study.services.map((s) => (
            <span key={s} className="rounded-full bg-primary/10 px-3 py-1 text-xs font-semibold text-primary">
              {getService(s).name}
            </span>
          ))}
        </p>
      )}
      <Link
        to={`/work/${slug}`}
        aria-label={`See the project: ${study.client}`}
        className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-primary group-hover:gap-2 transition-all"
      >
        See the project
        <ArrowRight className="h-4 w-4" />
      </Link>
      </div>
    </article>
  );
};

export const TestimonialCard = ({ testimonial: t }) => (
  <figure className="relative flex h-full flex-col overflow-hidden rounded-[1.75rem] border border-violet-100 bg-gradient-to-br from-violet-50 via-white to-white p-8 shadow-[0_18px_50px_-38px_rgba(76,61,143,0.6)] transition-transform duration-300 hover:-translate-y-1.5">
    <span aria-hidden className="absolute -top-3 right-6 select-none font-serif text-[8rem] leading-none text-violet-200/70">
      ”
    </span>
    <div className="flex items-center gap-0.5 text-amber-400" role="img" aria-label={`${t.rating} out of 5 stars`}>
      {[...Array(t.rating)].map((_, i) => (
        <Star key={i} className="h-4 w-4 fill-current" />
      ))}
    </div>
    <blockquote className="relative mt-6 flex-1 text-lg text-slate-800 leading-relaxed">{t.quote}</blockquote>
    <figcaption className="mt-6 flex items-center gap-3 pt-5 border-t border-slate-200/70">
      {t.photo ? (
        <img src={t.photo} alt="" className="h-10 w-10 rounded-full object-cover" loading="lazy" />
      ) : (
        <span
          aria-hidden
          className="h-12 w-12 rounded-full bg-gradient-to-br from-violet-500 to-[#4b3d8f] text-white font-bold flex items-center justify-center"
        >
          {t.name.split(' ').map((n) => n[0]).join('')}
        </span>
      )}
      <span>
        <span className="block text-sm font-semibold text-slate-900">{t.name}</span>
        <span className="block text-xs text-slate-500">{t.role}</span>
      </span>
    </figcaption>
    {t.caseStudy && (
      <Link to={`/work/${t.caseStudy}`} className="mt-4 text-sm font-semibold text-primary hover:underline">
        Read the case study
      </Link>
    )}
  </figure>
);
