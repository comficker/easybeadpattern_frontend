<script setup lang="ts">
import {BRAND_IDS, getBrand, type BrandId} from '~/helper/beads/brands'
import {CONVERSIONS, convertSlug, convertStats, convertTable, masterCsv, masterTable, quality} from '~/helper/beads/convert'

const list = CONVERSIONS.map(c => {
    const s = convertStats(convertTable(c))
    return {c, slug: convertSlug(c), from: getBrand(c.from).name, to: getBrand(c.to).name, total: s.total, good: s.veryClose + s.close}
})

const base = ref<BrandId>('perler')
const q = ref('')
const brand = computed(() => getBrand(base.value))
const targets = computed(() => BRAND_IDS.filter(id => id !== base.value).map(id => getBrand(id)))
const rows = computed(() => masterTable(base.value))
// MARD colours are named by their code; don't print it twice.
const label = (b: { code: string; name: string }) => (b.name !== b.code ? b.name : '')
const shown = computed(() => {
    const s = q.value.trim().toLowerCase()
    if (!s) return rows.value
    return rows.value.filter(r => [r.from, ...r.to.map(t => t.bead)].some(b => b.code.toLowerCase() === s)
        || `${r.from.code} ${r.from.name}`.toLowerCase().includes(s))
})
const chunks = computed(() => Array.from({length: Math.ceil(shown.value.length / 20)}, (_, i) => shown.value.slice(i * 20, i * 20 + 20)))

function downloadCsv() {
    const a = document.createElement('a')
    a.href = URL.createObjectURL(new Blob([masterCsv(base.value, rows.value)], {type: 'text/csv'}))
    a.download = `${base.value}-bead-conversion.csv`
    a.click()
    setTimeout(() => URL.revokeObjectURL(a.href), 1000)
}

const total = BRAND_IDS.reduce((n, id) => n + getBrand(id).beads.filter(b => !b.special).length, 0)
const title = 'Bead colour conversion chart: Perler, Hama, Artkal'
useSeo({
    title,
    description: `One chart for ${total} fuse bead colours: pick Perler, Hama, Artkal, Nabbi or MARD and see the closest bead in every other brand. Search by code, free CSV.`,
    path: '/convert',
    image: '/og/colors.png',
    jsonLd: [
        {
            '@context': 'https://schema.org',
            '@type': 'Dataset',
            name: 'Fuse bead colour conversion chart',
            description: 'Every regular Perler, Hama, Artkal, Nabbi and MARD bead colour matched to the nearest colour of the other brands by CIEDE2000.',
            license: 'https://creativecommons.org/licenses/by/4.0/',
            isAccessibleForFree: true,
            url: `${useRuntimeConfig().public.siteUrl}/convert`,
            isBasedOn: 'https://github.com/maxcleme/beadcolors',
        },
        ldItemList(list.map(l => ({name: `${l.from} to ${l.to} colour conversion chart`, path: `/convert/${l.slug}`}))),
        ldBreadcrumbs([{name: 'Colour charts', path: '/colors'}, {name: 'Conversion charts'}]),
    ],
})
</script>

<template>
  <section class="section section-first">
    <div class="wrap">
      <p class="crumbs"><NuxtLink to="/colors">Colour charts</NuxtLink> / Conversion</p>
      <h1>Bead colour conversion chart</h1>
      <p class="listing-intro">Have a pattern for one brand and beads from another? Pick the brand your pattern uses and read across for the closest bead in the others.</p>
      <div class="seg conv-base" role="group" aria-label="Brand to convert from">
        <button v-for="id in BRAND_IDS" :key="id" type="button" :aria-pressed="base === id" @click="base = id">{{ getBrand(id).name }}</button>
      </div>
      <div class="conv-tools conv-tools-all">
        <input v-model="q" type="search" class="search-input" placeholder="Search a code or colour" aria-label="Search a code or colour">
        <button type="button" class="btn" @click="downloadCsv">Get CSV</button>
      </div>
      <div class="conv conv-all" role="table" :aria-label="`${brand.name} colours and the closest bead in other brands`">
        <div class="conv-row conv-head" role="row">
          <span role="columnheader">{{ brand.name }}</span>
          <span v-for="b in targets" :key="b.id" role="columnheader">{{ b.name }}</span>
        </div>
        <div v-for="(chunk, i) in chunks" :key="i" class="conv-chunk" role="rowgroup">
          <div v-for="r in chunk" :key="r.from.code" class="conv-row" role="row">
            <span role="cell"><span class="fact-bead"><span class="bead-dot" :style="{background: r.from.hex}" /><span><strong>{{ r.from.code }}</strong> {{ label(r.from) }}</span></span></span>
            <span v-for="(t, k) in r.to" :key="t.brand" role="cell" :class="{'is-none': t.d >= 10}" :title="`${t.bead.name}: ${quality(t.d)}`">
              <span class="fact-bead"><span class="bead-dot" :style="{background: t.bead.hex}" /><span><small class="conv-brand">{{ targets[k]!.name }}</small> <strong>{{ t.bead.code }}</strong> <span class="conv-d">{{ t.d.toFixed(1) }}</span></span></span>
            </span>
          </div>
        </div>
      </div>
      <p v-if="!shown.length" class="muted stack-top">No colour matches “{{ q }}”.</p>
      <p class="muted small stack-top">
        The number after each code is the colour difference (CIEDE2000): under 2 very close, under 5 close, under 10 near. Greyed out means no close match.
        Real beads vary a little by batch.
      </p>
      <p class="muted small">
        Colour values from <a href="https://github.com/maxcleme/beadcolors" target="_blank" rel="noopener">beadcolors</a>.
        Free to reuse with a link to this page (<a href="https://creativecommons.org/licenses/by/4.0/" target="_blank" rel="noopener">CC BY 4.0</a>).
      </p>
    </div>
  </section>
  <section class="section section-flush">
    <div class="wrap">
      <h2>One brand to another</h2>
      <div class="fact-table-wrap">
        <table class="fact-table">
          <thead><tr><th scope="col">Chart</th><th scope="col">Colours</th><th scope="col">Close match</th></tr></thead>
          <tbody>
            <tr v-for="l in list" :key="l.slug">
              <td><NuxtLink :to="`/convert/${l.slug}`">{{ l.from }} to {{ l.to }}</NuxtLink></td>
              <td>{{ l.total }}</td>
              <td>{{ l.good }} ({{ Math.round(l.good / l.total * 100) }}%)</td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>
  </section>
</template>
