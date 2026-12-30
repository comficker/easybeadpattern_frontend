import {BRAND_IDS, CHART_IDS, getBrand} from '../../app/helper/beads/brands'
import {BEADWORK_IDS, CRAFTS} from '../../app/helper/beads/crafts'
import {ALL_LOCALE_PATHS} from '../../app/helper/i18n/pages'
import {GUIDES} from '../../app/helper/guides'
import {IDEA_PAGES} from '../../app/helper/ideas'
import {CONVERSIONS, convertSlug} from '../../app/helper/beads/convert'

// The main pages: tools, colour charts, conversions, guides, ideas and the
// translated pages. No library needed, so this file answers even when the
// backend is down.
export default defineEventHandler((event) => {
    const site = useRuntimeConfig(event).public.siteUrl as string

    const paths = ['/', '/designer', '/beadwork', '/bead-letters', '/patterns', '/patterns/tag', '/patterns/a-z', '/colors']
    for (const id of BRAND_IDS) paths.push(`/${getBrand(id).slug}`)
    for (const id of BEADWORK_IDS) paths.push(`/${CRAFTS[id].slug}`)
    // Cross stitch is not beadwork, so it is not in BEADWORK_IDS.
    paths.push(`/${CRAFTS.cross.slug}`)
    paths.push(...ALL_LOCALE_PATHS)
    for (const id of CHART_IDS) paths.push(`/colors/${id}`)
    paths.push('/guides', ...GUIDES.map(g => `/guides/${g.slug}`))
    paths.push(...IDEA_PAGES.map(p => `/${p.slug}`))
    paths.push('/convert', ...CONVERSIONS.map(c => `/convert/${convertSlug(c)}`))
    paths.push('/perler-bead-pegboard', '/beadographer-alternative')

    setHeader(event, 'content-type', 'application/xml; charset=utf-8')
    return urlset(paths.map(p => `<url><loc>${site}${p}</loc></url>`))
})
