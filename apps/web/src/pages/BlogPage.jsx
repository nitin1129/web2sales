import React from 'react';
import { Sparkles } from 'lucide-react';
import SEO, { SITE_URL } from '@/components/SEO.jsx';
import PostList, { usePosts } from '@/components/PostList.jsx';
import Starfield from '@/components/Starfield.jsx';

const BlogPage = () => {
  const { posts: blogs, status } = usePosts();

  return (
    <>
      <SEO
        title="Web Development & Website Maintenance Blog — Web2Sales"
        description="Playbooks, teardowns, and case studies on website development, website maintenance, conversion design, and SEO from Web2Sales — India's best website developer and management agency."
        keywords="website development blog, website maintenance blog, web design india blog, conversion rate optimization blog, SEO blog india, web2sales blog"
        path="/blogs"
        jsonLd={[
          {
            '@context': 'https://schema.org',
            '@type': 'Blog',
            name: 'Web2Sales Blog',
            url: `${SITE_URL}/blogs`,
            description:
              'Website development and maintenance insights from Web2Sales (GMDS Technologies).',
            publisher: {
              '@type': 'Organization',
              name: 'Web2Sales',
              url: SITE_URL
            }
          },
          {
            '@context': 'https://schema.org',
            '@type': 'ItemList',
            itemListElement: blogs.slice(0, 20).map((b, i) => ({
              '@type': 'ListItem',
              position: i + 1,
              url: `${SITE_URL}/blog/${b.slug}`,
              name: b.title
            }))
          },
          {
            '@context': 'https://schema.org',
            '@type': 'BreadcrumbList',
            itemListElement: [
              { '@type': 'ListItem', position: 1, name: 'Home', item: `${SITE_URL}/` },
              { '@type': 'ListItem', position: 2, name: 'Blog', item: `${SITE_URL}/blogs` }
            ]
          }
        ]}
      />

      {/* Hero */}
      <section className="page-hero relative">
        <Starfield />
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-20 lg:py-28 text-center">
          <span className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/10 px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.22em] text-accent backdrop-blur-sm">
            <Sparkles className="h-3.5 w-3.5" />
            Blog
          </span>
          <h1 className="mt-6 text-4xl md:text-5xl lg:text-6xl font-bold tracking-tight leading-[1.05]">
            Insights on building websites that <span className="text-gradient">actually sell</span>.
          </h1>
          <p className="mt-6 text-lg md:text-xl text-slate-300 max-w-2xl mx-auto leading-relaxed">
            Playbooks, teardowns, and case studies from our work with growth-focused teams.
          </p>
        </div>
      </section>

      {/* List */}
      <section className="py-20 lg:py-24 -mt-12 relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <PostList posts={blogs} status={status} filters label="Blog" />
        </div>
      </section>
    </>
  );
};

export default BlogPage;
