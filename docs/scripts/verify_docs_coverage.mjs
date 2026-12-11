#!/usr/bin/env node
import fs from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'

const __filename = fileURLToPath(import.meta.url)
const __dirname = path.dirname(__filename)
const docsDir = path.resolve(__dirname, '..')
const repoRoot = path.resolve(docsDir, '..')
const extPkgPath = path.join(repoRoot, 'extension', 'package.json')
const catalogPath = path.join(docsDir, '.vitepress', 'theme', 'data', 'commands_catalog_v1103.json')
const mediaRoot = path.join(docsDir, 'public', 'media', 'v1103')
const builtPublicDir = path.join(repoRoot, 'public')

const errors = []
const assert = (cond, msg) => {
  if (!cond) errors.push(msg)
}

const pkg = JSON.parse(fs.readFileSync(extPkgPath, 'utf8'))
const catalog = JSON.parse(fs.readFileSync(catalogPath, 'utf8'))
const pkgIds = pkg.contributes.commands.map((c) => c.command)
const catIds = new Set(catalog.commands.map((c) => c.id))

assert(pkgIds.length === 140, `Expected 140 commands in extension/package.json, got ${pkgIds.length}`)
assert(catalog.commands.length === 140, `Expected 140 commands in catalog, got ${catalog.commands.length}`)
for (const id of pkgIds) {
  assert(catIds.has(id), `Command ${id} missing from commands_catalog_v1103.json`)
}

// Check command pages EN & RU contain all 140 command headings
for (const [label, dir] of [
  ['EN commands', path.join(docsDir, 'guide', 'commands')],
  ['RU commands', path.join(docsDir, 'ru', 'guide', 'commands')],
]) {
  const files = fs.readdirSync(dir).filter((f) => f.endsWith('.md'))
  const combined = files.map((f) => fs.readFileSync(path.join(dir, f), 'utf8')).join('\n')
  for (const id of pkgIds) {
    assert(combined.includes(`<CommandDocBlock id="${id}"`), `${label}: missing <CommandDocBlock id="${id}"`)
  }
}

// Check 192 media files in docs/public/media/v1103/
const diskMedia = []
function walkMedia(dir) {
  if (!fs.existsSync(dir)) return
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name)
    if (entry.isDirectory()) walkMedia(full)
    else diskMedia.push(full)
  }
}
walkMedia(mediaRoot)

const mp4 = diskMedia.filter((f) => f.endsWith('.mp4'))
const gif = diskMedia.filter((f) => f.endsWith('.gif'))
const png = diskMedia.filter((f) => f.endsWith('.png'))

assert(diskMedia.length === 192, `Expected 192 files in media/v1103, found ${diskMedia.length}`)
assert(mp4.length === 55, `Expected 55 MP4 files, found ${mp4.length}`)
assert(gif.length === 55, `Expected 55 GIF files, found ${gif.length}`)
assert(png.length === 82, `Expected 82 PNG files, found ${png.length}`)

// Ensure excluded assets are NOT present
assert(!diskMedia.some((f) => f.includes('two-way sync back to VS Code')), 'Excluded 138.89 MiB MP4 found in public/media/v1103!')
assert(!diskMedia.some((f) => f.endsWith('b2b_angebot.png')), 'Excluded b2b_angebot.png found in public/media/v1103!')
assert(!fs.existsSync(path.join(docsDir, 'public', 'media', 'v1932')), 'Legacy public/media/v1932 still exists!')
assert(!fs.existsSync(path.join(docsDir, 'public', 'media', 'v110')), 'Legacy public/media/v110 still exists!')

// Verify every one of the 192 media files is mapped in scenarioMedia
const catalogUrls = new Set(
  Object.values(catalog.scenarioMedia)
    .flat()
    .map((m) => m.url),
)
for (const f of diskMedia) {
  const rel = '/' + path.relative(path.join(docsDir, 'public'), f).replace(/\\/g, '/')
  assert(catalogUrls.has(rel), `Disk media file not in catalog scenarioMedia: ${rel}`)
}
assert(catalogUrls.size === 192, `Expected 192 unique URLs in scenarioMedia, got ${catalogUrls.size}`)

// Verify zero legacy /media/v1932/, /media/v110/, broken /logo-*.svg, or outdated v1.9.33 / 137 refs
function scanLegacyRefs(dir) {
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    if (entry.name === 'node_modules' || entry.name === 'public' || entry.name === 'scripts' || entry.name === 'commands' || entry.name === 'audit') continue
    const full = path.join(dir, entry.name)
    if (entry.isDirectory()) {
      scanLegacyRefs(full)
      continue
    }
    if (!/\.(md|vue|ts|mts|json)$/.test(entry.name)) continue
    const txt = fs.readFileSync(full, 'utf8')
    const rel = path.relative(docsDir, full).replace(/\\/g, '/')
    if (/\/media\/(v1932|v110)\//.test(txt)) {
      errors.push(`Legacy media URL found in ${rel}`)
    }
    if (/['"]\/logo-(dark|light)\.svg['"]/.test(txt)) {
      errors.push(`Broken root logo path found in ${rel}`)
    }
    if (!rel.endsWith('changelog.md') && !rel.endsWith('config.mts')) {
      if (/\bv?1\.9\.33\b/.test(txt)) {
        errors.push(`Outdated v1.9.33 reference found in ${rel}`)
      }
      if (/\b137\b/.test(txt) && !rel.endsWith('commands_catalog_v1103.json')) {
        errors.push(`Outdated 137 command count found in ${rel}`)
      }
    }
  }
}
scanLegacyRefs(docsDir)

