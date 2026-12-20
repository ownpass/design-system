import { defineConfig } from 'vite';

// Library build. Lit is a peer dependency, so it stays out of the bundle and the app shares one copy.
export default defineConfig({
    build: {
        lib: { entry: 'src/index.ts', formats: ['es'], fileName: 'index' },
        rollupOptions: { external: [/^lit(\/.*)?$/] },
    },
});
