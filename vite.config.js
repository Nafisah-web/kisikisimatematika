import {defineConfig} from 'vite';
export default defineConfig({server:{watch:{usePolling:true}},build:{rollupOptions:{onwarn(warning,warn){if(warning.code==='MODULE_LEVEL_DIRECTIVE'&&warning.message.includes('use client'))return;warn(warning)}}}});
