import {themes as prismThemes} from 'prism-react-renderer';
import type {Config} from '@docusaurus/types';
import type * as Preset from '@docusaurus/preset-classic';

const config: Config = {
  title: 'RayDark A Documentation',
  tagline: 'RayDark A - Agent Ecosystem | Orchestration, Sécurité & IA Multi-Agents',
  favicon: 'img/favicon.ico',

  // URL de production (GitHub Pages)
  url: 'https://raydark-a.github.io',
  baseUrl: '/raydark-docs/',

  // Configuration GitHub Pages
  organizationName: 'raydark-a',
  projectName: 'raydark-docs',
  trailingSlash: false,
  onBrokenLinks: 'warn',
  onBrokenAnchors: 'warn',
  markdown: {
    hooks: {
      onBrokenMarkdownLinks: 'warn',
    },
  },

  // Internationalization
  i18n: {
    defaultLocale: 'fr',
    locales: ['fr', 'en', 'pt', 'sw', 'ar'],
    localeConfigs: {
      fr: { label: 'Français', direction: 'ltr' },
      en: { label: 'English', direction: 'ltr' },
      pt: { label: 'Português', direction: 'ltr' },
      sw: { label: 'Kiswahili', direction: 'ltr' },
      ar: { label: 'العربية', direction: 'rtl' },
    },
  },

  // Mermaid pour les diagrammes (désactivé temporairement - réinstaller avec 'npm install mermaid')
  // markdown: { mermaid: true },
  // themes: ['@docusaurus/theme-mermaid'],

  // Preset Classic
  presets: [
    [
      'classic',
      {
        docs: {
          sidebarPath: './sidebars.ts',
          editUrl: 'https://github.com/raydark-a/raydark-docs/tree/main/',
          routeBasePath: 'docs',
          showLastUpdateAuthor: true,
          showLastUpdateTime: true,
        },
        blog: {
          showReadingTime: true,
          editUrl: 'https://github.com/raydark-a/raydark-docs/tree/main/',
          routeBasePath: 'blog',
          postsPerPage: 'ALL',
          blogSidebarCount: 'ALL',
        },
        theme: {
          customCss: './src/css/custom.css',
        },
      } satisfies Preset.Options,
    ],
  ],

  // Theme Configuration
  themeConfig: {
    image: 'img/raydark-social-card.jpg',
    metadata: [
      {name: 'keywords', content: 'RayDark, AI, orchestration, workflows, multi-agents, zero-knowledge'},
      {name: 'author', content: 'RayDark A Team'},
      {property: 'og:site_name', content: 'RayDark A Documentation'},
      {property: 'og:title', content: 'RayDark A - Agent Ecosystem'},
      {property: 'og:description', content: "Documentation complète de l'écosystème RayDark A - Orchestration distribuée d'agents intelligents"},
    ],
    colorMode: {
      defaultMode: 'dark',
      disableSwitch: false,
      respectPrefersColorScheme: true,
    },
    docs: {
      sidebar: {
        hideable: true,
        autoCollapseCategories: true,
      },
    },
    navbar: {
      title: 'RayDark A',
      logo: {
        alt: 'RayDark A Logo',
        src: 'img/logo.svg',
        href: '/',
      },
      items: [
        {
          type: 'docSidebar',
          sidebarId: 'main',
          position: 'left',
          label: 'Docs',
        },
        {
          type: 'dropdown',
          label: 'API',
          position: 'left',
          items: [
            {
              label: 'API Playground',
              to: '/api-playground',
            },
            {
              label: 'REST API',
              to: '/docs/api-reference/rest-api',
            },
            {
              label: 'GraphQL',
              to: '/docs/api-reference/graphql',
            },
            {
              label: 'gRPC',
              to: '/docs/api-reference/grpc',
            },
            {
              label: 'WebSocket',
              to: '/docs/api-reference/websocket',
            },
            {
              label: 'SDK',
              to: '/docs/api-reference/sdk',
            },
          ],
        },
        {
          type: 'localeDropdown',
          position: 'right',
        },
        {
          href: 'https://github.com/raydark-a/raydark-docs',
          label: 'GitHub',
          position: 'right',
        },
      ],
    },
    footer: {
      style: 'dark',
      links: [
        {
          title: 'Documentation',
          items: [
            {
              label: 'Getting Started',
              to: '/docs/getting-started/quickstart',
            },
            {
              label: 'Architecture',
              to: '/docs/introduction/architecture',
            },
            {
              label: 'Security',
              to: '/docs/introduction/security-model',
            },
            {
              label: 'Advanced',
              to: '/docs/advanced/performance-optimization',
            },
          ],
        },
        {
          title: 'Core Projects',
          items: [
            {
              label: 'igon7 Engine',
              to: '/docs/igon7-engine/overview',
            },
            {
              label: 'RayDark Nexus',
              to: '/docs/genesis-nexus/overview',
            },
            {
              label: 'Clisis Agent',
              to: '/docs/clisis-agent/overview',
            },
            {
              label: 'RayDark Temporal',
              to: '/docs/genesis-temporal/overview',
            },
          ],
        },
        {
          title: 'Community',
          items: [
            {
              label: 'Discord',
              href: 'https://discord.gg/raydark',
            },
            {
              label: 'X (Twitter)',
              href: 'https://x.com/raydark_a',
            },
            {
              label: 'GitHub',
              href: 'https://github.com/raydark-a/raydark-docs',
            },
          ],
        },
      ],
      copyright: `Copyright © ${new Date().getFullYear()} RayDark A Project. MIT License. Built with Docusaurus.`,
    },
    prism: {
      theme: prismThemes.github,
      darkTheme: prismThemes.dracula,
      additionalLanguages: ['bash', 'diff', 'json', 'typescript', 'javascript', 'go', 'rust', 'python', 'yaml'],
    },
    announcementBar: {
      id: 'raydark_v1',
      content:
        '🚀 RayDark A — L\'écosystème multi-agents nouvelle génération. <a target="_blank" rel="noopener noreferrer" href="https://github.com/raydark-a/raydark-docs">⭐ Star sur GitHub</a>',
      backgroundColor: '#030712',
      textColor: '#ffffff',
      isCloseable: true,
    },
  } satisfies Preset.ThemeConfig,
};

export default config;