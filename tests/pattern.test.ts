import {describe, expect, test} from 'bun:test'
import {FONT_HEIGHT, GLYPHS, normalise, textToSource} from '../app/helper/beads/font'
import {decodeDone, encodeDone, patternKey} from '../app/helper/beads/progress'
import {gridToArt} from '../app/helper/beads/share'
import {BRAND_IDS, getBrand} from '../app/helper/beads/brands'
import {convertTable, masterCsv, masterTable} from '../app/helper/beads/convert'
import {brandFaq, brandSections, paletteFacts} from '../app/helper/beads/brandCopy'
import {displayName, isIndexable, nameAll} from '../app/helper/names'
import {pageWindow} from '../app/helper/pager'
import {CRAFTS, CRAFT_IDS, type CraftId} from '../app/helper/beads/crafts'
import {BRAND_EXAMPLES, CRAFT_EXAMPLES, buildExample, sizeTable, wordFacts} from '../app/helper/beads/example'
import {azLetter} from '../app/helper/az'
import {licenseUrl} from '../app/helper/license'
import {type RankedArt, SITEMAP_FRESH, SITEMAP_PATTERNS, bestPatterns, showcase} from '../app/helper/rank'
import {applyEdits, applySwaps, boardLabel, boardsOf, countBeads, floodRegion, gridFromMapNumbers, lineCells, matchToBeads, wordChart} from '../app/helper/beads/pattern'

