import type {Brand} from './brands'
import {unitOf, units, type Craft} from './crafts'
import {canvasSize} from './draw'
import {boardsOf, type BeadGrid} from './pattern'
import type {BenchText} from '../i18n/bench'

// Facts about a pattern: size, boards or threads, bead count, finished size.
export function sizeParts(grid: BeadGrid, brand: Brand, craft: Craft, t?: BenchText): string[] {
    const unit = unitOf(brand, craft)
    const total = grid.cells.reduce((s, b) => s + (b >= 0 ? 1 : 0), 0)
    // Translated pages only offer fuse beads, so `t` only speaks of beads.
    if (t && unit === 'bead') {
        const out = [t.size.dims(grid.width, grid.height)]
        if (craft.boards) { const {cols, rows} = boardsOf(grid.width, grid.height); out.push(t.size.boards(cols * rows)) }
        out.push(t.size.beads(total))
        if (craft.cellMm) {
            const {W, H} = canvasSize(grid, {cw: craft.cellMm.w, ch: craft.cellMm.h, layout: craft.layout})
            const cm = (v: number) => (v / 10).toLocaleString(t.lang, {minimumFractionDigits: 1, maximumFractionDigits: 1})
            out.push(t.size.about(cm(W), cm(H)))
        }
        return out
    }
    const parts = [`${grid.width} × ${grid.height} ${units(unit)}`]
    if (craft.boards) {
        const {cols, rows} = boardsOf(grid.width, grid.height)
        parts.push(`${cols * rows} board${cols * rows > 1 ? 's' : ''}`)
    }
    parts.push(`${total.toLocaleString('en')} ${units(unit, total)}`, ...craft.extras(grid.width, grid.height))
    if (craft.cellMm) {
        const {W, H} = canvasSize(grid, {cw: craft.cellMm.w, ch: craft.cellMm.h, layout: craft.layout})
        parts.push(`about ${(W / 10).toFixed(1)} × ${(H / 10).toFixed(1)} cm`)
    }
    return parts
}

export const sizeLine = (grid: BeadGrid, brand: Brand, craft: Craft, t?: BenchText) => sizeParts(grid, brand, craft, t).join(t?.lang === 'ja' ? '、' : ', ')
