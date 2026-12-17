import { jobsMobileDB } from '@jobs/mobile-db/vite';
import { defineConfig } from 'vite';

export default defineConfig({ base: './', plugins: [jobsMobileDB({ demo: true })] });
