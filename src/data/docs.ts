export interface DocsNavGroup {
  group: string;
  items: { id: string; label: string }[];
}

export const DOCS_NAV: DocsNavGroup[] = [
  {
    group: 'Getting started',
    items: [
      { id: 'quick-start', label: 'Quick start' },
      { id: 'frameworks', label: 'Framework setup' },
      { id: 'ai-prompts', label: 'AI setup prompts' },
      { id: 'configuration', label: 'Configuration' },
    ],
  },
  {
    group: 'Editing & safety',
    items: [
      { id: 'write-loop', label: 'Architecture & write loop' },
      { id: 'adapters', label: 'Framework adapters' },
      { id: 'tailwind', label: 'Tailwind rewriting' },
      { id: 'staged-edits', label: 'Staged edits & drag' },
      { id: 'shortcuts', label: 'Keyboard shortcuts' },
    ],
  },
  {
    group: 'AI agents & MCP',
    items: [
      { id: 'skills', label: 'Agent skills' },
      { id: 'mcp-server', label: 'MCP server & tools' },
      { id: 'registry', label: 'Component registry' },
    ],
  },
  {
    group: 'Operations',
    items: [{ id: 'troubleshooting', label: 'Error codes & fixes' }],
  },
];

export const PACKAGE_MANAGERS = [
  { id: 'npm', label: 'npm', cmd: 'npm install -D @srivarsank/glide' },
  { id: 'pnpm', label: 'pnpm', cmd: 'pnpm add -D @srivarsank/glide' },
  { id: 'yarn', label: 'yarn', cmd: 'yarn add -D @srivarsank/glide' },
  { id: 'bun', label: 'bun', cmd: 'bun add -d @srivarsank/glide' },
];

export const GLIDE_CONFIG_EXAMPLE = `{
  "port": 7777,
  "targetPort": 5173,
  "historyLimit": 100,
  "snapThresholdPx": 4,
  "defaultViewport": {
    "width": 1440,
    "height": 1024
  }
}`;

export const REMOTE_ACCESS_EXAMPLE = `{
  "remoteAccess": {
    "bindAddress": "0.0.0.0",
    "allowedHosts": ["dev.internal:5173"],
    "allowedOrigins": ["http://dev.internal:5173"]
  }
}`;

export const GITHUB_PACKAGES_NPMRC = `@srivarsank:registry=https://npm.pkg.github.com`;

export const PLUGIN_OPTIONS_EXAMPLE = `import { glideSourceStamping } from '@srivarsank/glide/vite-plugin';

// Keep source stamping active while serving the editor via standalone \`npx @srivarsank/glide\`
export default defineConfig({
  plugins: [react(), glideSourceStamping({ editor: false })],
});`;

export const REGISTRY_EXAMPLE = `{
  "framework": "react",
  "buckets": [
    {
      "name": "Card",
      "file": "/src/components/Card.tsx",
      "exportType": "named",
      "line": 12,
      "elements": [
        { "id": "src/Card.tsx:13:4", "tagName": "div", "isRoot": true, "classNames": ["card"] },
        { "id": "src/Card.tsx:14:6", "tagName": "h2", "isRoot": false }
      ],
      "cssFiles": ["/src/components/Card.module.css"]
    }
  ]
}`;

export const ARCHITECTURE_PARTS = [
  {
    part: 'Vite plugin',
    role: 'Stamps elements with data-gl-source, injects bridge, serves editor at /__glide/',
    location: 'packages/vite-plugin',
  },
  {
    part: 'Bridge',
    role: 'Runs inside the app iframe to report selection, geometry, and computed styles',
    location: 'packages/core',
  },
  {
    part: 'Editor',
    role: 'Canvas UI served as a single local HTML bundle on 127.0.0.1',
    location: 'packages/overlay',
  },
  {
    part: 'Server',
    role: 'Authenticated WebSocket hub, chokidar watcher, transactions, history, and MCP bridge',
    location: 'packages/server',
  },
  {
    part: 'Writers',
    role: 'AST and exact-position source writers for JSX, Vue, Svelte, Astro, and HTML',
    location: 'packages/ast-writer, packages/adapters/*',
  },
];

