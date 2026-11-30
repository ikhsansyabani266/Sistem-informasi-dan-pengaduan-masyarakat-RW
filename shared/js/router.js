/** Router hash sederhana. routes: [[pola, handler], ...]; ':nama' = satu segmen, ':nama*' = sisa path. */
export function matchRoute(routes, path) {
  for (const [pattern, handler] of routes) {
    const names = [];
    const source = pattern
      .replace(/:(\w+)\*/g, (_, n) => { names.push(n); return '(.*)'; })
      .replace(/:(\w+)/g, (_, n) => { names.push(n); return '([^/]+)'; });
    const m = path.match(new RegExp(`^${source}$`));
    if (m) return { handler, params: Object.fromEntries(names.map((n, i) => [n, decodeURIComponent(m[i + 1])])) };
  }
  return null;
}

/** Pecah location.hash menjadi { path, query }. */
export function parseHash() {
  const [rawPath, rawQuery = ''] = (location.hash.slice(1) || '/').split('?');
  return { path: rawPath.replace(/\/+$/, '') || '/', query: new URLSearchParams(rawQuery) };
}
