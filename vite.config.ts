// Copyright (c) 2026 ROME VI and the ROME VI contributors.
// SPDX-License-Identifier: LicenseRef-ROMEVI-1.0

import { fileURLToPath } from 'node:url';
import tailwindcss from '@tailwindcss/vite';
import react from '@vitejs/plugin-react';
import { createServer, defineConfig, type Plugin, type ViteDevServer } from 'vite';

const root = fileURLToPath(new URL('.', import.meta.url));
const ENTRY = '/src/entry-server.tsx';

type Render = () => string;

/** Loads the page's render function: from the dev server, or from a short-lived one while building. */
async function withRender<T>(server: ViteDevServer | undefined, use: (render: Render) => T): Promise<T> {
  if (server) {
    const mod = (await server.ssrLoadModule(ENTRY)) as { render: Render };
    return use(mod.render);
  }
  const tmp = await createServer({
    configFile: false,
    root,
    logLevel: 'error',
    appType: 'custom',
    plugins: [react()],
    server: { middlewareMode: true, hmr: false, ws: false },
  });
  try {
    const mod = (await tmp.ssrLoadModule(ENTRY)) as { render: Render };
    return use(mod.render);
  } finally {
    await tmp.close();
  }
}

/**
 * The page is React at build time only: it is rendered to plain HTML into index.html, and the
 * site ships no JavaScript. In development the dev server renders it on every request.
 */
function prerender(): Plugin {
  let server: ViteDevServer | undefined;
  return {
    name: 'romevi-prerender',
    configureServer(s) {
      server = s;
      // Nothing in the browser imports the components, so a change reloads the whole page.
      s.watcher.on('change', (file) => {
        if (/[\\/]src[\\/].*\.tsx?$/.test(file)) s.ws.send({ type: 'full-reload' });
      });
    },
    transformIndexHtml: {
      order: 'pre',
      handler: (html) => withRender(server, (render) => html.replace('<!--app-->', render())),
    },
  };
}

export default defineConfig({
  plugins: [react(), tailwindcss(), prerender()],
  server: { port: 5180, strictPort: true },
  preview: { port: 5181, strictPort: true },
  build: {
    target: 'es2022',
    sourcemap: false,
    assetsDir: 'assets',
    cssMinify: true,
  },
});
