export interface FrameworkSetup {
  id: string;
  label: string;
  filename: string;
  code: string;
  runLabel?: string;
  runCmd?: string;
  openLabel?: string;
  openCmd?: string;
  openDisplay?: string;
}

export const FRAMEWORK_SETUPS: FrameworkSetup[] = [
  {
    id: 'react',
    label: 'React',
    filename: 'vite.config.ts',
    code: `import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import { glideSourceStamping } from '@srivarsank/glide/vite-plugin';

export default defineConfig({
  plugins: [react(), glideSourceStamping()],
});`,
  },
  {
    id: 'nextjs',
    label: 'Next.js',
    filename: 'terminal (no Vite plugin needed)',
    code: `# Terminal 1: start your Next.js dev server
npm run dev

# Terminal 2: attach Glide to port 3000
npx @srivarsank/glide 3000

# Development uses React owner stacks + dev source maps.
# Component call sites stay read-only; edit inside the component file.`,
    runLabel: 'Start',
    runCmd: 'npx @srivarsank/glide 3000',
    openLabel: 'Open',
    openCmd: 'http://localhost:7777',
    openDisplay: 'localhost:7777',
  },
  {
    id: 'vue',
    label: 'Vue',
    filename: 'vite.config.ts',
    code: `import { defineConfig } from 'vite';
import vue from '@vitejs/plugin-vue';
import { glideSourceStamping } from '@srivarsank/glide/vite-plugin';

export default defineConfig({
  plugins: [vue(), glideSourceStamping()],
});`,
  },
  {
    id: 'svelte',
    label: 'Svelte',
    filename: 'vite.config.ts',
    code: `import { defineConfig } from 'vite';
import { svelte } from '@sveltejs/vite-plugin-svelte';
import { glideSourceStamping } from '@srivarsank/glide/vite-plugin';

export default defineConfig({
  plugins: [svelte(), glideSourceStamping()],
});`,
  },
  {
    id: 'astro',
    label: 'Astro',
    filename: 'astro.config.mjs',
    code: `import { defineConfig } from 'astro/config';
import { glideSourceStamping } from '@srivarsank/glide/vite-plugin';

export default defineConfig({
  vite: {
    plugins: [glideSourceStamping()],
  },
});`,
  },
  {
    id: 'html',
    label: 'HTML',
    filename: 'vite.config.ts',
    code: `import { defineConfig } from 'vite';
import { glideSourceStamping } from '@srivarsank/glide/vite-plugin';

export default defineConfig({
  plugins: [glideSourceStamping()],
});`,
  },
];

export interface WorkspaceCapture {
  id: string;
  step: string;
  label: string;
  headline: string;
  story: string;
  outcome: string;
  nextLabel: string;
  webp: string;
  png: string;
  width: number;
  height: number;
  caption: string;
  alt: string;
}

