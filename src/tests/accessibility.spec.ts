import { globSync } from 'node:fs';

import { AxeBuilder } from '@axe-core/playwright';
import { expect, test } from '@playwright/test';
import type { PlaywrightTestArgs } from '@playwright/test';
import { preview } from 'astro';

const pages = globSync('**/*.html', { cwd: 'dist' });
const host = '127.0.0.1';
let server: Awaited<ReturnType<typeof preview>>;
const pageUrl = (path: string): string => `http://${host}:${server.port}${path}`;

test.use({ serviceWorkers: 'block' });

test.beforeAll(async () => {
  server = await preview({ logLevel: 'silent', server: { host, port: 0 } });
});

test.afterAll(async () => {
  await server.stop();
});

for (const file of pages) {
  const path = `/${file.replaceAll('\\', '/')}`;

  test(`Accessibility of ${path}`, async ({ page }: PlaywrightTestArgs) => {
    const response = await page.goto(pageUrl(path));
    expect(response?.ok()).toBe(true);

    const scanner = new AxeBuilder({ page });
    const { violations } = await scanner.analyze();
    const findings = violations.map((rule: typeof violations[number]) => ({
      help: rule.helpUrl,
      rule: rule.id,
      targets: rule.nodes.map((node: typeof rule.nodes[number]) => node.target),
    }));
    expect(findings).toEqual([]);
  });
}
