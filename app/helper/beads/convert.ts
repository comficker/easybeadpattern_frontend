import {deltaE} from '../color'
import {getBrand, type Bead, type BrandId} from './brands'
import {nearestBead} from './pattern'

// Cross-brand conversion: every regular colour of one brand and the closest
// regular bead of another, with how far apart they are (CIEDE2000).

export interface Conversion { from: BrandId; to: BrandId }

export const CONVERSIONS: Conversion[] = [
    {from: 'perler', to: 'hama'},
    {from: 'hama', to: 'perler'},
    {from: 'perler', to: 'artkal'},
    {from: 'artkal', to: 'perler'},
    {from: 'hama', to: 'artkal'},
    {from: 'artkal', to: 'hama'},
    {from: 'perler', to: 'mard'},
    {from: 'hama', to: 'mard'},
]

export const convertSlug = (c: Conversion) => `${c.from}-to-${c.to}`

export function conversionBySlug(slug: string): Conversion | null {
    return CONVERSIONS.find(c => convertSlug(c) === slug) ?? null
}

export type MatchQuality = 'very close' | 'close' | 'near' | 'no close match'

// Thresholds on CIEDE2000: under ~2 most people can't tell two flat swatches
// apart; past ~10 they read as different colours.
export function quality(d: number): MatchQuality {
    if (d < 2) return 'very close'
    if (d < 5) return 'close'
    if (d < 10) return 'near'
    return 'no close match'
}

export interface ConvertRow { from: Bead; to: Bead; d: number; q: MatchQuality }

export function convertTable(c: Conversion): ConvertRow[] {
    const a = getBrand(c.from)
    const b = getBrand(c.to)
    return a.beads.filter(x => !x.special).map(from => {
        const to = b.beads[nearestBead(b, from.hex)]!
        const d = deltaE(from.lab, to.lab)
        return {from, to, d, q: quality(d)}
    })
}

export function convertStats(rows: ConvertRow[]) {
    const n = (q: MatchQuality) => rows.filter(r => r.q === q).length
    return {total: rows.length, veryClose: n('very close'), close: n('close'), near: n('near'), none: n('no close match')}
}
