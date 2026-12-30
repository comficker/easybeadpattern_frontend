<script setup lang="ts">
import type {Brand} from '~/helper/beads/brands'
import type {Craft} from '~/helper/beads/crafts'
import {buildExample, sizeTable, type ExampleSpec} from '~/helper/beads/example'

// A finished pattern in words and numbers, for the maker pages. Until someone
// drops an image the tool above is an empty board, so this is what the page
// has to show a visitor (or a crawler) who has not started yet.
const props = defineProps<{ spec: ExampleSpec; brand: Brand; craft: Craft; label: string }>()
const ex = buildExample(props.spec, props.brand, props.craft)
const table = sizeTable(props.craft)
const title = ex.word === 'heart' ? 'a heart' : `the word ${ex.word}`
const noun = props.brand.unit === 'knot' ? 'Floss' : 'Beads'
</script>

<template>
  <section class="section">
    <div class="wrap">
      <h2>Example: {{ title }} as a {{ label }}</h2>
      <div class="example">
        <figure class="example-art">
          <svg :viewBox="`0 0 ${ex.svg.w} ${ex.svg.h}`" role="img" :aria-label="`${ex.word} ${label}, ${ex.size[0]}`">
            <path v-for="p in ex.svg.paths" :key="p.hex" :d="p.d" :fill="p.hex" />
          </svg>
          <figcaption class="muted small">{{ ex.size.join(', ') }}</figcaption>
        </figure>
        <div>
          <h3>{{ noun }} to buy</h3>
          <ul class="example-list">
            <li v-for="c in ex.colours" :key="c.bead.code"><span class="bead-dot" :style="{background: c.bead.hex}" /><span><strong>{{ c.count }}</strong> × {{ c.bead.code }}{{ c.bead.name !== c.bead.code ? ` ${c.bead.name}` : '' }}</span></li>
          </ul>
          <template v-if="ex.rows.length">
            <h3>First rows of the written chart</h3>
            <ol class="example-rows">
              <li v-for="r in ex.rows" :key="r">{{ r }}</li>
            </ol>
            <p v-if="ex.totalRows > ex.rows.length" class="muted small">The PDF carries on to the last row.</p>
          </template>
        </div>
      </div>
    </div>
  </section>
  <section class="section">
    <div class="wrap">
      <h2>{{ table.heading }}</h2>
      <p class="listing-intro">{{ table.intro }}</p>
      <div class="fact-table-wrap">
        <table class="fact-table">
          <thead><tr><th v-for="h in table.head" :key="h" scope="col">{{ h }}</th></tr></thead>
          <tbody><tr v-for="r in table.rows" :key="r[0]"><td v-for="(c, i) in r" :key="i">{{ c }}</td></tr></tbody>
        </table>
      </div>
    </div>
  </section>
</template>
