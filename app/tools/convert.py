#!/usr/bin/env python3
"""Converte as telas .dc.html do protótipo em componentes React (JSX).

Uso: python3 convert.py <pasta com .dc.html> <pasta src/screens> <blobmap.json>
"""
import html
import json
import re
import sys
from pathlib import Path

SRC, OUT, BLOBMAP = Path(sys.argv[1]), Path(sys.argv[2]), json.load(open(sys.argv[3]))
ROUTES = {'Time.dc.html': 'time', 'Batalhar.dc.html': 'batalhar', 'Pacote.dc.html': 'pacote',
          'Main.dc.html': 'pokedex', 'Conquistas.dc.html': 'conquistas'}
VOID = {'img', 'br', 'hr', 'input', 'meta', 'link', 'source', 'wbr', 'area', 'col'}
SVG_ATTRS = {'stroke-width': 'strokeWidth', 'stroke-linejoin': 'strokeLinejoin', 'stroke-linecap': 'strokeLinecap',
             'stroke-dasharray': 'strokeDasharray', 'stroke-dashoffset': 'strokeDashoffset', 'fill-rule': 'fillRule',
             'clip-rule': 'clipRule', 'stroke-miterlimit': 'strokeMiterlimit', 'stroke-opacity': 'strokeOpacity',
             'fill-opacity': 'fillOpacity', 'stop-color': 'stopColor', 'stop-opacity': 'stopOpacity',
             'font-size': 'fontSize', 'font-weight': 'fontWeight', 'font-family': 'fontFamily', 'text-anchor': 'textAnchor',
             'dominant-baseline': 'dominantBaseline', 'clip-path': 'clipPath', 'xlink:href': 'xlinkHref',
             'class': 'className', 'for': 'htmlFor', 'tabindex': 'tabIndex', 'colspan': 'colSpan', 'rowspan': 'rowSpan',
             'readonly': 'readOnly', 'maxlength': 'maxLength', 'autocomplete': 'autoComplete', 'viewbox': 'viewBox',
             'crossorigin': 'crossOrigin', 'srcset': 'srcSet', 'novalidate': 'noValidate'}

TOKEN = re.compile(r'<!--.*?-->|</([a-zA-Z][\w-]*)\s*>|<([a-zA-Z][\w-]*)((?:\s+[^\s=>/]+(?:\s*=\s*(?:"[^"]*"|\'[^\']*\'|[^\s>]+))?)*)\s*(/?)>|([^<]+)', re.S)
ATTR = re.compile(r'([^\s=>/]+)(?:\s*=\s*("[^"]*"|\'[^\']*\'|[^\s>]+))?')
HOLE = re.compile(r'{{\s*(.*?)\s*}}')


def blob(s):
    for k, v in BLOBMAP.items():
        s = s.replace(k, v)
    return s


def parse(markup):
    root = {'tag': None, 'attrs': [], 'children': []}
    stack = [root]
    for m in TOKEN.finditer(markup):
        close, name, attrs, selfclose, text = m.groups()
        if m.group(0).startswith('<!--'):
            continue
        if close:
            # fecha até a tag correspondente
            for i in range(len(stack) - 1, 0, -1):
                if stack[i]['tag'] == close:
                    del stack[i:]
                    break
            continue
        if name:
            node = {'tag': name, 'attrs': [], 'children': []}
            for am in ATTR.finditer(attrs or ''):
                k, v = am.group(1), am.group(2)
                if v is not None and v[:1] in '"\'':
                    v = v[1:-1]
                node['attrs'].append((k, v))
            stack[-1]['children'].append(node)
            if not selfclose and name.lower() not in VOID:
                stack.append(node)
            continue
        if text is not None:
            stack[-1]['children'].append(text)
    return root


def expr(e, scope):
    e = e.strip()
    if re.fullmatch(r'true|false|null|-?\d+(\.\d+)?', e):
        return e
    if not re.fullmatch(r'[A-Za-z_$][\w$]*(\.[\w$]+)*', e):
        raise ValueError('expressão não suportada: ' + e)
    head = e.split('.')[0]
    path = e if head in scope else 'v.' + e
    return path