export const ADAPTER_SPECS = [
  {
    framework: 'React / JSX / TSX',
    engine: 'recast + @babel/parser',
    supported:
      'Static className, cn/clsx/cva/template literals, inline style, literal text, literal props, plus insert, delete, duplicate, move, group, ungroup, arrange, extract.',
    refused:
      'className from {...spread}, conditional or shared cva classes that override the edit, moves across lexical scopes.',
  },
  {
    framework: 'Vue SFC (.vue)',
    engine: '@vue/compiler-sfc',
    supported:
      'Static class, static style, single literal text segment. Leaves <script> and <style> untouched.',
    refused: ':class, :style, v-bind, v-text/v-html, template preprocessors (Pug), structural edits.',
  },
  {
    framework: 'Svelte (.svelte)',
    engine: 'svelte/compiler (re-parsed after every edit)',
    supported: 'Static class, static style, single literal text segment.',
    refused: 'Dynamic class="a {b}", {...spread}, component tags (<Card>), structural edits.',
  },
  {
    framework: 'Astro (.astro)',
    engine: 'Exact-position opening tag scanner',
    supported: 'Static class, static style, pure literal text. Frontmatter, <script>, and <style> stay intact.',
    refused: 'class:list, class={...}, style={{...}}, set:html, {...spread}, expressions, components, structural edits.',
  },
  {
    framework: 'Plain HTML (.html)',
    engine: 'Exact-position opening tag scanner',
    supported: 'Static class, static style, pure literal text inside <body> (only in framework-free projects).',
    refused: '<html>/<head>/<body> tags, void elements (<img>), text with child elements, structural edits.',
  },
];

export const TAILWIND_PREFIXES = [
  { prop: 'Background', prefix: 'bg-', oldToken: 'bg-white', nextToken: 'bg-slate-900' },
  { prop: 'Text color', prefix: 'text-', oldToken: 'text-gray-800', nextToken: 'text-sky-400' },
  { prop: 'Width / Height', prefix: 'w-, h-', oldToken: 'w-full', nextToken: 'w-[360px]' },
  { prop: 'Padding', prefix: 'p-, px-, py-', oldToken: 'p-4', nextToken: 'p-6' },
  { prop: 'Margin', prefix: 'm-, mx-, my-', oldToken: 'mb-2', nextToken: 'mb-4' },
  { prop: 'Radius', prefix: 'rounded-', oldToken: 'rounded-md', nextToken: 'rounded-xl' },
  { prop: 'Border', prefix: 'border-', oldToken: 'border-gray-200', nextToken: 'border-sky-400' },
  { prop: 'Shadow & Opacity', prefix: 'shadow-, opacity-', oldToken: 'shadow-sm', nextToken: 'shadow-2xl' },
];

export const SHORTCUT_GROUPS = [
  {
    title: 'Tools',
    rows: [
      ['V', 'Select'],
      ['H', 'Hand / Pan'],
      ['F or A', 'Frame'],
      ['R', 'Rectangle'],
      ['O', 'Ellipse'],
      ['T', 'Text'],
      ['C', 'Comment'],
      ['E', 'Reactions (1-8)'],
    ],
  },
  {
    title: 'Editing',
    rows: [
      ['Ctrl Z', 'Undo'],
      ['Ctrl Shift Z / Ctrl Y', 'Redo'],
      ['Ctrl C / Ctrl V', 'Copy / paste'],
      ['Ctrl D', 'Duplicate'],
      ['Delete / Backspace', 'Delete'],
      ['Ctrl G / Ctrl Shift G', 'Group / ungroup'],
      ['] / [', 'Front / back (selected)'],
      ['Arrows (+ Shift)', 'Nudge 1 px (10 px)'],
    ],
  },
  {
    title: 'View',
    rows: [
      ['Ctrl 0', 'Fit to screen'],
      ['Ctrl 1', 'Zoom to 100%'],
      ['[ / ]', 'Toggle left / right panel'],
      ['\\', 'Toggle both panels'],
      ['Ctrl Alt H', 'History panel'],
      ['Ctrl E', 'Export PNG / JPG'],
      ['Esc', 'Cancel or deselect'],
    ],
  },
];

export const BUNDLED_SKILLS = [
  {
    name: 'glide',
    purpose: 'Find stamped elements, edit source without breaking canvas editability, preserve pasteboard drafts, and explain refused edits.',
  },
  {
    name: 'glide-component-segregator',
    purpose: 'Look up components by name and exact file:line:col in glide-components.json via query-components.mjs.',
  },
  {
    name: 'glide-setup',
    purpose: 'Install @srivarsank/glide, configure glideSourceStamping(), verify setup with verify-setup.mjs, and troubleshoot disconnects.',
  },
];

