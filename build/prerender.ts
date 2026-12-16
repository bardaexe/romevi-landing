// Copyright (c) 2026 ROME VI and the ROME VI contributors.
// SPDX-License-Identifier: LicenseRef-ROMEVI-1.0

import { fileURLToPath } from 'node:url';
import react from '@vitejs/plugin-react';
import { createServer, type Plugin, type ViteDevServer } from 'vite';

const projectRoot = fileURLToPath(new URL('..', import.meta.url));
const SERVER_ENTRY = '/src/entry-server.tsx';

type Render = () => string;

/** Loads the page's render function: from the dev server, or from a short-lived one while building. */
async function withRender<T>(server: ViteDevServer | undefined, use: (render: Render) => T): Promise<T> {
  if (server) {
    const entryModule = (await server.ssrLoadModule(SERVER_ENTRY)) as { render: Render };
    return use(entryModule.render);
  }
  const buildTimeServer = await createServer({
    configFile: false,
    root: projectRoot,
    logLevel: 'error',
    appType: 'custom',
    plugins: [react()],
    server: { middlewareMode: true, hmr: false, ws: false },
  });
  try {
    const entryModule = (await buildTimeServer.ssrLoadModule(SERVER_ENTRY)) as { render: Render };
    return use(entryModule.render);
  } finally {
    await buildTimeServer.close();
  }
}

/**
 * The page is React at build time only: it is rendered to plain HTML into index.html, and the
 * site ships no JavaScript. In development the dev server renders it on every request.
 */
export function prerender(): Plugin {
  let server: ViteDevServer | undefined;
  return {
    name: 'romevi-prerender',
    configureServer(devServer) {
      server = devServer;
      // Nothing in the browser imports the components, so a change reloads the whole page.
      devServer.watcher.on('change', (file) => {
        if (/[\\/]src[\\/].*\.tsx?$/.test(file)) devServer.ws.send({ type: 'full-reload' });
      });
    },
    transformIndexHtml: {
      order: 'pre',
      handler: (html) => withRender(server, (render) => html.replace('<!--app-->', render())),
    },
  };
}
