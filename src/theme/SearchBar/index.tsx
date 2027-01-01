import React, {useEffect, useRef} from 'react';
import {useLocation} from '@docusaurus/router';
import useBaseUrl from '@docusaurus/useBaseUrl';
import SearchBar from '@theme-original/SearchBar';
import styles from './styles.module.css';

type Props = React.ComponentProps<typeof SearchBar> & {
  /** Velika pretraga na početnoj stranici. */
  hero?: boolean;
};

const LABEL = 'Pretraži bazu znanja';

// Na ekranu je uvijek jedna pretraga: na početnoj velika (`hero`), a na svim
// ostalim stranicama ona u meniju.
export default function SearchBarWrapper({
  hero = false,
  ...props
}: Props): React.JSX.Element | null {
  const isHome = useLocation().pathname === useBaseUrl('/');
  const ref = useRef<HTMLDivElement>(null);
  const visible = hero || !isHome;

  useEffect(() => {
    const input = ref.current?.querySelector('input');
    // Plugin ima fiksan engleski aria-label i isti placeholder za obje pretrage.
    input?.setAttribute('aria-label', LABEL);
    if (hero) {
      input?.setAttribute('placeholder', `${LABEL}...`);
    }
  }, [hero, visible]);

  if (!visible) {
    return null;
  }
  return (
    <div ref={ref} className={hero ? styles.hero : undefined}>
      <SearchBar {...props} />
    </div>
  );
}
