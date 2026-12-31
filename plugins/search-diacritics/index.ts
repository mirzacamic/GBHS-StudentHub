import {createRequire} from 'node:module';
import path from 'node:path';
import type {Plugin} from '@docusaurus/types';
import {fold} from './fold';

// Pretraga (docusaurus-search-local) ne podržava bosanski: č, ć, š, ž i đ na
// početku i kraju riječi tretira kao interpunkciju, pa "škole" indeksira kao
// "kole". Ovaj plugin ih i u indeksu i u upitu svodi na c, s, z, d, tako da
// "greske" i "greške" daju iste rezultate. Isto važi za njemačke ä, ö, ü.

const SEARCH_PLUGIN = '@easyops-cn/docusaurus-search-local';

export default function searchDiacritics(): Plugin {
  const require = createRequire(path.join(process.cwd(), 'package.json'));
  // Ako novija verzija premjesti ovaj fajl, build pada umjesto da pretraga
  // tiho prestane raditi za naša slova.
  const originalTokenize = require.resolve(
    `${SEARCH_PLUGIN}/dist/client/client/utils/tokenize.js`,
  );

  // Indeks: lunr dobije tekst bez dijakritike.
  const lunr = createRequire(originalTokenize)('lunr');
  if (!lunr.tokenizer.foldsDiacritics) {
    const original = lunr.tokenizer;
    lunr.tokenizer = Object.assign(
      (value: unknown, metadata: unknown) =>
        original(typeof value === 'string' ? fold(value) : value, metadata),
      original,
      {foldsDiacritics: true},
    );
  }

  return {
    name: 'search-diacritics',
    // Upit: isto to u browseru.
    configureWebpack(_config, _isServer, {currentBundler}) {
      return {
        plugins: [
          new currentBundler.instance.NormalModuleReplacementPlugin(
            /[\\/]utils[\\/]tokenize$/,
            (resource: {context: string; request: string}) => {
              if (resource.context.includes('docusaurus-search-local')) {
                resource.request = path.join(__dirname, 'tokenize.js');
              }
            },
          ),
        ],
      };
    },
  };
}
