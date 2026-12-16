import { readFileSync } from 'node:fs';

const keyFile = new URL(
  '../public/cd3e7831adf76fdb134103bab666930f.txt',
  import.meta.url,
);
const key = readFileSync(keyFile, 'utf8').trim();
const sitemapUrl =
  process.env.SEO_SITEMAP_URL || 'https://mjvia.com/sitemap.xml';
const endpoints = (
  process.env.INDEXNOW_ENDPOINT ||
  'https://api.indexnow.org/indexnow,https://www.bing.com/indexnow'
)
  .split(',')
  .map((item) => item.trim())
  .filter(Boolean);
const dryRun = process.argv.includes('--dry-run');

const response = await fetch(sitemapUrl, {
  headers: { 'User-Agent': 'mjvia-seo/1.0' },
  signal: AbortSignal.timeout(30_000),
});
if (!response.ok) throw new Error(`Sitemap fetch failed: ${response.status}`);
const xml = await response.text();
const urls = [...xml.matchAll(/<loc>([^<]+)<\/loc>/g)].map((match) => match[1]);
if (urls.length === 0) throw new Error('Sitemap contained no URLs');

if (dryRun) {
  console.log(`IndexNow dry run: ${urls.length} URLs from ${sitemapUrl}`);
  process.exit(0);
}

const payload = JSON.stringify({
  host: 'mjvia.com',
  key,
  keyLocation: `https://mjvia.com/${keyFile.pathname.split('/').pop()}`,
  urlList: urls,
});

for (const endpoint of endpoints) {
  const submitted = await fetch(endpoint, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json; charset=utf-8' },
    body: payload,
    signal: AbortSignal.timeout(60_000),
  });
  if (!submitted.ok) {
    throw new Error(
      `IndexNow submission failed for ${endpoint}: ${submitted.status} ${await submitted.text()}`,
    );
  }
  console.log(`IndexNow submitted ${urls.length} URLs to ${endpoint}.`);
}
