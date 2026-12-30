<script setup lang="ts">
import type {Brand} from '~/helper/beads/brands'
import {foldAccents, normalise, textToSource} from '~/helper/beads/font'
import {nearestBead, type SourceGrid} from '~/helper/beads/pattern'
import {hexToRgb} from '~/helper/color'
import {LETTERS_EN, type LettersText} from '~/helper/letters-text'
import type {CraftId} from '~/helper/beads/crafts'

// The bead letters tool: text in, a letter pattern out, for any craft.
// Shared by /bead-letters and its translations, which pass their own labels.
// Translated pages only offer fuse beads, so they turn the craft picker off.
const props = withDefaults(defineProps<{ t?: LettersText; craft?: CraftId; craftSwitch?: boolean }>(), {t: () => LETTERS_EN, craft: 'kandi', craftSwitch: true})

// What the user asked for; `letter` / `background` are those snapped to a real
// bead of the current palette, so the picker and the pattern always agree.
const KEY = 'bap:letters'
const EXAMPLES = props.t.examples
const text = ref(props.t.examples[0]!)
const wish = reactive({letter: '#E8489B', background: '#FFFFFF' as string | null})
const letter = ref('#E8489B')
const background = ref<string | null>('#FFFFFF')
const spacing = ref(1)
const padding = ref(1)
const brand = shallowRef<Brand | null>(null)

function snap() {
    const b = brand.value
    if (!b) return
    letter.value = b.beads[nearestBead(b, wish.letter)]!.hex
    background.value = wish.background ? b.beads[nearestBead(b, wish.background)]!.hex : null
}
function onPalette(b: Brand) { brand.value = b; snap() }
function setLetter(hex: string | null) { if (hex) { wish.letter = hex; letter.value = hex } }
function setBackground(hex: string | null) { wish.background = hex; background.value = hex }
function swapColours() {
    if (!background.value) return
    const l = letter.value
    setLetter(background.value)
    setBackground(l)
}

// Characters the font has no glyph for, shown so they don't vanish silently.
const dropped = computed(() => {
    const kept = new Set(normalise(text.value))
    return [...new Set(foldAccents(text.value).replace(/<3/g, '').split(''))].filter(c => c.trim() && !kept.has(c))
})
const letters = computed(() => normalise(text.value).replace(/\s/g, '').length)

// One event per visit, once the visitor's own text has settled. The text
// itself is never sent.
let typed: ReturnType<typeof setTimeout> | undefined
let made = false
function onType() {
    clearTimeout(typed)
    if (made) return
    typed = setTimeout(() => {
        if (!letters.value || !brand.value) return
        made = true
        track('create_pattern', {method: 'letters', brand: brand.value.id})
    }, 1500)
}
onBeforeUnmount(() => clearTimeout(typed))

// An empty board while nothing is typed, so the controls stay in place.
const blank: SourceGrid = {width: 23, height: 9, cells: new Array(23 * 9).fill(null)}
const source = computed(() => textToSource({
    text: text.value,
    letter: hexToRgb(letter.value),
    background: background.value ? hexToRgb(background.value) : null,
    spacing: spacing.value,
    padding: background.value ? padding.value : 0,
}) ?? blank)

onMounted(() => {
    try {
        const s = JSON.parse(localStorage.getItem(KEY) || 'null')
        if (s) {
            text.value = s.text ?? text.value
            Object.assign(wish, s.wish || {})
            spacing.value = s.spacing ?? 1
            padding.value = s.padding ?? 1
            snap()
        }
    } catch { /* first visit */ }
})
watch([text, () => ({...wish}), spacing, padding], () => {
    try { localStorage.setItem(KEY, JSON.stringify({text: text.value, wish, spacing: spacing.value, padding: padding.value})) } catch { /* private mode */ }
})
</script>

<template>
  <PatternWorkbench :source="source" :initial-craft="craft" :craft-switch="craftSwitch" :title="text.replace(/\s+/g, ' ').trim() || t.fallbackTitle" @palette="onPalette">
        <template #controls="{brand: b}">
          <div class="field letters-text">
            <label for="lt">{{ t.text }} <output>{{ t.count(letters) }}</output></label>
            <textarea id="lt" v-model="text" rows="2" maxlength="60" spellcheck="false" autocomplete="off" :placeholder="t.placeholder" @input="onType" />
            <p class="muted small">{{ t.hint }}</p>
            <p v-if="dropped.length" class="error small">{{ t.leftOut }} {{ dropped.join(' ') }}</p>
            <div class="tags" role="group" :aria-label="t.examplesLabel">
              <button v-for="ex in EXAMPLES" :key="ex" type="button" class="tag" :aria-pressed="text === ex" @click="text = ex">{{ ex.replace('\n', ' / ') }}</button>
            </div>
          </div>

          <div class="field">
            <span class="label">{{ t.colours }}
              <button type="button" class="btn btn-small btn-icon" :disabled="!background" :title="t.swap" :aria-label="t.swap" @click="swapColours"><Icon name="swap" /></button>
            </span>
            <BeadColorPick :model-value="letter" :label="t.letters" :brand="b" @update:model-value="setLetter" />
            <BeadColorPick :model-value="background" :label="t.background" :brand="b" allow-none @update:model-value="setBackground" />
          </div>

          <div class="field">
            <span class="label">{{ t.spacing }}</span>
            <div class="seg" role="group" :aria-label="t.spacing">
              <button v-for="n in [0, 1, 2]" :key="n" type="button" :aria-pressed="spacing === n" @click="spacing = n">{{ n }}</button>
            </div>
          </div>
          <div v-if="background" class="field">
            <span class="label">{{ t.border }}</span>
            <div class="seg" role="group" :aria-label="t.border">
              <button v-for="n in [0, 1, 2, 3]" :key="n" type="button" :aria-pressed="padding === n" @click="padding = n">{{ n }}</button>
            </div>
          </div>
          <hr class="side-rule">
        </template>
      </PatternWorkbench>
</template>
