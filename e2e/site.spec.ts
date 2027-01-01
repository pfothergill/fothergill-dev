import AxeBuilder from '@axe-core/playwright';
import { expect, test } from '@playwright/test';

// These addresses were live before the rebuild. They must keep working.
const posts = [
  'biology-to-software-engineer',
  'automating-workflows-python',
  'transposable-elements-explainer',
  'git-for-scientists',
  'intro-to-bioinformatics-python',
];
const pages = ['/', '/journey/', '/blog/', ...posts.map(slug => `/blog/${slug}/`)];

for (const path of pages) {
  test(`${path} loads and has its own share preview`, async ({ request }) => {
    // Plain requests, because link previews read the HTML without running scripts.
    const response = await request.get(path);
    expect(response.status()).toBe(200);
    const html = await response.text();
    const tag = (name: string) => html.match(new RegExp(`<meta property="${name}" content="([^"]*)"`))?.[1];

    expect(tag('og:title')).toBeTruthy();
    expect(tag('og:description')).toBeTruthy();
    expect(tag('og:url')).toBe(`https://fothergill.dev${path}`);
    expect(html).toContain('<h1');

    const image = await request.get(new URL(tag('og:image')!).pathname);
    expect(image.headers()['content-type']).toBe('image/png');
  });
}

test('pages have no accessibility errors or sideways scrolling, light and dark', async ({ page }) => {
  for (const colorScheme of ['light', 'dark'] as const) {
    await page.emulateMedia({ colorScheme });
    for (const path of ['/', '/journey/', '/blog/', '/blog/git-for-scientists/']) {
      await page.goto(path);
      for (const summary of await page.locator('summary').all()) await summary.click();
      const { violations } = await new AxeBuilder({ page }).analyze();
      expect(violations.map(v => `${path} ${colorScheme} ${v.id}: ${v.nodes[0].html}`)).toEqual([]);
      const overflow = await page.evaluate(
        () => document.documentElement.scrollWidth - document.documentElement.clientWidth,
      );
      expect(overflow, path).toBe(0);
    }
  }
});

test('the demo writes, reacts to temperature and starts over', async ({ page }) => {
  await page.goto('/');
  const words = page.getByTestId('sentence').locator('span');
  const first = page.getByRole('listitem').filter({ hasText: '%' }).first();
  await expect(words).toHaveText(['You', 'can']);

  const before = await first.innerText();
  await page.getByLabel('Temperature').fill('0.2');
  await expect(first).not.toHaveText(before);

  await first.getByRole('button').click();
  await page.getByRole('button', { name: 'Let it pick' }).click();
  await expect(words).toHaveCount(4);

  await page.getByRole('button', { name: 'Start over' }).click();
  await expect(words).toHaveCount(2);
});

test('the chosen theme is remembered', async ({ page }) => {
  await page.goto('/');
  await page.getByRole('button', { name: /light and dark/ }).click();
  await expect(page.locator('html')).toHaveClass(/dark/);
  await page.goto('/blog/');
  await expect(page.locator('html')).toHaveClass(/dark/);
});

test('old links without a slash and missing pages behave', async ({ page, request }) => {
  await page.goto('/blog/git-for-scientists');
  await expect(page).toHaveURL(/\/blog\/git-for-scientists\/$/);

  const missing = await request.get('/blog/no-such-post/');
  expect(missing.status()).toBe(404);
  expect(await missing.text()).toContain('This page doesn’t exist');
});
