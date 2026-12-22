<script setup lang="ts">
import {alternatesFor} from '~/helper/i18n/pages'

const LETTER_FAQ = [
    {q: 'Which characters work?', a: "A to Z, 0 to 9, spaces and ! ? . , ' : - + &. Type <3 for a heart. Accented letters become the plain letter; other characters are left out."},
    {q: 'Can I use it for Perler beads or friendship bracelets?', a: 'Yes. Change "Make it as" to fuse beads, bead loom, friendship bracelet or any other craft, and the colours are matched to that craft\'s beads or floss.'},
    {q: 'How long will my word be?', a: 'Most letters are 5 beads wide plus the space you choose, so a 4-letter word with 1 bead between letters is about 23 beads long, plus the border.'},
]
const seoDesc = 'Type a name or word and get it as a 7-bead-tall letter pattern for kandi cuffs, Perler and Hama pegboards or friendship bracelets. Free, with counts.'
useSeo({
    title: 'Bead letters: words as bead patterns',
    description: seoDesc,
    path: '/bead-letters',
    alternates: alternatesFor('/bead-letters'),
    image: '/og/letters.png',
    jsonLd: [ldTool('Bead letter generator', seoDesc, '/bead-letters'), ldFaq(LETTER_FAQ)],
})
</script>

<template>
  <div>
    <section class="hero">
      <div class="wrap">
        <p class="crumbs"><NuxtLink to="/beadwork">Beadwork</NuxtLink> / Bead letters</p>
        <h1>Bead letters</h1>
        <p>Type a name or a word and get it as a bead pattern, 7 beads tall. Make it for kandi, pegboards, loom or a friendship bracelet.</p>
      </div>
    </section>
    <div class="wrap">
      <LettersTool />
    </div>
    <section class="section">
      <div class="wrap">
        <h2>Frequently asked questions</h2>
        <div class="faq">
          <details v-for="f in LETTER_FAQ" :key="f.q"><summary>{{ f.q }}</summary><p>{{ f.a }}</p></details>
        </div>
      </div>
    </section>
  </div>
</template>
