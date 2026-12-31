import React from 'react';
import MDXA from '@theme-original/MDXComponents/A';

type Props = React.ComponentProps<'a'>;

// Relativan link koji još završava na .md nije razriješen: cilj je draft koji ne
// ulazi u ovaj build. Prikaži običan tekst umjesto linka koji vodi na 404.
const UNRESOLVED_DOC = /^(?![a-z][a-z\d+.-]*:|\/\/)[^?#]+\.mdx?(?:[?#]|$)/i;

export default function A(props: Props): React.JSX.Element {
  if (props.href && UNRESOLVED_DOC.test(props.href)) {
    return <span>{props.children} (uskoro)</span>;
  }
  return <MDXA {...props} />;
}