export const WORKSPACE_CAPTURES: WorkspaceCapture[] = [
  {
    id: 'live-preview',
    step: '01',
    label: 'Freeze & click',
    headline: 'Hold the animation still. Click the real <h1>.',
    story:
      'Entrances and hover states refuse to sit still on a live site. Toggle Live in the 40px topbar to run real scroll, hover, and clicks in the Live Preview panel on the right — while the frozen Hero.tsx:32 artboard stays steady on the left.',
    outcome: 'Hero.tsx:32 locked · Live Preview running',
    nextLabel: 'Next: Check 4 breakpoints →',
    webp: '/assets/story-01-live-preview.webp',
    png: '/assets/story-01-live-preview.png',
    width: 1920,
    height: 1200,
    caption: '01 · Frozen Hero.tsx artboard beside unfrozen Live Preview.',
    alt: 'Glide v3.1 Hybrid Studio with outburst callouts highlighting the frozen Hero.tsx:32 artboard selection beside the unfrozen Live Preview panel, 40px topbar, 42px 8-bit icon rail, and Design/Code/Tokens inspector',
  },
  {
    id: 'breakpoints',
    step: '02',
    label: '4 breakpoints',
    headline: 'Fix mobile without breaking desktop.',
    story:
      'Choose from 55 Figma frame presets in the 40px topbar or toggle Breakpoints to inspect Desktop (1440px), base, sm, and md artboards side by side. Edits sync across viewports and write exact responsive Tailwind prefixes straight to source.',
    outcome: '4 viewports synced · exact md: prefix written',
    nextLabel: 'Next: Drop assets & verify code →',
    webp: '/assets/story-02-breakpoints.webp',
    png: '/assets/story-02-breakpoints.png',
    width: 1920,
    height: 1200,
    caption: '02 · Desktop, base, sm, and md artboards synced side by side.',
    alt: 'Glide v3.1 Hybrid Studio with outburst callouts magnifying the 1440px Desktop primary selection and synced base, sm, and md breakpoint artboards under the 40px topbar',
  },
  {
    id: 'code-assets',
    step: '03',
    label: 'Assets & code',
    headline: 'Drop the asset. Inspect the exact AST lines.',
    story:
      'Open the Assets Board from the 42px 8-bit icon rail (Ctrl Alt A) to drag fernway-mark.svg with live Used-In tracking on the left, while the Code tab in the Design/Code/Tokens inspector (Ctrl Alt C) jumps straight to src/Hero.tsx L32–34.',
    outcome: 'src/Hero.tsx L32–34 · formatting untouched',
    nextLabel: 'Next: Stage diffs & ship →',
    webp: '/assets/story-03-code-assets.webp',
    png: '/assets/story-03-code-assets.png',
    width: 1920,
    height: 1200,
    caption: '03 · Assets Board with Used-In badges + Code tab on L32–34.',
    alt: 'Glide v3.1 Hybrid Studio with outburst callouts magnifying the Assets Board Used in 1 badge on the 42px 8-bit rail and the Code tab highlighting Hero.tsx lines 32 to 34 in the Design/Code/Tokens inspector',
  },
  {
    id: 'editor-map',
    step: '04',
    label: 'Stage & ship',
    headline: 'Review Staged diffs, open a PR, or hand off to AI.',
    story:
      'Switch between Instant writes and Staged Before/After review, edit Tailwind @theme tokens in the Tokens tab, inspect live disk diffs in the WATCH AST drawer (D), commit to a Git branch PR, or hand selections to 18 MCP tools.',
    outcome: 'Staged diff & WATCH AST · 0 export files',
    nextLabel: 'See how it stays safe ↓',
    webp: '/assets/story-04-stage-ship.webp',
    png: '/assets/story-04-stage-ship.png',
    width: 1920,
    height: 1200,
    caption: '04 · Staged diffs, Tokens tab, 13-tool bar, and WATCH AST drawer.',
    alt: 'Glide v3.1 Hybrid Studio with callouts magnifying Staged Before/After controls, the Tokens tab, the 13-tool bar with AST DIFF toggle, and the WATCH AST diff drawer',
  },
];

export interface VideoChapterDiffLine {
  kind: 'ctx' | 'del' | 'add' | 'refuse';
  text: string;
}

export interface VideoChapter {
  id: string;
  step: string;
  timeLabel: string;
  start: number;
  end: number;
  title: string;
  file: string;
  diffMeta: string;
  deliveryBadge: string;
  headline: string;
  detail: string;
  deliveredNote: string;
  diff: VideoChapterDiffLine[];
  tone: 'write' | 'refuse';
  proofId: 'targeting' | 'splice' | 'expressions' | 'guard';
}

