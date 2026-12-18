export const SITE = 'https://www.glidesrc.com';

export type JsonLdNode = Record<string, unknown>;

export interface BreadcrumbItem {
  name: string;
  item: string;
}

export interface FaqSchemaItem {
  question: string;
  answer: string;
}

export type PageSchemaType =
  | 'WebPage'
  | 'TechArticle'
  | 'AboutPage'
  | 'ContactPage'
  | 'FAQPage'
  | 'CollectionPage';

export interface BuildSeoGraphOptions {
  siteOrigin?: string;
  pathname: string;
  title: string;
  description: string;
  schemaType?: PageSchemaType;
  datePublished?: string;
  dateModified?: string;
  dependencies?: string;
  breadcrumbs?: BreadcrumbItem[];
  faq?: FaqSchemaItem[];
  jsonLd?: JsonLdNode | JsonLdNode[];
  noindex?: boolean;
}

export interface TechArticleNodeOptions {
  siteOrigin?: string;
  pathname: string;
  headline: string;
  description: string;
  datePublished: string;
  dateModified: string;
  dependencies?: string;
}

export interface ContributorSchemaProfile {
  login: string;
  name: string;
  role: string;
  profileUrl: string;
  avatarUrl?: string;
  websiteUrl?: string;
  bio?: string;
  sameAs?: readonly string[];
  categories?: readonly string[];
  isFounder?: boolean;
}

export interface ContributorsGraphOptions {
  siteOrigin?: string;
  pathname?: string;
  title: string;
  description: string;
  contributors: readonly ContributorSchemaProfile[];
  categoryLabels?: Readonly<Record<string, string>>;
  datePublished?: string;
  dateModified?: string;
}

const PAGE_ENTITY_TYPES = new Set([
  'WebPage',
  'AboutPage',
  'ContactPage',
  'CollectionPage',
  'ItemPage',
  'ProfilePage',
  'TechArticle',
  'Article',
]);

const DEFAULT_DEPENDENCIES = 'Node.js >= 22.22.0; Vite 6–8 or Next.js dev server';

function normalizeOrigin(siteOrigin?: string): string {
  return (siteOrigin || SITE).replace(/\/+$/, '');
}

function normalizePath(pathname: string): string {
  if (!pathname || pathname === '/') return '/';
  const withLead = pathname.startsWith('/') ? pathname : `/${pathname}`;
  return withLead.replace(/\/+$/, '');
}

function getTypes(node: JsonLdNode): string[] {
  const raw = node['@type'];
  if (typeof raw === 'string') return [raw];
  if (Array.isArray(raw)) return raw.filter((v): v is string => typeof v === 'string');
  return [];
}

function hasType(node: JsonLdNode, typeName: string): boolean {
  return getTypes(node).includes(typeName);
}

function isPageEntity(node: JsonLdNode): boolean {
  const types = getTypes(node);
  if (types.some((t) => PAGE_ENTITY_TYPES.has(t))) return true;
  if (types.includes('FAQPage') && typeof node['@id'] === 'string' && node['@id'].endsWith('#page')) {
    return true;
  }
  return false;
}

function stripContext(node: JsonLdNode): JsonLdNode {
  if (!('@context' in node)) return { ...node };
  const clone = { ...node };
  delete clone['@context'];
  return clone;
}

function flattenInputNodes(jsonLd?: JsonLdNode | JsonLdNode[]): JsonLdNode[] {
  if (!jsonLd) return [];
  const rawList = Array.isArray(jsonLd) ? jsonLd : [jsonLd];
  const out: JsonLdNode[] = [];
  for (const item of rawList) {
    if (!item || typeof item !== 'object') continue;
    if (Array.isArray(item['@graph'])) {
      for (const nested of item['@graph']) {
        if (nested && typeof nested === 'object') {
          out.push(stripContext(nested as JsonLdNode));
        }
      }
    } else {
      out.push(stripContext(item));
    }
  }
  return out;
}

export function getBaseEntityIds(siteOrigin?: string) {
  const origin = normalizeOrigin(siteOrigin);
  return {
    org: `${origin}/#org`,
    author: `${origin}/#author`,
    website: `${origin}/#website`,
    software: `${origin}/#software`,
  };
}

