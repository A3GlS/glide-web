import type { PixelTileName } from '../components/PixelTile.astro';

export type NavActiveKey =
  | 'home'
  | 'docs'
  | 'resources'
  | 'about'
  | 'faq'
  | 'compare'
  | 'contributors'
  | 'install'
  | 'contact';

export interface ResourceNavPreview {
  badge: string;
  title: string;
  description: string;
  image: string;
  imageWidth: number;
  imageHeight: number;
  imageAlt: string;
}

export interface ResourceNavItem {
  id: string;
  label: string;
  subtitle: string;
  href: string;
  external?: boolean;
  tile: PixelTileName;
  activeKeys?: ReadonlyArray<NavActiveKey>;
  preview: ResourceNavPreview;
}

export interface PrimaryNavSlot {
  key: 'docs' | 'resources' | 'compare' | 'contributors';
  label: string;
  href?: string;
  isDropdown?: boolean;
}

export const PRIMARY_NAV_SLOTS: ReadonlyArray<PrimaryNavSlot> = [
  { key: 'docs', label: 'Docs', href: '/docs' },
  { key: 'resources', label: 'Resources', isDropdown: true },
  { key: 'compare', label: 'Compare', href: '/vs' },
  { key: 'contributors', label: 'Contributors', href: '/contributors' },
];

export const RESOURCE_ACTIVE_KEYS: ReadonlySet<NavActiveKey> = new Set([
  'resources',
  'about',
  'faq',
]);

export const RESOURCES_NAV_ITEMS: ReadonlyArray<ResourceNavItem> = [
  {
    id: 'about',
    label: 'About Glide',
    subtitle: 'The story behind source-first editing',
    href: '/about',
    tile: 'glide',
    activeKeys: ['about'],
    preview: {
      badge: 'OPEN SOURCE · APACHE 2.0',
      title: 'Why teams edit real source',
      description:
        'No cloud canvas or export step. Glide splices minimal AST edits directly into your local repo with zero production bytes.',
      image: '/assets/editor.webp',
      imageWidth: 1920,
      imageHeight: 1200,
      imageAlt: 'Glide Hybrid Studio editing a live component directly in source code',
    },
  },
  {
    id: 'workspace',
    label: 'Hybrid Studio',
    subtitle: 'Artboards, Live Preview & WATCH AST',
    href: '/docs/workspace',
    tile: 'target',
    preview: {
      badge: 'HYBRID STUDIO UI',
      title: 'Frozen artboards beside live preview',
      description:
        '55 Figma frame presets, Carbon Obsidian and Daylight Ash themes, and a live AST diff drawer you can inspect before committing.',
      image: '/assets/story-01-live-preview.webp',
      imageWidth: 1920,
      imageHeight: 1200,
      imageAlt: 'Glide Live Preview panel running alongside the visual canvas',
    },
  },
  {
    id: 'mcp',
    label: 'Claude Code & MCP',
    subtitle: '18-tool local bridge with shared undo',
    href: '/for/claude-code-mcp',
    tile: 'mcp',
    activeKeys: ['resources'],
    preview: {
      badge: '18 MCP TOOLS',
      title: 'Pair coding agents with live canvas',
      description:
        'Give Claude Code, Cursor, Codex, and Windsurf canvas selection, screenshots, pinned requests, and atomic AST edits.',
      image: '/assets/story-03-code-assets.webp',
      imageWidth: 1920,
      imageHeight: 1200,
      imageAlt: 'Glide Code panel and MCP bridge connected to a running local app',
    },
  },
  {
    id: 'editing',
    label: 'AST Write Loop',
    subtitle: 'Surgical Tailwind & template diffs',
    href: '/docs/editing',
    tile: 'splice',
    preview: {
      badge: 'SPLICE-ONLY AST',
      title: 'Change one token, keep every comment',
      description:
        'Rewrites cn(), cva(), Tailwind v4 @theme, Vue, Svelte, Astro, and HTML cleanly—and refuses dynamic bindings instead of guessing.',
      image: '/assets/story-04-stage-ship.webp',
      imageWidth: 1920,
      imageHeight: 1200,
      imageAlt: 'Glide WATCH AST diff drawer showing a single-line source diff',
    },
  },
  {
    id: 'faq',
    label: 'FAQ',
    subtitle: 'Frameworks, security & refusal rules',
    href: '/faq',
    tile: 'braces',
    activeKeys: ['faq'],
    preview: {
      badge: 'ANSWERS',
      title: 'Straight answers before you install',
      description:
        'Loopback 127.0.0.1 origin isolation, plugin-free Next.js owner stacks, template adapter limits, and local-only privacy.',
      image: '/assets/editor-guide.webp',
      imageWidth: 1960,
      imageHeight: 1540,
      imageAlt: 'Annotated 17-callout map of the Glide Hybrid Studio workspace',
    },
  },
  {
    id: 'issues',
    label: 'Good First Issues',
    subtitle: '12 scoped tickets open to claim',
    href: 'https://github.com/SrivarsanK/Glide/issues?q=is%3Aissue+is%3Aopen+label%3A%22good+first+issue%22',
    external: true,
    tile: 'star',
    preview: {
      badge: '12 OPEN TICKETS',
      title: 'Ship your first PR to Glide',
      description:
        'Self-contained TypeScript, AST, CLI, server, and framework guide issues—each verified against main with exact files and tests.',
      image: '/assets/editor-breakpoints.webp',
      imageWidth: 1920,
      imageHeight: 1200,
      imageAlt: 'Glide breakpoint artboards previewing responsive layouts side by side',
    },
  },
  {
    id: 'releases',
    label: 'Releases',
    subtitle: 'See what shipped in v3.1.1',
    href: 'https://github.com/SrivarsanK/Glide/releases',
    external: true,
    tile: 'spark',
    preview: {
      badge: 'LATEST · v3.1.1',
      title: 'Hybrid Studio & Vite plugin registry',
      description:
        'Released with Sigstore provenance on npm and GitHub Packages for Node >= 22.22, Vite 6–8, and Next.js dev servers.',
      image: '/assets/editor-code-assets.webp',
      imageWidth: 1920,
      imageHeight: 1200,
      imageAlt: 'Glide v3.1.1 Assets board and read-only Code inspector',
    },
  },
];

export const NAV_SOCIAL_LINKS = [
  {
    label: 'LinkedIn',
    ariaLabel: 'Srivarsan Kannan on LinkedIn',
    href: 'https://www.linkedin.com/in/ksrivarsan/',
    tile: 'linkedin' as PixelTileName,
  },
  {
    label: 'X',
    ariaLabel: 'Srivarsan Kannan on X',
    href: 'https://x.com/KSrivarsan',
    tile: 'x' as PixelTileName,
  },
] as const;