export const WATCH_CODE_CHAPTERS: VideoChapter[] = [
  {
    id: 'color',
    step: '01',
    timeLabel: '0:00',
    start: 0,
    end: 7.6,
    title: 'Color token',
    file: 'App.tsx:24',
    diffMeta: '1 token swapped · 0 reformats',
    deliveryBadge: '1 TOKEN SWAPPED',
    headline: 'Click a swatch, rewrite one Tailwind class',
    detail: 'Updates only text-brand-500 on <h1> in App.tsx. No inline style dump.',
    deliveredNote: 'Spliced directly into className — siblings and layout classes untouched.',
    diff: [
      { kind: 'ctx', text: '  <h1 className="mt-4 text-5xl md:text-6xl' },
      { kind: 'ctx', text: '    font-bold tracking-tight' },
      { kind: 'del', text: '-   text-slate-900">Building Glide.</h1>' },
      { kind: 'add', text: '+   text-brand-500">Building Glide.</h1>' },
    ],
    tone: 'write',
    proofId: 'targeting',
  },
  {
    id: 'class',
    step: '02',
    timeLabel: '0:08',
    start: 7.6,
    end: 13.2,
    title: 'Exact class',
    file: 'App.tsx:24',
    diffMeta: 'md: prefix isolated · comments kept',
    deliveryBadge: 'VARIANTS PRESERVED',
    headline: 'Change md: size without touching base classes',
    detail: 'Rewrites only md:text-7xl; text-5xl, font-bold, and comments stay intact.',
    deliveredNote: 'Responsive prefix updated in place without stripping mobile base tokens.',
    diff: [
      { kind: 'ctx', text: '  {/* Hero headline */}' },
      { kind: 'ctx', text: '  <h1 className="mt-4 text-5xl' },
      { kind: 'del', text: '-   md:text-6xl font-bold tracking-tight' },
      { kind: 'add', text: '+   md:text-7xl font-bold tracking-tight' },
    ],
    tone: 'write',
    proofId: 'splice',
  },
  {
    id: 'scope',
    step: '03',
    timeLabel: '0:13',
    start: 13.2,
    end: 18.0,
    title: 'Component scope',
    file: 'Button.tsx:18',
    diffMeta: 'cva() size.lg variant targeted',
    deliveryBadge: 'CVA VARIANT TARGETED',
    headline: 'Edit one usage or every lg button at once',
    detail: 'Pick this instance, component definition, or the cva size.lg variant.',
    deliveredNote: 'Scope picker routes the edit straight to Button.tsx instead of duplicating overrides.',
    diff: [
      { kind: 'ctx', text: '  size: {' },
      { kind: 'ctx', text: "    sm: 'h-8 px-3 text-sm'," },
      { kind: 'del', text: "-   lg: 'h-12 px-6 text-base'," },
      { kind: 'add', text: "+   lg: 'h-12 px-6 text-lg'," },
    ],
    tone: 'write',
    proofId: 'expressions',
  },
  {
    id: 'refuse',
    step: '04',
    timeLabel: '0:18',
    start: 18.0,
    end: 24.5,
    title: 'Layout & safe refusal',
    file: 'App.tsx:25',
    diffMeta: 'layout written · ambiguous text blocked',
    deliveryBadge: '0 BYTES ON REFUSAL',
    headline: 'Write exact layout — refuse ambiguous targets',
    detail: 'Writes left-[48px] cleanly, then blocks multi-node text edits before disk write.',
    deliveredNote: 'Ambiguous multi-node edits halt cleanly so Glide never corrupts source.',
    diff: [
      { kind: 'ctx', text: '  <p className="mt-6 text-xl text-slate-600' },
      { kind: 'add', text: '+   left-[48px] top-[0px] relative">' },
      { kind: 'ctx', text: '    Design visually. Ship real source code.</p>' },
      { kind: 'refuse', text: '! REFUSED · no unique text target (0 bytes)' },
    ],
    tone: 'refuse',
    proofId: 'guard',
  },
];

export interface WatchProofItem {
  id: 'targeting' | 'splice' | 'expressions' | 'guard';
  label: string;
  metric: string;
  detail: string;
}

