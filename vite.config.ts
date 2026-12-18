import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import { viteSingleFile } from 'vite-plugin-singlefile'

// One self-contained index.html: host it anywhere, or double-click to open.
export default defineConfig({ plugins: [react(), tailwindcss(), viteSingleFile()] })
