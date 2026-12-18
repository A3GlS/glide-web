// Verified contributor directory for glidesrc.com/contributors.
// Grounded directly in SrivarsanK/Glide GitHub API profiles, merged PRs/issues,
// .github/contributors.json, scripts/update-contributors.mjs, and README.md (#contributors).
// Last verified against GitHub API on 2026-12-18.

export type ContributionCategoryId = 'core' | 'docs' | 'agents' | 'security';

export interface ContributionCategory {
  id: ContributionCategoryId;
  label: string;
  shortLabel: string;
  description: string;
  /** Matches PixelTileName in src/components/PixelTile.astro. */
  tile: 'splice' | 'braces' | 'mcp' | 'shield';
  /** Derived count of credited contributors with work in this category. */
  contributorCount: number;
  /** Derived count of currently open good-first-issue tickets in this category. */
  openIssueCount: number;
}

export interface ContributionItem {
  title: string;
  category: ContributionCategoryId;
  url: string;
  /** Verified GitHub reference such as "PR #90", "Issue #41", or "927 commits". */
  ref: string;
  /** ISO date (YYYY-MM-DD) for <time datetime> and structured data. */
  date: string;
  /** Human-readable date label matching glidesrc.com conventions. */
  dateLabel: string;
  summary: string;
}

export interface ContributorProfile {
  login: string;
  name: string;
  role: string;
  /** Verified GitHub avatar URL sized for crisp 2x rendering (160x160). */
  avatarUrl: string;
  profileUrl: string;
  websiteUrl?: string;
  location?: string;
  /** Verified public profile URLs for Schema.org Person.sameAs. */
  sameAs: readonly string[];
  bio: string;
  /** Contribution areas for card badges and interactive category filtering. */
  categories: readonly ContributionCategoryId[];
  contributions: readonly ContributionItem[];
  featured: boolean;
  isFounder: boolean;
  /** Verified commit count on main from GitHub API (0 for non-commit credits). */
  commitCount: number;
}

export interface OpenStarterIssue {
  number: number;
  ref: string;
  title: string;
  category: ContributionCategoryId;
  labels: readonly string[];
  url: string;
  summary: string;
}

export interface ContributionCtaLink {
  id:
    | 'good-first-issues'
    | 'contributing'
    | 'discord'
    | 'discussion-showcase'
    | 'discussion-requests'
    | 'security-policy';
  label: string;
  href: string;
  description: string;
  /** Matches PixelTileName in src/components/PixelTile.astro. */
  tile: 'star' | 'github' | 'discord' | 'spark' | 'glide' | 'shield';
  badge?: string;
}

export interface ContributionStats {
  totalContributors: number;
  communityContributors: number;
  totalCategories: number;
  totalHighlightedContributions: number;
  totalCommits: number;
  openGoodFirstIssues: number;
  verifiedAt: string;
}

