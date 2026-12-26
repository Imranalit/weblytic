const fs = require('node:fs')
const path = require('node:path')
const root = path.resolve(process.argv[2] || 'out')
const origin = 'https://weblytic.cc'
const urls = new Set()
const blocked = fs.readFileSync(path.join(root, 'robots.txt'), 'utf8')
  .split(/\r?\n/).map(line => line.match(/^Disallow:\s*(\/\S*)/i)?.[1]).filter(Boolean)

for (const file of fs.readdirSync(root, {recursive:true}).sort()) {
  if (!file.endsWith('.html') || ['404.html','500.html','__forms.html'].includes(file)) continue
  const route = '/' + file.split(path.sep).join('/').replace(/\.html$/, '').replace(/(^|\/)index$/, '$1')
  if (blocked.some(prefix => route.startsWith(prefix))) continue
  const html = fs.readFileSync(path.join(root, file), 'utf8')
  if (/<meta\b(?=[^>]*name="robots")(?=[^>]*content="[^"]*noindex)[^>]*>/i.test(html)) continue
  const canonical = html.match(/<link\b(?=[^>]*rel="canonical")[^>]*href="([^"]+)"/i)?.[1]
  if (!canonical || new URL(canonical).href !== origin + route || urls.has(canonical)) {
    throw new Error('Check canonical URL for ' + file)
  }
  urls.add(origin + route)
}
if (!urls.has(origin + '/')) throw new Error('Missing homepage')
const xml = [
  '<?xml version="1.0" encoding="UTF-8"?>',
  '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">',
  ...[...urls].sort().map(url => '  <url>\n    <loc>' + url.replaceAll('&','&amp;') + '</loc>\n  </url>'),
  '</urlset>', ''
].join('\n')
fs.writeFileSync(path.join(root, 'sitemap.xml'), xml)
console.log('Sitemap generated for ' + urls.size + ' URLs')