export function getBaseEntities(siteOrigin?: string): JsonLdNode[] {
  const origin = normalizeOrigin(siteOrigin);
  const ids = getBaseEntityIds(origin);

  return [
    {
      '@type': 'Organization',
      '@id': ids.org,
      name: 'Glide',
      alternateName: '@srivarsank/glide',
      url: `${origin}/`,
      logo: {
        '@type': 'ImageObject',
        '@id': `${origin}/#logo`,
        url: `${origin}/assets/icon-512.png`,
        width: 512,
        height: 512,
      },
      image: `${origin}/assets/social-preview.png`,
      email: 'mailto:hello@glidesrc.com',
      founder: { '@id': ids.author },
      sameAs: [
        'https://github.com/SrivarsanK/Glide',
        'https://www.npmjs.com/package/@srivarsank/glide',
        'https://discord.gg/P46f5ugPxv',
        'https://glidesrc.hashnode.dev/',
        'https://x.com/KSrivarsan',
        'https://www.linkedin.com/in/ksrivarsan/',
      ],
    },
    {
      '@type': 'Person',
      '@id': ids.author,
      name: 'Srivarsan Kannan',
      url: 'https://srivarsank.github.io/',
      email: 'mailto:hello@glidesrc.com',
      jobTitle: 'Creator & Maintainer of Glide',
      sameAs: [
        'https://github.com/SrivarsanK',
        'https://www.linkedin.com/in/ksrivarsan/',
        'https://x.com/KSrivarsan',
        'https://srivarsank.github.io/',
        'https://www.youtube.com/@KSrivarsan',
        'https://dev.to/ksrivarsan',
        'https://buymeacoffee.com/srivarsank',
      ],
    },
    {
      '@type': 'WebSite',
      '@id': ids.website,
      url: `${origin}/`,
      name: 'Glide',
      alternateName: ['glidesrc.com', 'Glide Visual Editor'],
      description:
        'Open-source local code-native visual editor for Vite and Next.js: React, Vue, Svelte, Astro, and HTML.',
      inLanguage: 'en-US',
      publisher: { '@id': ids.org },
      author: { '@id': ids.author },
    },
    {
      '@type': 'SoftwareApplication',
      '@id': ids.software,
      name: 'Glide',
      alternateName: '@srivarsank/glide',
      applicationCategory: 'DeveloperApplication',
      applicationSubCategory: 'Visual Code Editor',
      operatingSystem: 'Windows, macOS, Linux',
      softwareVersion: '3.2.1',
      softwareRequirements: 'Node.js >= 22.22.0; Vite 6, 7, or 8, or Next.js dev server',
      license: 'https://www.apache.org/licenses/LICENSE-2.0',
      isAccessibleForFree: true,
      url: `${origin}/`,
      downloadUrl: 'https://www.npmjs.com/package/@srivarsank/glide',
      installUrl: `${origin}/install`,
      releaseNotes: 'https://github.com/SrivarsanK/Glide/releases',
      discussionUrl: 'https://github.com/SrivarsanK/Glide/discussions',
      softwareHelp: {
        '@type': 'CreativeWork',
        url: `${origin}/docs`,
      },
      sameAs: [
        'https://github.com/SrivarsanK/Glide',
        'https://www.npmjs.com/package/@srivarsank/glide',
        'https://glama.ai/mcp/servers/SrivarsanK/Glide',
      ],
      image: `${origin}/assets/social-preview.png`,
      screenshot: `${origin}/assets/editor.png`,
      description:
        'Open-source (Apache 2.0) local code-native Hybrid Studio visual editor for Vite 6–8 (React JSX/TSX, Vue, Svelte, Astro, HTML) and Next.js dev servers. Features frozen artboards, Live Preview, splice-only AST diffs with SHA-256 STALE_DIGEST checks, and a zero-SDK 18-tool MCP server.',
      featureList: [
        'Splice-only AST writes preserving formatting, comments, quotes, Tailwind variants, and cross-file cva() scopes',
        'Vite 6–8 plugin (React JSX/TSX, Vue, Svelte, Astro, HTML) and plugin-free Next.js owner-stack proxy',
        'SHA-256 STALE_DIGEST, STALE_NODE, and zero-byte UNSUPPORTED_OPERATION safety gates',
        'Frozen artboards in Design mode paired with a separate interactive Live Preview panel and pop-out',
        'Hybrid Studio 40px topbar, 55 Figma frame presets, synced Breakpoints mirrors, and WATCH AST diff drawer',
        'Native zero-SDK 18-tool stdio MCP server, 3 bundled agent skills, and 300ms glide-components.json index',
        'Loopback origin isolation (127.0.0.1 editor shell vs localhost preview) and zero production bundle bytes',
      ],
      author: { '@id': ids.author },
      publisher: { '@id': ids.org },
      offers: {
        '@type': 'Offer',
        price: '0',
        priceCurrency: 'USD',
      },
    },
  ];
}

