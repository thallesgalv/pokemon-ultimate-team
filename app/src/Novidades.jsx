// Modal Novidades. Fica à parte porque leva o changelog inteiro: só é baixado depois que o jogo abriu (TopBar.jsx).
import React, { useEffect } from 'react';
import changelogMd from '../CHANGELOG.md?raw';

// "## v1.2.0 — 2026-12-17" + linhas "- ..." ; a seção "Não lançado" não aparece no jogo.
function parseChangelog(md) {
  return md.split(/^## /m).slice(1).map((block) => {
    const [head, ...rest] = block.split('\n');
    const m = head.match(/^v?(\d+\.\d+\.\d+)\s*[—-]\s*(.+)$/);
    if (!m) return null;
    const items = rest.filter((l) => /^\s*[-*] /.test(l)).map((l) => l.replace(/^\s*[-*] /, '').trim());
    return { version: m[1], date: m[2].trim(), items };
  }).filter(Boolean);
}
const RELEASES = parseChangelog(changelogMd);
const fmtDate = (d) => { const m = d.match(/^(\d{4})-(\d{2})-(\d{2})$/); return m ? `${m[3]}/${m[2]}/${m[1]}` : d; };

export default function Novidades({ version, onClose }) {
  useEffect(() => {
    const onKey = (e) => { if (e.key === 'Escape') onClose(); };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [onClose]);
  return (
    <div className="sheet-bg" data-covers-toast="" onClick={onClose} style={{ position: 'absolute', zIndex: 300, inset: 0, background: 'rgba(5, 6, 9, 0.8)', display: 'flex', flexDirection: 'column', justifyContent: 'flex-end' }}>
      <section role="dialog" aria-modal="true" aria-label="Novidades" onClick={(e) => e.stopPropagation()}
        style={{ maxHeight: '80%', background: '#1C1F27', borderRadius: '20px 20px 0 0', padding: '20px 16px 16px', paddingBottom: 'calc(16px + env(safe-area-inset-bottom))', display: 'flex', flexDirection: 'column', gap: 14, boxSizing: 'border-box' }}>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
            <span style={{ fontFamily: "'Space Grotesk', sans-serif", fontSize: 22, fontWeight: 700 }}>Novidades</span>
            <span style={{ fontSize: 12, color: '#A4A9B6' }}>{'Você está na versão ' + version}</span>
          </div>
          <button type="button" onClick={onClose} aria-label="Fechar"
            style={{ width: 40, height: 40, borderRadius: 20, border: '1px solid #2E3340', background: 'transparent', color: '#A4A9B6', cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
            <svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round"><path d="M6 6l12 12M18 6L6 18" /></svg>
          </button>
        </div>
        <div className="scroll" style={{ overflowY: 'auto', display: 'flex', flexDirection: 'column', gap: 10, minHeight: 0 }}>
          {RELEASES.map((r) => {
            const current = r.version === version;
            return (
              <article key={r.version} style={{ borderRadius: 12, background: '#262A35', border: current ? '1px solid #FACC15' : '1px solid transparent', padding: 12, display: 'flex', flexDirection: 'column', gap: 8 }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                  <span style={{ fontFamily: "'Space Grotesk', sans-serif", fontSize: 16, fontWeight: 700 }}>{'v' + r.version}</span>
                  {current ? <span style={{ height: 20, padding: '0 8px', borderRadius: 10, background: 'rgba(250, 204, 21, 0.16)', color: '#FACC15', fontSize: 11, fontWeight: 700, display: 'flex', alignItems: 'center' }}>ATUAL</span> : null}
                  <span style={{ marginLeft: 'auto', fontSize: 12, color: '#A4A9B6' }}>{fmtDate(r.date)}</span>
                </div>
                <ul style={{ margin: 0, paddingLeft: 18, display: 'flex', flexDirection: 'column', gap: 4, fontSize: 13, lineHeight: '18px', color: '#C3C8D4' }}>
                  {r.items.map((it, i) => <li key={i}>{it}</li>)}
                </ul>
              </article>
            );
          })}
        </div>
      </section>
    </div>
  );
}
