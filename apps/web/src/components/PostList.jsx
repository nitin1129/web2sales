import React, { useEffect, useMemo, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Calendar, FileText } from 'lucide-react';
import api, { resolveImageUrl } from '@/lib/apiClient';
import Pagination from '@/components/Pagination.jsx';
import { GROUPS } from '@/data/services.js';
import { postGroup } from '@/lib/postTopics.js';

const PAGE_SIZE = 6;

const formatDate = (d) => {
  const date = new Date(d);
  return Number.isNaN(date.getTime())
    ? ''
    : date.toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' });
};

/** Loads the published posts. Returns { posts, status: loading | ready | error }. */
export const usePosts = () => {
  const [state, setState] = useState({ posts: [], status: 'loading' });
  useEffect(() => {
    let cancelled = false;
    api
      .listBlogs()
      .then((list) => !cancelled && setState({ posts: list || [], status: 'ready' }))
      .catch((err) => {
        console.error('Failed to load blogs', err);
        if (!cancelled) setState({ posts: [], status: 'error' });
      });
    return () => {
      cancelled = true;
    };
  }, []);
  return state;
};

const PostCard = ({ post }) => (
  <article className="group flex flex-col overflow-hidden rounded-3xl border border-slate-200/70 bg-white shadow-[0_16px_40px_-30px_rgba(15,23,42,0.25)] transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_30px_80px_-40px_rgba(15,23,42,0.3)] hover:border-primary/30">
    <Link
      to={`/blog/${post.slug}`}
      tabIndex={-1}
      aria-hidden
      className="block overflow-hidden aspect-[16/10] bg-slate-100"
    >
      {post.coverImage ? (
        <img
          src={resolveImageUrl(post.coverImage)}
          alt=""
          className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
          loading="lazy"
        />
      ) : (
        <span className="h-full w-full bg-gradient-to-br from-primary/15 via-accent/10 to-slate-100 flex items-center justify-center text-primary">
          <FileText className="h-10 w-10 opacity-60" />
        </span>
      )}
    </Link>
    <div className="flex flex-col flex-1 p-6">
      <div className="flex flex-wrap items-center gap-3 text-xs text-slate-500">
        <span className="inline-flex items-center rounded-full bg-primary/10 text-primary px-2.5 py-1 text-[11px] font-semibold uppercase tracking-wider">
          {postGroup(post).name}
        </span>
        {post.publishDate && (
          <span className="inline-flex items-center gap-1">
            <Calendar className="h-3.5 w-3.5" />
            {formatDate(post.publishDate)}
          </span>
        )}
      </div>
      <h3 className="mt-4 text-xl font-bold text-slate-900 leading-snug">
        <Link to={`/blog/${post.slug}`} className="hover:text-primary transition-colors">
          {post.title}
        </Link>
      </h3>
      {post.excerpt && (
        <p className="mt-3 text-sm text-slate-600 leading-relaxed line-clamp-3">{post.excerpt}</p>
      )}
      <Link
        to={`/blog/${post.slug}`}
        aria-label={`Read article: ${post.title}`}
        className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-primary group/link"
      >
        Read article
        <ArrowRight className="h-4 w-4 transition-transform group-hover/link:translate-x-1" />
      </Link>
    </div>
  </article>
);

/**
 * Paginated article grid. `match` picks which posts belong here; `filters`
 * adds buttons for the 4 service groups.
 */
const PostList = ({ posts, status, match, filters = false, label = 'Posts' }) => {
  const [group, setGroup] = useState('all');
  const [page, setPage] = useState(1);
  const topRef = useRef(null);

  const mine = useMemo(() => (match ? posts.filter(match) : posts), [posts, match]);
  const shown = useMemo(
    () => (group === 'all' ? mine : mine.filter((p) => postGroup(p).slug === group)),
    [mine, group]
  );
  const totalPages = Math.max(1, Math.ceil(shown.length / PAGE_SIZE));
  const currentPage = Math.min(page, totalPages);

  const goTo = (n) => {
    setPage(Math.min(Math.max(1, n), totalPages));
    topRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  if (status === 'loading') {
    return (
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6" aria-busy="true">
        {[0, 1, 2].map((i) => (
          <div key={i} className="animate-pulse rounded-3xl border border-slate-200/70 bg-white overflow-hidden">
            <div className="h-48 bg-slate-200/70" />
            <div className="p-6 space-y-3">
              <div className="h-3 w-1/3 rounded bg-slate-200/70" />
              <div className="h-5 w-3/4 rounded bg-slate-200/70" />
              <div className="h-4 w-full rounded bg-slate-200/70" />
            </div>
          </div>
        ))}
      </div>
    );
  }

  if (status === 'error') {
    return (
      <p className="py-12 text-center text-slate-600">
        Couldn't load articles right now. Please try again later.
      </p>
    );
  }

  return (
    <div ref={topRef} className="scroll-mt-28">
      {filters && (
        <div className="mb-8 flex flex-wrap gap-2" role="group" aria-label="Filter by topic">
          {[{ slug: 'all', name: 'All' }, ...GROUPS].map((g) => (
            <button
              key={g.slug}
              type="button"
              aria-pressed={group === g.slug}
              onClick={() => {
                setGroup(g.slug);
                setPage(1);
              }}
              className={`rounded-full px-4 py-2 text-sm font-semibold transition-colors ${
                group === g.slug
                  ? 'bg-primary text-primary-foreground'
                  : 'border border-slate-200 bg-white text-slate-700 hover:border-primary/40 hover:text-primary'
              }`}
            >
              {g.name}
            </button>
          ))}
        </div>
      )}
      {shown.length === 0 ? (
        <div className="rounded-3xl border border-dashed border-slate-300 bg-white/70 p-12 text-center">
          <p className="text-slate-600">No articles here yet. Check back soon.</p>
          <Link to="/blogs" className="mt-3 inline-block text-sm font-semibold text-primary hover:underline">
            Browse the whole blog
          </Link>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {shown.slice((currentPage - 1) * PAGE_SIZE, currentPage * PAGE_SIZE).map((post) => (
            <PostCard key={post.slug} post={post} />
          ))}
        </div>
      )}
      <Pagination
        currentPage={currentPage}
        totalPages={totalPages}
        onGo={goTo}
        ariaLabel={`${label} pagination`}
        className="mt-14"
      />
    </div>
  );
};

export default PostList;
