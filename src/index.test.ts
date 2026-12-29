import { expect, it } from 'vitest';
import { csr, prerender } from './routes/+page';

it('generates a static page without client-side JavaScript', () => {
	expect(prerender).toBe(true);
	expect(csr).toBe(false);
});
