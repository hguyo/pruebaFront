import { defineConfig, devices } from '@playwright/test';
import { defineBddConfig, cucumberReporter } from 'playwright-bdd';
import { env } from './src/playwright/util/playwright-bdd';

const testDir = defineBddConfig({
	featuresRoot: './src/resources/features/',
	steps: './src/playwright/steps/',
	outputDir: './target/playwright-test',
	importTestFrom: './src/playwright/util/playwright-bdd.ts',
	disableWarnings: {
		importTestFrom: true
	}
})

export default defineConfig({
	timeout: 120_000,
	testDir,
	outputDir: './target/generated-test-sources',
	fullyParallel: true,
	workers: process.env.CI ? 1 : undefined,
	reporter: [
		cucumberReporter('json', { outputFile: './target/cucumber-reports/cucumber.json' }),
		['list', { printSteps: true }],
		['html', { outputFolder: './target/playwright-reports' }]
	],
	use: {
		baseURL: env.BASEURL,
		trace: 'on',
		screenshot: 'only-on-failure',
		headless: false,
		launchOptions: {
			slowMo: 300,
		  },
	},
	projects: [
		{
			name: 'Chrome',
			use: {
				...devices['Desktop Chrome']
			},
		},
		// {
		// 	name: 'Firefox',
		// 	use: { ...devices['Desktop Firefox'] },
		// }
	]
});
