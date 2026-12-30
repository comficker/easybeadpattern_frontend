<script setup lang="ts">
import {alternatesFor} from '~/helper/i18n/pages'

const route = useRoute()
const page = computed(() => Math.max(1, Number(route.query.page) || 1))
const filter = computed(() => ({page: page.value, page_size: 24}))
const [{data: facets, error}, {data, error: listError}] = await Promise.all([useFacets(), usePatterns('all', filter)])
assertLoaded(error.value, listError.value)

// A page past the end would repeat the last page under another URL.
if (page.value > (data.value?.num_pages ?? 1)) throw createError({statusCode: 404, statusMessage: 'Page not found', fatal: true})
const ls = listingSeo(data.value?.results)
useSeo({
    // Every rival for this query leads with a count and the word printable --
    // "Over 1,750 Free Designs", "158 free patterns with bead counts". This
    // page sat at Bing position 6-7 and took 2 clicks in 160 impressions.
    title: `${data.value?.count ?? ''} free printable Perler and Hama bead patterns${pageSuffix(page.value)}`,
    description: `${pagePrefix(page.value)}${data.value?.count ?? ''} free bead patterns by theme, size and difficulty. Open any in Perler, Hama, Artkal or MARD colours with counts and printable pages.`,
    path: `/patterns${pageQuery(page.value)}`,
    image: ls.image,
    // Page 2 and on are their own series, not a translation pair.
    alternates: page.value === 1 ? alternatesFor('/patterns') : undefined,
    jsonLd: [ls.itemList, ldBreadcrumbs([{name: 'Home', path: '/'}, {name: 'Patterns'}])],
})
</script>

<template>
  <PatternListing
    title="Free bead patterns"
    :intro="listingIntro(data?.count ?? 0, 'fuse', data?.stats)"
    :data="data"
    :page="page"
  >
    <template #filters><PatternFilters :facets="facets" /></template>
    <div class="related">
      <h2>Browse every pattern</h2>
      <p class="muted">
        The whole library by name:
        <NuxtLink to="/patterns/a-z">all bead patterns A to Z</NuxtLink>,
        or pick a <NuxtLink to="/patterns/tag">theme</NuxtLink>.
        Themed picks: <NuxtLink to="/perler-bead-ideas">Perler bead ideas</NuxtLink>,
        <NuxtLink to="/hama-bead-ideas">Hama bead ideas</NuxtLink>,
        <NuxtLink to="/kandi-bracelet-ideas">kandi bracelet ideas</NuxtLink> and
        <NuxtLink to="/pony-bead-patterns">pony bead patterns</NuxtLink>.
      </p>
    </div>
  </PatternListing>
</template>
