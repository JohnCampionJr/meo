import { spawn } from 'node:child_process';
import { mkdirSync, copyFileSync, cpSync, watch } from 'node:fs';

const log = (msg) => console.log(`[watch:webview] ${msg}`);

mkdirSync('webview/dist/katex', { recursive: true });

const copyStyles = () => {
  copyFileSync('webview/src/styles.css', 'webview/dist/index.css');
};

copyStyles();
copyFileSync('node_modules/mermaid/dist/mermaid.min.js', 'webview/dist/mermaid.min.js');
copyFileSync('node_modules/katex/dist/katex.min.css', 'webview/dist/katex/katex.min.css');
cpSync('node_modules/katex/dist/fonts', 'webview/dist/katex/fonts', { recursive: true });
log('static assets copied');

watch('webview/src/styles.css', () => {
  try {
    copyStyles();
    log('styles.css -> index.css');
  } catch (error) {
    console.error('[watch:webview] failed to copy styles.css', error);
  }
});

const child = spawn(
  'bun',
  [
    'build',
    'webview/src/index.ts',
    '--target=browser',
    '--format=esm',
    '--splitting',
    '--outdir=webview/dist',
    '--watch'
  ],
  { stdio: 'inherit' }
);

log('watching index.ts (and imports) + styles.css — Cmd+R in the dev host to reload');

const shutdown = () => {
  child.kill('SIGTERM');
  process.exit(0);
};

process.on('SIGINT', shutdown);
process.on('SIGTERM', shutdown);
child.on('exit', (code) => process.exit(code ?? 0));
