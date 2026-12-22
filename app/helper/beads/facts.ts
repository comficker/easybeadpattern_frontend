import {rgbToHex} from '../color'
import {BEAD_MM, getBrand, type BrandId} from './brands'
import {boardsOf, nearestBead, type SourceGrid} from './pattern'

// Facts about one library pattern, computed from its own pixels, for the text
// on its page: which bead of each brand every colour of the art turns into, and
// what building it takes. Each source colour maps to its nearest regular bead,
// so this is the "all colours" version of the pattern, the one the PDF gives
// before any colour limit.

export const FACT_BRANDS: BrandId[] = ['perler', 'hama', 'artkal']

export interface FactBead { code: string; name: string; hex: string }

export interface FactRow {
    hex: string
    count: number
    beads: Record<string, FactBead>
}

export interface PatternFacts {
    beads: number
    rows: FactRow[]
    boards: { cols: number; rows: number }
    // Finished size with 5 mm beads, in cm.
    cm: { w: number; h: number }
}

export function patternFacts(src: SourceGrid, brands: BrandId[] = FACT_BRANDS): PatternFacts {
    const counts = new Map<string, number>()
    for (const c of src.cells) if (c) {
        const hex = rgbToHex(c)
        counts.set(hex, (counts.get(hex) || 0) + 1)
    }
    // Art colours that land on the same bead in every brand become one row.
    const merged = new Map<string, FactRow>()
    for (const [hex, count] of counts) {
        const beads: Record<string, FactBead> = {}
        for (const id of brands) {
            const brand = getBrand(id)
            const b = brand.beads[nearestBead(brand, hex)]!
            beads[id] = {code: b.code, name: b.name, hex: b.hex}
        }
        const key = brands.map(id => beads[id]!.code).join('|')
        const cur = merged.get(key)
        if (cur) cur.count += count
        else merged.set(key, {hex, count, beads})
    }
    const rows = [...merged.values()].sort((a, b) => b.count - a.count)
    return {
        beads: [...counts.values()].reduce((s, n) => s + n, 0),
        rows,
        boards: boardsOf(src.width, src.height),
        cm: {w: (src.width * BEAD_MM) / 10, h: (src.height * BEAD_MM) / 10},
    }
}

// Beads of one brand, merged where two art colours land on the same bead.
export function brandTotals(facts: PatternFacts, brand: BrandId): (FactBead & { count: number })[] {
    const m = new Map<string, FactBead & { count: number }>()
    for (const r of facts.rows) {
        const b = r.beads[brand]!
        const cur = m.get(b.code)
        if (cur) cur.count += r.count
        else m.set(b.code, {...b, count: r.count})
    }
    return [...m.values()].sort((a, b) => b.count - a.count)
}

// "86 × 80-15208 Toasted Marshmallow, 68 × 80-15249 Honey and 3 more"
export function beadSummary(list: (FactBead & { count: number })[], max = 3): string {
    const head = list.slice(0, max).map(b => `${b.count} × ${b.code} ${b.name}`)
    const rest = list.length - max
    return rest > 0 ? `${head.join(', ')} and ${rest} more` : head.length > 1 ? `${head.slice(0, -1).join(', ')} and ${head.at(-1)}` : head[0] || ''
}
