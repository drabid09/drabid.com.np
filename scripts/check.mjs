// Checks the built pages for the mistakes that are easy to ship by accident.
// Run after a build:  npm run build && npm run check
import { readFileSync, existsSync } from 'node:fs';

const dist = (path) => new URL(`../dist/${path}`, import.meta.url);
const problems = [];

/** Every page of the site: its path, and the file it is built into. Add a page here when one is added to src/pages. */
const pages = [
  { path: '/', file: 'index.html', home: true },
  { path: '/ai-training/', file: 'ai-training/index.html' },
  { path: '/ai-training-government/', file: 'ai-training-government/index.html' },
  { path: '/speaking/', file: 'speaking/index.html' },
  { path: '/cybersecurity/', file: 'cybersecurity/index.html' },
  { path: '/kit/', file: 'kit/index.html' },
];
const known = new Set(pages.map((p) => p.path));
let report = '';

for (const page of pages) {
  if (!existsSync(dist(page.file))) {
    problems.push(`Page missing from the build: ${page.path}`);
    continue;
  }
  const html = readFileSync(dist(page.file), 'utf8');
  const note = (ok, message) => {
    if (!ok) problems.push(`${page.path}  ${message}`);
  };

  // One h1, and headings never skip a level.
  const headings = [...html.matchAll(/<h([1-6])[\s>]/g)].map((m) => Number(m[1]));
  note(headings.filter((h) => h === 1).length === 1, 'The page must have exactly one h1.');
  headings.reduce((prev, h) => {
    note(h <= prev + 1, `Heading level jumps from h${prev} to h${h}.`);
    return h;
  }, 0);

  // Every in-page link points at something that exists, and ids are unique.
  const idList = [...html.matchAll(/\sid="([^"]+)"/g)].map((m) => m[1]);
  const ids = new Set(idList);
  for (const [, target] of html.matchAll(/href="#([^"]+)"/g)) {
    note(ids.has(target), `Link to #${target} has no matching id.`);
  }
  note(idList.length === ids.size, `Duplicate id attributes found: ${idList.filter((id, i) => idList.indexOf(id) !== i).join(', ')}`);

  // Links to other pages of the site, and to places on the home page, must lead somewhere.
  const homeIds = page.home ? ids : new Set([...readFileSync(dist('index.html'), 'utf8').matchAll(/\sid="([^"]+)"/g)].map((m) => m[1]));
  for (const [, href] of html.matchAll(/href="(\/[^"]*)"/g)) {
    const [path, hash] = href.split('#');
    if (/^\/(images|downloads|fonts)\//.test(path) || /\.[a-z0-9]+$/i.test(path)) continue;
    note(known.has(path), `Link to a page that does not exist: ${href}`);
    if (path === '/' && hash) note(homeIds.has(hash), `Link to ${href}, but the home page has no #${hash}.`);
  }

  // Images need alt text and dimensions, and their files must be in the build.
  for (const [tag] of html.matchAll(/<img\b[^>]*>/g)) {
    note(/\salt="/.test(tag), `Image without alt text: ${tag.slice(0, 80)}`);
    note(/\swidth="/.test(tag) && /\sheight="/.test(tag), `Image without width and height: ${tag.slice(0, 80)}`);
    const sources = [tag.match(/\ssrc="([^"]+)"/)?.[1], ...(tag.match(/\ssrcset="([^"]+)"/)?.[1] ?? '').split(',').map((part) => part.trim().split(/\s+/)[0])];
    for (const src of sources.filter(Boolean)) {
      note(existsSync(dist(src.replace(/^\//, ''))), `Image file missing from the build: ${src}`);
    }
  }

  // Photos the full-screen viewer opens, and files offered for download, must exist too.
  for (const [, href] of html.matchAll(/href="(\/(?:images|downloads)\/[^"]+)"/g)) {
    note(existsSync(dist(href.replace(/^\//, ''))), `Linked file missing from the build: ${href}`);
  }
  for (const [, set] of html.matchAll(/data-srcset="([^"]+)"/g)) {
    for (const src of set.split(',').map((part) => part.trim().split(/\s+/)[0])) {
      note(existsSync(dist(src.replace(/^\//, ''))), `Viewer photo missing from the build: ${src}`);
    }
  }

  // At most one image loads with high priority. On the home page it is the first hero photo, of five at most.
  const eager = [...html.matchAll(/fetchpriority="high"/g)].length;
  if (page.home) {
    note([...html.matchAll(/class="stage__slide"/g)].length <= 5, 'The hero should show five photos at most.');
    note(eager === 1, 'Exactly one image should load with high priority: the first hero photo.');
  } else {
    note(eager <= 1, 'Only one image on a page should load with high priority.');
  }

  // External links are https and do not leak the opener.
  for (const [tag, href] of html.matchAll(/<a\b[^>]*href="(https?:[^"]+)"[^>]*>/g)) {
    note(href.startsWith('https://'), `Insecure link: ${href}`);
    note(/rel="[^"]*noopener/.test(tag), `External link without rel="noopener": ${href}`);
  }

  // The basics search engines and link previews read.
  for (const needle of ['<title>', 'name="description"', 'rel="canonical"', 'property="og:image"', 'application/ld+json', 'name="viewport"', 'lang="en"']) {
    note(html.includes(needle), `Missing from <head>: ${needle}`);
  }
  const title = html.match(/<title>([^<]*)<\/title>/)?.[1] ?? '';
  const description = html.match(/<meta name="description" content="([^"]*)"/)?.[1] ?? '';
  const decode = (text) => text.replace(/&amp;/g, '&').replace(/&#39;/g, "'").replace(/&quot;/g, '"');
  note(decode(title).length <= 60, `The title is ${decode(title).length} characters; search results cut it at about 60.`);
  note(decode(description).length <= 158, `The description is ${decode(description).length} characters; search results cut it at about 155.`);
  note(html.includes(`rel="canonical" href="https://drabid.com.np${page.path}"`), 'The canonical address does not match the page.');
  try {
    JSON.parse(html.match(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/)[1]);
  } catch {
    problems.push(`${page.path}  Structured data is not valid JSON.`);
  }

  // Nothing unfinished, and no colour marks left unrendered.
  const text = html.replace(/<script[\s\S]*?<\/script>/g, '').replace(/<style[\s\S]*?<\/style>/g, '');
  note(!/lorem ipsum|TODO|FIXME|undefined|\[object Object\]/i.test(text), 'Placeholder or broken text found in the page.');
  note(!/\{(?:blue|red|green|yellow)\|/.test(text), 'A colour mark such as {blue|...} was left unrendered.');
  note(!/—/.test(text), 'An em dash was found in the page text.');

  const kb = (Buffer.byteLength(html) / 1024).toFixed(1);
  report += `\n  ${page.path.padEnd(26)} ${String(headings.length).padStart(2)} headings, ${String(ids.size).padStart(2)} ids, ${kb} KB`;
}

// The sitemap lists every page.
const sitemap = existsSync(dist('sitemap.xml')) ? readFileSync(dist('sitemap.xml'), 'utf8') : '';
for (const page of pages) {
  if (!sitemap.includes(`<loc>https://drabid.com.np${page.path}</loc>`)) problems.push(`The sitemap does not list ${page.path}`);
}

// Files the pages and the host depend on.
for (const file of [
  'CNAME',
  'favicon.svg',
  'og.png',
  'apple-touch-icon.png',
  'robots.txt',
  'sitemap.xml',
  '404.html',
  'fonts/instrument-serif-latin-400.woff2',
  'fonts/instrument-serif-latin-400-italic.woff2',
  'fonts/instrument-sans-latin-var.woff2',
  'downloads/drabid-subedi-headshot.jpg',
  'downloads/drabid-subedi.vcf',
]) {
  if (!existsSync(dist(file))) problems.push(`Missing from the build: ${file}`);
}
if (existsSync(dist('CNAME')) && readFileSync(dist('CNAME'), 'utf8').trim() !== 'drabid.com.np') problems.push('CNAME must contain drabid.com.np.');

if (problems.length) {
  console.error(`✗ ${problems.length} problem(s):\n` + problems.map((p) => '  - ' + p).join('\n'));
  process.exit(1);
}
console.log(`✓ All checks passed on ${pages.length} pages.${report}`);
