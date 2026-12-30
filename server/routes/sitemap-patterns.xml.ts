import {AZ_LETTERS, azLetter, azPath} from '../../app/helper/az'
import {SITEMAP_MIN_LIST, SITEMAP_PATTERNS, bestPatterns, showcase} from '../../app/helper/rank'

// The strongest patterns and the listing pages with enough on them. See
// app/helper/rank.ts for why it is this short. Everything left out is still
// indexable and linked. Not cached here: the catalog behind it already is, and
// a cached copy would hide an outage.
export default defineEventHandler(async (event) => {
    const site = useRuntimeConfig(event).public.siteUrl as string
    const api = useRuntimeConfig(event).public.api as string

    const catalog = await getCatalog().catch(() => null)
    if (!catalog) {
        setHeader(event, 'retry-after', 120)
        throw createError({statusCode: 503, statusMessage: 'Pattern library unavailable'})
    }
    const {items, tags, sizes, levels} = catalog

    const paths: string[] = []
    for (const [level, n] of Object.entries(levels)) if (n >= SITEMAP_MIN_LIST) paths.push(`/patterns/level/${level}`)
    for (const s of sizes) if (s.count >= SITEMAP_MIN_LIST) paths.push(`/patterns/size/${s.size}`)
    for (const t of tags) if (t.count >= SITEMAP_MIN_LIST) paths.push(`/patterns/tag/${t.id_string}`)
    const letters = new Map<string, number>()
    for (const a of items) if (a.indexable) letters.set(azLetter(a.name), (letters.get(azLetter(a.name)) || 0) + 1)
    for (const l of AZ_LETTERS) if ((letters.get(l) || 0) >= SITEMAP_MIN_LIST) paths.push(azPath(l))

    const urls = paths.map(p => `<url><loc>${site}${p}</loc></url>`)
    const esc = (t: string) => t.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
    // Pattern pages carry their picture, for image search.
    for (const a of bestPatterns(showcase(items), SITEMAP_PATTERNS)) {
        const img = `${api}/coloring/files/art-social/${a.id_string}.png?v=${Date.parse(a.updated)}`
        urls.push(`<url><loc>${site}/patterns/${a.id_string}</loc><lastmod>${a.updated.slice(0, 10)}</lastmod>`
            + `<image:image><image:loc>${esc(img)}</image:loc><image:title>${esc(`${a.name} bead pattern`)}</image:title></image:image></url>`)
    }

    setHeader(event, 'content-type', 'application/xml; charset=utf-8')
    return urlset(urls)
})