export function createBreadcrumbNode(
  canonicalUrl: string,
  items: BreadcrumbItem[]
): JsonLdNode {
  return {
    '@type': 'BreadcrumbList',
    '@id': `${canonicalUrl}#breadcrumb`,
    itemListElement: items.map((crumb, idx) => ({
      '@type': 'ListItem',
      position: idx + 1,
      name: crumb.name,
      item: crumb.item,
    })),
  };
}

export function createFaqNode(canonicalUrl: string, items: FaqSchemaItem[]): JsonLdNode {
  return {
    '@type': 'FAQPage',
    '@id': `${canonicalUrl}#faq`,
    mainEntity: items.map((item) => ({
      '@type': 'Question',
      name: item.question,
      acceptedAnswer: {
        '@type': 'Answer',
        text: item.answer,
      },
    })),
  };
}

export function createTechArticleNode(options: TechArticleNodeOptions): JsonLdNode {
  const origin = normalizeOrigin(options.siteOrigin);
  const cleanPath = normalizePath(options.pathname);
  const canonicalUrl = `${origin}${cleanPath}`;
  const ids = getBaseEntityIds(origin);

  return {
    '@type': 'TechArticle',
    '@id': `${canonicalUrl}#article`,
    url: canonicalUrl,
    mainEntityOfPage: canonicalUrl,
    headline: options.headline,
    name: options.headline,
    description: options.description,
    inLanguage: 'en-US',
    datePublished: options.datePublished,
    dateModified: options.dateModified,
    dependencies: options.dependencies || DEFAULT_DEPENDENCIES,
    image: `${origin}/assets/social-preview.png`,
    author: { '@id': ids.author },
    publisher: { '@id': ids.org },
    about: { '@id': ids.software },
    isPartOf: { '@id': ids.website },
  };
}