export const WATCH_PROOFS: WatchProofItem[] = [
  {
    id: 'targeting',
    label: 'Exact targeting',
    metric: 'File · Line · Col',
    detail: 'Stamps exact source span and JSX node hash before every write.',
  },
  {
    id: 'splice',
    label: 'Zero-drift splice',
    metric: '0 reformats',
    detail: 'Replaces only the edited token; quotes, comments, and md: prefixes stay.',
  },
  {
    id: 'expressions',
    label: 'Class expressions',
    metric: 'cn · clsx · cva',
    detail: 'Edits helper calls, variants, and static template strings natively.',
  },
  {
    id: 'guard',
    label: 'Refusal & loopback',
    metric: 'SHA-256 · 127.0.0.1',
    detail: 'Blocks stale files and ambiguous targets with session-token isolation.',
  },
];

export type SafetyGateState = 'pass' | 'refuse' | 'skip';

export interface SafetyGateOutcome {
  step: string;
  label: string;
  spec: string;
  result: SafetyGateState;
  detail: string;
}

export interface SafetyOutputLine {
  kind: 'ctx' | 'del' | 'add' | 'note' | 'err';
  text: string;
}

export interface SafetyScenario {
  id: string;
  label: string;
  outcome: 'commit' | 'refuse';
  action: string;
  file: string;
  verdictCode: string;
  verdictMeta: string;
  sourceLines: { text: string; highlight?: 'safe' | 'warn' }[];
  gates: SafetyGateOutcome[];
  outputLines: SafetyOutputLine[];
}

