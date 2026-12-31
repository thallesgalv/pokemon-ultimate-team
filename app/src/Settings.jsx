// Configurações: janela aberta pela engrenagem do cabeçalho (TopBar.jsx), em qualquer tela.
import React, { useEffect, useState, useSyncExternalStore } from 'react';
import { awake } from './awake.js';
import { CARD_EFFECTS, EFFECT_IDS, effectsOff, onEffects, setAllEffects, setEffect } from './effects.js';
import { CardFx } from './cardfx.jsx';
import { BY_ID, cardVals } from './cards.js';
import { SPRITE_SHEET } from './preload.js';
import { clearSave } from './save.js';

const AWAKE_NOTE = {
  refused: 'Seu aparelho recusou o pedido. Veja se a economia de bateria está ligada.',
  unsupported: 'Este navegador não permite manter a tela ligada.'
};
const PREVIEW = 6; // Charizard, lendária

const col = { display: 'flex', flexDirection: 'column' };
const sheet = { position: 'absolute', inset: 0, background: 'rgba(5, 6, 9, 0.8)', ...col, justifyContent: 'flex-end' };
const h3 = { margin: 0, fontSize: 15, fontWeight: 700 };
const small = { fontSize: 12, lineHeight: '16px', color: '#A4A9B6' };

function Toggle({ on, onChange, label, note, warn, compact }) {
  return (
    <button type="button" role="switch" aria-checked={on} aria-label={label} onClick={() => onChange(!on)}
      style={{ width: '100%', boxSizing: 'border-box', minHeight: compact ? 44 : 64, padding: compact ? '4px 0' : '12px 14px', border: 0, borderRadius: compact ? 0 : 12, background: compact ? 'transparent' : '#262A35', color: '#F2F3F5', display: 'flex', alignItems: 'center', gap: 12, textAlign: 'left', cursor: 'pointer', fontFamily: 'inherit' }}>
      <span style={{ flex: 1, minWidth: 0, ...col, gap: compact ? 0 : 2 }}>
        <span style={{ fontSize: 14, fontWeight: 600 }}>{label}</span>
        {note ? <span style={small}>{note}</span> : null}
        {warn ? <span role="status" style={{ ...small, color: '#FF8A9A' }}>{warn}</span> : null}
      </span>
      <span aria-hidden="true" style={{ position: 'relative', width: 46, height: 28, flexShrink: 0, borderRadius: 14, transition: 'background .2s', background: on ? '#FFD45C' : '#3A3F4C' }}>
        <span style={{ position: 'absolute', top: 3, left: 3, width: 22, height: 22, borderRadius: 11, transition: 'transform .2s', background: on ? '#12141A' : '#F2F3F5', transform: `translateX(${on ? 18 : 0}px)` }} />
      </span>
    </button>
  );
}

// Carta de exemplo com as mesmas camadas das telas: mostra na hora o que cada chave liga e desliga.
function Preview() {
  const c = cardVals(BY_ID[PREVIEW], 2, { plain: true });
  return (
    <div aria-hidden="true" style={{ position: 'relative', width: 114, height: 200, flexShrink: 0, boxSizing: 'border-box', borderRadius: 6, background: '#1C1F27', border: '2px solid ' + c.tierColor }}>
      <span style={{ position: 'absolute', inset: 0, borderRadius: 4, background: `linear-gradient(165deg, ${c.tierColor} 0%, transparent 80%)`, opacity: c.tintOpacity }} />
      <CardFx r={c.fxR} tier={c.fxTier} owned />
      <span className={c.shineCls} />
      <span className={c.frame} style={{ zIndex: 4 }} />
      <span style={{ position: 'absolute', inset: 0, ...col, alignItems: 'center', justifyContent: 'center', gap: 8 }}>
        <span style={{ width: 80, height: 80, borderRadius: 6, backgroundImage: `url(${SPRITE_SHEET})`, backgroundSize: '1040px 8000px', backgroundPosition: `${c.bx}px ${c.by}px`, imageRendering: 'pixelated' }} />
        <span style={{ fontSize: 12, fontWeight: 600 }}>{c.name}</span>
        <span style={{ fontSize: 10, fontWeight: 600, color: '#C3C8D4' }}>{c.rarityName}</span>
      </span>
    </div>
  );
}