export function createContributorsGraph(options: ContributorsGraphOptions): JsonLdNode[] {
  const origin = normalizeOrigin(options.siteOrigin);
  const cleanPath = normalizePath(options.pathname || '/contributors');
  const canonicalUrl = `${origin}${cleanPath}`;
  const ids = getBaseEntityIds(origin);
  const breadcrumbId = `${canonicalUrl}#breadcrumb`;
  const listId = `${canonicalUrl}#contributors`;

  const personIdFor = (contributor: ContributorSchemaProfile): string => {
    if (contributor.isFounder) return ids.author;
    const slug = contributor.login.toLowerCase().replace(/[^a-z0-9_-]/g, '');
    return `${canonicalUrl}#contributor-${slug}`;
  };

  const pageNode: JsonLdNode = {
    '@type': 'CollectionPage',
    '@id': `${canonicalUrl}#page`,
    url: canonicalUrl,
    name: options.title,
    description: options.description,
    inLanguage: 'en-US',
    isPartOf: { '@id': ids.website },
    about: { '@id': ids.software },
    author: { '@id': ids.author },
    publisher: { '@id': ids.org },
    breadcrumb: { '@id': breadcrumbId },
    mainEntity: { '@id': listId },
    primaryImageOfPage: {
      '@type': 'ImageObject',
      url: `${origin}/assets/social-preview.png`,
    },
  };
  if (options.datePublished) pageNode.datePublished = options.datePublished;
  if (options.dateModified) pageNode.dateModified = options.dateModified;

  const breadcrumbNode = createBreadcrumbNode(canonicalUrl, [
    { name: 'Glide', item: `${origin}/` },
    { name: 'Contributors', item: canonicalUrl },
  ]);

  const itemListNode: JsonLdNode = {
    '@type': 'ItemList',
    '@id': listId,
    name: 'Glide Open-Source Contributors',
    description:
      'Verified contributors to Glide (@srivarsank/glide) across core architecture, documentation, AI agent workflows, and security.',
    itemListOrder: 'https://schema.org/ItemListOrderAscending',
    numberOfItems: options.contributors.length,
    itemListElement: options.contributors.map((contributor, index) => ({
      '@type': 'ListItem',
      position: index + 1,
      name: contributor.name,
      url: contributor.profileUrl,
      item: { '@id': personIdFor(contributor) },
    })),
  };

  const contributorPersonNodes: JsonLdNode[] = [];
  for (const contributor of options.contributors) {
    if (contributor.isFounder) continue;

    const sameAsSet = new Set<string>();
    if (contributor.profileUrl) sameAsSet.add(contributor.profileUrl);
    if (contributor.websiteUrl) sameAsSet.add(contributor.websiteUrl);
    for (const url of contributor.sameAs ?? []) {
      if (url) sameAsSet.add(url);
    }

    const knowsAbout = (contributor.categories ?? []).map(
      (cat) => options.categoryLabels?.[cat] ?? cat
    );

    const personNode: JsonLdNode = {
      '@type': 'Person',
      '@id': personIdFor(contributor),
      name: contributor.name,
      alternateName: `@${contributor.login}`,
      identifier: contributor.login,
      url: contributor.profileUrl,
      jobTitle: contributor.role,
      memberOf: { '@id': ids.org },
    };
    if (contributor.avatarUrl) personNode.image = contributor.avatarUrl;
    if (contributor.bio) personNode.description = contributor.bio;
    if (sameAsSet.size > 0) personNode.sameAs = Array.from(sameAsSet);
    if (knowsAbout.length > 0) personNode.knowsAbout = knowsAbout;

    contributorPersonNodes.push(personNode);
  }

  return [pageNode, breadcrumbNode, itemListNode, ...contributorPersonNodes];
}

function buildFallbackBreadcrumbs(origin: string, cleanPath: string, title: string): BreadcrumbItem[] {
  const segments = cleanPath.split('/').filter(Boolean);
  const crumbs: BreadcrumbItem[] = [{ name: 'Glide', item: `${origin}/` }];
  const labels: Record<string, string> = {
    docs: 'Documentation',
    vs: 'Compare',
    for: 'Workflows',
    install: 'Install',
    about: 'About',
    contributors: 'Contributors',
    faq: 'FAQ',
    contact: 'Contact & Contribute',
  };

  let acc = '';
  segments.forEach((seg, idx) => {
    acc += `/${seg}`;
    const isLast = idx === segments.length - 1;
    const label =
      labels[seg] ||
      (isLast
        ? title.split('|')[0].trim()
        : seg.replace(/-/g, ' ').replace(/\b\w/g, (c) => c.toUpperCase()));
    crumbs.push({ name: label, item: `${origin}${acc}` });
  });
  return crumbs;
}

