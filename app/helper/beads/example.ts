// A finished example and a size table for each maker page, worked out by the
// same code the maker runs, so the numbers on the page are the numbers the
// tool and its PDF give.
//
// Pure TS, relative imports, so `bun test` can read it without Nuxt.

import {hexToRgb} from '../color'
import {BEAD_MM, BOARD, type Bead, type Brand} from './brands'
import type {Craft, CraftId} from './crafts'
import {canvasSize} from './draw'
import {GLYPHS, textToSource} from './font'
import {sizeParts} from './info'
import {countBeads, matchToBeads, wordChart, type BeadGrid} from './pattern'

export interface ExampleSpec { text: string; letter: string; background: string | null; spacing?: number }

// One word per page, so no two pages show the same picture.
export const CRAFT_EXAMPLES: Record<Exclude<CraftId, 'fuse'>, ExampleSpec> = {
    pony: {text: 'SUN', letter: '#F59A00', background: '#FFFFFF'},
    kandi: {text: 'PLUR', letter: '#E8489B', background: '#FFFFFF'},
    loom: {text: 'LOVE', letter: '#C8102E', background: '#F4EBDC'},
    // Two beads between letters makes the width even, the easy kind of peyote.
    peyote: {text: 'NOEL', letter: '#1F3A93', background: '#FFFFFF', spacing: 2},
    brick: {text: '<3', letter: '#C8102E', background: null},
    friendship: {text: 'BFF', letter: '#6A2C91', background: '#FFFFFF'},
    cross: {text: 'HOME', letter: '#1F3A93', background: '#FFFFFF'},
}
export const BRAND_EXAMPLES: Record<string, ExampleSpec> = {
    perler: {text: 'MOM', letter: '#E8489B', background: '#FFFFFF'},
    hama: {text: 'HYGGE', letter: '#C8102E', background: '#FFFFFF'},
    artkal: {text: 'STAR', letter: '#F5C400', background: '#1F2A44'},
    nabbi: {text: 'HEJ', letter: '#1F5FBF', background: '#FFFFFF'},
    mard: {text: 'CUTE', letter: '#F28CB1', background: '#FFFFFF'},
}

export interface Example {
    word: string
    size: string[]
    grid: BeadGrid
    colours: { bead: Bead; count: number }[]
    // The first rows of the written chart; empty for pegboard patterns.
    rows: string[]
    totalRows: number
    // One SVG path per colour, in units of one cell width.
    svg: { w: number; h: number; paths: { hex: string; d: string }[] }
}

export function buildExample(spec: ExampleSpec, brand: Brand, craft: Craft): Example {
    const src = textToSource({
        text: spec.text, letter: hexToRgb(spec.letter), background: spec.background ? hexToRgb(spec.background) : null,
        spacing: spec.spacing ?? 1, padding: spec.background ? 1 : 0,
    })!
    const grid = matchToBeads(src, brand, {maxColors: 4})
    const counts = countBeads(grid)
    const chart = craft.rowOrder ? wordChart(grid, craft.rowOrder) : []
    return {
        word: spec.text === '<3' ? 'heart' : spec.text,
        size: sizeParts(grid, brand, craft),
        grid,
        colours: counts.map(c => ({bead: brand.beads[c.index]!, count: c.count})),
        rows: chart.slice(0, 4).map(r => `${r.label}: ${r.runs.map(u => (u.bead < 0 ? `skip ${u.count}` : `${u.count} ${brand.beads[u.bead]!.name}`)).join(', ')}`),
        totalRows: chart.length,
        svg: gridSvg(grid, brand, craft),
    }
}

const r2 = (n: number) => Math.round(n * 100) / 100

// Paths rather than one element per bead: a 300-bead chart stays near 4 KB.
export function gridSvg(grid: BeadGrid, brand: Brand, craft: Craft): Example['svg'] {
    const ch = craft.cellMm ? craft.cellMm.h / craft.cellMm.w : 1
    const byBead = new Map<number, string>()
    grid.cells.forEach((b, i) => {
        if (b < 0) return
        const col = i % grid.width, row = Math.floor(i / grid.width)
        const x = col + (craft.layout === 'brick' && row % 2 ? 0.5 : 0)
        const y = (row + (craft.layout === 'peyote' && col % 2 ? 0.5 : 0)) * ch
        byBead.set(b, `${byBead.get(b) ?? ''}M${r2(x + 0.05)} ${r2(y + 0.05)}h.9v${r2(ch - 0.1)}h-.9z`)
    })
    return {
        w: grid.width + (craft.layout === 'brick' ? 0.5 : 0),
        h: r2((grid.height + (craft.layout === 'peyote' ? 0.5 : 0)) * ch),
        paths: [...byBead].map(([b, d]) => ({hex: brand.beads[b]!.hex, d})),
    }
}

export interface SizeTable { heading: string; intro: string; head: string[]; rows: string[][] }

const cm = (mm: number) => `${(mm / 10).toFixed(1)} cm`
const inch = (mm: number) => `${(mm / 25.4).toFixed(1)} in`

