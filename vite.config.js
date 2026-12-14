import tailwindcss from '@tailwindcss/vite'
import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react(), tailwindcss()],
  build: {
    rolldownOptions: {
      output: {
        codeSplitting: {
          groups: [
            {
              debugName: 'vendor-chunks',
              name(moduleId) {
                const normalized = moduleId.replace(/\\/g, '/');
                if (!normalized.includes('node_modules/')) {
                  return null;
                }
                if (
                  normalized.includes('node_modules/react/') ||
                  normalized.includes('node_modules/react-dom/') ||
                  normalized.includes('node_modules/scheduler/')
                ) {
                  return 'vendor-react';
                }
                if (
                  normalized.includes('node_modules/motion') ||
                  normalized.includes('node_modules/framer-motion')
                ) {
                  return 'vendor-motion';
                }
                if (normalized.includes('node_modules/lucide-react')) {
                  return 'vendor-icons';
                }
                return 'vendor';
              },
            },
          ],
        },
      },
    },
  },
})
