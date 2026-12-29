import fs from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'
import { renderBlog } from './render-blog.mjs'
import {buildGarden} from './garden-runtime.mjs'
import {graphFor, pages, profile, profileLinks, urlFor} from '../src/seo.js'
import {projects} from '../src/data.js'
import {translate} from '../src/i18n.js'

// Every route is given its own crawlable English/Persian document.
// The original React/Vite UI continues to render each route.
const dist = fileURLToPath(new URL('../dist/', import.meta.url))
const base = 'https://ialirezaaa.github.io/'
const built = fs.readFileSync(path.join(dist, 'index.html'), 'utf8')
const esc = value => String(value).replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('>', '&gt;').replaceAll('"', '&quot;')
function put(html, regex, replacement, label) {
  if (!regex.test(html)) throw new Error('Missing ' + label + ' in Vite HTML')
  return html.replace(regex, replacement)
}

function documentFor(page, language) {
  const title = page[language][0]
  const description = page[language][1]
  const canonical = urlFor(page, language)
  const english = urlFor(page, 'en')
  const persian = urlFor(page, 'fa')
  let html = built
  html = put(html, /<html lang="en"(?: dir="ltr")?>/, '<html lang="' + language + '" dir="ltr">', 'html lang')
  html = put(html, /<title>[^<]*<\/title>/, '<title>' + esc(title) + '</title>', 'title')
  html = put(html, /<meta name="description" content="[^"]*" \/>/, '<meta name="description" content="' + esc(description) + '" />', 'description')
  html = put(html, /<link rel="canonical" href="[^"]+" \/>/, '<link rel="canonical" href="' + canonical + '" />', 'canonical')
  html = put(html, /<link rel="alternate" hreflang="en" href="[^"]+" \/>/, '<link rel="alternate" hreflang="en" href="' + english + '" />', 'English alternate')
  html = put(html, /<link rel="alternate" hreflang="fa" href="[^"]+" \/>/, '<link rel="alternate" hreflang="fa" href="' + persian + '" />', 'Persian alternate')
  html = put(html, /<link rel="alternate" hreflang="x-default" href="[^"]+" \/>/, '<link rel="alternate" hreflang="x-default" href="' + english + '" />', 'default alternate')
  html = put(html, /<meta property="og:url" content="[^"]+" \/>/, '<meta property="og:url" content="' + canonical + '" />', 'OG URL')
  html = put(html, /<meta property="og:title" content="[^"]+" \/>/, '<meta property="og:title" content="' + esc(title) + '" />', 'OG title')
  html = put(html, /<meta property="og:description" content="[^"]+" \/>/, '<meta property="og:description" content="' + esc(description) + '" />', 'OG description')
  html = put(html, /<meta property="og:type" content="[^"]+" \/>/, '<meta property="og:type" content="' + (page.path === '' || page.path === 'about' ? 'profile' : 'website') + '" />', 'OG type')
  html = put(html, /<meta property="og:locale" content="[^"]+" \/>/, '<meta property="og:locale" content="' + (language === 'fa' ? 'fa_IR' : 'en_US') + '" />', 'OG locale')
  html = put(html, /<script type="application\/ld\+json">[\s\S]*?<\/script>/, '<script type="application/ld+json">' + JSON.stringify(graphFor(page, language)) + '</script>', 'JSON-LD')
  const names = language === 'fa' ? ['صفحهٔ اصلی', 'درباره', 'آثار', 'اطلس', 'تماس'] : ['Home', 'About', 'Work', 'Atlas', 'Contact']
  const blogLink = language === 'fa' ? ' · <a href="' + base + 'fa/blog/">وبلاگ</a>' : ' · <a href="' + base + 'fa/blog/" lang="fa">Persian blog</a>'
  const languageLink = language === 'fa'
    ? '<a href="' + english + '" hreflang="en" lang="en">English</a>'
    : '<a href="' + persian + '" hreflang="fa" lang="fa">نسخهٔ فارسی</a>'
  const podcastLink = ' · <a href="' + base + 'podcast/">' + (language === 'fa' ? 'نیمچه مصنوعی؛ یوتیوب و پادکست' : 'Nemche Masnooei · YouTube & Podcast') + '</a>'
  const navigation = pages.map((item, index) => '<a href="' + urlFor(item, language) + '">' + names[index] + '</a>').join(' · ') + blogLink + podcastLink + ' · ' + languageLink
  const accounts = [
    ['LinkedIn', 'https://ae.linkedin.com/in/ialirezaaa'],
    ['Instagram', 'https://www.instagram.com/hades.3rd/'],
    ['GitHub', 'https://github.com/iAlirezaaa'],
    ['Telegram', 'https://t.me/Ialirezaaa'],
    ['Airis Feed', 'https://t.me/AirisFeed'],
  ].map(item => '<a href="' + item[1] + '">' + item[0] + '</a>').join(' · ')
  const message = language === 'fa' ? 'برای مشاهدهٔ نسخهٔ تعاملی جاوااسکریپت را فعال کنید.' : 'Enable JavaScript to view the original interactive portfolio.'
  const identity = profile[language]
  const profileContent = '<section><h2>' + esc(identity.name) + '</h2><p>' + esc(identity.role) + '</p><p>' + esc(identity.summary) + '</p><p>' + esc(identity.practice) + '</p><ul>' + profileLinks(language).map((href,index) => '<li><a href="' + href + '">' + esc(identity.links[index]) + '</a></li>').join('') + '</ul></section>'
  const projectContent = '<section><h2>' + esc(identity.evidence) + '</h2>' + projects.map(project => '<article><h3><a href="' + canonical + '?project=' + esc(project.id) + '">' + esc(project.title) + '</a></h3><p>' + esc(translate(project.role,language === 'fa')) + '</p><p>' + esc(translate(project.text,language === 'fa')) + '</p></article>').join('') + '</section>'
  const pageContent = page.path === '' || page.path === 'about' ? profileContent : page.path === 'work' ? projectContent : ''
  const fallback = '<main data-static-portfolio lang="' + language + '" dir="' + (language === 'fa' ? 'rtl' : 'ltr') + '" style="max-width:900px;margin:8vh auto;padding:32px;color:#d9d4c8;font:17px/2 Tahoma,Arial,sans-serif"><h1>' + esc(title) + '</h1><p>' + esc(description) + '</p><nav aria-label="Site navigation">' + navigation + '</nav>' + pageContent + '<p>' + accounts + '</p><noscript><p>' + message + '</p></noscript></main>'
  // Visible initial HTML for every visitor; React replaces it in the same root.
  html = put(html, /<div id="root"><\/div>/, '<div id="root">' + fallback + '</div>', 'React root')
  return html
}

