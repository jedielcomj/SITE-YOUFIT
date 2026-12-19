import tailwindcss from '@tailwindcss/vite';
import react from '@vitejs/plugin-react';
import path from 'path';
import {defineConfig} from 'vite';
import {SITE_URL} from './src/config';

export default defineConfig(() => {
  return {
    appType: 'mpa' as const,
    plugins: [
      react(),
      tailwindcss(),
      {name: 'site-url', transformIndexHtml: (html: string) => html.replaceAll('%SITE_URL%', SITE_URL)},
      // No Vercel, o "cleanUrls" já serve /profissionais; isto faz o mesmo no preview local.
      {name: 'profissionais', configurePreviewServer(s: any) { s.middlewares.use((req: any, _res: any, next: any) => { req.url = req.url.replace(/^\/profissionais(?=$|\?)/, '/profissionais.html').replace(/^\/aluno(?=$|\?)/, '/index.html'); next(); }); }},
    ],
    build: {rolldownOptions: {input: ['index.html', 'profissionais.html']}},
    resolve: {
      alias: {
        '@': path.resolve(__dirname, '.'),
      },
    },
    server: {
      // HMR is disabled in AI Studio via DISABLE_HMR env var.
      // Do not modify—file watching is disabled to prevent flickering during agent edits.
      hmr: process.env.DISABLE_HMR !== 'true',
      // Disable file watching when DISABLE_HMR is true to save CPU during agent edits.
      watch: process.env.DISABLE_HMR === 'true' ? null : {},
    },
  };
});