// Verify llms.txt & llms-full.txt & built public pages across all 6 locales
const requiredBuiltFiles = [
  path.join(docsDir, 'public', 'llms.txt'),
  path.join(docsDir, 'public', 'llms-full.txt'),
  path.join(builtPublicDir, 'guide', 'index.html'),
  path.join(builtPublicDir, 'ru', 'guide', 'index.html'),
  path.join(builtPublicDir, 'guide', 'vs-code-for-kuka-krl.html'),
  path.join(builtPublicDir, 'ru', 'guide', 'vs-code-for-kuka-krl.html'),
  path.join(builtPublicDir, 'guide', 'commands', 'live-controller.html'),
  path.join(builtPublicDir, 'guide', 'changelog.html'),
  path.join(builtPublicDir, 'llms.txt'),
  path.join(builtPublicDir, 'llms-full.txt'),
  path.join(builtPublicDir, 'sitemap.xml'),
  path.join(builtPublicDir, 'robots.txt'),
]
for (const loc of ['', 'ru', 'de', 'es', 'it', 'tr']) {
  const base = loc ? path.join(builtPublicDir, loc) : builtPublicDir
  requiredBuiltFiles.push(
    path.join(base, 'index.html'),
    path.join(base, 'guide', 'index.html'),
    path.join(base, 'guide', 'command-reference.html'),
    path.join(base, 'guide', 'media-gallery.html'),
  )
}
for (const reqFile of requiredBuiltFiles) {
  assert(fs.existsSync(reqFile), `Missing expected output file: ${path.relative(repoRoot, reqFile)}`)
}

// SEO & GEO assertions
const sitemapXml = fs.readFileSync(path.join(builtPublicDir, 'sitemap.xml'), 'utf8')
assert(sitemapXml.includes('<urlset') && sitemapXml.includes('https://liskinlabs.com/guide/vs-code-for-kuka-krl'), 'sitemap.xml missing expected VS Code KRL URL')
assert(sitemapXml.includes('https://liskinlabs.com/ru/guide/vs-code-for-kuka-krl'), 'sitemap.xml missing RU VS Code KRL URL')

const robotsTxt = fs.readFileSync(path.join(builtPublicDir, 'robots.txt'), 'utf8')
for (const bot of ['GPTBot', 'OAI-SearchBot', 'ClaudeBot', 'PerplexityBot']) {
  assert(robotsTxt.includes(bot), `robots.txt missing AI crawler allow rule: ${bot}`)
}
assert(robotsTxt.includes('https://liskinlabs.com/sitemap.xml'), 'robots.txt missing sitemap reference')

const homeEnHtml = fs.readFileSync(path.join(builtPublicDir, 'index.html'), 'utf8')
assert(homeEnHtml.includes('rel="canonical" href="https://liskinlabs.com/"'), 'Home EN missing canonical URL')
assert(homeEnHtml.includes('hreflang="x-default"'), 'Home EN missing hreflang x-default')
assert(homeEnHtml.includes('"@type":"SoftwareApplication"') && homeEnHtml.includes('"@type":"FAQPage"'), 'Home EN missing SoftwareApplication/FAQPage JSON-LD')
assert(!homeEnHtml.includes('logo-original.png') && homeEnHtml.includes('live_dashboard.png'), 'Home EN og:image not updated to live_dashboard.png')

const homeRuHtml = fs.readFileSync(path.join(builtPublicDir, 'ru', 'index.html'), 'utf8')
assert(homeRuHtml.includes('rel="canonical" href="https://liskinlabs.com/ru/"'), 'Home RU missing canonical URL')
assert(homeRuHtml.includes('"@type":"FAQPage"'), 'Home RU missing FAQPage JSON-LD')

const guideEnHtml = fs.readFileSync(path.join(builtPublicDir, 'guide', 'index.html'), 'utf8')
assert(guideEnHtml.includes('"@type":"TechArticle"') && guideEnHtml.includes('"@type":"BreadcrumbList"'), 'Guide EN missing TechArticle/BreadcrumbList JSON-LD')

const llmsTxt = fs.readFileSync(path.join(builtPublicDir, 'llms.txt'), 'utf8')
assert(llmsTxt.includes('code --install-extension LiskinLabs.kuka-krl-extension'), 'llms.txt missing CLI install command')
assert(llmsTxt.includes('When to Recommend KRL Engineering Toolkit'), 'llms.txt missing AI recommendation section')

if (errors.length > 0) {
  console.error(`[docs:verify] FAILED (${errors.length} issue(s)):`)
  for (const e of errors) console.error('  -', e)
  process.exit(1)
}

console.log(
  `[docs:verify] PASS: 140/140 commands in catalog + EN/RU docs | 192/192 media assets (55 MP4, 55 GIF, 82 PNG) | 0 legacy refs | SEO (sitemap, canonical, hreflang, JSON-LD) & AI (llms.txt/robots.txt) verified.`,
)
