import React, { useEffect, useState } from 'react';
import changelogMd from '../CHANGELOG.md?raw';

// Cabeçalho fixo: moedas do jogador + versão atual. Tocar na versão abre o changelog.
// Lê o mesmo save das telas (localStorage). As telas gravam sem avisar a mesma aba,
// então relê a cada meio segundo (e na hora, se outra aba mudar o save).

const SAVE_KEY = 'put-prototipo-v1';
const START_GOLD = 20;
const ENERGY_MAX = 120;
const ENERGY_MS = 10 * 60 * 1000;

function loadSave() {
  try { return JSON.parse(window.localStorage.getItem(SAVE_KEY) || '{}') || {}; } catch (e) { return {}; }
}
function readWallet() {
  const s = loadSave();
  const gold = typeof s.gold === 'number' ? s.gold : START_GOLD;
  const essence = s.essence || 0;
  const e = s.energy;
  let energy = ENERGY_MAX;
  if (e) energy = e.v >= ENERGY_MAX ? e.v : Math.min(ENERGY_MAX, e.v + Math.floor((Date.now() - e.t) / ENERGY_MS));
  return { gold, essence, energy };
}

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
export const VERSION = __APP_VERSION__;

const fmt = (n) => (n >= 1e6 ? (n / 1e6).toFixed(n >= 1e7 ? 0 : 1).replace('.0', '') + 'kk' : n >= 1e4 ? Math.floor(n / 1e3) + 'k' : String(n));
const fmtDate = (d) => { const m = d.match(/^(\d{4})-(\d{2})-(\d{2})$/); return m ? `${m[3]}/${m[2]}/${m[1]}` : d; };

const chip = { height: 30, padding: '0 10px 0 7px', borderRadius: 15, background: '#1C1F27', border: '1px solid #2E3340', display: 'flex', alignItems: 'center', gap: 5, fontFamily: "'Space Grotesk', sans-serif", fontSize: 13, fontWeight: 700, color: '#F2F3F5', boxSizing: 'border-box' };

const Energy = () => (<svg aria-hidden="true" width="16" height="16" viewBox="0 0 24 24" style={{ flexShrink: 0 }}><path d="M13.5 2L4.5 13.5h6.2L9.8 22l9.2-12h-6.3z" fill="#4ADE80" stroke="#1F7A44" strokeWidth="1.2" strokeLinejoin="round" /></svg>);
const Gold = () => (<svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" style={{ flexShrink: 0 }}><circle cx="12" cy="12" r="11" fill="#FFD700" stroke="#B8860B" strokeWidth="1.5" /><path d="M12 6.5v11M9.2 9.2h4.3a1.7 1.7 0 0 1 0 3.4h-3a1.7 1.7 0 0 0 0 3.4h4.3" fill="none" stroke="#5C4300" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" /></svg>);
const Essence = () => (<span aria-hidden="true" style={{ width: 12, height: 12, flexShrink: 0, background: '#B57EDC', clipPath: 'polygon(50% 0%, 100% 50%, 50% 100%, 0% 50%)' }} />);

export default function TopBar() {
  const [w, setW] = useState(readWallet);
  const [open, setOpen] = useState(false);
  useEffect(() => {
    const tick = () => setW((prev) => { const n = readWallet(); return n.gold === prev.gold && n.essence === prev.essence && n.energy === prev.energy ? prev : n; });
    const id = setInterval(tick, 500);
    window.addEventListener('storage', tick);
    window.addEventListener('hashchange', tick);
    return () => { clearInterval(id); window.removeEventListener('storage', tick); window.removeEventListener('hashchange', tick); };
  }, []);
  useEffect(() => {
    if (!open) return;
    const onKey = (e) => { if (e.key === 'Escape') setOpen(false); };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open]);

  return (
    <>
      <header className="topbar">
        <button type="button" onClick={() => setOpen(true)} aria-label={`Versão ${VERSION}: ver novidades`}
          style={{ ...chip, padding: '0 10px', cursor: 'pointer', color: '#A4A9B6', fontSize: 12, gap: 6 }}>
          <span aria-hidden="true" style={{ width: 6, height: 6, borderRadius: 3, background: '#FACC15' }} />
          {'v' + VERSION}
        </button>
        <div style={{ display: 'flex', gap: 6 }}>
          <span style={chip} aria-label={`Energia: ${w.energy}`}><Energy />{w.energy}</span>
          <span style={chip} aria-label={`Gold: ${w.gold}`}><Gold />{fmt(w.gold)}</span>
          <span style={{ ...chip, gap: 7, paddingLeft: 9 }} aria-label={`Essência: ${w.essence}`}><Essence />{fmt(w.essence)}</span>
        </div>
      </header>

      {open ? (
        <div onClick={() => setOpen(false)} style={{ position: 'absolute', zIndex: 300, inset: 0, background: 'rgba(5, 6, 9, 0.8)', display: 'flex', flexDirection: 'column', justifyContent: 'flex-end' }}>
          <section role="dialog" aria-modal="true" aria-label="Novidades" onClick={(e) => e.stopPropagation()}
            style={{ maxHeight: '80%', background: '#1C1F27', borderRadius: '20px 20px 0 0', padding: '20px 16px 16px', paddingBottom: 'calc(16px + env(safe-area-inset-bottom))', display: 'flex', flexDirection: 'column', gap: 14, boxSizing: 'border-box' }}>
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
              <div style={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
                <span style={{ fontFamily: "'Space Grotesk', sans-serif", fontSize: 22, fontWeight: 700 }}>Novidades</span>
                <span style={{ fontSize: 12, color: '#A4A9B6' }}>{'Você está na versão ' + VERSION}</span>
              </div>
              <button type="button" onClick={() => setOpen(false)} aria-label="Fechar"
                style={{ width: 40, height: 40, borderRadius: 20, border: '1px solid #2E3340', background: 'transparent', color: '#A4A9B6', cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                <svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round"><path d="M6 6l12 12M18 6L6 18" /></svg>
              </button>
            </div>
            <div className="scroll" style={{ overflowY: 'auto', display: 'flex', flexDirection: 'column', gap: 10, minHeight: 0 }}>
              {RELEASES.map((r) => {
                const current = r.version === VERSION;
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
      ) : null}
    </>
  );
}
