import type { APIRoute } from 'astro';

const SITE = 'https://www.glidesrc.com';

export const GET: APIRoute = () => {
  const body = `# Glide (@srivarsank/glide v3.1.0)

> Open-source (Apache 2.0) code-native Hybrid Studio visual editor for Vite 6–8 (React JSX/TSX, Vue, Svelte, Astro, plain HTML) and Next.js dev servers (Node.js >= 22.22.0). 40px topbar with 55 Figma frame presets & Light/Dark themes, 42px 8-bit icon rail with 24x24 pixel-stepped SVGs, frozen artboards, separate Live Preview panel, CSS animations, Assets board, Design/Code/Tokens inspector, WATCH AST diff drawer, Changelog/npm Updater footer, atomic AST diffs, and 18 MCP tools.

## Quick Install
- Install devDependency: \`npm install -D @srivarsank/glide\`
- Vite plugin export: \`import { glideSourceStamping } from '@srivarsank/glide/vite-plugin';\`
- Editor URL (Vite): \`http://127.0.0.1:5173/__glide/\` (loopback origin isolation)
- Next.js dev server (no Vite plugin needed): \`npx @srivarsank/glide 3000\`
- Agent skills: \`npx -y @srivarsank/glide install-skills --agent all\`
- MCP server install: \`npx -y @srivarsank/glide mcp install --agent all\`

## Key Pages
- [Home](${SITE}/): Live video demos, v3.1 Hybrid Studio captures (Live Preview, Breakpoints, Code & Assets, Staged & WATCH AST), interactive Tailwind AST diff preview, and FAQ
- [About](${SITE}/about): What Glide is in plain language, the idea behind it, the release timeline, and who builds it
- [Install](${SITE}/install): npm/pnpm/yarn/bun, Vite, Astro and Next.js setup, agent skills, MCP setup for Claude Code, Cursor and Codex, AI setup prompts, standalone proxy and GitHub Packages
- [FAQ](${SITE}/faq): Answers on setup, framework support, how edits reach source, security and privacy, AI agents over MCP, and troubleshooting
- [Documentation](${SITE}/docs): Topic index for the docs pages below
- [Visual workspace](${SITE}/docs/workspace): Hybrid Studio 40px topbar, 55 Figma frame presets, 42px 8-bit rail, frozen artboards, Live Preview, layers, animations, effects, assets, Design/Code/Tokens tabs, WATCH AST drawer, Changelog/Updater footer, keyboard shortcuts
- [Editing & safety](${SITE}/docs/editing): AST write loop, framework adapter matrix, Tailwind rewriting, staged edits
- [AI agents & MCP](${SITE}/docs/agents): Agent skills, MCP server and 18 tools, component registry
- [Configuration](${SITE}/docs/configuration): glide.config and remoteAccess
- [Troubleshooting](${SITE}/docs/troubleshooting): Error codes and fixes
- [Contact & Contribute](${SITE}/contact): Open-source contribution guide, mailto composer, and maintainer links
- [Full LLM Documentation](${SITE}/llms-full.txt): Complete single-file technical reference and AI installation prompts

## Links
- GitHub: https://github.com/SrivarsanK/Glide
- npm: https://www.npmjs.com/package/@srivarsank/glide
- Maintainer: Srivarsan Kannan (https://srivarsank.github.io/, https://www.linkedin.com/in/ksrivarsan/, https://x.com/KSrivarsan)
`;

  return new Response(body, {
    headers: {
      'Content-Type': 'text/plain; charset=utf-8',
    },
  });
};
