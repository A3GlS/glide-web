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
    '# Glide (@srivarsank/glide) — Complete Technical Reference',
    '',
    'Glide is an Apache 2.0 open-source, local, code-native visual editor for Vite 6–8 projects (Node.js >= 22.22.0).',
    'Website: https://glidesrc.vercel.app',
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
    '## MCP Server Tools (14 Tools)',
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
