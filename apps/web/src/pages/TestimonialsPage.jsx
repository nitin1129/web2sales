import React from 'react';
import { MessageSquareQuote } from 'lucide-react';
import SEO from '@/components/SEO.jsx';
import { FinalCta } from '@/components/Cta.jsx';
import { DraftBadge, PageHero, Section } from '@/components/PageSections.jsx';
import { TestimonialCard } from '@/components/Proof.jsx';
import { TESTIMONIALS } from '@/data/work.js';
import { SHOW_DRAFTS } from '@/lib/drafts.js';

const TestimonialsPage = () => (
  <>
    <SEO
      title="Client Testimonials | Web2Sales"
      description="What founders and growth teams say about working with Web2Sales."
      path="/work/testimonials"
    />
    <PageHero
      breadcrumb={[
        { name: 'Work', path: '/work' },
        { name: 'Testimonials', path: '/work/testimonials' }
      ]}
      eyebrow="Testimonials"
      icon={MessageSquareQuote}
      title="What our clients say."
    />
    <Section>
      {SHOW_DRAFTS && TESTIMONIALS.some((t) => !t.photo) && (
        <DraftBadge>Client photos to be supplied; the live site shows initials until then</DraftBadge>
      )}
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {TESTIMONIALS.map((t) => (
          <TestimonialCard key={t.name} testimonial={t} />
        ))}
      </div>
    </Section>
    <FinalCta />
  </>
);

export default TestimonialsPage;
