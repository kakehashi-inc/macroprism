import path from 'path';
import { defineConfig } from 'vitest/config';

export default defineConfig({
    test: {
        include: ['src/**/*.test.ts', 'src/**/*.test.tsx'],
        environment: 'node',
    },
    resolve: {
        alias: {
            '@': path.resolve(import.meta.dirname, './src'),
            '@renderer': path.resolve(import.meta.dirname, './src/renderer'),
            '@shared': path.resolve(import.meta.dirname, './src/shared'),
        },
    },
});
