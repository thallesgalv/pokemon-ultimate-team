// Energia no cabeçalho: atual/máximo. Tocar abre um balão com a próxima recarga e as regras.
import React, { useEffect, useRef, useState } from 'react';
import { Countdown } from './Countdown.jsx';
import { ENERGY_MAX, ENERGY_DROP, DROP_HOURS, dropLabel, fullAt, hms, nextDrop } from './energy.js';

const HOURS = DROP_HOURS.map((h) => h + 'h').join(' e às ');

function Row({ label, children }) {
  return (
    <div style={{ display: 'flex', justifyContent: 'space-between', gap: 10 }}>
      <span style={{ color: '#C3C8D4' }}>{label}</span>
      <span style={{ fontWeight: 700, fontVariantNumeric: 'tabular-nums', whiteSpace: 'nowrap' }}>{children}</span>
    </div>
  );
}

// O balão se alinha à direita do pai (position: relative), para caber em qualquer largura.
export function EnergyChip({ energy, style, icon }) {
  const [open, setOpen] = useState(false);
  const btn = useRef(null);
  const tip = useRef(null);
  useEffect(() => {
    if (!open) return;
    const onDown = (e) => { if (![btn, tip].some((r) => r.current && r.current.contains(e.target))) setOpen(false); };
    const onKey = (e) => { if (e.key === 'Escape') setOpen(false); };
    document.addEventListener('pointerdown', onDown, true);
    window.addEventListener('keydown', onKey);
    return () => { document.removeEventListener('pointerdown', onDown, true); window.removeEventListener('keydown', onKey); };
  }, [open]);
  const full = energy >= ENERGY_MAX;
  return (
    <>
      <button ref={btn} type="button" onClick={() => setOpen(!open)} aria-expanded={open} aria-controls="energy-tip"
        aria-label={`Energia: ${energy} de ${ENERGY_MAX}. Ver como recarrega`}
        style={{ ...style, cursor: 'pointer', borderColor: open ? '#4ADE80' : '#2E3340' }}>
        {icon}<span>{energy}<span className="energy-max" style={{ color: '#A4A9B6', fontSize: 11 }}>{'/' + ENERGY_MAX}</span></span>
      </button>
      {open ? (
        <div ref={tip} id="energy-tip" role="region" aria-label="Como funciona a energia"
          style={{ position: 'absolute', zIndex: 250, top: 38, right: 0, width: 272, boxSizing: 'border-box', padding: 14, borderRadius: 14, background: '#262A35', border: '1px solid #3A3F4C', boxShadow: '0 12px 32px rgba(0, 0, 0, 0.5)', display: 'flex', flexDirection: 'column', gap: 8, fontSize: 13, lineHeight: '18px', color: '#F2F3F5' }}>
          {full ? <span style={{ fontWeight: 700, color: '#4ADE80' }}>Energia cheia</span> : (
            <>
              <Row label={'+' + ENERGY_DROP + ' às ' + dropLabel(Date.now())}><Countdown text={() => hms(nextDrop(Date.now()) - Date.now())} /></Row>
              <Row label="Cheia em"><Countdown text={() => hms(fullAt(energy, Date.now()) - Date.now())} /></Row>
            </>
          )}
          <span style={{ paddingTop: 8, borderTop: '1px solid #3A3F4C', color: '#C3C8D4' }}>
            {`Cada batalha gasta 1 de energia. Você recebe +${ENERGY_DROP} todo dia às ${HOURS}, até o máximo de ${ENERGY_MAX}.`}
          </span>
        </div>
      ) : null}
    </>
  );
}