for (const page of pages) {
  for (const language of ['en', 'fa']) {
    const pathname = new URL(urlFor(page, language)).pathname.slice(1)
    const folder = path.join(dist, pathname)
    fs.mkdirSync(folder, { recursive: true })
    fs.writeFileSync(path.join(folder, 'index.html'), documentFor(page, language))
  }
}
// Missing URLs are not indexable; GitHub Pages returns this document with HTTP 404.
const fallback404 = built.replace(/<meta name="robots" content="[^"]*" \/>/, '<meta name="robots" content="noindex, nofollow" />')
fs.writeFileSync(path.join(dist, '404.html'), fallback404)

const entries = []
for (const page of pages) {
  for (const language of ['en', 'fa']) {
    const url = urlFor(page, language)
    entries.push('  <url>\n    <loc>' + url + '</loc>\n    <xhtml:link rel="alternate" hreflang="en" href="' + urlFor(page, 'en') + '"/>\n    <xhtml:link rel="alternate" hreflang="fa" href="' + urlFor(page, 'fa') + '"/>\n    <xhtml:link rel="alternate" hreflang="x-default" href="' + urlFor(page, 'en') + '"/>\n  </url>')
  }
}
// Podcast pages are a standalone app copied from public. Include actual,
// indexable documents without replacing their own markup or canonical metadata.
const podcastDirectory = path.join(dist, 'podcast')
if (fs.existsSync(podcastDirectory)) {
  const podcastPages = fs.readdirSync(podcastDirectory, { recursive: true })
    .filter(file => file === 'index.html' || file.endsWith('/index.html'))
    .sort()
  for (const file of podcastPages) {
    const html = fs.readFileSync(path.join(podcastDirectory, file), 'utf8')
    const metaTags = html.match(/<meta\b[^>]*>/gi) || []
    if (metaTags.some(tag => /\bname=["']robots["']/i.test(tag) && /\bnoindex\b/i.test(tag))) continue
    const url = base + 'podcast/' + file.replace(/index\.html$/, '')
    entries.push('  <url>\n    <loc>' + esc(url) + '</loc>\n  </url>')
  }
}
// Hades Realm is a standalone app copied from public; never render it with the portfolio shell.
entries.push('  <url>\n    <loc>' + base + 'HadesRealm/</loc>\n  </url>')
entries.push('  <url>\n    <loc>' + base + 'fa/blog/</loc>\n  </url>')
for (const article of renderBlog(dist)) entries.push('  <url>\n    <loc>' + article.url + '</loc>\n    <lastmod>' + article.date + '</lastmod>\n  </url>')
const garden = await buildGarden(dist)
const existingURLs = new Set(entries.flatMap(entry => [...entry.matchAll(/<loc>(.*?)<\/loc>/g)].map(match => match[1])))
for (const item of garden.urls) {
  const url = new URL(typeof item === 'string' ? item : item.url, base).href
  if (!existingURLs.has(url)) {
    entries.push('  <url>\n    <loc>' + esc(url) + '</loc>\n  </url>')
    existingURLs.add(url)
  }
}
const sitemap = '<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">\n' + entries.join('\n') + '\n</urlset>\n'
fs.writeFileSync(path.join(dist, 'sitemap.xml'), sitemap)
