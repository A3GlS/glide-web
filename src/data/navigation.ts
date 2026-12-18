import type { PixelTileName } from '../components/PixelTile.astro';
import { OPEN_STARTER_ISSUES } from './contributors';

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
      image: '/assets/nav/nav-about.webp',
      imageWidth: 800,
      imageHeight: 600,
      imageAlt: 'Glide pixel mascot inside a sky-blue canvas selection bounding box',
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
      image: '/assets/nav/nav-workspace.webp',
      imageWidth: 800,
      imageHeight: 600,
      imageAlt: 'Glide pixel mascot beside aligned desktop and mobile wireframe artboards',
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
      image: '/assets/nav/nav-mcp.webp',
      imageWidth: 800,
      imageHeight: 600,
      imageAlt: 'Glide pixel mascot linked via violet pixel data bridge to a coding-agent terminal',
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
        'Rewrites cn(), cva(), Tailwind v4 @theme, Vue, Svelte, Astro, and HTML cleanly, and refuses dynamic bindings instead of guessing.',
      image: '/assets/nav/nav-editing.webp',
      imageWidth: 800,
      imageHeight: 600,
      imageAlt: 'Glide pixel mascot placing one emerald AST diff bar into stacked source lines',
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
      image: '/assets/nav/nav-faq.webp',
      imageWidth: 800,
      imageHeight: 600,
      imageAlt: 'Glide pixel mascot beside a monochrome pixel question bubble and security shield',
    },
  },
  {
    id: 'issues',
    label: 'Good First Issues',
    subtitle: `${OPEN_STARTER_ISSUES.length} scoped tickets open to claim`,
    href: 'https://github.com/SrivarsanK/Glide/issues?q=is%3Aissue+is%3Aopen+label%3A%22good+first+issue%22',
    external: true,
    tile: 'star',
    preview: {
      badge: `${OPEN_STARTER_ISSUES.length} OPEN TICKETS`,
      title: 'Ship your first PR to Glide',
      description:
        'Self-contained TypeScript, AST, CLI, server, and framework guide issues, each verified against main with exact files and tests.',
      image: '/assets/nav/nav-issues.webp',
      imageWidth: 800,
      imageHeight: 600,
      imageAlt: 'Glide pixel mascot holding a star beside a git branch merge tree',
    },
  },
  {
    id: 'releases',
    label: 'Releases',
    subtitle: 'See what shipped in v3.2.1',
    href: 'https://github.com/SrivarsanK/Glide/releases',
    external: true,
    tile: 'spark',
    preview: {
      badge: 'LATEST · v3.2.1',
      title: 'Cross-file cva(), PropOrigin & mcp status',
      description:
        'Cross-file cva() & opt-in shared base scopes, strict PropOrigin Must-Flow analysis, glide mcp status, TOML & lab()/lch() support, plus Official MCP Registry.',
      image: '/assets/nav/nav-releases.webp',
      imageWidth: 800,
      imageHeight: 600,
      imageAlt: 'Glide pixel mascot launching upward on a retro monochrome pixel rocket',
    },
  },
];

export const NAV_SOCIAL_LINKS = [
  {
    label: 'Discord',
    ariaLabel: 'Join Glide on Discord',
    href: 'https://discord.gg/P46f5ugPxv',
    tile: 'discord' as PixelTileName,
  },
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
