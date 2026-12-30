<script setup lang="ts">
import {LETTER_FACTS, letterPath, wordFacts} from '~/helper/beads/example'
import {alternatesFor} from '~/helper/i18n/pages'

// Planning numbers, worked out from the font the tool draws with.
const WORDS = ['MIA', 'EMMA', 'OLIVIA', 'BEST FRIENDS', 'HAPPY BIRTHDAY'].map(wordFacts)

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
        <h2>Bead letter chart, A to Z and 0 to 9</h2>
        <p class="listing-intro">Every letter is 7 beads tall. Under each one: how many beads wide it is, and how many beads it takes.</p>
        <ul class="letter-chart">
          <li v-for="l in LETTER_FACTS" :key="l.ch">
            <svg :viewBox="`0 0 ${l.width} 7`" role="img" :aria-label="`Letter ${l.ch} in beads`"><path :d="letterPath(l.ch)" /></svg>
            <span><strong>{{ l.ch }}</strong> {{ l.width }} wide, {{ l.beads }} beads</span>
          </li>
        </ul>
      </div>
    </section>
    <section class="section">
      <div class="wrap">
        <h2>How many beads does a name take?</h2>
        <p class="listing-intro">With one bead between letters and a border of one bead all round. A pegboard is 29 pegs across, so longer names run over two boards or go on two lines.</p>
        <div class="fact-table-wrap">
          <table class="fact-table">
            <thead><tr><th scope="col">Name</th><th scope="col">Beads wide</th><th scope="col">Letter beads</th><th scope="col">All beads with background</th><th scope="col">Pegboards</th><th scope="col">Width in 5 mm beads</th></tr></thead>
            <tbody><tr v-for="w in WORDS" :key="w.text"><td>{{ w.text }}</td><td>{{ w.width + 2 }}</td><td>{{ w.letters }}</td><td>{{ w.full }}</td><td>{{ w.boards }}</td><td>{{ w.cm }}</td></tr></tbody>
          </table>
        </div>
      </div>
    </section>
    <section class="section">
      <div class="wrap">
        <h2>Three ways to use bead letters</h2>
        <ol class="steps">
          <li><h3>Kandi name cuff</h3><p>Leave "Make it as" on Kandi, set the border to 1 and string the 9 rows from the written list. <NuxtLink to="/kandi-pattern-maker">Kandi pattern maker</NuxtLink>.</p></li>
          <li><h3>Perler name tag</h3><p>Switch to Fuse beads and pick your brand. Up to 4 letters fit across one large board; put a longer name on two lines. <NuxtLink to="/perler-bead-pattern-maker">Perler bead pattern maker</NuxtLink>.</p></li>
          <li><h3>Friendship bracelet word</h3><p>Switch to Friendship bracelet for DMC floss. The word runs along the bracelet, so the 9 rows become its width. <NuxtLink to="/friendship-bracelet-pattern-maker">Friendship bracelet pattern maker</NuxtLink>.</p></li>
        </ol>
      </div>
    </section>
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
