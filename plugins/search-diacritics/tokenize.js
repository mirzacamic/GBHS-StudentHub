import {fold} from './fold';

// Zamjena za `utils/tokenize` iz docusaurus-search-local: dijeli upit na riječi.
export function tokenize(text) {
  return fold(text).match(/[^-\s]+/g) ?? [];
}
