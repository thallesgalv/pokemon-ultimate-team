import React, { useCallback, useEffect, useState } from 'react';
import changelogMd from '../CHANGELOG.md?raw';
import { heldWallet } from './walletHold.js';
import { energyAt } from './energy.js';
import { EnergyChip } from './EnergyChip.jsx';
import { Settings } from './Settings.jsx';

// Cabeçalho fixo: configurações, versão atual e moedas do jogador. Tocar na versão abre o changelog.
// Lê o mesmo save das telas (localStorage). As telas gravam sem avisar a mesma aba,
// então relê a cada meio segundo (e na hora, se outra aba mudar o save).

const SAVE_KEY = 'put-prototipo-v1';
const START_GOLD = 20;

function loadSave() {
  try { return JSON.parse(window.localStorage.getItem(SAVE_KEY) || '{}') || {}; } catch (e) { return {}; }
}
function readWallet() {
  const s = loadSave();
  const held = heldWallet() || {};
  const gold = typeof held.gold === 'number' ? held.gold : typeof s.gold === 'number' ? s.gold : START_GOLD;
  const essence = typeof held.essence === 'number' ? held.essence : s.essence || 0;
  return { gold, essence, energy: energyAt(s.energy, Date.now()) };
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
const SEEN_KEY = 'put-versao-vista';

// Versão publicada no site agora (version.json, sem cache). null se offline/dev.
async function liveVersion() {
  try {
    const r = await fetch('./version.json', { cache: 'no-store' });
    return r.ok ? (await r.json()).version : null;
  } catch (e) { return null; }
}

// 1 casa decimal, arredondando para baixo (nunca mostra mais do que você tem): 10.5k, 1.2kk
const short = (v) => String(Math.floor(v * 10) / 10);
const fmt = (n) => (n >= 1e6 ? short(n / 1e6) + 'kk' : n >= 1e4 ? short(n / 1e3) + 'k' : String(n));
const fmtDate = (d) => { const m = d.match(/^(\d{4})-(\d{2})-(\d{2})$/); return m ? `${m[3]}/${m[2]}/${m[1]}` : d; };

const chip = { height: 30, padding: '0 10px 0 7px', borderRadius: 15, background: '#1C1F27', border: '1px solid #2E3340', display: 'flex', alignItems: 'center', gap: 5, fontFamily: "'Space Grotesk', sans-serif", fontSize: 13, fontWeight: 700, color: '#F2F3F5', boxSizing: 'border-box' };

const plain = { height: 44, padding: 0, border: 0, background: 'transparent', display: 'flex', alignItems: 'center', color: '#C3C8D4', fontFamily: "'Space Grotesk', sans-serif", fontSize: 12, fontWeight: 700, cursor: 'pointer' };

const Gear = () => (<svg aria-hidden="true" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="3" /><path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 1 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-2.8 1.17V21a2 2 0 0 1-4 0v-.09a1.65 1.65 0 0 0-2.9-1.08l-.06.06a2 2 0 1 1-2.83-2.83l.06-.06A1.65 1.65 0 0 0 3.09 14H3a2 2 0 0 1 0-4h.09a1.65 1.65 0 0 0 1.17-2.8l-.06-.06a2 2 0 1 1 2.83-2.83l.06.06A1.65 1.65 0 0 0 10 3.18V3a2 2 0 0 1 4 0v.09a1.65 1.65 0 0 0 2.8 1.17l.06-.06a2 2 0 1 1 2.83 2.83l-.06.06A1.65 1.65 0 0 0 20.91 10H21a2 2 0 0 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1z" /></svg>);
const Energy = () => (<svg aria-hidden="true" width="16" height="16" viewBox="0 0 24 24" style={{ flexShrink: 0 }}><path d="M13.5 2L4.5 13.5h6.2L9.8 22l9.2-12h-6.3z" fill="#4ADE80" stroke="#1F7A44" strokeWidth="1.2" strokeLinejoin="round" /></svg>);
const Gold = () => (<svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" style={{ flexShrink: 0 }}><circle cx="12" cy="12" r="11" fill="#FFD700" stroke="#B8860B" strokeWidth="1.5" /><path d="M12 6.5v11M9.2 9.2h4.3a1.7 1.7 0 0 1 0 3.4h-3a1.7 1.7 0 0 0 0 3.4h4.3" fill="none" stroke="#5C4300" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" /></svg>);
const Essence = () => (<span aria-hidden="true" style={{ width: 12, height: 12, flexShrink: 0, background: '#B57EDC', clipPath: 'polygon(50% 0%, 100% 50%, 50% 100%, 0% 50%)' }} />);

export default function TopBar() {
  const [w, setW] = useState(readWallet);
  // Depois de atualizar, mostra as novidades uma vez. Jogador novo só registra a versão.
  const [open, setOpen] = useState(() => {
    try {
      const seen = localStorage.getItem(SEEN_KEY);
      localStorage.setItem(SEEN_KEY, VERSION);
      return !!seen && seen !== VERSION && RELEASES.some((r) => r.version === VERSION);
    } catch (e) { return false; }
  });
  const [settings, setSettings] = useState(false);
  const closeSettings = useCallback(() => setSettings(false), []);
  // Versão nova no ar enquanto o jogo está aberto (comum no app instalado, que fica em segundo plano).
  const [update, setUpdate] = useState(null);
  useEffect(() => {
    if (import.meta.env.DEV) return;
    const check = async () => {
      if (document.visibilityState !== 'visible') return;
      const v = await liveVersion();
      if (v && v !== VERSION) setUpdate(v);
    };
    check();
    const id = setInterval(check, 5 * 60 * 1000);
    document.addEventListener('visibilitychange', check);
    window.addEventListener('focus', check);
    return () => { clearInterval(id); document.removeEventListener('visibilitychange', check); window.removeEventListener('focus', check); };
  }, []);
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
        {/* sem moldura, para a engrenagem e a versão caberem no lugar que era só da versão */}
        <div style={{ display: 'flex', alignItems: 'center', marginLeft: -10 }}>
          <button type="button" onClick={() => setSettings(true)} aria-label="Configurações" aria-haspopup="dialog" style={{ ...plain, width: 40, justifyContent: 'center' }}><Gear /></button>
          <button type="button" onClick={() => setOpen(true)} aria-label={`Versão ${VERSION}: ver novidades`} style={{ ...plain, padding: '0 6px 0 2px' }}>{'v' + VERSION}</button>
        </div>
        <div style={{ display: 'flex', gap: 6, position: 'relative' }}>
          <EnergyChip energy={w.energy} style={chip} icon={<Energy />} />
          <span style={chip} aria-label={`Gold: ${w.gold}`}><Gold />{fmt(w.gold)}</span>
          <span style={{ ...chip, gap: 7, paddingLeft: 9 }} aria-label={`Essência: ${w.essence}`}><Essence />{fmt(w.essence)}</span>
        </div>
      </header>
      {update ? (
        <div role="status" style={{ flexShrink: 0, display: 'flex', alignItems: 'center', gap: 10, padding: '8px 12px', background: 'rgba(250, 204, 21, 0.12)', borderBottom: '1px solid #4A3F12', fontSize: 13, color: '#F2F3F5' }}>
          <span aria-hidden="true" style={{ width: 8, height: 8, borderRadius: 4, background: '#FACC15', flexShrink: 0 }} />
          <span style={{ flex: 1, minWidth: 0 }}>{'Nova versão v' + update + ' disponível'}</span>
          <button type="button" onClick={() => window.location.reload()}
            style={{ height: 32, padding: '0 14px', borderRadius: 16, border: 0, background: '#FACC15', color: '#12141A', fontSize: 13, fontWeight: 700, cursor: 'pointer', flexShrink: 0 }}>Atualizar</button>
        </div>
      ) : null}

      {settings ? <Settings onClose={closeSettings} /> : null}
      {open ? (
        <div className="sheet-bg" data-covers-toast="" onClick={() => setOpen(false)} style={{ position: 'absolute', zIndex: 300, inset: 0, background: 'rgba(5, 6, 9, 0.8)', display: 'flex', flexDirection: 'column', justifyContent: 'flex-end' }}>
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
