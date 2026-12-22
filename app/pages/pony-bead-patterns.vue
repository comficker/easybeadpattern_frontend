<script setup lang="ts">
import {ideaBySlug} from '~/helper/ideas'

const page = ideaBySlug('pony-bead-patterns')!
</script>

<template>
  <IdeasPage :page="page" />
</template>
