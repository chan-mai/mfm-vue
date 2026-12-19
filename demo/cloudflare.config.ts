import { defineConfig } from 'cf/config';

export default defineConfig({
	worker: {
		name: 'mfm-vue-demo',
		compatibilityDate: '2026-10-12',
		entrypoint: './worker/index.ts',
		observability: {
			enabled: true,
		},
		assets: {
			notFoundHandling: 'single-page-application',
			runWorkerFirst: ['/api/*'],
		},
	},
});
