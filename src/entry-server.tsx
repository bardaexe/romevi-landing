import { renderToStaticMarkup } from 'react-dom/server';
import { App } from './app';

/** The page as plain HTML, for index.html. Run by vite.config.ts at build time and by the dev server. */
export function render(): string {
  return renderToStaticMarkup(<App />);
}
