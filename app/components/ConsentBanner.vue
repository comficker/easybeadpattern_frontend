<script setup lang="ts">
// Asks for analytics consent in the EEA, the UK and Switzerland only. Firebase
// starts with the right default (utils/analytics.ts); this only records the
// answer. The footer's "Cookie settings" opens it again anywhere.
import {asksForConsent, saveChoice, savedChoice} from '~/helper/consent'
import {isLocale} from '~/helper/i18n/locales'
import {CONSENT_TEXT} from '~/helper/consent-text'

const open = useState('consent-open', () => false)
const route = useRoute()
const t = computed(() => {
    const seg = route.path.split('/')[1]
    return CONSENT_TEXT[isLocale(seg) ? seg : 'en']
})

function choose(granted: boolean) {
    saveChoice(granted ? 'accepted' : 'rejected')
    setAnalyticsConsent(granted)
    open.value = false
}

onMounted(() => {
    // A Google consent message (TCF) would already be asking: don't ask twice.
    if ((window as any).__tcfapi) return
    if (!savedChoice() && asksForConsent()) open.value = true
})
</script>

<template>
  <div v-if="open" class="consent" role="dialog" aria-live="polite" :aria-label="t.title">
    <p><strong>{{ t.title }}.</strong> {{ t.body }} <NuxtLink to="/privacy" target="_blank" rel="noopener">{{ t.privacy }}</NuxtLink></p>
    <div class="consent-actions">
      <button type="button" class="btn btn-small" @click="choose(false)">{{ t.reject }}</button>
      <button type="button" class="btn btn-small" @click="choose(true)">{{ t.accept }}</button>
    </div>
  </div>
</template>
