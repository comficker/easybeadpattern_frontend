<script setup lang="ts">
import {ideaBySlug} from '~/helper/ideas'

const page = ideaBySlug('kandi-bracelet-ideas')!
</script>

<template>
  <IdeasPage :page="page" />
</template>
