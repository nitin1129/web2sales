import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Star } from 'lucide-react';
import { getCaseStudy } from '@/data/work.js';
import { getService } from '@/data/services.js';

export const CaseStudyCard = ({ slug }) => {
  const study = getCaseStudy(slug);
  const Icon = study.icon;
  return (
    <article className="group flex h-full flex-col rounded-3xl border border-slate-200/70 bg-white p-7 card-hover">
      <div className="flex items-center gap-4">
        <span className="inline-flex h-12 w-12 flex-shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br from-primary to-[#3d3175] text-white">
          <Icon className="h-6 w-6" />
        </span>
        <div>
          <p className="text-xs font-semibold uppercase tracking-wider text-primary">{study.industryLabel}</p>
          <h3 className="text-lg font-bold text-slate-900">{study.client}</h3>
        </div>
      </div>
      <p className="mt-4 text-sm text-slate-600 leading-relaxed">{study.summary}</p>
      <p className="mt-3 flex-1 text-sm font-medium text-slate-900 leading-relaxed">{study.resultLine}</p>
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
    </article>
  );
};

export const TestimonialCard = ({ testimonial: t }) => (
  <figure className="relative flex h-full flex-col rounded-3xl border border-slate-200/70 bg-gradient-to-b from-white to-slate-50 p-8 shadow-[0_16px_40px_-30px_rgba(15,23,42,0.25)]">
    <div className="flex items-center gap-0.5 text-amber-400" role="img" aria-label={`${t.rating} out of 5 stars`}>
      {[...Array(t.rating)].map((_, i) => (
        <Star key={i} className="h-4 w-4 fill-current" />
      ))}
    </div>
    <blockquote className="mt-5 flex-1 text-slate-800 leading-relaxed">{t.quote}</blockquote>
    <figcaption className="mt-6 flex items-center gap-3 pt-5 border-t border-slate-200/70">
      {t.photo ? (
        <img src={t.photo} alt="" className="h-10 w-10 rounded-full object-cover" loading="lazy" />
      ) : (
        <span
          aria-hidden
          className="h-10 w-10 rounded-full bg-gradient-to-br from-primary to-accent text-white font-bold flex items-center justify-center"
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
