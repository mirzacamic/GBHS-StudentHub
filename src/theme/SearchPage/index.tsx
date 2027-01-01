import React from 'react';
import Head from '@docusaurus/Head';
import SearchPage from '@theme-original/SearchPage';

// Plugin postavlja property="robots", a Google čita samo name="robots".
export default function SearchPageWrapper(
  props: React.ComponentProps<typeof SearchPage>,
): React.JSX.Element {
  return (
    <>
      <SearchPage {...props} />
      <Head>
        <meta name="robots" content="noindex, follow" />
      </Head>
    </>
  );
}
