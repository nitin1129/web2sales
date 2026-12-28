import React from 'react';
import { Helmet } from 'react-helmet';
import { Link } from 'react-router-dom';
import { ChevronRight } from 'lucide-react';
import { SITE_URL } from '@/components/SEO.jsx';

/**
 * Home > Services > Get found > … for every page below the top level.
 * `items` is [{ name, path }]; Home is added, and the last item is the page
 * itself. Pass `jsonLd={false}` where the page already sends its own.
 */
const Breadcrumbs = ({ items, tone = 'dark', jsonLd = true, className = '' }) => {
  const trail = [{ name: 'Home', path: '/' }, ...items];
  const onDark = tone === 'dark';

  return (
    <>
      {jsonLd && (
        <Helmet>
          <script type="application/ld+json">
            {JSON.stringify({
              '@context': 'https://schema.org',
              '@type': 'BreadcrumbList',
              itemListElement: trail.map((item, i) => ({
                '@type': 'ListItem',
                position: i + 1,
                name: item.name,
                item: `${SITE_URL}${item.path}`
              }))
            })}
          </script>
        </Helmet>
      )}
      <nav aria-label="Breadcrumb" className={className}>
        <ol
          className={`flex flex-wrap items-center gap-x-1.5 gap-y-1 text-sm ${
            onDark ? 'text-slate-400' : 'text-slate-500'
          }`}
        >
          {trail.map((item, i) => {
            const isLast = i === trail.length - 1;
            return (
              <li key={item.path} className="flex items-center gap-1.5 min-w-0">
                {i > 0 && <ChevronRight className="h-3.5 w-3.5 flex-shrink-0 opacity-60" aria-hidden />}
                {isLast ? (
                  <span
                    aria-current="page"
                    className={`font-medium ${onDark ? 'text-white' : 'text-slate-900'}`}
                  >
                    {item.name}
                  </span>
                ) : (
                  <Link
                    to={item.path}
                    className={`transition-colors ${onDark ? 'hover:text-white' : 'hover:text-primary'}`}
                  >
                    {item.name}
                  </Link>
                )}
              </li>
            );
          })}
        </ol>
      </nav>
    </>
  );
};

export default Breadcrumbs;
