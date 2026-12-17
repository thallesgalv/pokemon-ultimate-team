import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// base './': funciona em qualquer subpasta ou hospedagem estática
export default defineConfig({ plugins: [react()], base: './' });