export const SAFETY_SCENARIOS: SafetyScenario[] = [
  {
    id: 'static-tailwind',
    label: 'Static Tailwind edit',
    outcome: 'commit',
    action: 'Set fill to #38bdf8 on <button>',
    file: 'src/components/Button.tsx:14',
    verdictCode: 'COMMITTED · ATOMIC RENAME',
    verdictMeta: '11ms · 1 class swapped',
    sourceLines: [
      { text: '// Primary CTA button' },
      { text: '<button className="px-4 py-2 bg-slate-800 hover:bg-slate-700">', highlight: 'safe' },
      { text: '  Start for free' },
      { text: '</button>' },
    ],
    gates: [
      { step: '01', label: 'Session trust', spec: '127.0.0.1 + token', result: 'pass', detail: 'Loopback Host & Origin verified.' },
      { step: '02', label: 'Digest & hash', spec: 'sha256:9f2a…', result: 'pass', detail: 'Disk SHA-256 & JSX hash match.' },
      { step: '03', label: 'Exact AST span', spec: 'Recast / Template', result: 'pass', detail: 'Single static className isolated.' },
      { step: '04', label: 'Atomic write', spec: 'temp + rename', result: 'pass', detail: 'Committed cleanly; HMR updated.' },
    ],
    outputLines: [
      { kind: 'ctx', text: '  // Primary CTA button' },
      { kind: 'del', text: '- <button className="px-4 py-2 bg-slate-800 hover:bg-slate-700">' },
      { kind: 'add', text: '+ <button className="px-4 py-2 bg-sky-400 hover:bg-slate-700">' },
      { kind: 'note', text: '→ Padding, hover: variant, and comments left untouched.' },
    ],
  },
  {
    id: 'stale-digest',
    label: 'Edited in VS Code',
    outcome: 'refuse',
    action: 'Canvas write after external VS Code save',
    file: 'src/components/Button.tsx:14',
    verdictCode: 'REFUSED · STALE_DIGEST',
    verdictMeta: '0 bytes written',
    sourceLines: [
      { text: '// File edited in VS Code 2s ago' },
      { text: 'clientDigest: "sha256:9f2a4c..."' },
      { text: 'diskDigest:   "sha256:4e81d0..."  // mismatch', highlight: 'warn' },
      { text: '<button className="px-5 py-2.5 bg-slate-800">' },
    ],
    gates: [
      { step: '01', label: 'Session trust', spec: '127.0.0.1 + token', result: 'pass', detail: 'Loopback Host & Origin verified.' },
      { step: '02', label: 'Digest & hash', spec: 'STALE_DIGEST', result: 'refuse', detail: 'Disk SHA-256 changed since select.' },
      { step: '03', label: 'Exact AST span', spec: 'aborted', result: 'skip', detail: 'Halted before parsing AST.' },
      { step: '04', label: 'Atomic write', spec: '0 bytes written', result: 'skip', detail: 'VS Code edit kept completely safe.' },
    ],
    outputLines: [
      { kind: 'err', text: 'error:  STALE_DIGEST' },
      { kind: 'ctx', text: 'reason: "File changed on disk since element was selected."' },
      { kind: 'ctx', text: 'disk:   "0 bytes written · Button.tsx untouched"' },
      { kind: 'note', text: '→ Never clobbers concurrent edits in your code editor.' },
    ],
  },
  {
    id: 'dynamic-spread',
    label: 'Dynamic {...spread}',
    outcome: 'refuse',
    action: 'Edit background on spread-prop element',
    file: 'src/components/Card.tsx:22',
    verdictCode: 'REFUSED · UNSUPPORTED_OPERATION',
    verdictMeta: '0 bytes written',
    sourceLines: [
      { text: 'export function Card({ children, ...props }) {' },
      { text: '  return (' },
      { text: '    <div className="rounded-lg bg-zinc-900" {...props}>', highlight: 'warn' },
      { text: '      {children}' },
    ],
    gates: [
      { step: '01', label: 'Session trust', spec: '127.0.0.1 + token', result: 'pass', detail: 'Loopback Host & Origin verified.' },
      { step: '02', label: 'Digest & hash', spec: 'sha256:7c31…', result: 'pass', detail: 'Disk SHA-256 & JSX hash match.' },
      { step: '03', label: 'Exact AST span', spec: 'UNSUPPORTED_OPERATION', result: 'refuse', detail: 'Spread {...props} can override style.' },
      { step: '04', label: 'Atomic write', spec: '0 bytes written', result: 'skip', detail: 'Card.tsx left untouched on disk.' },
    ],
    outputLines: [
      { kind: 'err', text: 'error:  UNSUPPORTED_OPERATION' },
      { kind: 'ctx', text: 'reason: "Spread {...props} can override className at runtime."' },
      { kind: 'ctx', text: 'disk:   "0 bytes written · Card.tsx untouched"' },
      { kind: 'note', text: '→ Refuses ambiguous runtime overrides instead of guessing.' },
    ],
  },
  {
    id: 'dynamic-expr',
    label: 'Conditional ternary',
    outcome: 'refuse',
    action: 'Change text color inside runtime branch',
    file: 'src/components/Badge.tsx:9',
    verdictCode: 'REFUSED · UNSUPPORTED_OPERATION',
    verdictMeta: '0 bytes written',
    sourceLines: [
      { text: '<span className={' },
      { text: '  isLive ? "text-emerald-400" : "text-zinc-400"', highlight: 'warn' },
      { text: '}>' },
      { text: '  {status}' },
    ],
    gates: [
      { step: '01', label: 'Session trust', spec: '127.0.0.1 + token', result: 'pass', detail: 'Loopback Host & Origin verified.' },
      { step: '02', label: 'Digest & hash', spec: 'sha256:b014…', result: 'pass', detail: 'Disk SHA-256 & JSX hash match.' },
      { step: '03', label: 'Exact AST span', spec: 'UNSUPPORTED_OPERATION', result: 'refuse', detail: 'Dynamic branch cannot map to 1 class.' },
      { step: '04', label: 'Atomic write', spec: '0 bytes written', result: 'skip', detail: 'Badge.tsx left untouched on disk.' },
    ],
    outputLines: [
      { kind: 'err', text: 'error:  UNSUPPORTED_OPERATION' },
      { kind: 'ctx', text: 'reason: "Conditional ternary isLive ? ... is dynamic."' },
      { kind: 'ctx', text: 'disk:   "0 bytes written · Badge.tsx untouched"' },
      { kind: 'note', text: '→ Static cn(), clsx(), and cva() variants work natively.' },
    ],
  },
];

