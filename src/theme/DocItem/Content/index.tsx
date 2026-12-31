import React from 'react';
import clsx from 'clsx';
import {ThemeClassNames} from '@docusaurus/theme-common';
import {useDoc} from '@docusaurus/plugin-content-docs/client';
import Heading from '@theme/Heading';
import MDXContent from '@theme/MDXContent';
import type {Props} from '@theme/DocItem/Content';
import styles from './styles.module.css';

// Kao original iz teme, uz datum zadnje provjere (`last_update`) ispod naslova.
function LastChecked(): React.JSX.Element | null {
  const {date, author} = useDoc().frontMatter.last_update ?? {};
  if (!date) {
    return null;
  }
  const d = new Date(date);
  return (
    <p className={styles.lastChecked}>
      Zadnje ažurirano:{' '}
      <time dateTime={d.toISOString().slice(0, 10)}>
        {d.getUTCDate()}. {d.getUTCMonth() + 1}. {d.getUTCFullYear()}.
      </time>
      {author && ` · ${author}`}
    </p>
  );
}

export default function DocItemContent({children}: Props): React.JSX.Element {
  const {metadata, frontMatter, contentTitle} = useDoc();
  const showTitle = !frontMatter.hide_title && contentTitle === undefined;
  return (
    <div className={clsx(ThemeClassNames.docs.docMarkdown, 'markdown')}>
      {showTitle && (
        <header>
          <Heading as="h1">{metadata.title}</Heading>
          <LastChecked />
        </header>
      )}
      <MDXContent>{children}</MDXContent>
    </div>
  );
}
