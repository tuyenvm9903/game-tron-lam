import path from 'node:path';
import { fileURLToPath } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const mainEntry = path.resolve(root, 'index.html');

/** App entry only — reference games in public/ are static (iframe), not Vite bundles. */
export const appEntries = {
    root,
    mainEntry,
};

export function appOnlyConfig(overrides = {})
{
    return {
        root,
        optimizeDeps: {
            entries: [mainEntry],
        },
        build: {
            rollupOptions: {
                input: mainEntry,
            },
        },
        ...overrides,
    };
}
