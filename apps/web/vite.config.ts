import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import { defineConfig } from 'vite'

export default defineConfig({
	plugins: [tailwindcss(), react()],
	server: {
		port: 5173,
		host: true,
	},
	build: {
		outDir: 'dist',
		sourcemap: false,
	},
	resolve: {
		alias: {
			$lib: '/src/lib',
			$components: '/src/components',
			$pages: '/src/pages',
		},
	},
})