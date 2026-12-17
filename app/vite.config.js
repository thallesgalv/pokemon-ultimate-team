import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import { readFileSync } from 'node:fs';

const { version } = JSON.parse(readFileSync(new URL('./package.json', import.meta.url), 'utf8'));

// base './': funciona em qualquer subpasta ou hospedagem estática
// __APP_VERSION__: versão do package.json, mostrada no cabeçalho do jogo
export default defineConfig({ plugins: [react()], base: './', define: { __APP_VERSION__: JSON.stringify(version) } });