function ResetConfirm({ onCancel }) {
  const action = { height: 48, borderRadius: 12, fontSize: 15, cursor: 'pointer', fontFamily: 'inherit' };
  return (
    <div className="sheet-bg" data-covers-toast="" onClick={onCancel} style={{ ...sheet, zIndex: 310 }}>
      <section role="alertdialog" aria-modal="true" aria-labelledby="reset-titulo" aria-describedby="reset-texto" onClick={(e) => e.stopPropagation()}
        style={{ background: '#1C1F27', borderRadius: '20px 20px 0 0', padding: '28px 24px', paddingBottom: 'calc(28px + env(safe-area-inset-bottom))', ...col, gap: 16 }}>
        <h2 id="reset-titulo" style={{ margin: 0, fontFamily: "'Space Grotesk', sans-serif", fontSize: 20, fontWeight: 700 }}>Apagar todo o progresso?</h2>
        <p id="reset-texto" style={{ margin: 0, fontSize: 14, lineHeight: '20px', color: '#C3C8D4' }}>Moedas, cartas, shinies, essência, time, torneios, energia, estatísticas e conquistas voltam ao início. Não dá para desfazer.</p>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12, marginTop: 8 }}>
          <button type="button" autoFocus onClick={onCancel} style={{ ...action, border: '1px solid #3A3F4C', background: 'transparent', color: '#F2F3F5', fontWeight: 600 }}>Cancelar</button>
          {/* apaga o save e recarrega; as preferências do aparelho (efeitos, tela ligada, filtros) ficam */}
          <button type="button" onClick={() => { clearSave(); window.location.reload(); }} style={{ ...action, border: 0, background: '#FF6B6B', color: '#12141A', fontWeight: 700 }}>Apagar tudo</button>
        </div>
      </section>
    </div>
  );
}

export function Settings({ onClose }) {
  const off = useSyncExternalStore(onEffects, effectsOff, effectsOff);
  const [asking, setAsking] = useState(false);
  const [, redraw] = useState(0);
  useEffect(() => awake.subscribe(() => redraw((n) => n + 1)), []); // aparelho recusou ou aceitou o pedido
  useEffect(() => {
    const onKey = (e) => { if (e.key === 'Escape') { if (asking) setAsking(false); else onClose(); } };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [asking, onClose]);
  const total = EFFECT_IDS.length, count = total - off.length;
  const isOn = (id) => !off.includes(id);
  return (
    <>
      <div className="sheet-bg" data-covers-toast="" onClick={onClose} style={{ ...sheet, zIndex: 300 }}>
        <section role="dialog" aria-modal="true" aria-label="Configurações" onClick={(e) => e.stopPropagation()}
          style={{ maxHeight: '90%', background: '#1C1F27', borderRadius: '20px 20px 0 0', padding: '20px 16px 0', ...col, gap: 14, boxSizing: 'border-box' }}>
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
            <h2 style={{ margin: 0, fontFamily: "'Space Grotesk', sans-serif", fontSize: 22, fontWeight: 700 }}>Configurações</h2>
            <button type="button" onClick={onClose} aria-label="Fechar"
              style={{ width: 40, height: 40, borderRadius: 20, border: '1px solid #2E3340', background: 'transparent', color: '#A4A9B6', cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
              <svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round"><path d="M6 6l12 12M18 6L6 18" /></svg>
            </button>
          </div>
          <div className="scroll" style={{ overflowY: 'auto', minHeight: 0, ...col, gap: 20, paddingBottom: 'calc(20px + env(safe-area-inset-bottom))' }}>
            <div role="group" aria-labelledby="cfg-efeitos" style={{ ...col, gap: 10 }}>
              <h3 id="cfg-efeitos" style={h3}>Efeitos visuais</h3>
              <Toggle label="Todos os efeitos" on={count > 0} onChange={setAllEffects}
                note={(count === total ? 'Todos ligados.' : count ? `${count} de ${total} ligados.` : 'Todos desligados.') + ' Desligue se o jogo travar ou gastar muita bateria.'} />
              <div style={{ display: 'flex', alignItems: 'center', gap: 28, padding: '8px 14px 8px 20px', borderRadius: 12, background: '#262A35' }}>
                <Preview />
                <div role="group" aria-label="Efeitos das cartas lendárias" style={{ flex: 1, minWidth: 0 }}>
                  {CARD_EFFECTS.map((e) => <Toggle key={e.id} compact label={e.label} note={e.note} on={isOn(e.id)} onChange={(v) => setEffect(e.id, v)} />)}
                </div>
              </div>
              <Toggle label="Brilhos fora das cartas" note="Pacotes da Loja, nome do nível, novidades e alerta de desvantagem." on={isOn('ui')} onChange={(v) => setEffect('ui', v)} />
            </div>
            <div role="group" aria-labelledby="cfg-tela" style={{ ...col, gap: 10 }}>
              <h3 id="cfg-tela" style={h3}>Tela</h3>
              <Toggle label="Manter tela ligada" note="A tela não apaga com o jogo aberto. Depois de 5 minutos sem tocar, volta ao normal." warn={AWAKE_NOTE[awake.status()]}
                on={awake.isOn()} onChange={(v) => { awake.set(v); redraw((n) => n + 1); }} />
            </div>
            <button type="button" onClick={() => setAsking(true)}
              style={{ height: 48, flexShrink: 0, borderRadius: 12, border: '1px solid #5A2A33', background: 'transparent', color: '#FF8A9A', fontSize: 15, fontWeight: 600, cursor: 'pointer', fontFamily: 'inherit' }}>Resetar progresso</button>
          </div>
        </section>
      </div>
      {asking ? <ResetConfirm onCancel={() => setAsking(false)} /> : null}
    </>
  );
}
