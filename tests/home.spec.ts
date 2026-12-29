import { readFile } from 'node:fs/promises';
import { expect, test } from '@playwright/test';

for (const width of [375, 1280]) {
	test(`homepage centers the title at ${width}px`, async ({ page }) => {
		await page.setViewportSize({ width, height: 840 });
		await page.goto('/');
		await expect(page).toHaveTitle('locastle');
		await expect(page.locator('meta[name="description"]')).toHaveAttribute('content', /Locastle/);
		const heading = page.getByRole('main').getByRole('heading', { name: 'locastle', level: 1 });
		await expect(heading).toBeVisible();
		await expect(heading).toHaveCSS('font-family', 'monospace');
		await expect(heading).toHaveCSS('font-size', '48px');
		const box = await heading.boundingBox();
		if (!box) throw new Error('Missing heading');
		expect(box.x + box.width / 2).toBeCloseTo(width / 2, 0);
		expect(box.y + box.height / 2).toBeCloseTo(420, 0);
	});
}

test('a static 404 page is built and missing paths return 404', async ({ request }) => {
	const output = process.env.VERCEL ? '.vercel/output/static' : 'build';
	const fallback = await readFile(`${output}/404.html`, 'utf8');
	expect(fallback).toContain('<h1>404</h1>');
	expect(fallback).toContain('Not Found');
	expect((await request.get('/not-a-page')).status()).toBe(404);
});