export interface AgentPrompt {
  id: string;
  label: string;
  filename: string;
  copyLabel: string;
  prompt: string;
}

export const GLIDE_INSTALL_PROMPT = `Install and configure Glide (@srivarsank/glide), the local code-native visual editor, in this project so live canvas edits write atomic AST diffs directly to source.

Follow these steps strictly in order:
1. Preflight checks:
   - Run \`node -v\` and confirm Node.js >= 22.22.0.
   - Inspect \`package.json\` to detect the stack:
     * Vite 6/7/8 (React, Vue, Svelte/SvelteKit, Astro, or plain Vite HTML): proceed with \`glideSourceStamping()\` below.
     * Next.js dev server: skip the Vite plugin; install \`@srivarsank/glide\` as a devDependency, start \`npm run dev\`, and attach with \`npx @srivarsank/glide 3000\` (React owner stacks resolve elements without a plugin).
     * Plain Webpack without React dev owner stacks: stop and report that it is unsupported.
   - Detect the package manager from lockfiles (\`pnpm-lock.yaml\` -> pnpm, \`yarn.lock\` -> yarn, \`bun.lock\`/\`bun.lockb\` -> bun, otherwise npm).
2. Install \`@srivarsank/glide\` as a devDependency using the detected package manager (e.g. \`npm install -D @srivarsank/glide\`).
3. For Vite/Astro projects, register the plugin without disturbing existing configuration:
   - Exact import: \`import { glideSourceStamping } from '@srivarsank/glide/vite-plugin';\` (never import \`{ glide }\`).
   - In \`vite.config.{ts,js,mjs,mts}\`: append \`glideSourceStamping()\` to the existing \`plugins\` array while keeping all existing plugins (\`react()\`, \`vue()\`, \`svelte()\`, Tailwind, etc.) intact.
   - In \`astro.config.{mjs,ts,js}\`: add \`glideSourceStamping()\` inside \`vite: { plugins: [...] }\`, preserving existing Vite plugins.
   - Note: \`glideSourceStamping()\` is a dev-only no-op in production builds.
4. Update \`.gitignore\`: append \`glide-components.json\` if it is not already ignored.
5. Verify before reporting done:
   - Confirm the config typechecks/parses cleanly and no existing options or plugins were removed.
   - Start (or restart) the dev server and confirm terminal output includes \`[Glide] Editor: http://127.0.0.1:<port>/__glide/\` (or verify \`npx @srivarsank/glide 3000\` connects for Next.js).
   - Confirm \`glide-components.json\` is generated in the project root.
6. Report back with:
   - Modified files (\`package.json\`, Vite/Astro config, \`.gitignore\`).
   - Exact \`http://127.0.0.1:<port>/__glide/\` editor URL (remind me to use \`127.0.0.1\`, not \`localhost\`, for origin isolation) or \`http://localhost:7777\` for standalone/Next.js mode.
   - Quick verification step: select an element on the canvas, tweak one style, and confirm the source diff lands via HMR.`;

