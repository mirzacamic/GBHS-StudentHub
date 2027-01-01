import fs from 'node:fs';
import path from 'node:path';
import {themes as prismThemes} from 'prism-react-renderer';
import type {Config} from '@docusaurus/types';
import type * as Preset from '@docusaurus/preset-classic';

// This runs in Node.js - Don't use client-side code here (browser APIs, JSX...)

const baseUrl = '/';

const config: Config = {
  title: 'Student Hub',
  tagline: 'Početna tačka za studij, život i uspjeh u Grazu',
  favicon: 'img/favicon.png',
  headTags: [
    {
      tagName: 'link',
      attributes: {
        rel: 'apple-touch-icon',
        href: `${baseUrl}img/apple-touch-icon.png`,
      },
    },
  ],

  url: 'https://wiki.gbhs.at',
  baseUrl,

  // GitHub pages deployment config.
  // If you aren't using GitHub pages, you don't need these.
  organizationName: 'mirzacamic', // Usually your GitHub org/user name.
  projectName: 'GBHS-StudentHub', // Usually your repo name.
  deploymentBranch: 'gh-pages',
  trailingSlash: false,

  // Pokvaren link ruši build, da nikad ne završi na objavljenom sajtu.
  onBrokenLinks: 'throw',
  markdown: {
    hooks: {
      // Link na postojeći .md fajl koji se ne može razriješiti vodi na draft.
      // Njega src/theme/MDXComponents/A.tsx prikaže kao tekst "(uskoro)".
      // Link na fajl koji uopšte ne postoji je greška.
      onBrokenMarkdownLinks: ({sourceFilePath, url}) => {
        const target = decodeURI(url.replace(/[?#].*$/, ''));
        const exists = [path.dirname(sourceFilePath), 'docs'].some((dir) =>
          fs.existsSync(path.join(dir, target)),
        );
        if (!exists) {
          throw new Error(
            `Link "${url}" u fajlu ${sourceFilePath} vodi na fajl koji ne postoji.`,
          );
        }
      },
    },
  },

  // Prevodi teksta teme (dugmad, 404, itd.) su u i18n/bs/code.json.
  i18n: {
    defaultLocale: 'bs',
    locales: ['bs'],
  },

  presets: [
    [
      'classic',
      {
        docs: {
          sidebarPath: './sidebars.ts',
          editUrl: 'https://github.com/mirzacamic/GBHS-StudentHub/edit/main/',
        },
        blog: false,
        sitemap: {
          ignorePatterns: ['/search'],
        },
        theme: {
          customCss: './src/css/custom.css',
        },
      } satisfies Preset.Options,
    ],
  ],

  // Pretraga radi samo u produkcijskom buildu (`yarn build && yarn serve`).
  plugins: ['./plugins/search-diacritics/index.ts'],
  themes: [
    [
      '@easyops-cn/docusaurus-search-local',
      {
        hashed: true,
        indexBlog: false,
        // Engleska pravila za korijen riječi i "nebitne" riječi ne vrijede za bosanski.
        removeDefaultStemmer: true,
        removeDefaultStopWordFilter: true,
      },
    ],
  ],

  themeConfig: {
    image: 'img/social-card.png',
    metadata: [
      {property: 'og:site_name', content: 'GBHS Student Hub'},
      {property: 'og:type', content: 'website'},
    ],
    // Tamna tema je početna za sve; posjetilac je i dalje može promijeniti.
    colorMode: {
      defaultMode: 'dark',
      respectPrefersColorScheme: false,
    },
    navbar: {
      title: 'Student Hub',
      logo: {
        alt: 'GBHS Graz',
        src: 'img/logo-light.png',
        srcDark: 'img/logo-dark.png',
      },
      items: [
        {
          to: '/',
          position: 'left',
          label: 'Baza znanja',
          activeBaseRegex: `^${baseUrl}(docs/.*)?$`,
        },
        {
          href: 'https://github.com/mirzacamic/GBHS-StudentHub/tree/main/docs',
          label: 'GitHub',
          position: 'right',
        },
      ],
    },
    footer: {
      style: 'dark',
      links: [
        {
          title: 'Student Hub',
          items: [
            {
              label: 'Baza znanja',
              to: '/',
            },
            {
              label: 'Licenca',
              to: '/docs/license',
            },
            {
              label: 'GitHub',
              href: 'https://github.com/mirzacamic/GBHS-StudentHub',
            },
          ],
        },
        {
          title: 'Društvene mreže',
          items: [
            {
              label: 'GBHS web stranica',
              href: 'https://www.gbhs.at',
            },
            {
              label: 'WhatsApp zajednica',
              href: 'https://chat.whatsapp.com/HV7qlBT0r2m601iAcvHsiB',
            },
            {
              label: 'Instagram',
              href: 'https://www.instagram.com/gbhs_graz/',
            },
          ],
        },
      ],
      copyright: `Copyright © ${new Date().getFullYear()} GBHS Student Hub. Sav sadržaj je vlasništvo udruženja <a href="https://www.gbhs.at" target="_blank" rel="noopener noreferrer">GBHS</a>.`,
    },
    prism: {
      theme: prismThemes.github,
      darkTheme: prismThemes.dracula,
    },
  } satisfies Preset.ThemeConfig,
};

export default config;
