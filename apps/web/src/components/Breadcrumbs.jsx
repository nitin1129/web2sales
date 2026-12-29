import React from 'react';
import { Helmet } from 'react-helmet';
import { SITE_URL } from '@/components/SEO.jsx';

/**
 * Tells Google where a page sits (Home > Services > Get found > …).
 * Nothing is shown on the page itself. `items` is [{ name, path }]; Home is
 * added, and the last item is the page itself.
 */
const Breadcrumbs = ({ items }) => (
  <Helmet>
    <script type="application/ld+json">
      {JSON.stringify({
        '@context': 'https://schema.org',
        '@type': 'BreadcrumbList',
        itemListElement: [{ name: 'Home', path: '/' }, ...items].map((item, i) => ({
          '@type': 'ListItem',
          position: i + 1,
          name: item.name,
          item: `${SITE_URL}${item.path}`
        }))
      })}
    </script>
  </Helmet>
);

export default Breadcrumbs;
