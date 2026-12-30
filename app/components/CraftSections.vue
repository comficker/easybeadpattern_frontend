<script setup lang="ts">
import {getBrand} from '~/helper/beads/brands'
import {BEADWORK_IDS, CRAFTS, type Craft} from '~/helper/beads/crafts'
import {CRAFT_EXAMPLES} from '~/helper/beads/example'

const props = defineProps<{ craft: Craft }>()
const others = computed(() => BEADWORK_IDS.filter(id => id !== props.craft.id).map(id => CRAFTS[id]))
const example = computed(() => (props.craft.id === 'fuse' ? null : CRAFT_EXAMPLES[props.craft.id]))
// What this craft needs next: ideas for it, or the chart its colours come from.
const NEXT: Partial<Record<Craft['id'], { to: string; label: string; icon: string }>> = {
    kandi: {to: '/kandi-bracelet-ideas', label: 'Kandi bracelet ideas', icon: 'heart'},
    pony: {to: '/pony-bead-patterns', label: 'Pony bead patterns', icon: 'star'},
    friendship: {to: '/colors/dmc', label: 'DMC colour chart', icon: 'palette'},
    cross: {to: '/colors/dmc', label: 'DMC colour chart', icon: 'palette'},
}
// Each craft page opens on its own dozen, so the pages are not copies of one
// another, and only on finished pieces that are nobody else's characters.
const galleryPage = computed(() => Math.max(1, [...BEADWORK_IDS, 'cross'].indexOf(props.craft.id) + 1))
const next = computed(() => NEXT[props.craft.id])
</script>

<template>
  <section class="section">
    <div class="wrap">
      <h2>How it works</h2>
      <ol class="steps">
        <li v-for="s in craft.steps" :key="s.title"><h3>{{ s.title }}</h3><p>{{ s.text }}</p></li>
      </ol>
    </div>
  </section>

  <WorkedExample v-if="example" :spec="example" :brand="getBrand(craft.palettes[0]!)" :craft="craft" :label="craft.id === 'friendship' ? 'friendship bracelet pattern' : `${craft.name.toLowerCase()} pattern`" />

  <section class="section">
    <div class="wrap">
      <h2>Start from a ready-made pattern</h2>
      <PatternGallery :filter="{pick: 1, page: galleryPage}" :page-size="12" :craft="craft.id" />
      <p class="stack-top"><NuxtLink to="/patterns" class="btn">See all patterns<Icon name="arrow-right" /></NuxtLink></p>
    </div>
  </section>

  <section class="section">
    <div class="wrap">
      <h2>Frequently asked questions</h2>
      <div class="faq">
        <details v-for="f in craft.faq" :key="f.q">
          <summary>{{ f.q }}</summary>
          <p>{{ f.a }}</p>
        </details>
      </div>
    </div>
  </section>

  <section class="section section-flush">
    <div class="wrap">
      <h2>More beadwork tools</h2>
      <nav class="tags" aria-label="Beadwork tools">
        <NuxtLink v-if="next" :to="next.to" class="tag"><Icon :name="next.icon" />{{ next.label }}</NuxtLink>
        <NuxtLink v-for="c in others" :key="c.id" :to="`/${c.slug}`" class="tag"><Icon :name="c.icon" />{{ c.title }}</NuxtLink>
        <NuxtLink to="/bead-letters" class="tag"><Icon name="text" />Bead letters</NuxtLink>
        <NuxtLink to="/" class="tag"><Icon name="bead" />Fuse bead pattern maker</NuxtLink>
      </nav>
    </div>
  </section>
</template>
