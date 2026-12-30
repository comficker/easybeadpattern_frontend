<script setup lang="ts">
import type {PatternFilter} from '~/composables/useApi'

// A fixed, unpaginated strip of patterns (home page, "more like this").
const props = defineProps<{ filter?: PatternFilter; pageSize?: number; craft?: string }>()
const filter = computed(() => ({...props.filter, page_size: props.pageSize ?? 12}))
const key = Object.entries(props.filter || {}).map(([k, v]) => `${k}:${v}`).join('-') || 'latest'
const {data, error} = await usePatterns(`strip-${key}`, filter)
</script>

<template>
  <PatternGrid v-if="data?.results?.length" :items="data.results" :craft="craft" />
  <!-- Not "no patterns": the library could not be read just now. The page around it still stands. -->
  <p v-else-if="error" class="muted">The pattern library is taking a break. Try again in a minute.</p>
  <p v-else class="muted">No patterns here yet. Make one from an image on the <NuxtLink to="/">maker</NuxtLink>.</p>
</template>
