// Base das telas: as telas do protótipo foram escritas como componentes de classe
// (state, setState, componentDidMount…), então DCLogic é só um React.Component.
import React from 'react';

export class DCLogic extends React.Component {
  constructor(props) {
    super(props);
    this.state = {};
  }
}

// S("width: 10px; color: red") → objeto de estilo do React (com cache)
const cache = new Map();
function splitDecls(css) {
  const out = [];
  let depth = 0, quote = null, cur = '';
  for (const ch of css) {
    if (quote) { if (ch === quote) quote = null; cur += ch; continue; }
    if (ch === '"' || ch === "'") { quote = ch; cur += ch; continue; }
    if (ch === '(') depth++;
    if (ch === ')') depth--;
    if (ch === ';' && depth === 0) { out.push(cur); cur = ''; continue; }
    cur += ch;
  }
  out.push(cur);
  return out;
}
export function S(css) {
  if (!css) return undefined;
  let o = cache.get(css);
  if (o) return o;
  o = {};
  for (const decl of splitDecls(css)) {
    const i = decl.indexOf(':');
    if (i < 0) continue;
    const prop = decl.slice(0, i).trim();
    const val = decl.slice(i + 1).trim();
    if (!prop) continue;
    const key = prop.startsWith('--') ? prop
      : prop.replace(/^-(webkit|moz|ms)-/, (m, p) => p[0].toUpperCase() + p.slice(1) + '-')
        .replace(/-([a-z])/g, (m, c) => c.toUpperCase());
    o[key] = val;
  }
  if (cache.size > 5000) cache.clear();
  cache.set(css, o);
  return o;
}
