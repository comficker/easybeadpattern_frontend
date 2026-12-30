<script setup lang="ts">
import type {IdeaPage, IdeaSection} from '~/helper/ideas'
import type {PatternPage} from '~/composables/useApi'

const props = defineProps<{ page: IdeaPage }>()
const p = props.page

const query = (s: IdeaSection) => ({pick: 1, page_size: 8, ...(s.tag ? {tag: s.tag} : {}), ...(s.level ? {level: s.level} : {}), ...(s.sort ? {sort: s.sort} : {})})
const fetched = await Promise.all(p.sections.map((s, i) =>
    useFetch<PatternPage>('/api/patterns', {query: query(s), key: `ideas-${p.slug}-${i}`})))
assertLoaded(...fetched.map(r => r.error.value))
const results = fetched.map(r => r.data)
// Themes with too few finished pieces are dropped rather than shown thin.
const sections = computed(() => p.sections
    .map((s, i) => ({...s, data: results[i]!.value}))
    .filter(s => (s.data?.results.length ?? 0) >= 4))
const more = (s: IdeaSection) => (s.tag ? `/patterns/tag/${s.tag}` : s.level ? `/patterns/level/${s.level}` : '/patterns')
const moreLabel = (s: IdeaSection) => (s.tag ? `All ${s.title.toLowerCase()} bead patterns` : s.level ? `All ${s.level} bead patterns` : 'All bead patterns')
const first = computed(() => sections.value[0]?.data?.results[0])

useSeo({
    title: p.metaTitle,
    description: p.metaDescription,
    path: `/${p.slug}`,
    image: first.value ? artThumb(first.value, 'art-social') : undefined,
    type: 'article',
    jsonLd: [
        ldItemList(sections.value.flatMap(s => (s.data?.results ?? []).slice(0, 4)).map(a => ({name: `${patternName(a)} bead pattern`, path: `/patterns/${a.id_string}`, image: artThumb(a, 'art-social')}))),
        ldFaq(p.faq),
        ldBreadcrumbs([{name: 'Patterns', path: '/patterns'}, {name: p.h1}]),
    ],
})
</script>

<template>
  <section class="section section-first">
    <div class="wrap">
      <p class="crumbs"><NuxtLink to="/patterns">Patterns</NuxtLink> / {{ p.h1 }}</p>
      <h1>{{ p.h1 }}</h1>
      <p class="listing-intro">{{ p.intro }}</p>
      <nav class="tags" aria-label="Themes">
        <a v-for="s in sections" :key="s.title" :href="`#${s.title.toLowerCase().replace(/[^a-z0-9]+/g, '-')}`" class="tag">{{ s.title }}</a>
      </nav>
    </div>
  </section>
  <section v-for="s in sections" :id="s.title.toLowerCase().replace(/[^a-z0-9]+/g, '-')" :key="s.title" class="section section-flush">
    <div class="wrap">
      <h2>{{ s.title }}</h2>
      <p class="listing-intro">
        {{ s.text }}
        <NuxtLink :to="more(s)">{{ moreLabel(s) }}</NuxtLink>
      </p>
      <PatternGrid :items="s.data!.results" :craft="p.craft" />
    </div>
  </section>
  <section class="section">
    <div class="wrap">
      <h2>Your own idea</h2>
      <p class="listing-intro">Have a picture in mind? Any photo or drawing can become the next pattern, matched to real bead colours.</p>
      <NuxtLink :to="p.maker.to" class="btn btn-primary"><Icon name="magic" />{{ p.maker.label }}</NuxtLink>
    </div>
  </section>
  <section class="section section-flush">
    <div class="wrap">
      <h2>Questions</h2>
      <div class="faq">
        <details v-for="f in p.faq" :key="f.q"><summary>{{ f.q }}</summary><p>{{ f.a }}</p></details>
      </div>
    </div>
  </section>
</template>
