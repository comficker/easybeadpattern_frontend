<script setup lang="ts">
import {isCraftId} from '~/helper/beads/crafts'
import {gridFromMapNumbers} from '~/helper/beads/pattern'
import {licenseUrl} from '~/helper/license'
import {FACT_BRANDS, beadSummary, brandTotals, patternFacts} from '~/helper/beads/facts'
import {getBrand} from '~/helper/beads/brands'
import type {ArtDetail, ArtRow} from '~/composables/useApi'

const route = useRoute()
const id = String(route.params.id)
const [{data: entry, error: entryError}, {data: art, error}] = await Promise.all([
    useFetch<ArtRow & { tagCounts: Record<string, number>; siblings: { id_string: string; width: number; height: number }[] }>(`/api/patterns/${id}`, {key: `entry-${id}`}),
    useFetch<ArtDetail>(`/coloring/shared-pages/${id}/`, {
        baseURL: apiBase(),
        key: `pattern-${id}`,
        // Keep only what this page reads. The detail payload carries more (the
        // user object includes account meta), and it would all land in the HTML.
        transform: (d: any): ArtDetail => ({
            id: d.id, id_string: d.id_string, name: d.name, desc: d.desc, width: d.width, height: d.height,
            updated: d.updated, colors: d.colors, map_numbers: d.map_numbers,
            taxonomies: (d.taxonomies || []).map((t: any) => ({id_string: t.id_string, name: t.name})),
            user: d.user ? {username: d.user.username} : null,
            license: d.meta?.license ?? null,
        }),
    }),
])
assertLoaded(entryError.value, error.value)
if (error.value || !art.value || !entry.value) throw createError({statusCode: 404, statusMessage: 'Pattern not found', fatal: true})

// ?craft=kandi opens the pattern as that craft (links from the beadwork tools).
// The canonical URL stays the plain pattern page.
const initialCraft = isCraftId(route.query.craft) ? route.query.craft : 'fuse'
const source = computed(() => art.value && gridFromMapNumbers(art.value.width, art.value.height, art.value.colors || [], art.value.map_numbers || {}))
const a = art.value!
const e = entry.value!
// The catalog entry, not the backend row: its name is already settled against
// the rest of the library, so same-named patterns do not share a title.
const name = patternName(e)
const size = `${e.width}x${e.height}`
const level = LEVELS[e.level]
const tags = computed(() => a.taxonomies.map(t => ({...t, count: e.tagCounts?.[t.id_string]})))
const site = useRuntimeConfig().public.siteUrl as string

// Text built from the pattern's own pixels, so every page says something only
// it can: the beads each brand needs, the boards, the finished size.
const facts = patternFacts(source.value!)
const brandNames = Object.fromEntries(FACT_BRANDS.map(id => [id, getBrand(id).name]))
const totals = Object.fromEntries(FACT_BRANDS.map(id => [id, brandTotals(facts, id)]))
const boardCount = facts.boards.cols * facts.boards.rows
const boardText = boardCount === 1 ? 'one large 29 × 29 pegboard' : `${boardCount} large 29 × 29 pegboards, ${facts.boards.cols} across and ${facts.boards.rows} down`
const cmText = `about ${facts.cm.w.toFixed(1)} × ${facts.cm.h.toFixed(1)} cm`
const top = facts.rows[0]
const faq = [
    {
        q: `How many beads does the ${name} pattern need?`,
        a: `${facts.beads} beads in ${e.colors} colour${e.colors > 1 ? 's' : ''}. In Perler Midi beads that is ${beadSummary(totals.perler!)}.`,
    },
    {
        q: `How big is the finished ${name}?`,
        a: `${a.width} × ${a.height} beads, which fits on ${boardText}. With standard 5 mm beads it comes out ${cmText}; with mini beads it is about half that.`,
    },
    {
        q: `Can I make it with Hama or Artkal beads instead of Perler?`,
        a: `Yes. In Hama Midi you need ${beadSummary(totals.hama!)}. In Artkal S: ${beadSummary(totals.artkal!)}. Pick the brand above and the PDF and bead list switch to that brand's codes.`,
    },
]

