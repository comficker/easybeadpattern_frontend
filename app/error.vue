<script setup lang="ts">
import type {NuxtError} from '#app'

// Keeps the header and footer, and so the feedback link, on error pages.
const props = defineProps<{ error: NuxtError }>()
const missing = props.error.statusCode === 404
const title = missing ? 'Page not found' : 'This page is taking a break'
useHead({title: `${title} · EasyBeadPattern`})
</script>

<template>
  <SiteHeader />
  <main>
    <section class="section section-first">
      <div class="wrap narrow-center">
        <h1>{{ title }}</h1>
        <p class="muted">{{ missing ? 'The page may have moved, or the pattern was taken down.' : 'Something on our side did not answer. Try again in a minute.' }}</p>
        <div class="dialog-actions">
          <a href="/" class="btn btn-primary"><Icon name="bead" />Pattern maker</a>
          <a href="/patterns" class="btn"><Icon name="patterns" />Bead patterns</a>
        </div>
      </div>
    </section>
  </main>
  <SiteFooter />
  <FeedbackDialog />
  <ConsentBanner />
</template>
