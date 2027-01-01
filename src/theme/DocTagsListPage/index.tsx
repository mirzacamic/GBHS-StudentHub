import React from 'react';
import Head from '@docusaurus/Head';
import DocTagsListPage from '@theme-original/DocTagsListPage';

// Spisak oznaka nema vlastiti sadržaj, pa ne treba u Google (ni u sitemap).
export default function DocTagsListPageWrapper(
  props: React.ComponentProps<typeof DocTagsListPage>,
): React.JSX.Element {
  return (
    <>
      <DocTagsListPage {...props} />
      <Head>
        <meta name="robots" content="noindex, follow" />
      </Head>
    </>
  );
}
