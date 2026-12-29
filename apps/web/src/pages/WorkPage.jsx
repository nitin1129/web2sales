import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Briefcase } from 'lucide-react';
import SEO from '@/components/SEO.jsx';
import { BookCallButton, FinalCta } from '@/components/Cta.jsx';
import { DraftBadge, PageHero, Section } from '@/components/PageSections.jsx';
import { CaseStudyCard } from '@/components/Proof.jsx';
import { GROUPS, getService } from '@/data/services.js';
import { CASE_STUDIES } from '@/data/work.js';
import { SHOW_DRAFTS } from '@/lib/drafts.js';

const groupsOf = (study) => study.services.map((s) => getService(s).group.slug);

const industryOptions = [
  ...new Map(CASE_STUDIES.map((c) => [c.industry, { value: c.industry, label: c.industryLabel }])).values()
];
const groupOptions = GROUPS.map((g) => ({ value: g.slug, label: g.name }));

const Filter = ({ id, label, value, onChange, options }) => (
  <div>
    <label htmlFor={id} className="block text-sm font-semibold text-slate-700">
      {label}
    </label>
    <select
      id={id}
      value={value}
      onChange={(e) => onChange(e.target.value)}
      className="mt-1.5 h-11 w-full rounded-full border border-slate-300 bg-white px-4 text-sm text-slate-800 focus:outline-none focus:ring-2 focus:ring-primary/40 sm:w-60"
    >
      <option value="all">All</option>
      {options.map((o) => (
        <option key={o.value} value={o.value}>
          {o.label}
        </option>
      ))}
    </select>
  </div>
);

const WorkPage = () => {
  const [industry, setIndustry] = useState('all');
  const [group, setGroup] = useState('all');
  const shown = CASE_STUDIES.filter(
    (c) => (industry === 'all' || c.industry === industry) && (group === 'all' || groupsOf(c).includes(group))
  );
  const untagged = CASE_STUDIES.filter((c) => c.services.length === 0 && !c.ownProduct);

  return (
    <>
      <SEO
        title="Our Work: Client Projects | Web2Sales"
        description="Work we’ve done for businesses like yours, including a urologist’s website in Ranchi and a bus operator’s booking site."
        path="/work"
      />
      <PageHero eyebrow="Work" icon={Briefcase} title="Work we’ve done for businesses like yours." copy="This is just a small part of it. Call us to see more projects like yours." />

      <Section>
        {SHOW_DRAFTS && untagged.length > 0 && (
          <DraftBadge>
            Nitin to confirm the services delivered for {untagged.map((c) => c.client).join(', ')}, so the service filter
            can find it
          </DraftBadge>
        )}
        <div className="mb-8 flex flex-col gap-4 sm:flex-row">
          <Filter id="industry" label="Industry" value={industry} onChange={setIndustry} options={industryOptions} />
          <Filter id="group" label="Service group" value={group} onChange={setGroup} options={groupOptions} />
        </div>
        <p className="sr-only" role="status">
          {shown.length} projects shown
        </p>
        <div className="grid gap-6 md:grid-cols-2">
          {shown.map((c) => (
            <CaseStudyCard key={c.slug} slug={c.slug} />
          ))}
          <article
            className={`relative flex flex-col gap-6 rounded-[1.75rem] border-2 border-dashed border-primary/30 bg-primary/5 p-8 lg:p-10 ${
              shown.length % 2 === 0 ? 'items-start justify-between md:col-span-2 md:flex-row md:items-center' : 'items-center justify-center text-center'
            }`}
          >
            <div>
              <h3 className="text-2xl font-bold text-slate-900">Your business could be next</h3>
              <p className="mt-2 text-slate-600">There’s more work than we can show here. Call us on{' '}
                <a href="tel:+918595113841" className="font-semibold text-primary hover:underline">
                  +91 85951 13841
                </a>{' '}
                or book a free call, and we’ll walk you through projects like yours.</p>
            </div>
            <BookCallButton className="btn-primary flex-shrink-0" />
          </article>
        </div>
        <p className="mt-10">
          <Link to="/work/testimonials" className="font-semibold text-primary hover:underline">
            Read what our clients say
          </Link>
        </p>
      </Section>

      <FinalCta />
    </>
  );
};

export default WorkPage;