describe('brands', () => {
    test('every brand has beads with codes and hex', () => {
        for (const id of BRAND_IDS) {
            const b = getBrand(id)
            expect(b.beads.length).toBeGreaterThan(20)
            for (const bead of b.beads) expect(bead.hex).toMatch(/^#[0-9A-F]{6}$/)
        }
    })
})

describe('matchToBeads', () => {
    const perler = getBrand('perler')

    test('an exact bead colour maps to that bead', () => {
        const target = perler.beads.find(b => !b.special)!
        const grid = matchToBeads({width: 1, height: 1, cells: [target.rgb]}, perler, {maxColors: 10})
        expect(perler.beads[grid.cells[0]!]!.code).toBe(target.code)
    })

    test('empty cells stay empty', () => {
        const grid = matchToBeads({width: 2, height: 1, cells: [null, [0, 0, 0]]}, perler, {maxColors: 10})
        expect(grid.cells[0]).toBe(-1)
        expect(grid.cells[1]).toBeGreaterThanOrEqual(0)
    })

    test('respects maxColors and keeps a small distinct detail', () => {
        // Mostly two close greens plus a single black "eye".
        const cells: [number, number, number][] = []
        for (let i = 0; i < 50; i++) cells.push([60, 170, 70])
        for (let i = 0; i < 50; i++) cells.push([70, 185, 85])
        cells.push([0, 0, 0])
        const grid = matchToBeads({width: cells.length, height: 1, cells}, perler, {maxColors: 2})
        const used = countBeads(grid)
        expect(used.length).toBeLessThanOrEqual(2)
        expect(perler.beads[grid.cells[100]!]!.name).toBe('Black')
    })

    test('special beads are skipped unless asked for', () => {
        const hama = getBrand('hama')
        const clear = hama.beads.find(b => b.special)!
        const off = matchToBeads({width: 1, height: 1, cells: [clear.rgb]}, hama, {maxColors: 5})
        expect(hama.beads[off.cells[0]!]!.special).toBeFalsy()
        const on = matchToBeads({width: 1, height: 1, cells: [clear.rgb]}, hama, {maxColors: 5, includeSpecial: true})
        expect(hama.beads[on.cells[0]!]!.code).toBe(clear.code)
    })

    test('dither stays within the reduced palette', () => {
        const cells: [number, number, number][] = []
        for (let i = 0; i < 64; i++) cells.push([i * 4, i * 4, i * 4])
        const grid = matchToBeads({width: 8, height: 8, cells}, perler, {maxColors: 3, dither: true})
        expect(countBeads(grid).length).toBeLessThanOrEqual(3)
    })
})

describe('helpers', () => {
    test('gridFromMapNumbers reads x_y keys', () => {
        const g = gridFromMapNumbers(3, 2, ['#FF0000', '#0000FF'], {'2_1': 1, '0_0': 0})
        expect(g.cells[0]).toEqual([255, 0, 0])
        expect(g.cells[1 * 3 + 2]).toEqual([0, 0, 255])
        expect(g.cells[1]).toBeNull()
    })

    test('boards and labels', () => {
        expect(boardsOf(29, 29)).toEqual({cols: 1, rows: 1})
        expect(boardsOf(30, 58)).toEqual({cols: 2, rows: 2})
        expect(boardLabel(1, 2)).toBe('B3')
    })

    test('applySwaps replaces and removes', () => {
        const g = {width: 3, height: 1, cells: new Int16Array([0, 1, -1])}
        expect([...applySwaps(g, {0: 5, 1: -1}).cells]).toEqual([5, -1, -1])
    })
})

describe('colour distance', () => {
    test('pure black matches the black bead of each brand', () => {
        for (const id of ['perler', 'hama', 'artkal'] as const) {
            const brand = getBrand(id)
            const g = matchToBeads({width: 1, height: 1, cells: [[0, 0, 0]]}, brand, {maxColors: 10})
            expect(brand.beads[g.cells[0]!]!.name).toBe('Black')
        }
    })

    test('pure white matches a white bead', () => {
        const perler = getBrand('perler')
        const g = matchToBeads({width: 1, height: 1, cells: [[255, 255, 255]]}, perler, {maxColors: 10})
        expect(perler.beads[g.cells[0]!]!.name).toMatch(/white/i)
    })
})

describe('edits', () => {
    const perler = getBrand('perler')
    const hama = getBrand('hama')

    test('brush sets a bead, eraser clears it', () => {
        const g = {width: 3, height: 1, cells: new Int16Array([0, 0, 0])}
        const out = applyEdits(g, {0: perler.beads[5]!.hex, 2: null}, perler)
        expect([...out.cells]).toEqual([5, 0, -1])
    })

    test('a painted colour maps to the closest bead of another brand', () => {
        const white = perler.beads.find(b => b.name === 'White')!
        const g = {width: 1, height: 1, cells: new Int16Array([-1])}
        const out = applyEdits(g, {0: white.hex}, hama)
        expect(hama.beads[out.cells[0]!]!.name).toBe('White')
    })

    test('lineCells has no gaps', () => {
        const pts = lineCells(0, 0, 5, 2)
        expect(pts[0]).toEqual([0, 0])
        expect(pts.at(-1)).toEqual([5, 2])
        for (let i = 1; i < pts.length; i++) {
            expect(Math.abs(pts[i]![0] - pts[i - 1]![0])).toBeLessThanOrEqual(1)
            expect(Math.abs(pts[i]![1] - pts[i - 1]![1])).toBeLessThanOrEqual(1)
        }
    })
})

describe('word chart', () => {
    // 4 columns × 2 rows:  row0: 0 0 1 1   row1: 2 -1 2 2
    const g = {width: 4, height: 2, cells: new Int16Array([0, 0, 1, 1, 2, -1, 2, 2])}

    test('left to right runs', () => {
        const rows = wordChart(g, 'ltr')
        expect(rows[0]!.runs).toEqual([{bead: 0, count: 2}, {bead: 1, count: 2}])
        expect(rows[1]!.runs).toEqual([{bead: 2, count: 1}, {bead: -1, count: 1}, {bead: 2, count: 2}])
    })

    test('zigzag reverses every other row', () => {
        const rows = wordChart(g, 'zigzag')
        expect(rows[1]!.dir).toBe('rtl')
        expect(rows[1]!.runs).toEqual([{bead: 2, count: 2}, {bead: -1, count: 1}, {bead: 2, count: 1}])
    })

    test('peyote: rows 1 & 2 together, then every other column', () => {
        const rows = wordChart(g, 'peyote')
        expect(rows.map(r => r.label)).toEqual(['Rows 1 & 2', 'Row 3', 'Row 4'])
        expect(rows[0]!.runs).toEqual([{bead: 0, count: 2}, {bead: 1, count: 2}])
        // Row 3: columns 2 and 0 of row 1, right to left.
        expect(rows[1]!.label).toBe('Row 3')
        expect(rows[1]!.dir).toBe('rtl')
        expect(rows[1]!.runs).toEqual([{bead: 2, count: 2}])
        // Grid indices of row 1 (y = 1), even columns, right to left.
        expect(rows[1]!.cells).toEqual([6, 4])
        // Row 4: columns 1 and 3, left to right; column 1 is empty.
        expect(rows[2]!.runs).toEqual([{bead: 2, count: 1}])
    })

    test('leading and trailing gaps are trimmed', () => {
        const s = {width: 5, height: 1, cells: new Int16Array([-1, 3, 3, -1, -1])}
        expect(wordChart(s, 'ltr')[0]!.runs).toEqual([{bead: 3, count: 2}])
    })
})

describe('bead letters', () => {
    test('every glyph is 7 rows of equal width', () => {
        for (const [ch, g] of Object.entries(GLYPHS)) {
            expect(g.length, ch).toBe(FONT_HEIGHT)
            for (const row of g) expect(row.length, ch).toBe(g[0]!.length)
        }
    })

    test('word size, spacing and padding', () => {
        const src = textToSource({text: 'hi', letter: [0, 0, 0], background: [255, 255, 255], spacing: 1, padding: 1})!
        // H is 5 wide, I is 3 wide, 1 space between, 1 padding each side.
        expect(src.width).toBe(5 + 1 + 3 + 2)
        expect(src.height).toBe(7 + 2)
        expect(src.cells[0]).toEqual([255, 255, 255])
        expect(src.cells[1 * src.width + 1]).toEqual([0, 0, 0])
    })

    test('<3 becomes a heart and unknown characters are dropped', () => {
        expect(normalise('a<3b~')).toBe('A♥B')
    })

    test('no background leaves empty cells', () => {
        const src = textToSource({text: 'I', letter: [0, 0, 0], background: null, spacing: 1, padding: 0})!
        expect(src.cells.filter(c => c === null).length).toBe(21 - 11)
    })
})

describe('flood fill', () => {
    test('fills the connected same-colour region only', () => {
        // 0 0 1
        // 1 0 1
        // 0 1 1
        const g = {width: 3, height: 3, cells: new Int16Array([0, 0, 1, 1, 0, 1, 0, 1, 1])}
        expect(floodRegion(g, 0, 0).sort((a, b) => a - b)).toEqual([0, 1, 4])
        expect(floodRegion(g, 2, 0).sort((a, b) => a - b)).toEqual([2, 5, 7, 8])
        expect(floodRegion(g, 0, 2)).toEqual([6])
    })
})

describe('build progress', () => {
    test('bitset round-trips', () => {
        const done = new Uint8Array(21)
        ;[0, 3, 8, 20].forEach(i => { done[i] = 1 })
        expect([...decodeDone(encodeDone(done), 21)]).toEqual([...done])
    })

    test('key changes with the pattern', () => {
        const a = {width: 2, height: 1, cells: new Int16Array([1, 2])}
        const b = {width: 2, height: 1, cells: new Int16Array([2, 1])}
        expect(patternKey(a, 'perler', 'fuse')).not.toBe(patternKey(b, 'perler', 'fuse'))
        expect(patternKey(a, 'perler', 'fuse')).not.toBe(patternKey(a, 'hama', 'fuse'))
        expect(patternKey(a, 'perler', 'fuse')).toBe(patternKey({...a}, 'perler', 'fuse'))
    })
})

describe('my colours', () => {
    test('only uses owned beads', () => {
        const perler = getBrand('perler')
        const red = perler.beads.find(b => b.name === 'Red')!
        const white = perler.beads.find(b => b.name === 'White')!
        const g = matchToBeads({width: 2, height: 1, cells: [red.rgb, [250, 250, 250]]}, perler, {maxColors: 10, only: new Set([white.code])})
        expect([...g.cells].map(i => perler.beads[i]!.code)).toEqual([white.code, white.code])
    })
})

describe('save to library', () => {
    test('grid → colours and x_y map, and back', () => {
        const perler = getBrand('perler')
        const g = {width: 3, height: 2, cells: new Int16Array([4, -1, 4, 7, 7, -1])}
        const art = gridToArt(g, perler)
        expect(art.colors).toEqual([perler.beads[4]!.hex, perler.beads[7]!.hex])
        expect(art.map_numbers).toEqual({'0_0': 0, '2_0': 0, '0_1': 1, '1_1': 1})
        const back = matchToBeads(gridFromMapNumbers(3, 2, art.colors, art.map_numbers), perler, {maxColors: 10, includeSpecial: true})
        expect([...back.cells]).toEqual([...g.cells])
    })
})

describe('pattern names', () => {
    const art = (id: number, name: string, width = 16, height = 16) => ({id, name, width, height})

    test('a name of its own is left alone', () => {
        expect(displayName(art(7, 'Charmander'))).toBe('Charmander')
        expect(nameAll([art(7, 'Charmander'), art(8, 'Bulbasaur')]).map(a => a.name))
            .toEqual(['Charmander', 'Bulbasaur'])
    })

    test('no name, or a name that is just "Untitled", falls back to the id', () => {
        expect(displayName(art(7, ''))).toBe('Untitled 7')
        expect(displayName(art(7, '   '))).toBe('Untitled 7')
        expect(displayName({id: 7, name: null as unknown as string})).toBe('Untitled 7')
        expect(displayName(art(7, 'Untitled'))).toBe('Untitled 7')
        expect(displayName(art(7, 'UNTITLED'))).toBe('Untitled 7')
        expect(displayName(art(7, 'untitled '))).toBe('Untitled 7')
        // Only the bare word: a real title starting with it keeps its name.
        expect(displayName(art(7, 'Untitled sunset'))).toBe('Untitled sunset')
    })

    test('the same name at the same size is split by id, and only then', () => {
        const [a, b, c] = nameAll([art(1, 'Charmander'), art(2, 'Charmander'), art(3, 'Charmander', 32, 32)])
        // 1 and 2 would have produced one title; 3 is told apart by its size,
        // which the title already carries, so it keeps the clean name.
        expect([a!.name, b!.name]).toEqual(['Charmander 1', 'Charmander 2'])
        expect(c!.name).toBe('Charmander')
    })

    test('names that differ only in case still count as the same name', () => {
        expect(nameAll([art(1, 'Pikachu'), art(2, 'pikachu')]).map(a => a.name))
            .toEqual(['Pikachu 1', 'pikachu 2'])
    })

    test('every name in a library of duplicates comes out unique', () => {
        const arts = [
            art(1, ''), art(2, ''), art(3, 'Untitled'), art(4, 'untitled'),
            art(5, 'Stone pickaxe'), art(6, 'Stone pickaxe'), art(7, 'Stone pickaxe', 29, 29),
            art(8, 'Board 1'),
        ]
        const names = nameAll(arts).map(a => a.name)
        expect(new Set(names).size).toBe(arts.length)
        expect(names).toContain('Untitled 3')
        expect(names).toContain('Board 1')
    })

    test('an id that lands on a name already taken keeps going', () => {
        // Real case: the library holds "Plane" (id 2) and "Plane 2", both 32 x 32.
        const names = nameAll([art(2, 'Plane', 32, 32), art(9, 'Plane', 32, 32), art(5, 'Plane 2', 32, 32)])
            .map(a => a.name)
        expect(new Set(names.map(n => n.toLowerCase())).size).toBe(3)
        expect(names).toContain('Plane 9')
        expect(names).toContain('Plane 2')
    })

    test('the input is not mutated', () => {
        const arts = [art(1, ''), art(2, 'Charmander'), art(3, 'Charmander')]
        nameAll(arts)
        expect(arts.map(a => a.name)).toEqual(['', 'Charmander', 'Charmander'])
    })
})

describe('which pattern pages are worth indexing', () => {
    test('a named pattern with two colours or more is indexed', () => {
        expect(isIndexable({name: 'Charmander', colors: 2})).toBe(true)
        expect(isIndexable({name: 'DC Logo', colors: 2})).toBe(true)
        expect(isIndexable({name: 'Angry cat', colors: 12})).toBe(true)
    })

    test('a one-colour silhouette is not', () => {
        // 297 of 956 arts are single-colour 1-bit sprites: "place 78 beads of
        // one colour", near-identical to the next one in the set.
        expect(isIndexable({name: 'Food 2 — 1-bit pixel art', colors: 1})).toBe(false)
        expect(isIndexable({name: 'Food 4 — 1-bit pixel art', colors: 1})).toBe(false)
    })

    test('a pattern with no name of its own is not, whatever its colours', () => {
        expect(isIndexable({name: 'Untitled 1256', colors: 1})).toBe(false)
        expect(isIndexable({name: 'Untitled 3017', colors: 9})).toBe(false)
        // A real title that merely starts with the word keeps its page.
        expect(isIndexable({name: 'Untitled sunset', colors: 9})).toBe(true)
    })
})

// A brand landing page has to say something a different brand's page does
// not, or the five of them are one page with the name swapped out.
describe('what a brand page says about its brand', () => {
    test('every brand counts its own palette', () => {
        for (const id of BRAND_IDS) {
            const f = paletteFacts(getBrand(id))
            expect(f.total).toBe(getBrand(id).beads.length)
            expect(f.regular + f.special).toBe(f.total)
            expect(f.codes.length).toBe(3)
            expect(f.families.length).toBeGreaterThan(3)
            // Hue counts account for every regular bead, once.
            expect(f.families.reduce((n, x) => n + x.count, 0)).toBe(f.regular)
        }
    })

    test('the counts differ enough to tell the brands apart', () => {
        const counts = BRAND_IDS.map(id => paletteFacts(getBrand(id)).regular)
        expect(new Set(counts).size).toBe(BRAND_IDS.length)
        // Nabbi is the short palette, MARD the long one: the pages should not
        // be able to give the same advice.
        expect(Math.min(...counts)).toBeLessThan(40)
        expect(Math.max(...counts)).toBeGreaterThan(150)
    })

    test('no two brands get the same prose', () => {
        const texts = BRAND_IDS.map(id => {
            const b = getBrand(id)
            return brandSections(b).flatMap(s => s.paragraphs).join(' ') + brandFaq(b).map(f => f.q + f.a).join(' ')
        })
        expect(new Set(texts).size).toBe(BRAND_IDS.length)
        for (const t of texts) expect(t.length).toBeGreaterThan(600)
    })

    test('the brand name and its real codes appear in the copy', () => {
        for (const id of BRAND_IDS) {
            const b = getBrand(id)
            const text = brandSections(b).flatMap(s => s.paragraphs).join(' ')
            expect(text).toContain(b.name)
            expect(text).toContain(b.beads[0]!.code)
        }
    })

    test('the hue clause never counts the same bead twice', () => {
        // Neutrals have their own clause, so a palette whose greys are among
        // its three largest families must not list them in both.
        for (const id of BRAND_IDS) {
            const b = getBrand(id)
            const hues = brandSections(b)[0]!.paragraphs[1]!
            expect(hues.match(/neutral/g)?.length ?? 0).toBeLessThan(2)
        }
    })

    test('a brand with no special finishes does not claim any', () => {
        const mard = getBrand('mard')
        expect(paletteFacts(mard).special).toBe(0)
        const text = brandSections(mard).flatMap(s => s.paragraphs).join(' ')
        expect(text).toContain('all of them plain')
        expect(text).not.toContain('left out of matching')
    })
})

describe('pageWindow', () => {
    test('shows every page when there are few', () => {
        expect(pageWindow(1, 4)).toEqual([1, 2, 3, 4])
    })
    test('keeps the first and last page in reach from the middle', () => {
        expect(pageWindow(40, 87)).toEqual([1, 0, 38, 39, 40, 41, 42, 0, 87])
    })
    test('marks one gap only where pages are actually skipped', () => {
        expect(pageWindow(3, 87)).toEqual([1, 2, 3, 4, 5, 0, 87])
        expect(pageWindow(86, 87)).toEqual([1, 0, 84, 85, 86, 87])
    })
    test('handles a single page', () => {
        expect(pageWindow(1, 1)).toEqual([1])
    })
})

describe('bestPatterns', () => {
    const art = (name: string, o: Partial<RankedArt> = {}): RankedArt =>
        ({name, colors: 4, beads: 100, width: 16, height: 16, tags: ['animals'], indexable: true, updated: '2026-01-01T00:00:00Z', ...o})

    test('leaves out pages that are noindex anyway', () => {
        const out = bestPatterns([art('a'), art('b', {indexable: false})], 10, 0)
        expect(out.map(a => a.name)).toEqual(['a'])
    })
    test('prefers patterns with themes, then colours', () => {
        const out = bestPatterns([art('plain', {tags: []}), art('tagged'), art('colourful', {colors: 12})], 2, 0)
        expect(out.map(a => a.name)).toEqual(['colourful', 'tagged'])
    })
    test('keeps a seat for the newest patterns, whatever they score', () => {
        const old = art('old', {tags: ['a', 'b', 'c'], colors: 12, width: 32, height: 32})
        const neu = art('new', {tags: [], colors: 2, updated: '2026-11-18T00:00:00Z'})
        expect(bestPatterns([old, neu], 1, 0).map(a => a.name)).toEqual(['old'])
        expect(bestPatterns([old, neu], 1, 1).map(a => a.name)).toEqual(['new'])
        expect(bestPatterns([old, neu], 2, 1).map(a => a.name)).toEqual(['new', 'old'])
    })
    test('cuts to the limit and stays stable between builds', () => {
        const items = ['c', 'a', 'b'].map(n => art(n))
        expect(bestPatterns(items, 2, 0).map(a => a.name)).toEqual(['a', 'b'])
        expect(bestPatterns([...items].reverse(), 2, 0).map(a => a.name)).toEqual(['a', 'b'])
    })
    test('the sitemap is mostly strong patterns, not just new ones', () => {
        expect(SITEMAP_FRESH).toBeLessThan(SITEMAP_PATTERNS / 2)
    })
    test('the showcase leaves out other people\'s characters, icon sets and repeats', () => {
        const names = ['Apple Pie', 'Apple Pie on a Plate', 'Pikachu', 'Flowey', 'Barack Obama', '1-bit sword', 'Fox']
        expect(showcase(names.map(n => art(n))).map(a => a.name)).toEqual(['Apple Pie', 'Fox'])
    })
})

describe('azLetter', () => {
    test('files names under their first letter, numbers under 0-9', () => {
        expect(azLetter('Charmander')).toBe('C')
        expect(azLetter('  pikachu')).toBe('P')
        expect(azLetter('8-bit heart')).toBe('0-9')
        expect(azLetter('…ghost')).toBe('0-9')
        expect(azLetter('')).toBe('0-9')
    })
})

describe('licenseUrl', () => {
    test('maps the licences an artist can pick on SimplePixelArt', () => {
        expect(licenseUrl('cc-by-4.0')).toBe('https://creativecommons.org/licenses/by/4.0/')
        expect(licenseUrl('cc0')).toBe('https://creativecommons.org/publicdomain/zero/1.0/')
        expect(licenseUrl('MIT')).toBe('https://opensource.org/license/mit')
    })
    test('gives no URL for all rights reserved, so the schema omits the field', () => {
        expect(licenseUrl('')).toBeUndefined()
        expect(licenseUrl(null)).toBeUndefined()
        expect(licenseUrl(undefined)).toBeUndefined()
        expect(licenseUrl('something-else')).toBeUndefined()
    })
})

import {brandTotals, patternFacts} from '../app/helper/beads/facts'

test('pattern facts merge colours that land on the same bead', () => {
    const red: [number, number, number] = [200, 30, 30]
    const red2: [number, number, number] = [201, 31, 30]
    const src = {width: 3, height: 1, cells: [red, red2, null]}
    const f = patternFacts(src)
    expect(f.beads).toBe(2)
    expect(f.rows.length).toBe(1)
    expect(f.rows[0]!.count).toBe(2)
    expect(brandTotals(f, 'perler')[0]!.count).toBe(2)
    expect(f.boards).toEqual({cols: 1, rows: 1})
})

test('bead letters fold accents instead of dropping them', () => {
    expect(normalise('Müller')).toBe('MULLER')
    expect(normalise('Mariée')).toBe('MARIEE')
    expect(normalise('Straße')).toBe('STRASSE')
})

describe('worked examples', () => {
    const all = [
        ...Object.entries(CRAFT_EXAMPLES).map(([id, s]) => ({s, craft: CRAFTS[id as CraftId], brand: getBrand(CRAFTS[id as CraftId].palettes[0]!)})),
        ...BRAND_IDS.map(id => ({s: BRAND_EXAMPLES[id]!, craft: CRAFTS.fuse, brand: getBrand(id)})),
    ]
    test('every maker page has its own, and the bead list adds up', () => {
        expect(new Set(all.map(a => a.s.text)).size).toBe(all.length)
        for (const {s, craft, brand} of all) {
            const ex = buildExample(s, brand, craft)
            const placed = ex.grid.cells.filter(b => b >= 0).length
            expect(ex.colours.length).toBe(s.background ? 2 : 1)
            expect(ex.colours.reduce((n, c) => n + c.count, 0)).toBe(placed)
        }
    })
    test('the peyote example is an even width', () => {
        expect(buildExample(CRAFT_EXAMPLES.peyote, getBrand('seed'), CRAFTS.peyote).grid.width % 2).toBe(0)
    })
    test('size tables have a cell for every heading', () => {
        for (const id of CRAFT_IDS) { const t = sizeTable(CRAFTS[id]); for (const r of t.rows) expect(r.length).toBe(t.head.length) }
        expect(sizeTable(CRAFTS.loom).rows[2]!.slice(0, 3)).toEqual(['16', '17', '2.1 cm (0.8 in)'])
        expect(sizeTable(CRAFTS.cross).rows[0]![2]).toBe('7.3 cm (2.9 in)')
    })
    test('word sizes come from the font', () => {
        expect(wordFacts('EMMA').width).toBe(23)
        expect(wordFacts('EMMA').boards).toBe(1)
    })
})

describe('all-brands conversion', () => {
    test('one row per regular colour, every other brand, same match as the pair chart', () => {
        for (const id of BRAND_IDS) {
            const rows = masterTable(id)
            expect(rows.length).toBe(getBrand(id).beads.filter(b => !b.special).length)
            expect(rows[0]!.to.map(t => t.brand)).toEqual(BRAND_IDS.filter(b => b !== id))
        }
        const pair = convertTable({from: 'perler', to: 'hama'})
        expect(masterTable('perler').map(r => r.to[0]!.bead.code)).toEqual(pair.map(r => r.to.code))
    })
    test('CSV has a header, one line per colour and equal columns', () => {
        const rows = masterTable('nabbi')
        const lines = masterCsv('nabbi', rows).trim().split('\n')
        expect(lines.length).toBe(rows.length + 1)
        expect(lines[0]!.split(',').length).toBe(3 + 4 * 4)
        expect(lines[0]).toStartWith('nabbi_code,nabbi_name,nabbi_hex,perler_code')
    })
})
