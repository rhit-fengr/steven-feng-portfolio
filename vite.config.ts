import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';

const repo = process.env.GITHUB_REPOSITORY?.split('/')[1] ?? '';
const isUserPage = repo.endsWith('.github.io');

export default defineConfig({
  base: repo ? (isUserPage ? '/' : `/${repo}/`) : '/',
  plugins: [react(), tailwindcss()],
});
