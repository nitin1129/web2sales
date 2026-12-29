import React from 'react';
import { Link, Navigate, useParams } from 'react-router-dom';
import { CheckCircle, ExternalLink } from 'lucide-react';
import SEO from '@/components/SEO.jsx';
import { BookCallButton, FinalCta } from '@/components/Cta.jsx';
import { DraftBadge, PageHero, Section, ServiceCard } from '@/components/PageSections.jsx';
import { SiteShot, TestimonialCard } from '@/components/Proof.jsx';
import { getCaseStudy } from '@/data/work.js';
import { SHOW_DRAFTS } from '@/lib/drafts.js';

/** Shows a section when it has content; on staging, a reminder of what is missing. */
const Optional = ({ has, optional, eyebrow, title, missing, children }) => {
  if (!has && (optional || !SHOW_DRAFTS)) return null;
  return (
    <Section eyebrow={eyebrow} title={title}>
      {has ? children : <DraftBadge>{missing}</DraftBadge>}
    </Section>
  );
};

const CaseStudyPage = () => {
  const { slug } = useParams();
  const study = getCaseStudy(slug);
  if (!study) return <Navigate to="/work" replace />;

  return (
    <>
      <SEO
        title={`${study.client}: Case Study | Web2Sales`}
        description={`${study.summary} ${study.resultLine}`}
        path={`/work/${study.slug}`}
      />
      <PageHero
        breadcrumb={[
          { name: 'Work', path: '/work' },
          { name: study.client, path: `/work/${study.slug}` }
        ]}
        eyebrow={study.industryLabel}
        icon={study.icon}
        title={study.client}
        copy={`${study.subtitle}. ${study.summary}`}
        visual={<SiteShot study={study} className="border-white/20 shadow-2xl" />}
      >
        <div className="mt-8 flex flex-col gap-3 sm:flex-row">
          <BookCallButton label="Get the same for your business" />
          <a href={study.site.url} target="_blank" rel="noopener noreferrer" className="btn-ghost-light">
            Visit {study.site.label}
            <ExternalLink className="ml-2 h-4 w-4" />
          </a>
        </div>
      </PageHero>

      <Optional
        has={Boolean(study.problem)}
        optional={study.ownProduct}
        eyebrow="The problem"
        title="Where they started"
        missing="Nitin to supply: the problem this client had before the project"
      >
        <p className="section-copy">{study.problem}</p>
      </Optional>

      <Section white eyebrow="What we did" title="What the site does">
        <ul className="grid gap-x-10 gap-y-4 md:grid-cols-2">
          {study.delivered.map((item) => (
            <li key={item} className="flex items-start gap-3 text-slate-700">
              <CheckCircle className="mt-0.5 h-5 w-5 flex-shrink-0 text-violet-500" />
              {item}
            </li>
          ))}
        </ul>
        {study.ownProduct ? null : study.services.length > 0 ? (
          <>
            <h3 className="mt-12 mb-5 text-xl font-bold text-slate-900">Services used</h3>
            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
              {study.services.map((s) => (
                <ServiceCard key={s} slug={s} />
              ))}
            </div>
          </>
        ) : (
          SHOW_DRAFTS && (
            <div className="mt-10">
              <DraftBadge>Nitin to confirm: which services were delivered for this client</DraftBadge>
            </div>
          )
        )}
        <p className="mt-10 text-slate-600">
          More for this industry:{' '}
          <Link to={`/industries/${study.industry}`} className="font-semibold text-primary hover:underline">
            {study.industryLabel}
          </Link>
        </p>
      </Section>

      <Optional
        has={study.results.length > 0}
        optional={study.ownProduct}
        eyebrow="Results"
        title="What changed"
        missing="Nitin to supply: results with numbers and dates"
      >
        <ul className="grid gap-5 sm:grid-cols-3">
          {study.results.map((r) => (
            <li key={r.label} className="rounded-3xl border border-slate-200/70 bg-white p-7">
              <p className="text-4xl font-bold text-primary">{r.value}</p>
              <p className="mt-2 text-sm text-slate-600">
                {r.label}, {r.date}
              </p>
            </li>
          ))}
        </ul>
      </Optional>

      {study.testimonial && (
        <Section white eyebrow="In their words" title="What the client says">
          <div className="max-w-xl">
            <TestimonialCard testimonial={study.testimonial} />
          </div>
        </Section>
      )}

      {study.video && (
        <Section eyebrow="Video" title="See it in action">
          <iframe
            src={study.video}
            title={`${study.client} video`}
            loading="lazy"
            allowFullScreen
            className="aspect-video w-full max-w-4xl rounded-3xl"
          />
        </Section>
      )}

      <div className="pt-16">
        <FinalCta title="Get the same for your business" />
      </div>
    </>
  );
};

export default CaseStudyPage;
