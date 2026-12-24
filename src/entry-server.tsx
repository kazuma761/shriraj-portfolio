import { renderToString } from 'react-dom/server';
import { StaticRouter } from 'react-router-dom/server';
import App from './App';

export { notFoundTitle, pages } from './content/seo';
export { site } from './content/site';

/** Used at build time only, by scripts/prerender.mjs. */
export function render(path: string) {
  return renderToString(
    <StaticRouter location={path}>
      <App />
    </StaticRouter>,
  );
}