// Size in the title keeps same-named patterns apart and matches "16x16" searches.
const seoTitle = `${name} bead pattern, ${a.width}×${a.height}`

// The picture as its own ImageObject rather than a bare URL: Google Images
// shows a "Licensable" badge for an image that names its licence, and these
// pages live or die on image search. The art is drawn by its author on
// SimplePixelArt, so that is who gets the credit and the copyright line; the
// licence is whatever they picked when they published, and a piece left as
// all rights reserved simply has no `license` field.
function patternImage() {
    const author = a.user?.username
    const credit = author ? `${author} — SimplePixelArt.com` : 'SimplePixelArt.com'
    const url = licenseUrl(a.license)
    return {
        '@type': 'ImageObject',
        contentUrl: artThumb(a, 'art-social'),
        url: artThumb(a, 'art-social'),
        caption: `${name} bead pattern, ${a.width} by ${a.height} beads`,
        creditText: credit,
        copyrightNotice: `© ${credit}`,
        creator: {
            '@type': 'Person',
            name: author || 'Anonymous',
            ...(author ? {url: `https://simplepixelart.com/creator/${author}`} : {}),
        },
        ...(url ? {license: url} : {}),
        acquireLicensePage: `${site}/patterns/${a.id_string}`,
    }
}
useSeo({
    // Thin ones (one colour, or no name) stay reachable but out of the index.
    noindex: !e.indexable,
    title: seoTitle,
    description: `Free ${name} bead pattern: ${a.width} × ${a.height}, ${e.beads} beads in ${e.colors} colour${e.colors === 1 ? '' : 's'}, ${level.name.toLowerCase()}. Open it in Perler, Hama or Artkal and print it.`,
    path: `/patterns/${a.id_string}`,
    image: artThumb(a, 'art-social'),
    imageAlt: `${name} bead pattern, ${a.width} by ${a.height} beads`,
    type: 'article',
    jsonLd: [
        {
            '@context': 'https://schema.org',
            '@type': 'CreativeWork',
            name: `${name} bead pattern`,
            description: a.desc || undefined,
            image: patternImage(),
            url: `${site}/patterns/${a.id_string}`,
            keywords: [...a.taxonomies.map(t => t.name), 'bead pattern', 'perler beads'].join(', '),
            author: a.user?.username ? {'@type': 'Person', name: a.user.username} : undefined,
            dateModified: a.updated,
            isAccessibleForFree: true,
        },
        ldFaq(faq),
        ldBreadcrumbs([
            {name: 'Patterns', path: '/patterns'},
            ...(a.taxonomies[0] ? [{name: `${a.taxonomies[0].name} bead patterns`, path: `/patterns/tag/${a.taxonomies[0].id_string}`}] : []),
            {name},
        ]),
    ],
})
</script>

