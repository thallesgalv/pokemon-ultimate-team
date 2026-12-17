import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import { readFileSync } from 'node:fs';

const { version } = JSON.parse(readFileSync(new URL('./package.json', import.meta.url), 'utf8'));

// Publica version.json junto com o site: o jogo aberto consulta esse arquivo
// para saber se saiu uma versão nova (veja TopBar.jsx).
const versionFile = () => ({
  name: 'version-file',
  generateBundle() { this.emitFile({ type: 'asset', fileName: 'version.json', source: JSON.stringify({ version }) }); },
});

// base './': funciona em qualquer subpasta ou hospedagem estática
// __APP_VERSION__: versão do package.json, mostrada no cabeçalho do jogo
export default defineConfig({ plugins: [react(), versionFile()], base: './', define: { __APP_VERSION__: JSON.stringify(version) } });
