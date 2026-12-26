// Writes the list of pages for search engines after each build.
import { readdirSync, writeFileSync } from 'node:fs'

const site = 'https://civics-for-the-people-xfny.vercel.app'
const pages = readdirSync('out', { recursive: true }).map(String).filter((f) => f.endsWith('.html') && !f.startsWith('404')).map((f) => (f === 'index.html' ? '/' : `/${f.slice(0, -5).replaceAll('\\\\', '/')}`)).sort()
writeFileSync('out/sitemap.xml', `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${pages.map((p) => `<url><loc>${site}${p}</loc></url>`).join('\n')}\n</urlset>\n`)
writeFileSync('out/robots.txt', `User-agent: *\nAllow: /\nSitemap: ${site}/sitemap.xml\n`)
console.log(`Sitemap lists ${pages.length} pages.`)
