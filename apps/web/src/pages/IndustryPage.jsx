import React, { useCallback } from 'react';
import { Link, Navigate, useParams } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import SEO from '@/components/SEO.jsx';
import PostList, { usePosts } from '@/components/PostList.jsx';
import PaymentPanel from '@/components/PaymentPanel.jsx';
import PricingCard from '@/components/PricingCard.jsx';
import { BookCallButton, FinalCta, WhatsAppUsButton } from '@/components/Cta.jsx';
import {
  Banner,
  DraftBadge,
  FaqList,
  PageHero,
  ProblemGrid,
  Section,
  ServiceCard
} from '@/components/PageSections.jsx';
import { ServiceTiles, ServiceVisual } from '@/components/ServiceVisual.jsx';
import { CaseStudyCard } from '@/components/Proof.jsx';
import { FAQ_CONTRACT, FAQ_GST, FAQ_START } from '@/data/faqs.js';
import { GENERAL_HEADLINE, GENERAL_PROBLEMS, INDUSTRY_CONTENT } from '@/data/industries.js';
import { getOffer, priceText } from '@/data/offers.js';
import { getService } from '@/data/services.js';
import { APPROVED_INDUSTRIES, copyStatus } from '@/lib/drafts.js';
import { findTrackBySlug } from '@/lib/tracks.js';

const Articles = ({ track, title, white }) => {
  const { posts, status } = usePosts();
  const match = useCallback((post) => post.track === track.trackKey, [track.trackKey]);
  // A brand-new industry has no articles yet: leave the section out.
  if (status === 'ready' && !posts.some(match)) return null;
  return (
    <Section white={white} eyebrow="Articles" title={title}>
      <PostList posts={posts} status={status} match={match} label={track.label} />
    </Section>
  );
};

const HealthcareView = ({ track, breadcrumb }) => {
  const clinic = getOffer('clinic-growth-package');
  return (
    <>
      <PageHero
        breadcrumb={breadcrumb}
        eyebrow="Industries"
        icon={track.icon}
        title={`${track.label}.`}
        copy={track.description}
        visual={<ServiceTiles slugs={['google-business-profile', 'lead-generating-website', 'whatsapp-booking', 'review-management']} />}
      />
      <Section>
        <Banner
          eyebrow="Clinic Growth Package"
          title="More patients from Google and WhatsApp, without hiring a marketing team."
          copy={`${priceText(clinic)}, incl. GST`}
        >
          <Link
            to={clinic.href}
            className="inline-flex items-center justify-center rounded-full bg-white px-6 py-3 font-semibold text-primary transition hover:-translate-y-0.5"
          >
            See the clinic package
            <ArrowRight className="ml-2 h-4 w-4" />
          </Link>
        </Banner>
      </Section>
      <Articles track={track} title="Guides for clinics" white />
      <div className="pt-16">
        <FinalCta title="Want more patients to find your clinic?" />
      </div>
    </>
  );
};

const IndustryView = ({ track, content, breadcrumb }) => {
  const status = copyStatus(APPROVED_INDUSTRIES, track.slug);
  const adapted = status !== 'hidden';
  const offerIds = content.bundle
    ? [content.bundle]
    : content.services.map((slug) => getService(slug).offers[0]);

  return (
    <>
      <PageHero
        breadcrumb={breadcrumb}
        eyebrow={track.label}
        icon={track.icon}
        title={adapted ? content.headline : GENERAL_HEADLINE}
        copy={`${track.tagline}.`}
        visual={<ServiceVisual slug={content.services[0]} />}
      >
        <div className="mt-9 flex flex-col gap-3 sm:flex-row">
          <BookCallButton />
          <WhatsAppUsButton className="btn-ghost-light" />
        </div>
      </PageHero>

      <Section eyebrow="What goes wrong" title="Why enquiries don’t come">
        {status === 'draft' && (
          <DraftBadge>Draft headline and problems: the live site shows the approved general copy</DraftBadge>
        )}
        <ProblemGrid problems={adapted ? content.problems : GENERAL_PROBLEMS} />
      </Section>

      <Section white eyebrow="What we do for you" title="The services that fix it">
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {content.services.map((slug) => (
            <ServiceCard key={slug} slug={slug} />
          ))}
        </div>
      </Section>

      <Section
        tone="tint"
        eyebrow={content.bundle ? 'The package' : 'Prices'}
        title={content.bundle ? 'Start with everything you need' : 'Start with one, add more later'}
      >
        <div className={`grid gap-6 ${content.bundle ? 'lg:grid-cols-[1fr_1.5fr]' : 'md:grid-cols-2 lg:grid-cols-3'}`}>
          {offerIds.map((id) => (
            <PricingCard key={id} offerId={id} highlight={Boolean(content.bundle)} />
          ))}
          {content.bundle && <PaymentPanel offerId={content.bundle} />}
        </div>
      </Section>

      {content.caseStudy && (
        <Section white eyebrow="Proof" title="A business like yours">
          <CaseStudyCard slug={content.caseStudy} wide />
        </Section>
      )}

      <Articles track={track} title={`Guides for ${track.label.toLowerCase().replace('d2c', 'D2C')}`} />

      <Section white eyebrow="Questions" title="Good to know">
        <FaqList items={[FAQ_GST, FAQ_CONTRACT, FAQ_START]} />
      </Section>

      <div className="pt-16">
        <FinalCta />
      </div>
    </>
  );
};

const IndustryPage = () => {
  const { slug } = useParams();
  const track = findTrackBySlug('industries', slug);
  if (!track) return <Navigate to="/industries" replace />;

  const breadcrumb = [
    { name: 'Industries', path: '/industries' },
    { name: track.label, path: track.href }
  ];
  const content = INDUSTRY_CONTENT[slug];

  return (
    <React.Fragment key={slug}>
      <SEO
        title={`${track.label}: Websites, Google and WhatsApp Marketing | Web2Sales`}
        description={track.description}
        keywords={`${track.label.toLowerCase()} website india, ${track.label.toLowerCase()} marketing, web2sales`}
        path={track.href}
      />
      {content ? (
        <IndustryView track={track} content={content} breadcrumb={breadcrumb} />
      ) : (
        <HealthcareView track={track} breadcrumb={breadcrumb} />
      )}
    </React.Fragment>
  );
};

export default IndustryPage;