export const GLIDE_SKILLS_PROMPT = `Install Glide's official AI agent skills and 18-tool MCP server configuration in this project, then verify the setup so you can inspect live canvas selections, capture resting-state screenshots, and write Glide-safe source edits.

Follow these steps strictly in order:
1. Install all three official Glide skills (\`glide\`, \`glide-component-segregator\`, \`glide-setup\`):
   - Run \`npx -y @srivarsank/glide install-skills --agent all\` from the project root.
   - This writes \`.agents/skills/\` (Antigravity, Codex, Cursor, Windsurf), \`.claude/skills/\` (Claude Code), and \`.cursor/rules/glide.mdc\` (when Cursor config exists) with the latest skill files.
2. Register the Glide MCP stdio server for project coding agents:
   - Run \`npx -y @srivarsank/glide mcp install --agent all\` to merge the \`glide\` server into \`.mcp.json\`, \`.cursor/mcp.json\`, and \`.vscode/mcp.json\` without overwriting existing servers.
   - If OpenAI Codex CLI is available, also run \`codex mcp add glide -- npx -y @srivarsank/glide mcp\`.
3. Ensure \`glide-components.json\` is ignored in \`.gitignore\` (append if missing; never create \`glide-components.json\` manually).
4. Verify installation:
   - Run \`node .agents/skills/glide/scripts/verify-setup.mjs\` and confirm \`@srivarsank/glide\`, \`glideSourceStamping\`, and installed skills pass.
   - Confirm \`.agents/skills/glide/SKILL.md\`, \`.agents/skills/glide-component-segregator/SKILL.md\`, and \`.agents/skills/glide-setup/SKILL.md\` exist and MCP JSON configs parse cleanly.
5. Follow these operating rules on every UI task in this repo (read the installed \`SKILL.md\` files first):
   - When Glide MCP tools are connected, call \`get_guide\` once, inspect canvas focus with \`get_selection\` and \`inspect_element\`, work through element-pinned user notes with \`get_requests\` / \`resolve_request\`, apply changes through Glide MCP tools (\`update_styles\`, \`set_text\`, \`insert_markup\`, etc.), and verify the resting layout with \`capture_screenshot\`.
   - Look up targets in \`glide-components.json\` or via \`node .agents/skills/glide/scripts/query-components.mjs --name <Component>\` instead of scanning the file tree.
   - Edit only the requested property: keep responsive/state variants (\`md:\`, \`hover:\`), keep static classes and links literal so the canvas stays editable, never delete \`{false && <... data-gl-workspace-id="...">}\` pasteboard blocks, and instruct me to re-select on the canvas if \`STALE_DIGEST\` occurs.
6. Report installed skill paths, updated MCP config files, verifier output, and remind me to reload/restart the agent session so the Glide MCP tools connect.`;

export const AGENT_PROMPTS: AgentPrompt[] = [
  {
    id: 'skills-prompt',
    label: 'Skills + MCP prompt',
    filename: 'prompt: install-glide-skills-mcp.md',
    copyLabel: 'Glide Skills + MCP prompt',
    prompt: GLIDE_SKILLS_PROMPT,
  },
  {
    id: 'install-prompt',
    label: 'Install Glide prompt',
    filename: 'prompt: install-glide.md',
    copyLabel: 'Glide Install prompt',
    prompt: GLIDE_INSTALL_PROMPT,
  },
];

export const AGENT_COMMANDS = [
  {
    label: 'Install all agent skills',
    command: 'npx -y @srivarsank/glide install-skills --agent all',
  },
  {
    label: 'Install MCP config (Claude, Cursor, VS Code)',
    command: 'npx -y @srivarsank/glide mcp install --agent all',
  },
  {
    label: 'Run Glide MCP stdio server',
    command: 'npx -y @srivarsank/glide mcp',
  },
];

export const MCP_EXAMPLE_CODE = `get_selection()
  node: "src/Hero.tsx:32:9"
  tag:  "h1"

update_styles({ color: "#38bdf8" })
- text-slate-900
+ text-sky-400

capture_screenshot({ source: "src/Hero.tsx:32:9" })
  -> resting-state PNG verified`;

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
  codeHint?: string;
}

