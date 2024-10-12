import { visualizer } from 'rollup-plugin-visualizer';

export default {
    input: 'src/index.js',
    output: {
        file: 'dist/bundle.js',
        format: 'iife',
        manualChunks(id) {
            if (id.includes('node_modules')) {
                return id.split('node_modules/')[1].split('/')[0]; // Create separate chunks for each package
            }
        }
    },
    plugins: [
        visualizer({
            open: true,
            filename: 'bundle-analysis.html', // Optional: specify a custom filename
            template: 'treemap', // Optional: choose 'sunburst', 'treemap', etc.
            filename: 'temp/bundle-analysis.html',
        }),
    ],
    build: {
        chunkSizeWarningLimit: 1000, // Increase warning limit to 1000 kB
    },
};
