import type { APIRoute } from 'astro';

const SITE = 'https://glidesrc.vercel.app';

export const GET: APIRoute = () => {
  const body = `# Glide (@srivarsank/glide)

> Open-source (Apache 2.0) code-native visual editor for Vite projects (React JSX/TSX, Vue, Svelte, Astro, and plain HTML). Select elements on your live dev server and write atomic AST diffs directly back to source files.

## Quick Install
- Install devDependency: \`npm install -D @srivarsank/glide\`
- Vite plugin export: \`import { glideSourceStamping } from '@srivarsank/glide/vite-plugin';\`
- Editor URL: \`http://127.0.0.1:5173/__glide/\` (loopback origin isolation)
- Agent skills: \`npx -y @srivarsank/glide install-skills --agent all\`
- MCP server install: \`npx -y @srivarsank/glide mcp install --agent all\`

## Key Pages
- [Home](${SITE}/): Live video demos, interactive Tailwind AST diff preview, quick install, AI prompts, and FAQ
- [Documentation](${SITE}/docs): Full setup for React/Vue/Svelte/Astro/HTML, architecture, adapter matrix, Tailwind rewriting, 14 MCP tools, component registry, and error codes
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