export const FAQ_ITEMS: FaqItem[] = [
  {
    id: 'prod-bundle',
    question: 'Does Glide ship any runtime code or attributes to production?',
    answer:
      'No. glideSourceStamping() is a dev-only Vite plugin. Production builds emit zero data-gl-source attributes, zero bridge scripts, and zero editor assets.',
  },
  {
    id: 'frameworks',
    question: 'Which frameworks and build tools does Glide support?',
    answer:
      'Glide works with Vite 6, 7, and 8 projects using React (JSX/TSX), Vue, Svelte, Astro, and plain HTML, plus Next.js dev servers via standalone mode (npx @srivarsank/glide 3000) using React owner-stack source maps with no Vite plugin. JSX/TSX supports full style, text, attribute, retag, animation, effect, clipboard, and structural edits; Vue, Svelte, Astro, and HTML support class, inline style, text, attributes, retag, and insert, delete, and move.',
  },
  {
    id: 'frozen-live-preview',
    question: 'Why are animations paused on canvas artboards? How do I preview motion and scroll?',
    answer:
      'In Design mode, settled artboards freeze so entrance animations rest at opacity: 1 and loops, media, and repeating timers pause. That keeps selection, resizing, and agent screenshots deterministic. Toggle Live in the topbar to open the separate Live Preview panel or pop-out window (or click Play in the Animation section) to run animations, scroll parallax, and click interactions live while artboards stay still.',
  },
  {
    id: 'formatting',
    question: 'Will Glide reformat my files or strip Tailwind variants like md: and hover:?',
    answer:
      'No. Glide splices only the edited token directly into your original source text so indentation, quotes, and comments stay untouched. For Tailwind, it replaces only the utility prefix in the active breakpoint or pseudo-state scope, preserving responsive variants, arbitrary values, and theme tokens.',
  },
  {
    id: 'refusals',
    question: 'Why does Glide refuse edits with STALE_DIGEST, STALE_NODE, UNMAPPED_SOURCE, or UNSUPPORTED_OPERATION?',
    answer:
      'Refusals are intentional safety gates so Glide never guesses in source code. STALE_DIGEST or STALE_NODE means the file changed externally after selection—re-select the element on the canvas. UNMAPPED_SOURCE means a React owner-stack position points to a component call site or stale source map. UNSUPPORTED_OPERATION means the target uses a computed binding (:class, class:list, {...spread}) or an unsupported template edit; edit that binding directly in source.',
  },
  {
    id: 'loopback',
    question: 'Why does the editor open on 127.0.0.1 instead of localhost?',
    answer:
      'For browser origin isolation. The editor serves on 127.0.0.1 while artboards load your app on localhost, preventing scripts running inside your app from reading the editor page or issuing write transactions. The Live Preview iframe and pop-out are also excluded from editor trust.',
  },
  {
    id: 'agents-mcp',
    question: 'How do Claude Code, Cursor, Antigravity, and Codex work with Glide?',
    answer:
      'Install Glide’s three bundled skills and register the stdio MCP server (18 tools including get_selection, capture_screenshot, inspect_element, get_requests, resolve_request, update_styles, and insert_markup). Agents write through the same local transaction server, matching your style format and joining canvas undo history.',
    codeHint: 'npx -y @srivarsank/glide install-skills --agent all && npx -y @srivarsank/glide mcp install --agent all',
  },
  {
    id: 'pasteboard',
    question: 'What is {false && <div data-gl-workspace-id="...">} in my JSX?',
    answer:
      'That is Glide’s pasteboard. Dragging an element off the canvas stores it as a non-rendering draft in source so you can drag it back later without losing JSX structure or styling. Do not delete it as dead code.',
  },
  {
    id: 'open-source',
    question: 'Is Glide free and open source? How can I contribute?',
    answer:
      'Yes. Glide is 100% open source under the Apache 2.0 license with no accounts, cloud sync, or telemetry. Pull requests for framework adapters, AST edge cases, canvas UX, docs, and tests are welcome on GitHub or via the Contact & Contribute page.',
  },
];