export interface McpToolDoc {
  name: string;
  kind: 'Read' | 'Edit' | 'Structure';
  params: string;
  summary: string;
}

export const MCP_TOOL_CATALOG: McpToolDoc[] = [
  { name: 'get_guide', kind: 'Read', params: '—', summary: 'Returns Glide authoring conventions to keep markup canvas-editable. Call once per session.' },
  { name: 'get_project_info', kind: 'Read', params: '—', summary: 'Framework, Tailwind version, entry file, and routes of the active project.' },
  { name: 'get_selection', kind: 'Read', params: '—', summary: 'Currently selected canvas elements with source refs (file:line:col) and computed styles.' },
  { name: 'get_tree', kind: 'Read', params: 'file', summary: 'Element tree of one relative source file with each element reference.' },
  { name: 'get_source', kind: 'Read', params: 'source', summary: 'Exact element source and SHA-256 file digest (expectedDigest) for safe writes.' },
  { name: 'update_styles', kind: 'Edit', params: 'source, styles, breakpoint?, state?, expectedDigest?', summary: 'Write camelCase CSS properties as Tailwind tokens or inline styles while preserving variants.' },
  { name: 'set_text', kind: 'Edit', params: 'source, text, expectedDigest?', summary: 'Replace literal text of one element.' },
  { name: 'set_attribute', kind: 'Edit', params: 'source, name, value, expectedDigest?', summary: 'Set or remove literal HTML attributes (href, target, rel, id, popover, aria-*, etc.).' },
  { name: 'retag', kind: 'Edit', params: 'source, tag, attributes?, expectedDigest?', summary: 'Change HTML tag (e.g. div -> a with href or button with popoverTarget) with HTML validation.' },
  { name: 'insert_markup', kind: 'Structure', params: 'source, markup, sibling?, position?, expectedDigest?', summary: 'Insert a static JSX element tree inside source (before/after sibling or last).' },
  { name: 'duplicate_element', kind: 'Structure', params: 'source, expectedDigest?', summary: 'Duplicate one JSX element right after itself.' },
  { name: 'move_element', kind: 'Structure', params: 'source, parent, sibling?, position?, expectedDigest?', summary: 'Move one JSX element into a parent in the same file.' },
  { name: 'extract_component', kind: 'Structure', params: 'source, name, expectedDigest?', summary: 'Extract a self-contained JSX subtree into a PascalCase component above the caller.' },
  { name: 'delete_element', kind: 'Structure', params: 'source, expectedDigest?', summary: 'Delete one element and its children from source (undoable on canvas).' },
];

export const TROUBLESHOOTING_ROWS = [
  {
    code: 'STALE_DIGEST',
    cause: 'The file changed on disk (via IDE or agent) after the element was selected.',
    fix: 'Re-select the element on the canvas, or call get_source again before the next MCP write.',
  },
  {
    code: 'STALE_NODE',
    cause: 'The JSX element content hash no longer matches the stamped node.',
    fix: 'Let HMR settle and re-select the target element.',
  },
  {
    code: 'UNSUPPORTED_OPERATION',
    cause: 'Target uses computed classes (:class, class:list, {...spread}), expressions, or a non-JSX structural edit.',
    fix: 'Edit that binding directly in source; keep static classes literal where canvas editing is desired.',
  },
  {
    code: 'No [Glide] Editor: line',
    cause: 'glideSourceStamping() is missing from the active Vite/Astro config or imported as { glide }.',
    fix: "Import { glideSourceStamping } from '@srivarsank/glide/vite-plugin', append it to plugins, and restart dev server.",
  },
  {
    code: 'Select works, properties disabled',
    cause: 'Dev server was not restarted after adding the plugin, so DOM lacks data-gl-source stamps.',
    fix: 'Restart npm run dev and reload http://127.0.0.1:5173/__glide/.',
  },
  {
    code: 'Editor says Disconnected',
    cause: 'Opened from an untrusted host or origin rather than the printed loopback URL.',
    fix: 'Open the printed http://127.0.0.1:<port>/__glide/ URL, or configure remoteAccess in glide.config.json.',
  },
];
