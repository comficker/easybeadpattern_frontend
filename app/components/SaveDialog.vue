<script setup lang="ts">
// Save a pattern to the shared library as the signed-in user. The first save
// creates an art; later saves from the same bench update it. Sharing asks the
// backend to publish, which sends it to review for anyone but staff.
import type {Brand} from '~/helper/beads/brands'
import type {Craft} from '~/helper/beads/crafts'
import type {BeadGrid} from '~/helper/beads/pattern'
import {gridToArt} from '~/helper/beads/share'

const props = defineProps<{ grid: BeadGrid; brand: Brand; craft: Craft; title: string; saveKey?: string }>()
const open = defineModel<boolean>('open', {default: false})
const dlg = ref<HTMLDialogElement>()
const {user, request, signInUrl} = useAuth()
const route = useRoute()
const t = useBench()
const sv = t.saveDialog

const name = ref(props.title)
const desc = ref('')
const tags = ref('')
const share = ref(false)
const busy = ref(false)
const error = ref('')
const result = ref<{ id_string: string; status: string } | null>(null)

const KEY = computed(() => (props.saveKey ? `bap:saved:${props.saveKey}` : ''))
function savedRef(): { id: number; name?: string; desc?: string; tags?: string; share?: boolean } | null {
    try { return KEY.value ? JSON.parse(localStorage.getItem(KEY.value) || 'null') : null } catch { return null }
}

watch(open, v => {
    if (v) {
        // Saving again: keep what was typed last time.
        const prev = savedRef()
        name.value = prev?.name ?? props.title
        desc.value = prev?.desc ?? ''
        tags.value = prev?.tags ?? ''
        share.value = !!prev?.share
        result.value = null
        error.value = ''
        dlg.value?.showModal()
    } else dlg.value?.close()
})

async function save() {
    if (!name.value.trim()) { error.value = sv.errName; return }
    busy.value = true
    error.value = ''
    const body = {
        ...gridToArt(props.grid, props.brand),
        name: name.value.trim().slice(0, 120),
        desc: desc.value.trim(),
        meta: {origin: 'easybeadpattern', bead: {craft: props.craft.id, palette: props.brand.id}},
    }
    const tagList = tags.value.split(',').map(t => t.trim()).filter(Boolean).slice(0, 8)
    try {
        let art: any = null
        const prev = savedRef()
        if (prev?.id) {
            art = await request(`/coloring/shared-pages/${prev.id}/`, {method: 'PATCH', body}).catch((e: any) => {
                if (e?.statusCode === 404 || e?.statusCode === 403) return null
                throw e
            })
        }
        if (!art) art = await request('/coloring/shared-pages/', {method: 'POST', body: {...body, is_template: true}})
        // Tags and visibility go through the update path.
        const patch: Record<string, unknown> = {}
        if (tagList.length) patch.tags = tagList
        if (share.value) patch.status = 'public'
        if (Object.keys(patch).length) art = await request(`/coloring/shared-pages/${art.id}/`, {method: 'PATCH', body: patch})
        if (KEY.value) {
            localStorage.setItem(KEY.value, JSON.stringify({
                id: art.id, id_string: art.id_string, name: name.value, desc: desc.value, tags: tags.value, share: share.value,
            }))
        }
        result.value = {id_string: art.id_string, status: art.status}
        track('save_pattern', {visibility: share.value ? 'shared' : 'private', craft: props.craft.id, brand: props.brand.id})
    } catch (e: any) {
        error.value = e?.statusCode === 401 ? sv.errSession : sv.errFailed
    } finally {
        busy.value = false
    }
}

const statusText: Record<string, string> = sv.status
</script>

<template>
  <dialog ref="dlg" class="dialog dialog-narrow" :aria-label="sv.title" @close="open = false">
    <header class="dialog-head">
      <h2>{{ sv.title }}</h2>
      <button class="btn btn-small btn-icon" :aria-label="t.inventory.close" :title="t.inventory.close" @click="open = false"><Icon name="close" /></button>
    </header>

    <div v-if="!user" class="dialog-body">
      <p>{{ sv.signIn }}</p>
      <p class="muted small">{{ sv.keptHere }}</p>
      <a :href="signInUrl(route.fullPath)" class="btn btn-primary"><Icon name="login" />{{ sv.google }}</a>
    </div>

    <div v-else-if="result" class="dialog-body">
      <p><Icon name="tick" class="ok-ic" /> {{ statusText[result.status] || sv.saved }}</p>
      <div class="dialog-actions">
        <NuxtLink to="/my-patterns" class="btn btn-primary" @click="open = false"><Icon name="user" />{{ sv.myPatterns }}</NuxtLink>
        <button class="btn" @click="open = false">{{ sv.keepEditing }}</button>
      </div>
    </div>

    <form v-else class="dialog-body" @submit.prevent="save">
      <div class="field">
        <label for="sv-name">{{ sv.name }}</label>
        <input id="sv-name" v-model="name" maxlength="120" required>
      </div>
      <div class="field">
        <label for="sv-desc">{{ sv.description }} <output>{{ sv.optional }}</output></label>
        <textarea id="sv-desc" v-model="desc" rows="2" maxlength="500" />
      </div>
      <div class="field">
        <label for="sv-tags">{{ sv.tags }} <output>{{ sv.commaSep }}</output></label>
        <input id="sv-tags" v-model="tags" :placeholder="sv.tagsHint">
      </div>
      <label class="check"><input v-model="share" type="checkbox"> {{ sv.share }}</label>
      <p v-if="error" class="error" role="alert">{{ error }}</p>
      <div class="dialog-actions">
        <button class="btn btn-primary" type="submit" :disabled="busy"><Icon name="save" />{{ busy ? sv.saving : t.save }}</button>
        <span class="muted small">{{ sv.signedInAs(user.username) }}</span>
      </div>
    </form>
  </dialog>
</template>
