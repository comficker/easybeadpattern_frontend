<script setup lang="ts">
import {ideaBySlug} from '~/helper/ideas'

const page = ideaBySlug('hama-bead-ideas')!
</script>

<template>
  <IdeasPage :page="page" />
</template>
