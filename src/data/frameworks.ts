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
  label: string;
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
    label: 'Live Preview',
    webp: '/assets/editor-live-preview.webp',
    png: '/assets/editor-live-preview.png',
    width: 1920,
    height: 1200,
    caption: 'Frozen artboard on the left; interactive Live Preview panel with Reload and Pop out on the right.',
    alt: 'Glide v3.1 editor showing a frozen Hero.tsx desktop artboard beside the interactive Live Preview side panel',
  },
  {
    id: 'breakpoints',
    label: 'Breakpoints',
    webp: '/assets/editor-breakpoints.webp',
    png: '/assets/editor-breakpoints.png',
    width: 1920,
    height: 1200,
    caption: 'Edit Desktop, base, sm, and md artboards side by side with synchronized selection outlines.',
    alt: 'Glide v3.1 editor showing four responsive breakpoint artboards side by side with artboard-grouped layers',
  },
  {
    id: 'code-assets',
    label: 'Code & Assets',
    webp: '/assets/editor-code-assets.webp',
    png: '/assets/editor-code-assets.png',
    width: 1920,
    height: 1200,
    caption: 'Browse and drop project assets on the left (Ctrl Alt A) and inspect highlighted source on the right (Ctrl Alt C).',
    alt: 'Glide v3.1 editor with the Assets Board showing Used-In badges on the left and the read-only Code panel scrolled to Hero.tsx on the right',
  },
  {
    id: 'editor-map',
    label: 'Editor map',
    webp: '/assets/editor-guide.webp',
    png: '/assets/editor-guide.png',
    width: 1960,
    height: 1540,
    caption: 'Annotated reference of every bar, panel, and tool in Glide v3.1.',
    alt: 'Annotated map of the Glide v3.1 editor showing top bar controls, artboard-grouped layers, Design and Code tabs, theme tokens, and the 13-tool bar',
  },
];

export interface VideoChapter {
  id: string;
  timeLabel: string;
  start: number;
  end: number;
  title: string;
  detail: string;
}

export const WATCH_CODE_CHAPTERS: VideoChapter[] = [
  {
    id: 'color',
    timeLabel: '0:00',
    start: 0,
    end: 6.4,
    title: 'Color token',
    detail: 'Updates only text-brand-500 in App.tsx.',
  },
  {
    id: 'class',
    timeLabel: '0:06',
    start: 6.4,
    end: 9.8,
    title: 'Exact class',
    detail: 'Rewrites md:text-7xl; comments stay intact.',
  },
  {
    id: 'scope',
    timeLabel: '0:10',
    start: 9.8,
    end: 15.0,
    title: 'Component scope',
    detail: 'Targets one usage, definition, or variant.',
  },
  {
    id: 'refuse',
    timeLabel: '0:15',
    start: 15.0,
    end: 24.5,
    title: 'Refusal and frameworks',
    detail: 'Refuses unsafe edits across four frameworks.',
  },
];

export interface PipelineStage {
  step: string;
  title: string;
  spec: string;
  detail: string;
}

export const WRITE_LOOP_STAGES: PipelineStage[] = [
  {
    step: '01',
    title: 'Source files',
    spec: '.tsx .vue .svelte .astro .html',
    detail: 'Repo stays single source.',
  },
  {
    step: '02',
    title: 'Vite stamping',
    spec: 'glideSourceStamping() / owner stack',
    detail: 'Stamps file, line, column.',
  },
  {
    step: '03',
    title: 'Frozen canvas',
    spec: '127.0.0.1:5173/__glide/',
    detail: 'Static artboards + Live Preview.',
  },
  {
    step: '04',
    title: 'Atomic write',
    spec: 'SHA-256 + temp rename',
    detail: 'Patches token; triggers HMR.',
  },
];

export const REFUSAL_GATES: PipelineStage[] = [
  {
    step: '01',
    title: 'Session trust',
    spec: 'Host + Origin + token',
    detail: 'Blocks untrusted origins and sockets.',
  },
  {
    step: '02',
    title: 'Digest match',
    spec: 'STALE_DIGEST',
    detail: 'Refuses externally edited files.',
  },
  {
    step: '03',
    title: 'Node identity',
    spec: 'STALE_NODE / UNMAPPED_SOURCE',
    detail: 'Verifies JSX hash or owner-stack tag.',
  },
  {
    step: '04',
    title: 'Exact AST edit',
    spec: 'All or nothing',
    detail: 'Refuses spreads; leaves disk untouched.',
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
      'In Design mode, settled artboards freeze so entrance animations rest at opacity: 1 and loops, media, and repeating timers pause. That keeps selection, resizing, and agent screenshots deterministic. Open the separate Live Preview panel or pop-out window (or click Play in the Animation section) to run animations, scroll parallax, and click interactions live while artboards stay still.',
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
