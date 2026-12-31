// Página interna /trainers (só no servidor local; não entra no build). Tudo sai dos arquivos do jogo, nada é copiado
// aqui: mudou um treinador, uma copa ou um Pokémon, a página recarrega sozinha com o dado novo.
import './trainers.css';
import { CUPS, PHASES, PHASE_OFFSET, TRAINER_CLASSES, GENERIC, entrants, classGap, classPool, cupsOf } from '../league.js';
import { GYMS } from '../achievements.js';
import { BY_ID, RARITIES, SHAPES, TIERS, TYPE_ICONS } from '../cards.js';
import { TYPE_INFO } from '../types.js';
import { FOE_ONLY, spriteCell } from '../foe-only.js';
import { mugshotOf } from '../mugshots.js';
import { ANIMATED, trainerSpriteOf } from '../trainer-sprites.js';
import { SPRITE_SHEET } from '../preload.js';

// O jogo não guarda quem é da turma LHPC/CAP numa lista: treinador novo da turma entra aqui (senão cai em Anime e filmes).
const FRIENDS = ['jake', 'potro', 'garra', 'careca', 'mureta', 'borracha', 'luquinhas', 'caioshow'];
const GROUPS = [
  ['Líderes de Kanto', (c) => GYMS.Kanto.includes(c.id)],
  ['Líderes de Johto', (c) => GYMS.Johto.includes(c.id)],
  ['Elite 4', (c) => c.title === 'Elite 4'],
  ['LHPC e CAP', (c) => FRIENDS.includes(c.id)],
  ['Classes comuns', (c) => GENERIC.includes(c.id)],
  ['Anime e filmes', () => true]
];
const ORDER = [0, 1, 2, 5, 3, 4]; // ordem na tela
const exclusive = new Set(FOE_ONLY.map((d) => d[0]));
const avg = (l) => Math.round(l.reduce((n, x) => n + x, 0) / l.length);

// rodadas em que o treinador monta um time perto do alvo da copa
function roundsIn(c, cup) {
  if (!entrants(cup).includes(c)) return [];
  return PHASES.map((_, p) => p).filter((p) => classGap(c, cup.cap, cup.target + PHASE_OFFSET[p]) === 0);
}
function roundsLabel(ps) {
  const runs = [];
  ps.forEach((p) => { const r = runs[runs.length - 1]; if (r && r[1] === p - 1) r[1] = p; else runs.push([p, p]); });
  return runs.map(([a, b]) => (a === b ? PHASES[a] : PHASES[a] + ' a ' + PHASES[b])).join(', ');
}
// força: média dos 6 mais fracos na menor raridade e dos 6 mais fortes na maior
function strength(c) {
  const lo = {}, hi = {};
  classPool(c, 99).forEach((k) => { lo[k.id] = Math.min(lo[k.id] ?? 999, k.ovr); hi[k.id] = Math.max(hi[k.id] ?? 0, k.ovr); });
  const up = (a, b) => a - b;
  return [avg(Object.values(lo).sort(up).slice(0, 6)), avg(Object.values(hi).sort(up).slice(-6))];
}
function topType(c) {
  const n = {};
  c.pokemon.forEach((id) => BY_ID[id][2].split('/').forEach((t) => { n[t] = (n[t] || 0) + 1; }));
  return Object.keys(n).sort((a, b) => n[b] - n[a])[0];
}
export const TRAINERS = TRAINER_CLASSES.map((c) => {
  const cups = cupsOf(c);
  return {
    id: c.id, name: c.name, group: GROUPS.findIndex(([, is]) => is(c)), face: mugshotOf(c.id), sprite: trainerSpriteOf(c.id), type: topType(c),
    cups, rounds: Object.fromEntries(cups.map((i) => [i, roundsLabel(roundsIn(c, CUPS[i]))])), range: strength(c),
    mons: c.pokemon.map((id) => BY_ID[id]).sort((a, b) => b[4][0][4] - a[4][0][4] || a[0] - b[0])
  };
});

