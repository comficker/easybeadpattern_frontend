<script setup lang="ts">
import {BEAD_MM, BOARD} from '~/helper/beads/brands'

// Pegboard sizes and a calculator: how many 29 × 29 boards a design needs and
// how big it comes out. Everything here follows from BOARD and BEAD_MM.
const boardCm = (BOARD * BEAD_MM) / 10
const inch = (cm: number) => (cm / 2.54).toFixed(1)
// Sizes the library has patterns for get a link to them.
const SIZES = [16, 29, 32, 48, 58, 87]
const LINKED = new Set([16, 29, 32])
const rows = SIZES.map(n => {
    const per = Math.ceil(n / BOARD)
    const cm = (n * BEAD_MM) / 10
    return {n, link: LINKED.has(n), boards: per * per, grid: `${per} × ${per}`, cm: cm.toFixed(1), in: inch(cm), beads: n * n}
})

const w = ref(40)
const h = ref(30)
const calc = computed(() => {
    const W = Math.max(1, Math.min(500, Math.round(w.value) || 1))
    const H = Math.max(1, Math.min(500, Math.round(h.value) || 1))
    const cols = Math.ceil(W / BOARD)
    const rws = Math.ceil(H / BOARD)
    const cmW = (W * BEAD_MM) / 10
    const cmH = (H * BEAD_MM) / 10
    return {cols, rows: rws, boards: cols * rws, beads: W * H, cm: `${cmW.toFixed(1)} × ${cmH.toFixed(1)} cm`, inches: `${inch(cmW)} × ${inch(cmH)} in`}
})

const faq = [
    {q: 'How many pegs are on a large Perler pegboard?', a: `The large square board has ${BOARD} × ${BOARD} pegs, ${BOARD * BOARD} in all. Hama and Artkal make large square boards of the same size for their 5 mm beads.`},
    {q: 'How big is a finished board?', a: `About ${boardCm} cm (${inch(boardCm)} in) across with 5 mm beads. Mini beads (about 2.5 mm) make the same design about half as big.`},
    {q: 'How do I make something bigger than one board?', a: 'Clip several square boards together side by side, or build each board on its own and fuse the edges where they meet. The pattern PDF gives one page per board, labelled A1, A2, B1 and so on.'},
    {q: 'How many beads do I need for a full board?', a: `${BOARD * BOARD} beads if every peg is filled. Most designs leave the background empty, so the bead count in the pattern is usually lower.`},
]

useSeo({
    title: 'Perler bead pegboard size chart and calculator',
    description: `A large pegboard is ${BOARD} × ${BOARD} pegs, about ${boardCm} cm across. Work out how many boards a design needs and its finished size in cm and inches.`,
    path: '/perler-bead-pegboard',
    image: '/og/default.png',
    jsonLd: [
        ldTool('Pegboard size calculator', `How many ${BOARD} × ${BOARD} pegboards a bead design needs, and its finished size.`, '/perler-bead-pegboard'),
        ldFaq(faq),
        ldBreadcrumbs([{name: 'Guides', path: '/guides'}, {name: 'Pegboard sizes'}]),
    ],
})
</script>

<template>
  <section class="section section-first">
    <div class="wrap">
      <p class="crumbs"><NuxtLink to="/guides">Guides</NuxtLink> / Pegboard sizes</p>
      <h1>Perler bead pegboard sizes</h1>
      <p class="listing-intro">
        A large square pegboard holds {{ BOARD }} × {{ BOARD }} beads and comes out about {{ boardCm }} cm ({{ inch(boardCm) }} in) across with 5 mm beads.
        Type a design size in beads to see how many boards it needs.
      </p>
      <div class="peg-calc">
        <label class="field">Width in beads <input v-model.number="w" type="number" min="1" max="500"></label>
        <label class="field">Height in beads <input v-model.number="h" type="number" min="1" max="500"></label>
        <p class="peg-result" aria-live="polite">
          <strong>{{ calc.boards }} board{{ calc.boards > 1 ? 's' : '' }}</strong> ({{ calc.cols }} across, {{ calc.rows }} down),
          up to {{ calc.beads.toLocaleString('en') }} beads, {{ calc.cm }} ({{ calc.inches }}).
        </p>
      </div>
    </div>
  </section>
  <section class="section section-flush">
    <div class="wrap">
      <h2>Common pattern sizes</h2>
      <div class="fact-table-wrap">
        <table class="fact-table">
          <thead><tr><th scope="col">Size in beads</th><th scope="col">Boards</th><th scope="col">Finished size</th><th scope="col">Beads if full</th></tr></thead>
          <tbody>
            <tr v-for="r in rows" :key="r.n">
              <td><NuxtLink v-if="r.link" :to="`/patterns/size/${r.n}x${r.n}`">{{ r.n }} × {{ r.n }}</NuxtLink><template v-else>{{ r.n }} × {{ r.n }}</template></td>
              <td>{{ r.boards }} ({{ r.grid }})</td>
              <td>{{ r.cm }} cm, {{ r.in }} in</td>
              <td>{{ r.beads.toLocaleString('en') }}</td>
            </tr>
          </tbody>
        </table>
      </div>
      <p class="muted small stack-top">Sizes assume 5 mm beads (Perler, Hama Midi, Artkal S, Nabbi, MARD).</p>
    </div>
  </section>
  <section class="section section-flush">
    <div class="wrap">
      <h2>Make a pattern that fits</h2>
      <p class="listing-intro">The maker splits any picture into {{ BOARD }} × {{ BOARD }} boards and prints one page per board, with the bead count for each colour.</p>
      <NuxtLink to="/" class="btn btn-primary"><Icon name="magic" />Turn a picture into a bead pattern</NuxtLink>
    </div>
  </section>
  <section class="section">
    <div class="wrap">
      <h2>Questions</h2>
      <div class="faq">
        <details v-for="f in faq" :key="f.q"><summary>{{ f.q }}</summary><p>{{ f.a }}</p></details>
      </div>
    </div>
  </section>
</template>
