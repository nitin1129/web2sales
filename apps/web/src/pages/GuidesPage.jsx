import React from 'react';
import { BookOpen } from 'lucide-react';
import SEO from '@/components/SEO.jsx';
import PostList, { usePosts } from '@/components/PostList.jsx';
import { FinalCta } from '@/components/Cta.jsx';
import { PageHero, Section } from '@/components/PageSections.jsx';

// SEO guides, optimisation tips and the guides that used to sit under Case studies.
const isGuide = (post) => String(post.track || '').startsWith('resources:');

const GuidesPage = () => {
  const { posts, status } = usePosts();
  return (
    <>
      <SEO
        title="Guides: SEO, Speed and Conversion Tips | Web2Sales"
        description="Step-by-step SEO guides and quick optimisation tips from Web2Sales, in one list you can filter by what you want to improve."
        keywords="seo guides, website optimisation tips, local seo guide, conversion tips"
        path="/resources/guides"
      />
      <PageHero
        breadcrumb={[
          { name: 'Resources', path: '/resources' },
          { name: 'Guides', path: '/resources/guides' }
        ]}
        eyebrow="Guides"
        icon={BookOpen}
        title="Guides you can use today."
        copy="SEO guides and optimisation tips in one list. Pick a topic to narrow it down."
      />
      <Section>
        <PostList posts={posts} status={status} match={isGuide} filters label="Guides" />
      </Section>
      <FinalCta title="Rather have it done for you?" />
    </>
  );
};

export default GuidesPage;
