<script setup lang="ts">
// Rules shared by every product: ops/feedback/README.md. The words and the
// email go to our server only: never to analytics, storage or the address.
const {from, locale, text: t} = useFeedback()
const route = useRoute()
const dlg = ref<HTMLDialogElement>()

// Kept while the page is open, so closing the form or a failed send loses nothing.
const words = ref('')
const email = ref('')
const busy = ref(false)
const sent = ref(false)
const error = ref<'' | 'errEmpty' | 'errEmail' | 'errLimit' | 'errFailed'>('')

watch(from, v => {
    if (!v) { dlg.value?.close(); return }
    sent.value = false
    error.value = ''
    dlg.value?.showModal()
})

async function send() {
    if (busy.value) return
    if (!words.value.trim()) { error.value = 'errEmpty'; return }
    const trigger = from.value || 'footer'
    busy.value = true
    error.value = ''
    try {
        await $fetch('/feedback/', {
            baseURL: apiBase(), method: 'POST', timeout: 20000,
            body: {
                app: 'easybeadpattern', rating: '', text: words.value.trim(), email: email.value.trim(),
                context: {trigger, route: route.path, platform: 'web', locale: locale.value},
            },
        })
        sent.value = true
        words.value = ''
        email.value = ''
        track('feedback_sent', {trigger})
    } catch (e: any) {
        error.value = e?.data?.[0] === 'EMAIL_INVALID' ? 'errEmail' : e?.statusCode === 429 ? 'errLimit' : 'errFailed'
    } finally {
        busy.value = false
    }
}
</script>

<template>
  <dialog ref="dlg" class="dialog dialog-narrow" :aria-label="t.title" @close="from = ''">
    <header class="dialog-head">
      <h2>{{ t.title }}</h2>
      <button type="button" class="btn btn-small btn-icon" :aria-label="t.close" :title="t.close" @click="from = ''"><Icon name="close" /></button>
    </header>

    <div v-if="sent" class="dialog-body">
      <p role="status"><Icon name="tick" class="ok-ic" /> {{ t.thanks }}</p>
      <div class="dialog-actions"><button type="button" class="btn" @click="from = ''">{{ t.close }}</button></div>
    </div>

    <form v-else class="dialog-body" novalidate @submit.prevent="send">
      <div class="field">
        <label for="fb-text">{{ t.text }}</label>
        <textarea id="fb-text" v-model="words" rows="4" maxlength="2000" :aria-invalid="error === 'errEmpty'" />
      </div>
      <div class="field">
        <label for="fb-email">{{ t.email }}</label>
        <input id="fb-email" v-model="email" type="email" maxlength="254" autocomplete="email" aria-describedby="fb-note" :aria-invalid="error === 'errEmail'">
        <p id="fb-note" class="muted small">{{ t.emailNote }}</p>
      </div>
      <p v-if="error" class="error" role="alert">{{ t[error] }}</p>
      <div class="dialog-actions">
        <button class="btn btn-primary" type="submit" :disabled="busy">{{ busy ? t.sending : t.send }}</button>
      </div>
    </form>
  </dialog>
</template>