export function buildSeoGraph(options: BuildSeoGraphOptions): JsonLdNode | null {
  const extraNodes = flattenInputNodes(options.jsonLd);
  if (options.noindex && extraNodes.length === 0) {
    return null;
  }

  const origin = normalizeOrigin(options.siteOrigin);
  const cleanPath = normalizePath(options.pathname);
  const canonicalUrl = `${origin}${cleanPath}`;
  const ids = getBaseEntityIds(origin);
  const baseIds = new Set(Object.values(ids));

  const graph: JsonLdNode[] = [];
  const seenIds = new Set<string>();

  for (const baseNode of getBaseEntities(origin)) {
    const id = baseNode['@id'];
    if (typeof id === 'string') seenIds.add(id);
    graph.push(baseNode);
  }

  let hasPageNode = false;
  let hasBreadcrumbNode = false;
  let hasFaqNode = false;
  let breadcrumbId: string | undefined;

  const filteredExtras: JsonLdNode[] = [];
  for (const rawNode of extraNodes) {
    const nodeId = typeof rawNode['@id'] === 'string' ? rawNode['@id'] : undefined;
    if (nodeId && baseIds.has(nodeId)) {
      // Base entities are emitted canonically above; skip legacy inline duplicates.
      continue;
    }
    if (nodeId && seenIds.has(nodeId)) {
      continue;
    }

    const node: JsonLdNode = { ...rawNode };

    if (hasType(node, 'BreadcrumbList')) {
      if (hasBreadcrumbNode) continue;
      hasBreadcrumbNode = true;
      if (!node['@id']) {
        node['@id'] = `${canonicalUrl}#breadcrumb`;
      }
      breadcrumbId = String(node['@id']);
    }

    if (hasType(node, 'FAQPage')) {
      if (hasFaqNode) continue;
      hasFaqNode = true;
    }

    if (isPageEntity(node)) {
      hasPageNode = true;
      if (!node.url) node.url = canonicalUrl;
      if (!node.name && !node.headline) node.name = options.title;
      if (!node.description) node.description = options.description;
      if (!node.inLanguage) node.inLanguage = 'en-US';
      if (!node.isPartOf) node.isPartOf = { '@id': ids.website };
      if (!node.publisher) node.publisher = { '@id': ids.org };
      if (!node.about) node.about = { '@id': ids.software };
      if (options.datePublished && !node.datePublished) {
        node.datePublished = options.datePublished;
      }
      if (options.dateModified && !node.dateModified) {
        node.dateModified = options.dateModified;
      }
      if (hasType(node, 'TechArticle')) {
        if (!node.mainEntityOfPage) node.mainEntityOfPage = canonicalUrl;
        if (!node.image) node.image = `${origin}/assets/social-preview.png`;
        if (!node.author) node.author = { '@id': ids.author };
      }
    }

    if (typeof node['@id'] === 'string') {
      seenIds.add(node['@id']);
    }
    filteredExtras.push(node);
  }

  if (!hasBreadcrumbNode && (options.breadcrumbs?.length || cleanPath !== '/')) {
    const items =
      options.breadcrumbs && options.breadcrumbs.length > 0
        ? options.breadcrumbs
        : buildFallbackBreadcrumbs(origin, cleanPath, options.title);
    const breadcrumbNode = createBreadcrumbNode(canonicalUrl, items);
    breadcrumbId = String(breadcrumbNode['@id']);
    hasBreadcrumbNode = true;
    seenIds.add(breadcrumbId);
    filteredExtras.push(breadcrumbNode);
  }

  if (!hasPageNode) {
    if (options.schemaType === 'TechArticle') {
      const articleNode = createTechArticleNode({
        siteOrigin: origin,
        pathname: cleanPath,
        headline: options.title,
        description: options.description,
        datePublished: options.datePublished || '2026-12-08',
        dateModified: options.dateModified || '2026-12-18',
        dependencies: options.dependencies,
      });
      if (breadcrumbId) articleNode.breadcrumb = { '@id': breadcrumbId };
      graph.push(articleNode);
    } else {
      const pageNode: JsonLdNode = {
        '@type': options.schemaType || 'WebPage',
        '@id': `${canonicalUrl}#page`,
        url: canonicalUrl,
        name: options.title,
        description: options.description,
        inLanguage: 'en-US',
        isPartOf: { '@id': ids.website },
        about: { '@id': ids.software },
        author: { '@id': ids.author },
        publisher: { '@id': ids.org },
        primaryImageOfPage: {
          '@type': 'ImageObject',
          url: `${origin}/assets/social-preview.png`,
        },
      };
      if (options.datePublished) pageNode.datePublished = options.datePublished;
      if (options.dateModified) pageNode.dateModified = options.dateModified;
      if (breadcrumbId) pageNode.breadcrumb = { '@id': breadcrumbId };
      graph.push(pageNode);
    }
  } else if (breadcrumbId) {
    for (const node of filteredExtras) {
      if (isPageEntity(node) && !hasType(node, 'TechArticle') && !node.breadcrumb) {
        node.breadcrumb = { '@id': breadcrumbId };
        break;
      }
    }
  }

  for (const node of filteredExtras) {
    graph.push(node);
  }

  if (!hasFaqNode && options.faq && options.faq.length > 0) {
    graph.push(createFaqNode(canonicalUrl, options.faq));
  }

  return {
    '@context': 'https://schema.org',
    '@graph': graph,
  };
}

export function serializeJsonLd(graph: JsonLdNode | null): string | null {
  if (!graph) return null;
  return JSON.stringify(graph).replace(/</g, '\\u003c');
}
