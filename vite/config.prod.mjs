import { defineConfig, mergeConfig } from 'vite';
import react from '@vitejs/plugin-react';
import { appOnlyConfig } from './config.shared.mjs';

export default defineConfig(
    mergeConfig(appOnlyConfig(), {
        base: './',
        plugins: [react()],
        logLevel: 'warning',
        build: {
            minify: 'terser',
            terserOptions: {
                compress: { passes: 2 },
                mangle: true,
                format: { comments: false },
            },
            rollupOptions: {
                output: {
                    manualChunks: {
                        phaser: ['phaser'],
                    },
                },
            },
        },
    }),
);