// What the width setting turns into for this craft.
export function sizeTable(craft: Craft): SizeTable {
    const mm = (w: number, h = 1) => canvasSize(
        {width: w, height: h, cells: new Int16Array(0)},
        {cw: craft.cellMm!.w, ch: craft.cellMm!.h, layout: craft.layout},
    )
    switch (craft.id) {
        case 'loom': return {
            heading: 'Loom width, warp threads and finished size',
            intro: 'For 11/0 cylinder beads, 1.3 mm along the row and 1.6 mm from row to row. Set up one more warp thread than there are beads in a row.',
            head: ['Beads per row', 'Warp threads', 'Finished width', 'Beads in a 16 cm band'],
            rows: [8, 12, 16, 24, 36, 48].map(w => [`${w}`, `${w + 1}`, `${cm(mm(w).W)} (${inch(mm(w).W)})`, (w * Math.round(160 / craft.cellMm!.h)).toLocaleString('en')]),
        }
        case 'peyote': return {
            heading: 'Peyote width and finished size',
            intro: 'For 11/0 cylinder beads. Even widths turn at the edge without an extra step. A row in peyote adds a bead to every other column, so one full bead of height takes two rows.',
            head: ['Beads across', 'Beads added per row', 'Finished width', 'Beads in a 16 cm band'],
            rows: [8, 10, 14, 20, 30, 40].map(w => [`${w}`, `${w / 2}`, `${cm(mm(w).W)} (${inch(mm(w).W)})`, (w * Math.round(160 / craft.cellMm!.h)).toLocaleString('en')]),
        }
        case 'brick': return {
            heading: 'Brick stitch width for earrings',
            intro: 'For 11/0 cylinder beads standing side by side, 1.6 mm each. The widest row includes the half-bead step of the row next to it.',
            head: ['Widest row', 'Finished width', 'Rows for a 3 cm drop', 'Beads if every row is full'],
            rows: [8, 10, 12, 16, 20, 24].map(w => [`${w} beads`, `${cm(mm(w, 2).W)} (${inch(mm(w, 2).W)})`, `${Math.round(30 / craft.cellMm!.h)}`, (w * Math.round(30 / craft.cellMm!.h)).toLocaleString('en')]),
        }
        case 'friendship': return {
            heading: 'Bracelet width, strings and letters',
            intro: 'One base string per knot across; the knotting strings come on top. Letters from the bead letters page are 7 knots tall and up to 5 wide.',
            head: ['Knots across', 'Base strings', 'Room above and below a 7-knot letter', 'Knots in 60 rows'],
            rows: [9, 10, 12, 14, 18, 24].map(w => [`${w}`, `${w}`, `${w - 7} knots in all`, (w * 60).toLocaleString('en')]),
        }
        case 'cross': return {
            heading: 'Finished size on 11, 14, 16 and 18-count Aida',
            intro: 'Stitches divided by the fabric count gives inches. Add about 5 cm of bare fabric on every side for framing.',
            head: ['Stitches', '11-count', '14-count', '16-count', '18-count'],
            rows: [40, 60, 80, 100, 150].map(n => [`${n}`, ...[11, 14, 16, 18].map(c => `${cm((n / c) * 25.4)} (${(n / c).toFixed(1)} in)`)]),
        }
        case 'kandi': return {
            heading: 'How many pony beads does a cuff take?',
            intro: 'Beads around times rows deep. Count the beads on a single that fits your wrist to find your own number around.',
            head: ['Beads around', '1 row (single)', '5 rows', '7 rows', '9 rows', '13 rows'],
            rows: [26, 30, 36, 45, 60].map(w => [`${w}`, ...[1, 5, 7, 9, 13].map(h => (w * h).toLocaleString('en'))]),
        }
        case 'pony': return {
            heading: 'How many pony beads do I need?',
            intro: 'Beads per row times rows, for a filled rectangle. A shape with its background removed needs fewer; the bead list gives the exact count.',
            head: ['Beads per row', '10 rows', '15 rows', '20 rows', '30 rows'],
            rows: [8, 10, 15, 20, 30].map(w => [`${w}`, ...[10, 15, 20, 30].map(h => (w * h).toLocaleString('en'))]),
        }
        default: return {
            heading: 'Pegboards, beads and finished size',
            intro: `One large square board is ${BOARD} × ${BOARD} pegs. Sizes are for ${BEAD_MM} mm beads.`,
            head: ['Boards', 'Pattern', 'Beads if every peg is filled', 'Finished size'],
            rows: [[1, 1], [2, 1], [2, 2], [3, 2], [3, 3]].map(([c, r]) => [
                `${c} × ${r}`, `${c! * BOARD} × ${r! * BOARD}`, (c! * r! * BOARD * BOARD).toLocaleString('en'),
                `${cm(c! * BOARD * BEAD_MM)} × ${cm(r! * BOARD * BEAD_MM)}`,
            ]),
        }
    }
}

// Every letter and digit of the bead font: how wide it is and how many beads
// it takes, for planning a name before typing it.
export const LETTER_FACTS = [...'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789'].map(ch => ({
    ch, width: GLYPHS[ch]![0]!.length, beads: GLYPHS[ch]!.join('').replace(/[^#]/g, '').length,
}))

export function wordFacts(text: string) {
    const src = textToSource({text, letter: [0, 0, 0], background: null, spacing: 1, padding: 0})!
    const width = src.width, letters = src.cells.filter(Boolean).length
    return {
        text, width, letters,
        // With one bead of background all round.
        full: (width + 2) * 9,
        boards: Math.ceil((width + 2) / BOARD),
        cm: cm((width + 2) * BEAD_MM),
    }
}

export const letterPath = (ch: string) => GLYPHS[ch]!.flatMap((row, y) => [...row].map((c, x) => (c === '#' ? `M${x + 0.05} ${y + 0.05}h.9v.9h-.9z` : ''))).join('')
