import React from 'react';
import Head from '@docusaurus/Head';
import DocTagDocListPage from '@theme-original/DocTagDocListPage';

// Stranica oznake je samo spisak linkova, pa ne treba u Google (ni u sitemap).
export default function DocTagDocListPageWrapper(
  props: React.ComponentProps<typeof DocTagDocListPage>,
): React.JSX.Element {
  return (
    <>
      <DocTagDocListPage {...props} />
      <Head>
        <meta name="robots" content="noindex, follow" />
      </Head>
    </>
  );
}