def template(value, scope):
    """Valor de atributo com {{}} → expressão JS (string)."""
    value = blob(html.unescape(value))
    parts, last = [], 0
    for m in HOLE.finditer(value):
        if m.start() > last:
            parts.append(json.dumps(value[last:m.start()], ensure_ascii=False))
        parts.append('String(' + expr(m.group(1), scope) + ' ?? "")')
        last = m.end()
    if last < len(value):
        parts.append(json.dumps(value[last:], ensure_ascii=False))
    return ' + '.join(parts) if parts else '""'


def emit_attrs(node, scope):
    out = []
    for k, v in node['attrs']:
        if k.startswith('hint-placeholder'):
            continue
        if v is None:
            out.append(k)
            continue
        if k.startswith('on') and k[2:3].isupper():
            m = HOLE.fullmatch(v.strip())
            out.append('%s={%s}' % (k, expr(m.group(1), scope)))
            continue
        name = SVG_ATTRS.get(k, k)
        if k == 'href' and v in ROUTES:
            out.append('href="#%s"' % ROUTES[v])
            continue
        if k == 'style':
            out.append('style={S(%s)}' % template(v, scope))
            continue
        if HOLE.search(v) or '/_blob/' in v:
            out.append('%s={%s}' % (name, template(v, scope)))
        else:
            out.append('%s=%s' % (name, json.dumps(html.unescape(v), ensure_ascii=False)))
    return (' ' + ' '.join(out)) if out else ''


def emit_text(text, scope):
    if not text.strip():
        return '' if '\n' in text else '{" "}'
    text = re.sub(r'\s+', ' ', text)
    out, last = [], 0
    for m in HOLE.finditer(text):
        if m.start() > last:
            out.append('{%s}' % json.dumps(html.unescape(text[last:m.start()]), ensure_ascii=False))
        out.append('{%s}' % expr(m.group(1), scope))
        last = m.end()
    if last < len(text):
        out.append('{%s}' % json.dumps(html.unescape(text[last:]), ensure_ascii=False))
    return ''.join(out)


def emit(node, scope, depth=0):
    if isinstance(node, str):
        return emit_text(node, scope)
    tag, attrs = node['tag'], dict(node['attrs'])
    if tag == 'helmet':
        return ''
    kids = lambda sc: ''.join(emit(c, sc, depth + 1) for c in node['children'])
    if tag == 'sc-for':
        lst = expr(HOLE.fullmatch(attrs['list'].strip()).group(1), scope)
        var = attrs['as']
        sc = scope | {var}
        return '{(%s || []).map((%s, __i%d) => (<React.Fragment key={__i%d}>%s</React.Fragment>))}' % (lst, var, depth, depth, kids(sc))
    if tag == 'sc-if':
        cond = expr(HOLE.fullmatch(attrs['value'].strip()).group(1), scope)
        return '{%s ? (<>%s</>) : null}' % (cond, kids(scope))
    a = emit_attrs(node, scope)
    if tag.lower() in VOID:
        return '<%s%s />' % (tag, a)
    return '<%s%s>%s</%s>' % (tag, a, kids(scope), tag)


def convert(path):
    src = path.read_text()
    body = src[src.index('<x-dc>') + 6: src.index('</x-dc>')]
    h0, h1 = body.find('<helmet>'), body.find('</helmet>')
    helmet = body[h0 + 8:h1] if h0 >= 0 else ''
    css = '\n'.join(re.findall(r'<style>(.*?)</style>', helmet, re.S))
    css = blob(css)
    markup = body[:h0] + body[h1 + 9:] if h0 >= 0 else body
    s0 = src.index('data-dc-script')
    s0 = src.index('>', s0) + 1
    script = src[s0: src.index('</script>', s0)]
    script = blob(script)
    tree = parse(markup)
    jsx = ''.join(emit(c, set()) for c in tree['children'])
    name = ROUTES[path.name]
    out = f"""// Gerado a partir de {path.name} (protótipo). Lógica original preservada.
/* eslint-disable */
import React from 'react';
import {{ DCLogic, S }} from '../dc.js';

const CSS = {json.dumps(css, ensure_ascii=False)};

{script}

Component.prototype.render = function () {{
  const v = this.renderVals() || {{}};
  return (<><style>{{CSS}}</style>{jsx}</>);
}};

export default Component;
"""
    (OUT / f'{name}.jsx').write_text(out)
    print(path.name, '->', f'{name}.jsx', len(out))


for f in ROUTES:
    convert(SRC / f)
