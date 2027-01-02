// Busca da Pokédex (combobox): digite o nome ou o nº de um Pokémon, ou um tipo. Pokémon abre a carta; tipo filtra a lista.
import React, { useEffect, useRef, useState } from 'react';
import { S } from './dc.js';
import { DATA } from './species-data.js';
import { rarityOf } from './save.js';
import { COLS, TYPE_ICONS, TYPE_NAMES } from './cards.js';
import { searchDex } from './dex-search.js';

const CELL = 32;

export function DexSearch({ type, onType, onPick }) {
  const [text, setText] = useState('');
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState(0);
  const input = useRef(null);
  const list = useRef(null);
  const options = open ? searchDex(text, DATA, TYPE_NAMES) : [];
  const shown = type && !text ? TYPE_NAMES[type] : text; // com um tipo filtrando, o campo mostra o nome dele

  useEffect(() => {
    const el = open && list.current && list.current.querySelector('[aria-selected="true"]');
    if (el) el.scrollIntoView({ block: 'nearest' });
  }, [active, open]);

  const choose = (o) => {
    if (!o) return;
    setText(''); setOpen(false);
    input.current.blur();
    if (o.type) onType(o.type); else onPick(o.id);
  };
  const clear = () => { setText(''); setActive(0); if (type) onType(''); input.current.focus(); };
  const onKey = (e) => {
    if (e.key === 'ArrowDown' || e.key === 'ArrowUp') {
      e.preventDefault();
      if (!open) { setOpen(true); setActive(0); return; }
      if (options.length) setActive((active + (e.key === 'ArrowDown' ? 1 : -1) + options.length) % options.length);
    } else if (e.key === 'Enter') { e.preventDefault(); choose(options[active]); }
    else if (e.key === 'Escape') { setOpen(false); }
  };

  return (
    <div style={S('position: relative; flex: 0 1 210px; min-width: 0')}>
      <input ref={input} type="text" role="combobox" aria-label="Buscar Pokémon ou tipo" aria-autocomplete="list" aria-expanded={open} aria-controls="dex-options"
        aria-activedescendant={open && options[active] ? 'dex-opt-' + active : undefined}
        autoComplete="off" autoCorrect="off" spellCheck={false} enterKeyHint="search" placeholder="Nome ou tipo" value={shown}
        onChange={(e) => { setText(e.target.value); setActive(0); setOpen(true); if (type) onType(''); }}
        onFocus={(e) => { setOpen(true); setActive(0); e.target.select(); }} onClick={() => setOpen(true)} onBlur={() => setOpen(false)} onKeyDown={onKey}
        style={S('width: 100%; height: 40px; box-sizing: border-box; padding: 0 38px 0 12px; border-radius: 10px; border: 1px solid ' + (type ? '#FFD45C' : '#2E3340') + '; background: #1C1F27; color: #F2F3F5; font-family: inherit; font-size: 16px; text-overflow: ellipsis')} />
      {shown ? (
        <button type="button" aria-label="Limpar busca" onMouseDown={(e) => e.preventDefault()} onClick={clear}
          style={S('position: absolute; right: 0; top: 0; width: 38px; height: 40px; border: 0; background: transparent; color: #A4A9B6; font-size: 18px; cursor: pointer')}>×</button>
      ) : (
        <span aria-hidden="true" style={S('position: absolute; right: 13px; top: 11px; color: #A4A9B6; font-size: 11px; line-height: 18px; pointer-events: none')}>▼</span>
      )}
      {open ? (
        <div style={S('position: absolute; z-index: 15; top: 44px; right: 0; width: 270px; box-sizing: border-box; border-radius: 12px; border: 1px solid #2E3340; background: #1C1F27; box-shadow: 0 12px 28px rgba(0,0,0,.6); overflow: hidden')}>
          {/* segurar o foco no campo: sem isso o toque na opção fecharia a lista antes do clique */}
          <div ref={list} id="dex-options" role="listbox" aria-label="Pokémon e tipos" className="scroll" onMouseDown={(e) => e.preventDefault()} style={S('max-height: 264px; overflow-y: auto; padding: 4px')}>
            {options.map((o, i) => <Option key={o.type || o.id} o={o} i={i} on={i === active} choose={choose} />)}
          </div>
          {options.length ? null : <p role="status" style={S('margin: 0; padding: 4px 14px 16px; font-size: 13px; color: #A4A9B6')}>Nenhum Pokémon ou tipo encontrado</p>}
        </div>
      ) : null}
    </div>
  );
}

function Option({ o, i, on, choose }) {
  const cell = o.id - 1; // a folha de sprites segue o nº da Pokédex
  const has = o.type || rarityOf(o.d) >= 0;
  return (
    <div id={'dex-opt-' + i} role="option" aria-selected={on} onClick={() => choose(o)}
      style={S('height: 44px; padding: 0 10px; border-radius: 8px; display: flex; align-items: center; gap: 10px; cursor: pointer; font-size: 14px; font-weight: 600; background: ' + (on ? '#2E3340' : 'transparent'))}>
      {o.type
        ? <span style={S('width: 32px; display: flex; justify-content: center; flex-shrink: 0')}><img src={TYPE_ICONS[o.type]} width="22" height="22" alt="" /></span>
        : <span className="spr" aria-hidden="true" style={S('width: 32px; height: 32px; flex-shrink: 0; background-size: ' + COLS * CELL + 'px ' + 100 * CELL + 'px; background-position: ' + -(cell % COLS) * CELL + 'px ' + -Math.floor(cell / COLS) * CELL + 'px; filter: ' + (has ? 'none' : 'grayscale(1) brightness(0.45)'))}></span>}
      <span style={S('flex: 1; min-width: 0; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; color: ' + (has ? '#F2F3F5' : '#A4A9B6'))}>{o.name}</span>
      <span style={S('font-size: 11px; font-weight: 500; color: #A4A9B6')}>{o.type ? 'Tipo' : (has ? '' : 'Falta · ') + '#' + String(o.id).padStart(3, '0')}</span>
    </div>
  );
}
