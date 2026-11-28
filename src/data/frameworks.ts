export interface FrameworkSetup {
  id: string;
  label: string;
  filename: string;
  code: string;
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
    detail: 'Your repo stays the only record.',
  },
  {
    step: '02',
    title: 'Vite stamping',
    spec: 'glideSourceStamping()',
    detail: 'Stamps file, line, and column.',
  },
  {
    step: '03',
    title: 'Browser canvas',
    spec: '127.0.0.1:5173/__glide/',
    detail: 'Sends one transaction over loopback.',
  },
  {
    step: '04',
    title: 'Atomic write',
    spec: 'SHA-256 + temp rename',
    detail: 'Patches one token; triggers HMR.',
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
    spec: 'STALE_NODE',
    detail: 'Verifies JSX hash before edits.',
  },
  {
    step: '04',
    title: 'Exact AST edit',
    spec: 'All or nothing',
    detail: 'Refuses spreads; leaves disk untouched.',
  },
];