export const CONTRIBUTORS: readonly ContributorProfile[] = [
  {
    login: 'SrivarsanK',
    name: 'Srivarsan Kannan',
    role: 'Creator & Maintainer',
    avatarUrl: 'https://avatars.githubusercontent.com/u/199361054?v=4&s=160',
    profileUrl: 'https://github.com/SrivarsanK',
    websiteUrl: 'https://srivarsank.github.io/',
    location: 'Chennai, India',
    sameAs: [
      'https://github.com/SrivarsanK',
      'https://www.linkedin.com/in/ksrivarsan/',
      'https://x.com/KSrivarsan',
      'https://srivarsank.github.io/',
    ],
    bio: "Full-Stack/AI Developer & Video Editor | Building Glide | B.Tech AI '28 @ SRMIST",
    categories: ['core', 'docs', 'agents', 'security'],
    featured: true,
    isFounder: true,
    commitCount: 984,
    contributions: [
      {
        title: 'Creator & lead architecture of Glide (v1.0–v3.2.1)',
        category: 'core',
        url: 'https://github.com/SrivarsanK/Glide/commits/main?author=SrivarsanK',
        ref: '984 commits',
        date: '2026-12-18',
        dateLabel: 'Jun–Dec 2026',
        summary:
          'Designed and built Glide across packages/core, ast-writer, overlay, server, vite-plugin, babel-plugin, cli, and framework adapters, shipping v3.2.1 with cross-file cva() editing, strict PropOrigin Must-Flow analysis, focus-safe live refreshes, Hybrid Studio frozen artboards, Live Preview, WATCH AST diffing, Official MCP Registry & Glama listings, and 95 Vitest suites (1,295 tests).',
      },
      {
        title: 'Cross-file cva() editing, PropOrigin Must-Flow & compiler hardening',
        category: 'core',
        url: 'https://github.com/SrivarsanK/Glide/pull/215',
        ref: 'PR #215',
        date: '2026-12-18',
        dateLabel: '18 Dec 2026',
        summary:
          'Shipped Batch G1 across PR #213, PR #214, and PR #215: file-extension JSX dialect inference for .ts/.mts/.cts generics, intraprocedural PropOrigin Must-Flow and callSiteField spread guards, path-gated cross-file cva() editing with opt-in shared base scope, and atomic multi-file transactions.',
      },
      {
        title: 'Splice-only AST writer & class-expression scopes',
        category: 'core',
        url: 'https://github.com/SrivarsanK/Glide/pull/5',
        ref: 'PR #5',
        date: '2026-10-30',
        dateLabel: '30 Oct 2026',
        summary:
          'Replaced return-statement reprinting with targeted source splicing so comments, quotes, and Tailwind variants stay untouched—paired with cn/clsx/cva class expressions and edit scopes in PR #4 and PR #6.',
      },
      {
        title: 'Vite-hosted editor & Vue, Svelte, Astro, HTML write-back',
        category: 'core',
        url: 'https://github.com/SrivarsanK/Glide/pull/9',
        ref: 'PR #9',
        date: '2026-11-11',
        dateLabel: '11 Nov 2026',
        summary:
          'Hosted the editor inside Vite at /__glide/ and added position-based template adapters for Vue, Svelte, Astro, and plain HTML (expanded with template insert, delete, and move in PR #72).',
      },
      {
        title: '18-tool local stdio MCP server & bundled agent skills',
        category: 'agents',
        url: 'https://github.com/SrivarsanK/Glide/pull/33',
        ref: 'PR #33',
        date: '2026-11-22',
        dateLabel: '22 Nov 2026',
        summary:
          'Shipped the local stdio MCP server (glide mcp), bundled agent skills, and insert_markup plus live editor agent-activity indicators across PR #33, PR #35, and PR #37.',
      },
      {
        title: 'Split-origin isolation, path containment & Layers XSS hardening',
        category: 'security',
        url: 'https://github.com/SrivarsanK/Glide/pull/66',
        ref: 'PR #66',
        date: '2026-11-28',
        dateLabel: '28 Nov 2026',
        summary:
          'Hardened loopback IP vs localhost origin isolation (building on PR #11), canonicalized Windows 8.3 paths in ProjectPaths, and escaped overlay innerHTML against Layers XSS.',
      },
      {
        title: 'Documentation index, CONTRIBUTING.md & annotated editor guide',
        category: 'docs',
        url: 'https://github.com/SrivarsanK/Glide/pull/18',
        ref: 'PR #18',
        date: '2026-11-21',
        dateLabel: '21 Nov 2026',
        summary:
          'Authored the repository README, CONTRIBUTING.md, docs/INSTALL.md, GLOSSARY.md, AGENTS.md, and the 17-callout Hybrid Studio editor guide.',
      },
    ],
  },
  {
    login: 'luckey8031',
    name: 'Lucky Sharma',
    role: 'Core, Docs & Agents Contributor',
    avatarUrl: 'https://avatars.githubusercontent.com/u/362657962?v=4&s=160',
    profileUrl: 'https://github.com/luckey8031',
    sameAs: ['https://github.com/luckey8031'],
    bio: 'Shipped Tailwind fontFamily (font-*) AST rewriting, install-skills CLI flags and validation, JSON/MDX highlighting, SvelteKit/Astro routes, React & Tailwind v3 starter guides, and Discord/contributor scripts.',
    categories: ['core', 'docs', 'agents'],
    featured: false,
    isFounder: false,
    commitCount: 10,
    contributions: [
      {
        title: 'Validate --agent values and support --agent=<name> in install-skills',
        category: 'core',
        url: 'https://github.com/SrivarsanK/Glide/pull/180',
        ref: 'PR #180',
        date: '2026-12-17',
        dateLabel: '17 Dec 2026',
        summary:
          'Hardened install-skills CLI parsing in packages/cli/src/installer.ts and packages/cli/src/start.ts to accept --agent=<name>, reject missing or flag-like values cleanly without a stack trace, and added tests in src/__tests__/cli.test.ts and src/__tests__/installer.test.ts (closes #174).',
      },
      {
        title: 'Write Tailwind fontFamily (font-*) utility edits in the AST writer',
        category: 'core',
        url: 'https://github.com/SrivarsanK/Glide/pull/167',
        ref: 'PR #167',
        date: '2026-12-17',
        dateLabel: '17 Dec 2026',
        summary:
          'Added surgical Tailwind font-* class rewriting for fontFamily in packages/ast-writer/src/tailwind-class-plan.ts and packages/core/src/tailwind-tokens.ts using theme.fontFamilies and theme.projectFonts while preserving font-weight utilities and Tailwind v3 variable stacks (closes #123).',
      },
      {
        title: 'Tailwind CSS v3 (tailwind.config) + Glide starter guide',
        category: 'docs',
        url: 'https://github.com/SrivarsanK/Glide/pull/181',
        ref: 'PR #181',
        date: '2026-12-16',
        dateLabel: '16 Dec 2026',
        summary:
          'Authored docs/guides/tailwind-v3-starter.md covering tailwind.config.* custom theme tokens, WATCH AST diffs, and Tailwind v3 vs. v4 editing boundaries, linked from docs/README.md and docs/INSTALL.md (closes #177).',
      },
      {
        title: 'Add --dry-run, --json, and --help flags to update-contributors.mjs',
        category: 'core',
        url: 'https://github.com/SrivarsanK/Glide/pull/179',
        ref: 'PR #179',
        date: '2026-12-16',
        dateLabel: '16 Dec 2026',
        summary:
          'Added local --dry-run previews, structured --json output, and --help usage to scripts/update-contributors.mjs with unit tests in src/__tests__/update-contributors.test.ts (closes #176).',
      },
      {
        title: 'Add JSON/JSONC and MDX syntax highlighting for the Code panel',
        category: 'core',
        url: 'https://github.com/SrivarsanK/Glide/pull/163',
        ref: 'PR #163',
        date: '2026-12-16',
        dateLabel: '16 Dec 2026',
        summary:
          'Added lossless .json, .jsonc, and .mdx tokenization (with CommonMark code spans, fences, and JS import/export lines) to packages/core/src/code-highlight.ts and tests in src/__tests__/code-panel.test.ts (closes #151).',
      },
      {
        title: 'Discover SvelteKit named-layout (+page@*.svelte) and Astro .html routes',
        category: 'core',
        url: 'https://github.com/SrivarsanK/Glide/pull/164',
        ref: 'PR #164',
        date: '2026-12-16',
        dateLabel: '16 Dec 2026',
        summary:
          'Extended listRoutes() in packages/core/src/routes.ts so SvelteKit +page@*.svelte layout resets and Astro static .html pages appear automatically in the Pages switcher (closes #150).',
      },
      {
        title: 'Add --dry-run and --json flags to glide install-skills',
        category: 'agents',
        url: 'https://github.com/SrivarsanK/Glide/pull/165',
        ref: 'PR #165',
        date: '2026-12-16',
        dateLabel: '16 Dec 2026',
        summary:
          'Added --dry-run preview output and machine-readable --json output to packages/cli/src/installer.ts and CLI help, with unit tests in src/__tests__/installer.test.ts (closes #125).',
      },
      {
        title: 'React + Vite + Tailwind v4 starter guide',
        category: 'docs',
        url: 'https://github.com/SrivarsanK/Glide/pull/166',
        ref: 'PR #166',
        date: '2026-12-16',
        dateLabel: '16 Dec 2026',
        summary:
          'Authored docs/guides/react-vite-starter.md covering glideSourceStamping() beside react(), static and cn() JSX edits, Tokens tab edits, and write-back boundaries, linked from docs/README.md and docs/INSTALL.md (closes #120).',
      },
      {
        title: 'Zero-dependency Discord release announcement script (notify-discord-release.mjs)',
        category: 'core',
        url: 'https://github.com/SrivarsanK/Glide/pull/168',
        ref: 'PR #168',
        date: '2026-12-16',
        dateLabel: '16 Dec 2026',
        summary:
          'Added scripts/notify-discord-release.mjs to format CHANGELOG.md entries into Discord #releases webhook embeds with --dry-run support and unit tests in src/__tests__/notify-discord-release.test.ts (closes #116).',
      },
      {
        title: 'Discord 429 rate-limit handling, optional channels, and --dry-run in update-discord-stats.mjs',
        category: 'core',
        url: 'https://github.com/SrivarsanK/Glide/pull/169',
        ref: 'PR #169',
        date: '2026-12-16',
        dateLabel: '16 Dec 2026',
        summary:
          'Hardened scripts/update-discord-stats.mjs with HTTP 429 Retry-After backoff, optional stat channel IDs, and --dry-run preview mode, backed by unit tests in src/__tests__/update-discord-stats.test.ts (closes #115).',
      },
    ],
  },
  {
    login: 'flaviomartil',
    name: 'Flávio Martil',
    role: 'Core, Docs & Agents Contributor',
    avatarUrl: 'https://avatars.githubusercontent.com/u/60192455?v=4&s=160',
    profileUrl: 'https://github.com/flaviomartil',
    websiteUrl: 'https://flaviomartil.com',
    location: 'São José do Rio Preto, Brazil',
    sameAs: ['https://github.com/flaviomartil', 'https://flaviomartil.com'],
    bio: 'Senior Full Stack & AI Engineer · Agents, MCP, Claude Code, TypeScript & Rust · AMD ROCm Certified',
    categories: ['core', 'docs', 'agents'],
    featured: false,
    isFounder: false,
    commitCount: 8,
    contributions: [
      {
        title: 'Support columnGap (gap-x-*), marginInline (mx-*), and marginBlock (my-*)',
        category: 'core',
        url: 'https://github.com/SrivarsanK/Glide/pull/105',
        ref: 'PR #105',
        date: '2026-12-14',
        dateLabel: '14 Dec 2026',
        summary:
          'Added surgical Tailwind class rules for columnGap (gap-x-*), marginInline (mx-*), and marginBlock (my-*) in packages/ast-writer/src/writer.ts with side/shorthand precedence and multi-value guards (closes #95).',
      },
      {
        title: 'Vue 3 + Vite + Glide starter guide',
        category: 'docs',
        url: 'https://github.com/SrivarsanK/Glide/pull/103',
        ref: 'PR #103',
        date: '2026-12-14',
        dateLabel: '14 Dec 2026',
        summary:
          'Authored docs/guides/vue-starter.md (215 lines) covering glideSourceStamping() alongside vue(), @vue/compiler-sfc template editing, and SFC boundaries, linked from docs/README.md and docs/INSTALL.md (closes #99).',
      },
      {
        title: 'Add --search, --file, --json, and --help flags to query-components.mjs',
        category: 'agents',
        url: 'https://github.com/SrivarsanK/Glide/pull/109',
        ref: 'PR #109',
        date: '2026-12-14',
        dateLabel: '14 Dec 2026',
        summary:
          'Extended skills/glide/scripts/query-components.mjs with CLI filtering, structured JSON output, and usage help plus unit tests in src/__tests__/query-components.test.ts (closes #98).',
      },
      {
        title: 'Parse ICO and AVIF image dimensions in readImageDimensions()',
        category: 'core',
        url: 'https://github.com/SrivarsanK/Glide/pull/106',
        ref: 'PR #106',
        date: '2026-12-13',
        dateLabel: '13 Dec 2026',
        summary:
          'Added zero-dependency ICO header and AVIF ISOBMFF box (readBox, pitm, ipma, ispe) dimension parsing to readImageDimensions() in packages/server/src/assets.ts, with unit tests in src/__tests__/assets.test.ts (closes #96).',
      },
      {
        title: 'Respect packageManager field and parent workspace lockfiles',
        category: 'core',
        url: 'https://github.com/SrivarsanK/Glide/pull/104',
        ref: 'PR #104',
        date: '2026-12-13',
        dateLabel: '13 Dec 2026',
        summary:
          'Updated detectPackageManager() in packages/server/src/package-updates.ts to honor package.json packageManager and parent workspace lockfiles, with unit tests in src/__tests__/package-updates.test.ts (closes #97).',
      },
      {
        title: 'Support .cjs/.mts/.cts configs and invalid config warnings',
        category: 'core',
        url: 'https://github.com/SrivarsanK/Glide/pull/107',
        ref: 'PR #107',
        date: '2026-12-13',
        dateLabel: '13 Dec 2026',
        summary:
          'Expanded loadConfigFromDisk() in packages/core/src/config-loader.ts to load .cjs, .mts, and .cts configs, warn on invalid glide.config files, and added unit tests in src/__tests__/config-loader.test.ts (closes #94).',
      },
      {
        title: 'Discover Nuxt file-based routes in listRoutes()',
        category: 'core',
        url: 'https://github.com/SrivarsanK/Glide/pull/108',
        ref: 'PR #108',
        date: '2026-12-13',
        dateLabel: '13 Dec 2026',
        summary:
          'Extended packages/core/src/routes.ts so Nuxt projects discover file-based pages/ routes automatically, with unit tests in src/__tests__/routes.test.ts (closes #92).',
      },
      {
        title: 'Svelte 5 and SvelteKit + Glide starter guide',
        category: 'docs',
        url: 'https://github.com/SrivarsanK/Glide/pull/102',
        ref: 'PR #102',
        date: '2026-12-13',
        dateLabel: '13 Dec 2026',
        summary:
          'Authored docs/guides/svelte-starter.md (259 lines) covering glideSourceStamping() with Svelte 5 and SvelteKit, automatic +page.svelte route discovery, and template boundaries, linked from docs/README.md and docs/INSTALL.md (closes #100).',
      },
    ],
  },
  {
    login: 'atom2558',
    name: 'atom2558',
    role: 'Core, Docs & Agents Contributor',
    avatarUrl: 'https://avatars.githubusercontent.com/u/172835377?v=4&s=160',
    profileUrl: 'https://github.com/atom2558',
    sameAs: ['https://github.com/atom2558'],
    bio: 'Added --json/--cwd/--help flags and CJS config detection to verify-setup.mjs, CSS Color 4 hwb() and color(srgb ...) parsing in parseColor(), plus Glide’s plain HTML + Vite starter guide, community help channels guide, and README showcase links.',
    categories: ['core', 'docs', 'agents'],
    featured: false,
    isFounder: false,
    commitCount: 5,
    contributions: [
      {
        title: 'Add --json, --cwd, and --help flags to verify-setup.mjs',
        category: 'agents',
        url: 'https://github.com/SrivarsanK/Glide/pull/182',
        ref: 'PR #182',
        date: '2026-12-17',
        dateLabel: '17 Dec 2026',
        summary:
          'Extended skills/glide/scripts/verify-setup.mjs with single-object --json output, --cwd <dir>, --help usage, and .cjs/.js/.cts config candidates, with cross-platform subprocess tests in src/__tests__/verify-setup.test.ts (closes #175).',
      },
      {
        title: 'Support hwb() and color(srgb ...) in parseColor()',
        category: 'core',
        url: 'https://github.com/SrivarsanK/Glide/pull/162',
        ref: 'PR #162',
        date: '2026-12-16',
        dateLabel: '16 Dec 2026',
        summary:
          'Extended parseColor() in packages/core/src/tailwind-tokens.ts so CSS Color 4 hwb() and color(srgb ...) theme values match Tailwind color tokens with strict syntax checks and unit tests (closes #149).',
      },
      {
        title: 'Plain HTML + Vite starter guide',
        category: 'docs',
        url: 'https://github.com/SrivarsanK/Glide/pull/159',
        ref: 'PR #159',
        date: '2026-12-16',
        dateLabel: '16 Dec 2026',
        summary:
          'Authored docs/guides/html-starter.md covering framework-free Vite setup with glideSourceStamping(), first WATCH AST diff, and static HTML boundaries (closes #126).',
      },
      {
        title: 'Community help channels guide & Discord links',
        category: 'docs',
        url: 'https://github.com/SrivarsanK/Glide/pull/158',
        ref: 'PR #158',
        date: '2026-12-16',
        dateLabel: '16 Dec 2026',
        summary:
          'Added docs/COMMUNITY.md and wired Glide Discord and support channels across .github/ISSUE_TEMPLATE/config.yml, CONTRIBUTING.md, and docs/README.md (closes #117).',
      },
      {
        title: 'Link Community Showcase and starter guides in README',
        category: 'docs',
        url: 'https://github.com/SrivarsanK/Glide/pull/156',
        ref: 'PR #156',
        date: '2026-12-16',
        dateLabel: '16 Dec 2026',
        summary:
          'Linked docs/SHOWCASE.md, framework starter guides, and Discussion #77 directly from the repository README.md.',
      },
    ],
  },
  {
    login: 'anhnt256',
    name: 'Nguyễn Tuấn Anh',
    role: 'Core & Agents Contributor',
    avatarUrl: 'https://avatars.githubusercontent.com/u/19179293?v=4&s=160',
    profileUrl: 'https://github.com/anhnt256',
    sameAs: ['https://github.com/anhnt256'],
    bio: 'Implemented the read-only glide mcp status diagnostic command for inspecting agent MCP configs and probing live Glide servers.',
    categories: ['core', 'agents'],
    featured: false,
    isFounder: false,
    commitCount: 3,
    contributions: [
      {
        title: 'Add read-only glide mcp status diagnostic command',
        category: 'agents',
        url: 'https://github.com/SrivarsanK/Glide/pull/199',
        ref: 'PR #199',
        date: '2026-12-17',
        dateLabel: '17 Dec 2026',
        summary:
          'Implemented read-only glide mcp status [--project <dir>] [--json] in packages/cli/src/mcp.ts (from #147, closes #119) to inspect .mcp.json, .cursor/mcp.json, and JSONC .vscode/mcp.json configs and probe live GlideServer state without writing files or exposing bearer tokens, with tests in src/__tests__/cli.test.ts.',
      },
    ],
  },
  {
    login: 'Cat441',
    name: 'Cat441',
    role: 'Docs & Agents Contributor',
    avatarUrl: 'https://avatars.githubusercontent.com/u/173510439?v=4&s=160',
    profileUrl: 'https://github.com/Cat441',
    sameAs: ['https://github.com/Cat441'],
    bio: 'Authored Glide’s real-world before-and-after showcase guide and extended verify-setup.mjs for Next.js, modern configs, Node version checks, and .gitignore rules.',
    categories: ['docs', 'agents'],
    featured: false,
    isFounder: false,
    commitCount: 2,
    contributions: [
      {
        title: 'Extend verify-setup.mjs for Next.js, modern configs, Node version, and .gitignore',
        category: 'agents',
        url: 'https://github.com/SrivarsanK/Glide/pull/134',
        ref: 'PR #134',
        date: '2026-12-15',
        dateLabel: '15 Dec 2026',
        summary:
          'Extended skills/glide/scripts/verify-setup.mjs with Node.js >= 22.22.0 semver checks, plugin-free Next.js attach mode, modern Vite/Astro config extensions, and ordered .gitignore rule evaluation, plus unit and CLI tests in src/__tests__/verify-setup.test.ts (from #112, closes #83).',
      },
      {
        title: 'Real-world before-and-after showcase guide',
        category: 'docs',
        url: 'https://github.com/SrivarsanK/Glide/pull/133',
        ref: 'PR #133',
        date: '2026-12-15',
        dateLabel: '15 Dec 2026',
        summary:
          'Authored docs/SHOWCASE.md (77 lines) with four verified before-and-after source diffs across JSX, cn(), Tailwind v4 @theme, and Vue SFCs, plus a submission checklist linked to Discussion #77 and docs/README.md (from #113, closes #82).',
      },
    ],
  },
  {
    login: 'm-levi',
    name: 'Mordechai Levi',
    role: 'Core & Docs Contributor',
    avatarUrl: 'https://avatars.githubusercontent.com/u/6935732?v=4&s=160',
    profileUrl: 'https://github.com/m-levi',
    sameAs: ['https://github.com/m-levi'],
    bio: 'Contributed CSS angle unit and oklab() parsing in parseColor() and authored the Astro + Glide starter guide.',
    categories: ['core', 'docs'],
    featured: false,
    isFounder: false,
    commitCount: 2,
    contributions: [
      {
        title: 'Support CSS angle units and oklab() in parseColor()',
        category: 'core',
        url: 'https://github.com/SrivarsanK/Glide/pull/135',
        ref: 'PR #135',
        date: '2026-12-15',
        dateLabel: '15 Dec 2026',
        summary:
          'Added CSS angle units (deg, rad, grad, turn, none) with normalized hues for hsl()/oklch() and oklab() parsing via shared oklabToRgb() in packages/core/src/tailwind-tokens.ts, with strict token validation and unit tests (from #110, closes #93).',
      },
      {
        title: 'Astro + Glide starter guide',
        category: 'docs',
        url: 'https://github.com/SrivarsanK/Glide/pull/111',
        ref: 'PR #111',
        date: '2026-12-13',
        dateLabel: '13 Dec 2026',
        summary:
          'Authored docs/guides/astro-starter.md (202 lines) showing glideSourceStamping() under vite.plugins in astro.config.mjs, automatic src/pages route discovery, and framework island boundaries, linked from docs/README.md and docs/INSTALL.md (closes #80).',
      },
    ],
  },
  {
    login: 'kumarayush08740-rgb',
    name: 'Ayush kumar',
    role: 'Core Contributor',
    avatarUrl: 'https://avatars.githubusercontent.com/u/338123823?v=4&s=160',
    profileUrl: 'https://github.com/kumarayush08740-rgb',
    sameAs: ['https://github.com/kumarayush08740-rgb'],
    bio: 'Added flexWrap, overflow, and zIndex Tailwind AST class rules and CSS Color 4 color(display-p3 ...) and color(srgb-linear ...) parsing in Glide core.',
    categories: ['core'],
    featured: false,
    isFounder: false,
    commitCount: 2,
    contributions: [
      {
        title: 'Support flexWrap, overflow, and zIndex Tailwind class rules',
        category: 'core',
        url: 'https://github.com/SrivarsanK/Glide/pull/185',
        ref: 'PR #185',
        date: '2026-12-17',
        dateLabel: '17 Dec 2026',
        summary:
          'Added surgical Tailwind class matching, emission, and runtime-built prefix refusal for flexWrap (flex-*), overflow (overflow-*), and zIndex (z-*) in packages/ast-writer/src/tailwind-class-plan.ts with unit tests in src/__tests__/tailwind-theme.test.ts (closes #173).',
      },
      {
        title: 'Parse color(display-p3) and color(srgb-linear) in parseColor()',
        category: 'core',
        url: 'https://github.com/SrivarsanK/Glide/pull/184',
        ref: 'PR #184',
        date: '2026-12-17',
        dateLabel: '17 Dec 2026',
        summary:
          'Extended parseColor() in packages/core/src/tailwind-tokens.ts to convert CSS Color 4 color(display-p3 ...) and color(srgb-linear ...) theme tokens to sRGB with out-of-gamut channel checks and unit tests in src/__tests__/tailwind-theme.test.ts (closes #171).',
      },
    ],
  },
  {
    login: 'vashisht-k',
    name: 'Vashisht Kalbhile',
    role: 'Core & Docs Contributor',
    avatarUrl: 'https://avatars.githubusercontent.com/u/92300431?v=4&s=160',
    profileUrl: 'https://github.com/vashisht-k',
    sameAs: ['https://github.com/vashisht-k'],
    bio: 'Added CSS Color 4 lab() and lch() parsing in parseColor() and extended scripts/check-doc-versions.mjs with --json output, -h/--help usage, and strict unknown-flag validation.',
    categories: ['core', 'docs'],
    featured: false,
    isFounder: false,
    commitCount: 2,
    contributions: [
      {
        title: 'Parse CSS Color 4 lab() and lch() colors in parseColor()',
        category: 'core',
        url: 'https://github.com/SrivarsanK/Glide/pull/209',
        ref: 'PR #209',
        date: '2026-12-17',
        dateLabel: '17 Dec 2026',
        summary:
          'Extended parseColor() in packages/core/src/tailwind-tokens.ts to parse CSS Color 4 lab() and lch() tokens into sRGB with strict syntax checks and unit tests in src/__tests__/tailwind-theme.test.ts (closes #206).',
      },
      {
        title: 'Add --json, --help, and unknown-flag validation to check-doc-versions.mjs',
        category: 'core',
        url: 'https://github.com/SrivarsanK/Glide/pull/208',
        ref: 'PR #208',
        date: '2026-12-17',
        dateLabel: '17 Dec 2026',
        summary:
          'Added single-object --json output, -h/--help usage, and strict rejection of unknown flags or positional arguments via node:util parseArgs in scripts/check-doc-versions.mjs, with unit and subprocess tests in src/__tests__/doc-versions.test.ts (closes #205).',
      },
    ],
  },
  {
    login: 'HeyImBG',
    name: 'Berat Gül',
    role: 'Core Contributor',
    avatarUrl: 'https://avatars.githubusercontent.com/u/52474798?v=4&s=160',
    profileUrl: 'https://github.com/HeyImBG',
    location: 'İstanbul',
    sameAs: ['https://github.com/HeyImBG'],
    bio: 'Cyber Security Student 1/2 · Added TOML (.toml) syntax highlighting for Glide’s Code panel.',
    categories: ['core'],
    featured: false,
    isFounder: false,
    commitCount: 1,
    contributions: [
      {
        title: 'Add TOML (.toml) syntax highlighting for the Code panel',
        category: 'core',
        url: 'https://github.com/SrivarsanK/Glide/pull/210',
        ref: 'PR #210',
        date: '2026-12-17',
        dateLabel: '17 Dec 2026',
        summary:
          'Added lossless TOML (.toml) tokenization for tables, dotted keys, strings, dates, numbers, booleans, and comments in packages/core/src/code-highlight.ts with unit tests in src/__tests__/code-panel.test.ts (closes #207).',
      },
    ],
  },
  {
    login: 'A3GlS',
    name: 'AEGIS',
    role: 'Docs & Website Contributor',
    avatarUrl: 'https://avatars.githubusercontent.com/u/140848878?v=4&s=160',
    profileUrl: 'https://github.com/A3GlS',
    sameAs: ['https://github.com/A3GlS'],
    bio: 'Added the keyboard-accessible Windows / Linux and macOS shortcut toggle with zero layout shift on glidesrc.com/docs/workspace.',
    categories: ['docs'],
    featured: false,
    isFounder: false,
    commitCount: 1,
    contributions: [
      {
        title: 'Add macOS and Windows / Linux keyboard shortcut toggle on /docs/workspace',
        category: 'docs',
        url: 'https://github.com/SrivarsanK/glide-web/pull/7',
        ref: 'glide-web PR #7',
        date: '2026-12-18',
        dateLabel: '18 Dec 2026',
        summary:
          'Added an accessible Windows / Linux and macOS segmented toggle with browser platform detection, Ctrl/Alt to Cmd/Option label switching, and zero-reflow inline-grid sizing in src/pages/docs/workspace.astro and src/styles/docs.css (closes glide-web#6).',
      },
    ],
  },
  {
    login: 'kapilrc',
    name: 'Kapil',
    role: 'Core Contributor',
    avatarUrl: 'https://avatars.githubusercontent.com/u/9781393?v=4&s=160',
    profileUrl: 'https://github.com/kapilrc',
    websiteUrl: 'https://kapilrc.github.io/',
    sameAs: ['https://github.com/kapilrc', 'https://kapilrc.github.io/'],
    bio: 'Full-Stack JavaScript Developer focused on building scalable web apps and AI-powered products. Added -p / --port editor port flags to the Glide CLI.',
    categories: ['core'],
    featured: false,
    isFounder: false,
    commitCount: 1,
    contributions: [
      {
        title: 'Add -p / --port / --port= flag to set the editor port',
        category: 'core',
        url: 'https://github.com/SrivarsanK/Glide/pull/157',
        ref: 'PR #157',
        date: '2026-12-16',
        dateLabel: '16 Dec 2026',
        summary:
          'Added -p <port>, --port <port>, and --port=<port> parsing with precedence over PORT and glide.config.json in packages/cli/src/start.ts, updated CLI help, and added tests in src/__tests__/cli.test.ts (closes #152).',
      },
    ],
  },
  {
    login: 'Yuren0312',
    name: 'Yuren0312',
    role: 'Core Contributor',
    avatarUrl: 'https://avatars.githubusercontent.com/u/168316868?v=4&s=160',
    profileUrl: 'https://github.com/Yuren0312',
    sameAs: ['https://github.com/Yuren0312'],
    bio: 'Added first-class SvelteKit meta-framework detection to Glide core.',
    categories: ['core'],
    featured: false,
    isFounder: false,
    commitCount: 1,
    contributions: [
      {
        title: 'Detect SvelteKit as a first-class meta-framework',
        category: 'core',
        url: 'https://github.com/SrivarsanK/Glide/pull/155',
        ref: 'PR #155',
        date: '2026-12-16',
        dateLabel: '16 Dec 2026',
        summary:
          'Added "sveltekit" to MetaFrameworkId in packages/core/src/types.ts, detected @sveltejs/kit in detectProjectMeta(), and updated route discovery with unit tests in src/__tests__/meta.test.ts (closes #124).',
      },
    ],
  },
  {
    login: 'jay23606',
    name: 'Jay',
    role: 'Core Contributor',
    avatarUrl: 'https://avatars.githubusercontent.com/u/4602056?v=4&s=160',
    profileUrl: 'https://github.com/jay23606',
    sameAs: ['https://github.com/jay23606'],
    bio: 'Enjoy long walks in circles',
    categories: ['core'],
    featured: false,
    isFounder: false,
    commitCount: 1,
    contributions: [
      {
        title: 'Preserve line-height units when populating #prop-line-height from computed styles',
        category: 'core',
        url: 'https://github.com/SrivarsanK/Glide/pull/136',
        ref: 'PR #136',
        date: '2026-12-15',
        dateLabel: '15 Dec 2026',
        summary:
          'Added formatComputedLineHeight() in packages/overlay/src/line-height.ts and wired it into populatePropsFromComputed() in packages/overlay/src/editor-html.ts so computed pixel, rem, em, %, and unitless line-height values preserve their units through round-trip edits instead of collapsing to unitless multipliers, with unit tests in src/__tests__/overlay.test.ts (fixes #122).',
      },
    ],
  },
  {
    login: 'Om-Murugan-o7',
    name: 'Ommie_The_Coder',
    role: 'Core Contributor',
    avatarUrl: 'https://avatars.githubusercontent.com/u/222051853?v=4&s=160',
    profileUrl: 'https://github.com/Om-Murugan-o7',
    sameAs: ['https://github.com/Om-Murugan-o7'],
    bio: 'Added Tailwind typography utility rewriting for fontWeight, lineHeight, and letterSpacing in Glide’s AST writer.',
    categories: ['core'],
    featured: false,
    isFounder: false,
    commitCount: 1,
    contributions: [
      {
        title: 'Write Tailwind typography edits for fontWeight, lineHeight, and letterSpacing',
        category: 'core',
        url: 'https://github.com/SrivarsanK/Glide/pull/132',
        ref: 'PR #132',
        date: '2026-12-15',
        dateLabel: '15 Dec 2026',
        summary:
          'Added Tailwind typography utility persistence for fontWeight, lineHeight, and letterSpacing in packages/ast-writer while preserving font-family utilities, text-*/leading slash modifiers, Tailwind v4 var()/hinted weights, and cn()/cva() overlap guards (from #121, fixes #118).',
      },
    ],
  },
  {
    login: 'Javeriaf19',
    name: 'Javeria Farhan',
    role: 'Documentation Contributor',
    avatarUrl: 'https://avatars.githubusercontent.com/u/194580362?v=4&s=160',
    profileUrl: 'https://github.com/Javeriaf19',
    location: 'Pakistan',
    sameAs: ['https://github.com/Javeriaf19'],
    bio: 'Designer who can code | Undergrad SE | Design, AI, Robotics and web',
    categories: ['docs'],
    featured: false,
    isFounder: false,
    commitCount: 1,
    contributions: [
      {
        title: 'Next.js + Tailwind v4 quick-test guide',
        category: 'docs',
        url: 'https://github.com/SrivarsanK/Glide/pull/90',
        ref: 'PR #90',
        date: '2026-12-13',
        dateLabel: '13 Dec 2026',
        summary:
          'Authored docs/guides/nextjs-tailwind-v4.md (182 lines) covering plugin-free Next.js App Router + Tailwind v4 @theme token attachment, source-map verification, boundaries, and troubleshooting, and linked it from docs/README.md and docs/INSTALL.md (closes #79).',
      },
    ],
  },
  {
    login: 'Yuzu482',
    name: 'Totsugek1',
    role: 'Documentation Contributor',
    avatarUrl: 'https://avatars.githubusercontent.com/u/45513324?v=4&s=160',
    profileUrl: 'https://github.com/Yuzu482',
    sameAs: ['https://github.com/Yuzu482'],
    bio: 'Authored Glide’s coding-agent and MCP verification guide for Claude Code, Cursor, Codex CLI, and Windsurf.',
    categories: ['docs', 'agents'],
    featured: false,
    isFounder: false,
    commitCount: 1,
    contributions: [
      {
        title: 'Connect Glide to coding agents & verify canvas edits',
        category: 'docs',
        url: 'https://github.com/SrivarsanK/Glide/pull/91',
        ref: 'PR #91',
        date: '2026-12-13',
        dateLabel: '13 Dec 2026',
        summary:
          'Authored docs/guides/mcp-workflows.md (137 lines) walking through MCP setup and verification across Claude Code, Cursor, Codex CLI, and Windsurf—including Windows stdio config, get_project_info/get_selection checks, and shared undo history (closes #81).',
      },
    ],
  },
  {
    login: 'ts-76',
    name: 'T.S.',
    role: 'Security Contributor',
    avatarUrl: 'https://avatars.githubusercontent.com/u/108617014?v=4&s=160',
    profileUrl: 'https://github.com/ts-76',
    websiteUrl: 'https://tslab.app/',
    location: 'Sapporo',
    sameAs: [
      'https://github.com/ts-76',
      'https://tslab.app/',
      'https://x.com/ts_create_',
    ],
    bio: 'I build open-source tools for Hono, docs, slides, and developer workflows.',
    categories: ['security'],
    featured: false,
    isFounder: false,
    commitCount: 0,
    contributions: [
      {
        title: 'Private vulnerability reporting & responsible disclosure',
        category: 'security',
        url: 'https://github.com/SrivarsanK/Glide/issues/41',
        ref: 'Issue #41',
        date: '2026-11-27',
        dateLabel: '27 Nov 2026',
        summary:
          'Flagged that GitHub’s private vulnerability reporting form referenced by SECURITY.md was disabled and asked for a private channel instead of disclosing publicly—prompting Glide to enable GitHub Security Advisories (credited in .github/contributors.json).',
      },
    ],
  },
];

