<script setup lang="ts">
import {getBrand} from '~/helper/beads/brands'
import {CONVERSIONS, conversionBySlug, convertSlug, convertStats, convertTable} from '~/helper/beads/convert'

const route = useRoute()
const conv = conversionBySlug(String(route.params.pair))
if (!conv) throw createError({statusCode: 404, statusMessage: 'Page not found', fatal: true})
const from = getBrand(conv.from)
const to = getBrand(conv.to)
const rows = convertTable(conv)
const stats = convertStats(rows)
const good = stats.veryClose + stats.close
const reverse = CONVERSIONS.find(c => c.from === conv.to && c.to === conv.from)
const others = CONVERSIONS.filter(c => c !== conv && c !== reverse)
// MARD colours are named by their code; don't print it twice.
const label = (b: { code: string; name: string }) => (b.name && b.name !== b.code ? b.name : '')

const q = ref('')
const shown = computed(() => {
    const s = q.value.trim().toLowerCase()
    return s ? rows.filter(r => `${r.from.code} ${r.from.name} ${r.to.code} ${r.to.name}`.toLowerCase().includes(s)) : rows
})
const chunks = computed(() => Array.from({length: Math.ceil(shown.value.length / 20)}, (_, i) => shown.value.slice(i * 20, i * 20 + 20)))

const faq = [
    {
        q: `Can I swap ${from.name} beads for ${to.name} beads?`,
        a: `Both are 5 mm fuse beads for the same pegboards, so you can mix them on one board. The colours are not the same: of ${stats.total} ${from.name} colours, ${good} have a ${to.name} bead that is very close or close, and ${stats.none} have no close match at all.`,
    },
    {
        q: 'How is the closest colour picked?',
        a: 'By CIEDE2000 colour difference between the published colour values, the same method the pattern maker uses. Under 2 most people cannot tell two swatches apart; over 10 they look like different colours. Real beads vary a little by batch, so check before a big order.',
    },
    {
        q: `How do I convert a whole pattern from ${from.name} to ${to.name}?`,
        a: `Open the pattern in the maker and switch the brand to ${to.name}. Every bead is matched again to ${to.name} colours, with new counts and a new PDF.`,
    },
]

const title = `${from.name} to ${to.name} colour conversion chart`
useSeo({
    title,
    description: `All ${stats.total} ${from.name} bead colours with the closest ${to.name} bead, its code and how close it is. ${good} are a close match. Search by code or colour name.`,
    path: `/convert/${convertSlug(conv)}`,
    image: `/og/chart-${conv.to}.png`,
    jsonLd: [
        {
            '@context': 'https://schema.org',
            '@type': 'Dataset',
            name: title,
            description: `Each ${from.line} colour matched to the nearest ${to.line} colour by CIEDE2000.`,
            license: 'https://creativecommons.org/licenses/by/4.0/',
            isAccessibleForFree: true,
            url: `${useRuntimeConfig().public.siteUrl}/convert/${convertSlug(conv)}`,
            isBasedOn: 'https://github.com/maxcleme/beadcolors',
        },
        ldFaq(faq),
        ldBreadcrumbs([{name: 'Colour charts', path: '/colors'}, {name: 'Conversion charts', path: '/convert'}, {name: `${from.name} to ${to.name}`}]),
    ],
})
</script>

<template>
  <section class="section section-first">
    <div class="wrap">
      <p class="crumbs"><NuxtLink to="/colors">Colour charts</NuxtLink> / <NuxtLink to="/convert">Conversion</NuxtLink> / {{ from.name }} to {{ to.name }}</p>
      <h1>{{ title }}</h1>
      <p class="listing-intro">
        Every regular {{ from.line }} colour and the closest {{ to.line }} bead.
        {{ good }} of {{ stats.total }} have a very close or close match, {{ stats.near }} are near, and {{ stats.none }} have nothing close in {{ to.name }}.
      </p>
      <div class="conv-tools">
        <input v-model="q" type="search" class="search-input" :placeholder="`Search a ${from.name} code or colour`" :aria-label="`Search a ${from.name} code or colour`">
        <NuxtLink v-if="reverse" :to="`/convert/${convertSlug(reverse)}`" class="btn"><Icon name="swap" />{{ to.name }} to {{ from.name }}</NuxtLink>
      </div>
      <div class="conv" role="table" :aria-label="title">
          <div class="conv-row conv-head" role="row">
            <span role="columnheader">{{ from.name }}</span><span role="columnheader">{{ to.name }}</span><span role="columnheader">ΔE</span>
          </div>
          <div v-for="(chunk, i) in chunks" :key="i" class="conv-chunk" role="rowgroup">
            <div v-for="r in chunk" :key="r.from.code" class="conv-row" role="row">
              <span role="cell"><span class="fact-bead"><span class="bead-dot" :style="{background: r.from.hex}" /><span><strong>{{ r.from.code }}</strong> {{ label(r.from) }}</span></span></span>
              <span role="cell"><span class="fact-bead"><span class="bead-dot" :style="{background: r.to.hex}" /><span><strong>{{ r.to.code }}</strong> {{ label(r.to) }}</span></span></span>
              <span role="cell" class="conv-q" :class="{'is-none': r.d >= 10}" :title="r.q"><span class="q-word">{{ r.q }}</span><b>{{ r.d.toFixed(1) }}</b></span>
            </div>
          </div>
      </div>
      <p v-if="!shown.length" class="muted stack-top">No {{ from.name }} colour matches “{{ q }}”.</p>
      <p class="muted small stack-top">
        ΔE is the CIEDE2000 difference between published colour values: under 2 very close, under 5 close, under 10 near, 10 or more no close match.
        Screen colours are close, not exact.
      </p>
    </div>
  </section>
  <section class="section section-flush">
    <div class="wrap">
      <h2>Convert a whole pattern</h2>
      <p class="listing-intro">Matching one colour at a time is slow. Open a picture or a pattern in the maker and pick {{ to.name }}: every bead is matched at once, with counts and a printable page per board.</p>
      <div class="chart-cta">
        <NuxtLink :to="`/${to.slug}`" class="btn btn-primary"><Icon name="magic" />{{ to.name }} pattern maker</NuxtLink>
        <NuxtLink :to="`/colors/${conv.from}`" class="btn">{{ from.name }} colour chart</NuxtLink>
        <NuxtLink :to="`/colors/${conv.to}`" class="btn">{{ to.name }} colour chart</NuxtLink>
      </div>
    </div>
  </section>
  <section class="section section-flush">
    <div class="wrap">
      <h2>Questions</h2>
      <div class="faq">
        <details v-for="f in faq" :key="f.q"><summary>{{ f.q }}</summary><p>{{ f.a }}</p></details>
      </div>
    </div>
  </section>
  <section class="section">
    <div class="wrap">
      <h2>Other conversions</h2>
      <nav class="tags" aria-label="Other conversions">
        <NuxtLink v-for="c in others" :key="convertSlug(c)" :to="`/convert/${convertSlug(c)}`" class="tag">{{ getBrand(c.from).name }} to {{ getBrand(c.to).name }}</NuxtLink>
      </nav>
    </div>
  </section>
</template>
