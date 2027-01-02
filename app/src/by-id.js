// Linha de dados de cada carta pelo número, com as cartas só de adversário.
import { DATA } from './species-data.js';
import { FOE_ONLY } from './foe-only.js';

export const BY_ID = {};
DATA.concat(FOE_ONLY).forEach((d) => { BY_ID[d[0]] = d; });