const $ = (id) => document.getElementById(id);
const fold = (s) => s.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase();
const cupShort = (cup) => cup.name.replace('Copa ', '');
const type = (t, size) => `<img src="${TYPE_ICONS[t]}" width="${size}" height="${size}" alt="${TYPE_INFO[t][0]}" title="${TYPE_INFO[t][0]}">`;
const mon = (d) => {
  const cell = spriteCell(d[0]);
  return `<button class="k" type="button" data-n="${d[1]}"><span class="s" style="border-color:${TIERS[d[4][0][5]].color}"><i style="background-image:url(${SPRITE_SHEET});background-position:${-(cell % 13) * 40}px ${-Math.floor(cell / 13) * 40}px"></i></span>`
    + `<span class="nm">${d[1]} ${d[2].split('/').map((t) => type(t, 16)).join('')}</span><span class="o">`
    + d[4].map((k, r) => `<b class="${[5, 6].includes(k[5]) ? 'w1' : ''}" title="${RARITIES[r].name}: ${TIERS[k[5]].name}" style="background:${TIERS[k[5]].color}">${k[4]}</b>`).join('')
    + `</span>${exclusive.has(d[0]) ? '<span class="ex">Exclusivo, fora dos pacotes</span>' : ''}</button>`;
};
const card = (t) => `<article id="t-${t.id}"><div class="top"><span class="face">${t.face ? `<img src="${t.face}" width="72" height="72" alt="">` : type(t.type, 44)}</span>`
  + (t.sprite ? `<img class="spr" src="${t.sprite}" width="88" height="88" loading="lazy" alt="">` : '')
  + `<div class="id"><h3>${t.name}</h3><span>${t.mons.length} Pokémon</span><span class="rounds" hidden></span></div><div class="cups">`
  + CUPS.map((cup, i) => `<span class="${t.cups.includes(i) ? '' : 'off'}" title="${cup.name}: ${t.rounds[i] || 'não aparece'}"><i style="background:${TIERS[cup.tier].color};clip-path:${SHAPES[cup.tier].clip}"></i>${cupShort(cup).slice(0, 3)}</span>`).join('')
  + `</div><div class="str"><b>${t.range[0]} a ${t.range[1]}</b>OVR do time</div></div><div class="pool">${t.mons.map(mon).join('')}</div></article>`;

const faces = TRAINERS.filter((t) => t.face), full = TRAINERS.filter((t) => t.sprite);
$('title').textContent = TRAINERS.length + ' treinadores e os Pokémon que cada um pode usar';
$('sub').textContent = `${faces.length} têm foto e ${full.length} têm sprite de corpo inteiro (${full.filter((t) => ANIMATED.includes(t.id)).length} animados). O jogo monta cada time com 6 Pokémon diferentes da lista do treinador, na raridade que chega mais perto da força da copa. Versão ${__APP_VERSION__}, com as mudanças locais.`;
$('wall').innerHTML = faces.map((t) => `<a href="#t-${t.id}" title="${t.name}"><img src="${t.face}" width="120" height="120" alt="${t.name}"></a>`).join('');
$('g').innerHTML = '<option value="">Todos os grupos</option>' + ORDER.map((i) => `<option value="${i}">${GROUPS[i][0]}</option>`).join('');
$('c').innerHTML = '<option value="">Todas as copas</option>' + CUPS.map((cup, i) => `<option value="${i}">${cup.name}</option>`).join('');
$('list').innerHTML = ORDER.map((i) => `<section data-g="${i}"><h2>${GROUPS[i][0]}</h2>${TRAINERS.filter((t) => t.group === i).map(card).join('')}</section>`).join('');

const arts = TRAINERS.map((t) => ({ t, el: $('t-' + t.id) }));
const KEEP = 'dev-trainers'; // os filtros sobrevivem à recarga automática
function filter() {
  const q = fold($('q').value.trim()), g = $('g').value, c = $('c').value;
  let n = 0;
  arts.forEach(({ t, el }) => {
    const ok = (!q || fold(t.name).includes(q) || t.mons.some((d) => fold(d[1]).includes(q))) && (g === '' || t.group === +g) && (c === '' || t.cups.includes(+c));
    el.hidden = !ok;
    if (ok) n++;
    const rounds = el.querySelector('.rounds');
    rounds.hidden = c === '';
    rounds.textContent = c === '' ? '' : t.rounds[c] || '';
    el.querySelectorAll('.k').forEach((k) => k.classList.toggle('hit', !!q && fold(k.dataset.n).includes(q)));
  });
  document.querySelectorAll('section[data-g]').forEach((s) => { s.hidden = !s.querySelector('article:not([hidden])'); });
  $('n').textContent = n + (n === 1 ? ' treinador' : ' treinadores');
  $('none').hidden = n > 0;
  sessionStorage.setItem(KEEP, JSON.stringify([$('q').value, g, c]));
}
try { const [q, g, c] = JSON.parse(sessionStorage.getItem(KEEP)) || ['', '', '']; $('q').value = q; $('g').value = g; $('c').value = c; } catch (e) { /* sem filtros salvos */ }
$('q').oninput = $('g').onchange = $('c').onchange = filter;
$('list').onclick = (e) => {
  const k = e.target.closest('.k');
  if (!k) return;
  $('q').value = $('q').value === k.dataset.n ? '' : k.dataset.n;
  filter();
  window.scrollTo({ top: document.querySelector('main').offsetTop - 70 });
};
$('wall').onclick = () => { $('q').value = $('g').value = $('c').value = ''; filter(); };
filter();