export const OPEN_STARTER_ISSUES: readonly OpenStarterIssue[] = [
  {
    number: 204,
    ref: 'Issue #204',
    title: 'docs: add remote access, Docker, WSL2, and LAN setup guide',
    category: 'docs',
    labels: ['documentation', 'good first issue'],
    url: 'https://github.com/SrivarsanK/Glide/issues/204',
    summary:
      'Write a focused guide for remoteAccess host/origin allowlists, Docker containers, WSL2 port forwarding, and LAN dev setups.',
  },
  {
    number: 203,
    ref: 'Issue #203',
    title: 'docs: add CSS animations and Live Preview authoring guide',
    category: 'docs',
    labels: ['documentation', 'good first issue'],
    url: 'https://github.com/SrivarsanK/Glide/issues/203',
    summary:
      'Document authoring enter, in-view, and loop CSS keyframe presets, prefers-reduced-motion guards, and Live Preview replay.',
  },
  {
    number: 202,
    ref: 'Issue #202',
    title: 'docs(skills): sync bundled AI skills and architecture reference with Glide 3.1.2',
    category: 'agents',
    labels: ['documentation', 'good first issue'],
    url: 'https://github.com/SrivarsanK/Glide/issues/202',
    summary:
      'Refresh bundled skills and reference docs in skills/ so CLI flags, MCP diagnostics, and Tailwind rules match Glide v3.1.2.',
  },
  {
    number: 201,
    ref: 'Issue #201',
    title: 'docs: audit and refresh v3.1.2 docs (README, CONTRIBUTING, INSTALL, test index, and doc template)',
    category: 'docs',
    labels: ['documentation', 'good first issue'],
    url: 'https://github.com/SrivarsanK/Glide/issues/201',
    summary:
      'Audit and bump v3.1.2 references across README.md, CONTRIBUTING.md, docs/INSTALL.md, src/__tests__/README.md, and doc templates.',
  },
  {
    number: 198,
    ref: 'Issue #198',
    title: 'feat(mcp): add computed-DOM verification oracle (WCAG/APCA contrast, overflow, and overlap guard) for AI agents',
    category: 'agents',
    labels: ['enhancement', 'help wanted', 'good first issue', 'deep-tech', 'mcp'],
    url: 'https://github.com/SrivarsanK/Glide/issues/198',
    summary:
      'Deep-tech (design note required): add a computed-DOM verification oracle checking WCAG/APCA contrast, overflow, and element overlap for MCP agents.',
  },
  {
    number: 197,
    ref: 'Issue #197',
    title: 'perf(core): replace O(N^2) snapping in bridge-snap.ts with a zero-alloc 2D spatial index and sweep-line gap solver',
    category: 'core',
    labels: ['enhancement', 'help wanted', 'good first issue', 'deep-tech', 'geometry'],
    url: 'https://github.com/SrivarsanK/Glide/issues/197',
    summary:
      'Deep-tech (design note required): replace O(N^2) snapping in packages/core/src/bridge-snap.ts with a zero-alloc 2D spatial index and sweep-line solver.',
  },
  {
    number: 196,
    ref: 'Issue #196',
    title: 'feat(ast-writer): add cross-module cva/tv() resolution and interprocedural className forwarding analysis',
    category: 'core',
    labels: ['enhancement', 'help wanted', 'good first issue', 'deep-tech', 'static-analysis'],
    url: 'https://github.com/SrivarsanK/Glide/issues/196',
    summary:
      'Deep-tech (design note required): cross-file cva() and intraprocedural PropOrigin shipped in v3.2.0; remaining scope covers tv() support and interprocedural className forwarding across components.',
  },
  {
    number: 195,
    ref: 'Issue #195',
    title: 'feat(ast-writer): replace Tailwind prefix heuristics with a CSS property-subsumption DAG and v3/v4 cascade solver',
    category: 'core',
    labels: ['enhancement', 'help wanted', 'good first issue', 'deep-tech', 'css-engine'],
    url: 'https://github.com/SrivarsanK/Glide/issues/195',
    summary:
      'Deep-tech (design note required): replace prefix heuristics with a formal CSS property-subsumption DAG and Tailwind v3/v4 cascade solver.',
  },
  {
    number: 194,
    ref: 'Issue #194',
    title: 'refactor(ast-writer): build a pure Babel CST splice engine to remove recast and unblock Babel 8',
    category: 'core',
    labels: ['enhancement', 'help wanted', 'good first issue', 'deep-tech', 'compiler'],
    url: 'https://github.com/SrivarsanK/Glide/issues/194',
    summary:
      'Deep-tech (design note required): replace recast with a pure Babel CST splice engine in packages/ast-writer to unblock Babel 8.',
  },
  {
    number: 188,
    ref: 'Issue #188',
    title: 'fix(cli): support --agent=<name>, --project=<dir>, and whitespace trimming in parseMcpArgs()',
    category: 'core',
    labels: ['bug', 'good first issue'],
    url: 'https://github.com/SrivarsanK/Glide/issues/188',
    summary:
      'Support --agent=<name> and --project=<dir> inline forms, reject missing or flag-like values, and trim whitespace in parseMcpArgs() in packages/cli/src/mcp.ts.',
  },
];

