import tailwindcss from '@tailwindcss/vite'
import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

// https://vite.dev/config/
export default defineConfig({
	plugins: [react(), tailwindcss()],
	build: {
		rollupOptions: {
			output: {
				// nginx на хостинге отдаёт .mjs как text/plain, и браузер не запускает
				// воркер pdf.js (загрузка прайсов в админке). Поэтому выпускаем его как .js.
				assetFileNames: ({ names }) =>
					names.some(name => name.endsWith('.mjs'))
						? 'assets/[name]-[hash].js'
						: 'assets/[name]-[hash][extname]',
			},
		},
	},
	server: {
		// API админки — PHP. Локально: `npm run dev:api` (Docker), данные в .dev-data/.
		proxy: Object.fromEntries(
			['/api', '/content', '/uploads'].map(path => [path, 'http://localhost:8080']),
		),
	},
})
