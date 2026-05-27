import { defineConfig, mergeConfig } from 'vite';
import react from '@vitejs/plugin-react';
import { appOnlyConfig } from './config.shared.mjs';

export default defineConfig(
    mergeConfig(appOnlyConfig(), {
        base: './',
        plugins: [react()],
        server: {
            port: 8080,
        },
    }),
);
