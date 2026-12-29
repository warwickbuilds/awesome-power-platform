// @ts-check
import {themes as prismThemes} from 'prism-react-renderer';

const repo = 'https://github.com/warwickbuilds/awesome-power-platform';

/** @type {import('@docusaurus/types').Config} */
const config = {
  title: 'Awesome Power Platform',
  tagline: 'A curated list of Microsoft Power Platform resources and information',
  favicon: 'img/favicon.svg',

  // The deploy workflow sets these from the repository's Pages settings,
  // so adding a custom domain there needs no change here.
  url: process.env.SITE_URL || 'https://warwickbuilds.github.io',
  baseUrl: process.env.BASE_URL || '/awesome-power-platform/',
  trailingSlash: false,

  onBrokenLinks: 'throw',
  onBrokenAnchors: 'throw',
  markdown: {
    // Treat .md files as plain Markdown, so characters like { and < are safe.
    format: 'detect',
    hooks: {onBrokenMarkdownLinks: 'throw', onBrokenMarkdownImages: 'throw'},
  },
  future: {faster: true, v4: true},

  presets: [
    [
      'classic',
      /** @type {import('@docusaurus/preset-classic').Options} */
      ({
        docs: {
          routeBasePath: '/',
          sidebarPath: './sidebars.js',
          editUrl: ({docPath}) =>
            docPath === 'awesome-list.md'
              ? `${repo}/edit/main/readme.md`
              : `${repo}/edit/main/docs/${docPath}`,
        },
        blog: {
          path: 'articles',
          routeBasePath: 'articles',
          blogTitle: 'Articles',
          blogDescription: 'Articles about the Microsoft Power Platform',
          blogSidebarTitle: 'All articles',
          blogSidebarCount: 'ALL',
          editUrl: `${repo}/edit/main/`,
        },
        theme: {customCss: './src/css/custom.css'},
      }),
    ],
  ],

  themes: [
    [
      '@easyops-cn/docusaurus-search-local',
      {
        hashed: true,
        docsRouteBasePath: '/',
        blogDir: 'articles',
        blogRouteBasePath: '/articles',
      },
    ],
  ],

  themeConfig:
    /** @type {import('@docusaurus/preset-classic').ThemeConfig} */
    ({
      colorMode: {respectPrefersColorScheme: true},
      navbar: {
        title: 'Awesome Power Platform',
        items: [
          {type: 'doc', docId: 'awesome-list', label: 'Awesome list', position: 'left'},
          {type: 'docSidebar', sidebarId: 'guides', label: 'Guides', position: 'left'},
          {to: '/articles', label: 'Articles', position: 'left'},
          {type: 'docSidebar', sidebarId: 'notes', label: 'Notes', position: 'left'},
          {href: repo, label: 'GitHub', position: 'right'},
        ],
      },
      footer: {
        links: [
          {label: 'Contribute', href: `${repo}/blob/main/contributing.md`},
          {label: 'Licence (CC0)', href: `${repo}/blob/main/LICENSE`},
        ],
        copyright: 'A community site. Not affiliated with Microsoft.',
      },
      prism: {
        theme: prismThemes.github,
        darkTheme: prismThemes.dracula,
        additionalLanguages: ['powershell', 'csharp', 'json'],
      },
    }),
};

export default config;
