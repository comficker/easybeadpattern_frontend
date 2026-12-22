<script setup lang="ts">
import {ideaBySlug} from '~/helper/ideas'

const page = ideaBySlug('perler-bead-ideas')!
</script>

<template>
  <IdeasPage :page="page" />
</template>
