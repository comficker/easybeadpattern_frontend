import {patternScore} from '../../../app/helper/rank'

// Characters and brands that belong to someone else, and real people.
const NOT_OURS = /minecraft|pok[eé]mon|pikachu|mario|luigi|sonic|zelda|kirby|marvel|iron man|thor|captain america|spider|batman|disney|mickey|hello kitty|sanrio|deku|midoriya|naruto|goku|among us|undertale|terraria|stardew|garfield|tom the cat|doge|snoopy|totoro|shrek|one[ -]piece|squirtle|litten|chocobo|chihiro|ghibli|adventure time|cuphead|minion|baymax|anime|fan-?art|cartoon|youtuber|meme|futurama|simpson|trump|obama|president|politic|celebrity|multipass|soda bottle|fanta|coca|pepsi/i

// Filtered, paginated pattern list from the cached catalog.
// ?tag= ?size=WxH ?level=easy|medium|hard ?related=<id_string> ?sort=new|small|large ?page= ?page_size=
export default defineEventHandler(async (event) => {
    const q = getQuery(event)
    const {items} = await getCatalog()
    let list = items

    if (q.tag) list = list.filter(i => i.tags.includes(String(q.tag)))
    if (q.size) list = list.filter(i => `${i.width}x${i.height}` === String(q.size))
    if (q.level) list = list.filter(i => i.level === q.level)
    // ?pick=1: only finished-looking pieces for showcase pages (named,
    // indexable, at least three colours, not the 1-bit icon sets).
    // Showcase pages also skip names in other scripts and other people's
    // characters and brands, and lead with the strongest pieces.
    if (q.pick) {
        list = list
            .filter(i => i.indexable && i.colors >= 3 && !/1-bit/i.test(i.name) && /^[\x20-\x7E’]+$/.test(i.name) && !NOT_OURS.test(`${i.name} ${i.tags.join(' ')}`))
            .map(i => ({i, s: patternScore(i)}))
            .sort((x, y) => y.s - x.s || x.i.name.localeCompare(y.i.name))
            .map(x => x.i)
        // One of each subject: not "Apple Pie" and "Apple Pie on a Plate",
        // nor a sprite sheet's "Idle Down" and "Idle Side".
        const seen = new Set<string>()
        list = list.filter(i => {
            const k = i.name.toLowerCase().replace(/\s+(on a plate|idle\b.*|walk\b.*|\d+\b.*)$/, '').trim()
            if (seen.has(k)) return false
            seen.add(k)
            return true
        })
    }

    if (q.related) {
        // Most shared tags first, then closest in size.
        const base = items.find(i => i.id_string === q.related)
        if (!base) return {count: 0, num_pages: 1, stats: null, results: []}
        const side = Math.max(base.width, base.height)
        list = list
            .filter(i => i.id !== base.id)
            .map(i => ({i, shared: i.tags.filter(t => base.tags.includes(t)).length, gap: Math.abs(Math.max(i.width, i.height) - side)}))
            .filter(x => x.shared > 0)
            .sort((a, b) => b.shared - a.shared || a.gap - b.gap)
            .map(x => x.i)
    } else if (q.sort === 'small' || q.sort === 'large') {
        const k = q.sort === 'small' ? 1 : -1
        list = [...list].sort((a, b) => k * (a.width * a.height - b.width * b.height))
    }

    // Facts about the whole filtered set, for page intros.
    const sides = list.map(i => Math.max(i.width, i.height))
    const stats = {
        minSide: sides.length ? Math.min(...sides) : 0,
        maxSide: sides.length ? Math.max(...sides) : 0,
        avgColors: list.length ? Math.round(list.reduce((s, i) => s + i.colors, 0) / list.length) : 0,
        levels: {
            easy: list.filter(i => i.level === 'easy').length,
            medium: list.filter(i => i.level === 'medium').length,
            hard: list.filter(i => i.level === 'hard').length,
        },
    }

    const pageSize = Math.min(100, Math.max(1, Number(q.page_size) || 24))
    const numPages = Math.max(1, Math.ceil(list.length / pageSize))
    const page = Math.min(numPages, Math.max(1, Number(q.page) || 1))
    return {
        count: list.length,
        num_pages: numPages,
        stats,
        results: list.slice((page - 1) * pageSize, page * pageSize),
    }
})