const CATEGORY_DEFINITIONS: readonly Omit<
  ContributionCategory,
  'contributorCount' | 'openIssueCount'
>[] = [
  {
    id: 'core',
    label: 'Core & Architecture',
    shortLabel: 'Core',
    description:
      'Splice-only AST writer, framework template adapters, Hybrid Studio canvas, local transaction server, and CLI.',
    tile: 'splice',
  },
  {
    id: 'docs',
    label: 'Documentation & Guides',
    shortLabel: 'Docs',
    description:
      'Framework quick-test guides, installation references, MCP workflow walkthroughs, and contributor onboarding docs.',
    tile: 'braces',
  },
  {
    id: 'agents',
    label: 'Agents & Skills',
    shortLabel: 'Agents',
    description:
      '18-tool local stdio MCP server, coding-agent integration guides, and bundled agent skill scripts.',
    tile: 'mcp',
  },
  {
    id: 'security',
    label: 'Security & Trust',
    shortLabel: 'Security',
    description:
      'Responsible vulnerability reporting, loopback split-origin isolation, path containment, and atomic write verification.',
    tile: 'shield',
  },
];

export const CONTRIBUTOR_CATEGORIES: readonly ContributionCategory[] =
  CATEGORY_DEFINITIONS.map((category) => ({
    ...category,
    contributorCount: CONTRIBUTORS.filter((contributor) =>
      contributor.categories.includes(category.id),
    ).length,
    openIssueCount: OPEN_STARTER_ISSUES.filter(
      (issue) => issue.category === category.id,
    ).length,
  }));