<template>
  <div v-if="art">
    <section class="hero">
      <div class="wrap">
        <p class="crumbs">
          <NuxtLink to="/patterns">Patterns</NuxtLink> /
          <template v-if="art.taxonomies[0]"><NuxtLink :to="`/patterns/tag/${art.taxonomies[0].id_string}`">{{ art.taxonomies[0].name }}</NuxtLink> / </template>
          {{ name }}
        </p>
        <h1>{{ seoTitle }}</h1>
        <p>
          <NuxtLink :to="`/patterns/size/${size}`">{{ sizeLabel(size) }} beads</NuxtLink>,
          {{ e.beads }} beads in {{ e.colors }} colour{{ e.colors > 1 ? 's' : '' }},
          <NuxtLink :to="`/patterns/level/${e.level}`">{{ level.name.toLowerCase() }}</NuxtLink>.
          Pick your bead brand, then download the PDF.
        </p>
      </div>
    </section>
    <div class="wrap">
      <PatternWorkbench :source="source" :title="name" craft-switch :initial-craft="initialCraft" />
    </div>
    <section class="section">
      <div class="wrap"><div class="prose">
        <p v-if="art.desc">{{ art.desc }}</p>
        <p v-if="art.user?.username" class="muted">
          Pixel art by {{ art.user.username }} on
          <a :href="`https://simplepixelart.com/art/${art.id_string}`">SimplePixelArt</a>.
        </p>
        <div v-if="tags.length" class="stack-top">
          <TagChips :tags="tags" label="Themes of this pattern" />
        </div>
      </div></div>
    </section>
    <section class="section section-flush">
      <div class="wrap">
        <h2>Beads for {{ name }}</h2>
        <p class="listing-intro">
          Every colour of the art matched to the closest bead in each brand. The bead list above can use fewer colours.
        </p>
        <div class="fact-table-wrap">
          <table class="fact-table">
            <thead>
              <tr><th scope="col">Beads</th><th v-for="id in FACT_BRANDS" :key="id" scope="col">{{ brandNames[id] }}</th></tr>
            </thead>
            <tbody>
              <tr v-for="r in facts.rows.slice(0, 24)" :key="r.hex">
                <td>{{ r.count }}</td>
                <td v-for="id in FACT_BRANDS" :key="id">
                  <span class="fact-bead"><span class="bead-dot" :style="{background: r.beads[id]!.hex}" /><span><strong>{{ r.beads[id]!.code }}</strong> {{ r.beads[id]!.name }}</span></span>
                </td>
              </tr>
            </tbody>
          </table>
        </div>
        <p v-if="facts.rows.length > 24" class="muted small stack-top">And {{ facts.rows.length - 24 }} more colours in the bead list above.</p>
      </div>
    </section>
    <section class="section section-flush">
      <div class="wrap">
        <h2>How to make the {{ name }}</h2>
        <ol class="steps">
          <li><strong>Set up the board</strong><p>It fits on {{ boardText }}. The PDF has one page per board, labelled A1, A2 and so on.</p></li>
          <li><strong>Sort the beads</strong><p>{{ facts.beads }} beads in {{ e.colors }} colour{{ e.colors > 1 ? 's' : '' }}. The biggest pile is {{ top ? `${top.count} × ${top.beads.perler!.code} ${top.beads.perler!.name}` : '' }} in Perler.</p></li>
          <li><strong>Place them</strong><p>Work row by row from the printed page, or open Build mode and tap each bead as you place it.</p></li>
          <li><strong>Iron it</strong><p>Cover with ironing paper, fuse one side, flip and fuse the back, then cool it under a book. Finished size: {{ cmText }}. <NuxtLink to="/guides/how-to-iron-fuse-beads">How to iron fuse beads</NuxtLink>.</p></li>
        </ol>
      </div>
    </section>
    <section v-if="e.siblings?.length" class="section section-flush">
      <div class="wrap">
        <h2>{{ name }} in other sizes</h2>
        <p class="listing-intro">
          <template v-for="(s, i) in e.siblings" :key="s.id_string"><template v-if="i">, </template><NuxtLink :to="`/patterns/${s.id_string}`">{{ name }}, {{ s.width }} × {{ s.height }}</NuxtLink></template>.
        </p>
      </div>
    </section>
    <section class="section section-flush">
      <div class="wrap">
        <h2>Questions about this pattern</h2>
        <div class="faq">
          <details v-for="f in faq" :key="f.q"><summary>{{ f.q }}</summary><p>{{ f.a }}</p></details>
        </div>
      </div>
    </section>
    <section class="section section-flush">
      <div class="wrap">
        <h2>Similar bead patterns</h2>
        <PatternGallery :filter="{related: art.id_string}" :page-size="12" />
      </div>
    </section>
  </div>
</template>
