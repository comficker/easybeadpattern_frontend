// Which patterns to submit in the sitemap.
//
// Submitting many did not work. Of ~2,000 sent in, Google had never heard of
// 78% a month later (18/11); of the 500 sent after that, 413 were unknown and
// none was indexed on 30/12, while 62 of the 84 main pages had not been seen
// either (easybeadpattern/seo/index-2026-12-30.md). So the patterns file is
// kept short until the main pages are in. The rest stay indexable and linked
// from /patterns/a-z and the theme, size and level pages. Raise this once more
// than half of sitemap-pages.xml is indexed.
export const SITEMAP_PATTERNS = 100

// Of those, this many seats go to the newest patterns whatever they score, so
// a fresh batch is not missed. Keep it well under SITEMAP_PATTERNS: at 100 of
// 100 the file would be the newest, not the strongest.
export const SITEMAP_FRESH = 20

// Listing pages with fewer patterns than this are not submitted. They are
// still indexed from MIN_INDEX (server/utils/catalog.ts) up.
export const SITEMAP_MIN_LIST = 12

export interface RankedArt {
    name: string
    updated: string
    colors: number
    beads: number
    width: number
    height: number
    tags: string[]
    indexable: boolean
}

// A pattern is worth a search result when it has something to say: themes
// someone could search for, a real range of colours, and enough beads to be a
// project rather than a sprite. Deterministic, so the sitemap does not churn.
export function patternScore(a: RankedArt): number {
    return Math.min(a.tags.length, 3) * 10
        + Math.min(a.colors, 12) * 2
        + Math.min(Math.max(a.width, a.height), 32) / 4
}

export function bestPatterns<T extends RankedArt>(items: T[], limit = SITEMAP_PATTERNS, fresh = SITEMAP_FRESH): T[] {
    const live = items.filter(a => a.indexable)
    const newest = [...live]
        .sort((x, y) => y.updated.localeCompare(x.updated) || x.name.localeCompare(y.name))
        .slice(0, Math.min(fresh, limit))
    const taken = new Set(newest)
    const rest = live
        .filter(a => !taken.has(a))
        .map(a => ({a, s: patternScore(a)}))
        // Name breaks ties so the list is stable between builds.
        .sort((x, y) => y.s - x.s || x.a.name.localeCompare(y.a.name))
        .slice(0, limit - newest.length)
        .map(x => x.a)
    return [...newest, ...rest]
}

// Characters and brands that belong to someone else, and real people.
const NOT_OURS = /minecraft|pok[eé]mon|pikachu|mario|luigi|sonic|zelda|kirby|marvel|iron man|thor|captain america|spider|batman|disney|mickey|hello kitty|sanrio|deku|midoriya|naruto|goku|among us|undertale|flowey|terraria|stardew|garfield|tom the cat|doge|snoopy|totoro|shrek|one[ -]piece|squirtle|litten|chocobo|chihiro|ghibli|adventure time|cuphead|minion|baymax|anime|fan-?art|cartoon|youtuber|meme|futurama|simpson|trump|obama|president|politic|celebrity|multipass|soda bottle|fanta|coca|pepsi/i

// Finished-looking pieces, strongest first: named in plain letters, indexable,
// at least three colours, not the 1-bit icon sets, and nobody else's character
// or brand. Used by the showcase galleries and the sitemap.
export function showcase<T extends RankedArt>(items: T[]): T[] {
    const list = items
        .filter(i => i.indexable && i.colors >= 3 && !/1-bit/i.test(i.name) && /^[\x20-\x7E’]+$/.test(i.name) && !NOT_OURS.test(`${i.name} ${i.tags.join(' ')}`))
        .map(i => ({i, s: patternScore(i)}))
        .sort((x, y) => y.s - x.s || x.i.name.localeCompare(y.i.name))
        .map(x => x.i)
    // One of each subject: not "Apple Pie" and "Apple Pie on a Plate", nor a
    // sprite sheet's "Idle Down" and "Idle Side".
    const seen = new Set<string>()
    return list.filter((i) => {
        const k = i.name.toLowerCase().replace(/\s+(on a plate|idle\b.*|walk\b.*|\d+\b.*)$/, '').trim()
        if (seen.has(k)) return false
        seen.add(k)
        return true
    })
}
