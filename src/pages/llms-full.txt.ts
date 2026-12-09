import type { APIRoute } from 'astro';
import {
  FRAMEWORK_SETUPS,
  GLIDE_INSTALL_PROMPT,
  GLIDE_SKILLS_PROMPT,
  FAQ_ITEMS,
} from '../data/frameworks';
import { ADAPTER_SPECS, MCP_TOOL_CATALOG, TROUBLESHOOTING_ROWS } from '../data/docs';

export const GET: APIRoute = () => {
  const sections: string[] = [
    '# Glide (@srivarsank/glide v3.1.0): Complete Technical Reference',
    '',
    'Glide is an Apache 2.0 open-source, local, code-native visual editor for Vite 6–8 projects and Next.js dev servers (Node.js >= 22.22.0).',
    'Highlights in v3.1.0: Hybrid Studio 40px topbar (55 Figma frame presets, -/+ zoom, Carbon Obsidian Dark & Daylight Ash Light theme toggle), 42px 8-bit icon rail with 24x24 pixel-stepped SVGs, static frozen artboards, separate always-interactive Live Preview panel & pop-out, artboard-grouped Layers (workspace lock/hide, Ctrl+click select-behind), CSS Animation layer (enter/in-view/loop with prefers-reduced-motion), Assets board (Ctrl+Alt+A), Design/Code/Tokens inspector tabs (read-only Code Ctrl+Alt+C + Tailwind/shadcn Tokens), collapsible WATCH AST diff drawer (D), Effects (shadows, blurs, rotation, inside/outside strokes), System clipboard (JSX-only), SVG shapes & Pen tool, footer Release Changelog & npm multi-release Updater, Branch PR publish, Next.js React owner-stack support, and 18 MCP tools.',
    'Website: https://www.glidesrc.com',
    'Repository: https://github.com/SrivarsanK/Glide',
    'npm: https://www.npmjs.com/package/@srivarsank/glide',
    '',
    '## Framework Configurations',
    ...FRAMEWORK_SETUPS.flatMap((fw) => [
      `### ${fw.label} (${fw.filename})`,
      '```ts',
      fw.code,
      '```',
      '',
    ]),
    '## Optimized AI Agent Installation Prompt',
    GLIDE_INSTALL_PROMPT,
    '',
    '## Optimized AI Agent Skills & MCP Prompt',
    GLIDE_SKILLS_PROMPT,
    '',
    '## Framework Adapter Support & Refusal Matrix',
    ...ADAPTER_SPECS.map(
      (a) => `- **${a.framework}** (${a.engine}): Supported: ${a.supported} | Refused: ${a.refused}`
    ),
    '',
    `## MCP Server Tools (${MCP_TOOL_CATALOG.length} Tools)`,
    ...MCP_TOOL_CATALOG.map((t) => `- \`${t.name}\` [${t.kind}] (${t.params}): ${t.summary}`),
    '',
    '## Error Codes & Troubleshooting',
    ...TROUBLESHOOTING_ROWS.map((r) => `- \`${r.code}\`: ${r.cause} Fix: ${r.fix}`),
    '',
    '## Frequently Asked Questions',
    ...FAQ_ITEMS.flatMap((f) => [`### ${f.question}`, f.answer, '']),
  ];

  return new Response(sections.join('\n'), {
    headers: {
      'Content-Type': 'text/plain; charset=utf-8',
    },
  });
};