export const CONTRIBUTION_CTA_LINKS: readonly ContributionCtaLink[] = [
  {
    id: 'good-first-issues',
    label: 'Pick a good first issue',
    href: 'https://github.com/SrivarsanK/Glide/issues?q=is%3Aissue+is%3Aopen+label%3A%22good+first+issue%22',
    description: `${OPEN_STARTER_ISSUES.length} open good first issues across CLI, core, docs, bundled skills, MCP, and deep-tech tracks (${OPEN_STARTER_ISSUES.map((issue) => `#${issue.number}`).join(', ')}).`,
    tile: 'star',
    badge: `${OPEN_STARTER_ISSUES.length} open`,
  },
  {
    id: 'contributing',
    label: 'Read CONTRIBUTING.md',
    href: 'https://github.com/SrivarsanK/Glide/blob/main/CONTRIBUTING.md',
    description:
      'Checkout setup, workspace package boundaries, verification commands, and pull request checklist.',
    tile: 'github',
  },
  {
    id: 'discord',
    label: 'Join Glide Discord',
    href: 'https://discord.gg/P46f5ugPxv',
    description:
      'Ask setup questions, coordinate on good first issues, and share before-and-after canvas edits with maintainers.',
    tile: 'discord',
    badge: 'Community',
  },
  {
    id: 'discussion-showcase',
    label: 'Show what you edited (#77)',
    href: 'https://github.com/SrivarsanK/Glide/discussions/77',
    description:
      'Share real before-and-after diffs, layouts, or components you shaped on the Glide canvas.',
    tile: 'spark',
  },
  {
    id: 'discussion-requests',
    label: 'Request a framework or workflow (#78)',
    href: 'https://github.com/SrivarsanK/Glide/discussions/78',
    description:
      'Propose a new adapter, route convention, or agent workflow and vote on community requests.',
    tile: 'glide',
  },
  {
    id: 'security-policy',
    label: 'Report a vulnerability (SECURITY.md)',
    href: 'https://github.com/SrivarsanK/Glide/blob/main/SECURITY.md',
    description:
      'Use GitHub private vulnerability reporting for loopback trust-boundary or path-containment findings.',
    tile: 'shield',
  },
];

export const CONTRIBUTION_STATS: ContributionStats = {
  totalContributors: CONTRIBUTORS.length,
  communityContributors: CONTRIBUTORS.filter((c) => !c.isFounder).length,
  totalCategories: CONTRIBUTOR_CATEGORIES.length,
  totalHighlightedContributions: CONTRIBUTORS.reduce(
    (sum, c) => sum + c.contributions.length,
    0,
  ),
  totalCommits: CONTRIBUTORS.reduce((sum, c) => sum + c.commitCount, 0),
  openGoodFirstIssues: OPEN_STARTER_ISSUES.length,
  verifiedAt: '2026-12-18',
};
