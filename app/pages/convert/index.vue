<script setup lang="ts">
import {getBrand} from '~/helper/beads/brands'
import {CONVERSIONS, convertSlug, convertStats, convertTable} from '~/helper/beads/convert'

const list = CONVERSIONS.map(c => {
    const s = convertStats(convertTable(c))
    return {c, slug: convertSlug(c), from: getBrand(c.from).name, to: getBrand(c.to).name, total: s.total, good: s.veryClose + s.close}
})
useSeo({
    title: 'Bead colour conversion charts: Perler, Hama, Artkal',
    description: 'Convert bead colours between Perler, Hama, Artkal and MARD: every colour code with the closest bead in the other brand and how close it is.',
    path: '/convert',
    image: '/og/colors.png',
    jsonLd: [
        ldItemList(list.map(l => ({name: `${l.from} to ${l.to} colour conversion chart`, path: `/convert/${l.slug}`}))),
        ldBreadcrumbs([{name: 'Colour charts', path: '/colors'}, {name: 'Conversion charts'}]),
    ],
})
</script>

<template>
  <section class="section section-first">
    <div class="wrap">
      <p class="crumbs"><NuxtLink to="/colors">Colour charts</NuxtLink> / Conversion</p>
      <h1>Bead colour conversion charts</h1>
      <p class="listing-intro">Have a pattern for one brand and beads from another? Each chart lists every colour with the closest bead in the other brand, by code.</p>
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
