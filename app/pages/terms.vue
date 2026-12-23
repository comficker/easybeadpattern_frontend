<script setup lang="ts">
useSeo({
    title: 'Terms of use',
    description: 'The rules for using EasyBeadPattern: the free tools, your account, the patterns you share and who owns them.',
    path: '/terms',
    jsonLd: [ldBreadcrumbs([{name: 'Home', path: '/'}, {name: 'Terms of use'}])],
})
</script>

<template>
  <article class="section section-first">
    <div class="wrap">
      <div class="prose guide">
        <h1>Terms of use</h1>
        <p class="lead">Last updated 22 December 2026. By using EasyBeadPattern.com you agree to these terms. If you don't agree, please don't use the site.</p>

        <section>
          <h2>The tools</h2>
          <p>The pattern makers, designer, bead letters and colour charts are free to use, with or without an account. Patterns, PNGs and PDFs you make from your own pictures are yours to use, print, sell or give away. Bead colour matches are a best guess from published colour data: real beads vary by batch and screen, so check before you buy in bulk. The site is provided as is, without any warranty, and we may change or stop any feature.</p>
        </section>

        <section>
          <h2>Your account</h2>
          <p>You sign in with Google. Keep your account to yourself; you are responsible for what is saved and shared from it. We may suspend or remove accounts that break these terms.</p>
        </section>

        <section>
          <h2>Patterns you share</h2>
          <p>You keep the copyright in patterns you make and save. When you tick "Share in the pattern library", you give Ninosaur a worldwide, free, non-exclusive licence to host, display, resize and convert that pattern (for example into other bead brands, crafts, thumbnails and printable sheets) on EasyBeadPattern.com and our other sites that read the same library, such as SimplePixelArt.com, and to show it in listings and search results. This licence ends when you delete the pattern, apart from copies already cached or downloaded by others.</p>
          <p>Other visitors may view the pattern and make it for their own personal use. Anything beyond that, such as selling copies of your pattern or kits, needs your permission, unless you published the picture under an open licence on SimplePixelArt, in which case that licence (shown on the pattern page) applies.</p>
          <p>Only share work you made yourself or have the right to share. Shared patterns are reviewed before they appear, and we may decline or remove any of them.</p>
        </section>

        <section>
          <h2>Don't</h2>
          <ul>
            <li>Share patterns that copy someone else's work without permission, including characters, logos and brands you don't own.</li>
            <li>Share hateful, sexual, violent or otherwise harmful content, or personal information about other people.</li>
            <li>Scrape the site in bulk, overload it, or try to get around how it works.</li>
          </ul>
        </section>

        <section>
          <h2>Copyright complaints</h2>
          <p>If a pattern here infringes your copyright, see our <NuxtLink to="/dmca" target="_blank" rel="noopener">DMCA policy</NuxtLink>.</p>
        </section>

        <section>
          <h2>Trademarks</h2>
          <p>Perler, Hama, Artkal, Nabbi, MARD, DMC, Miyuki and Toho are trademarks of their owners. EasyBeadPattern is not affiliated with or endorsed by them.</p>
        </section>

        <section>
          <h2>Liability</h2>
          <p>To the extent the law allows, Ninosaur is not liable for indirect or consequential losses from using the site, and our total liability is limited to the amount you paid us, which for a free site is nothing. Nothing here limits rights you have as a consumer that cannot be limited by law.</p>
        </section>

        <section>
          <h2>Changes and contact</h2>
          <p>We may update these terms; the date at the top shows the latest version. Questions: <a href="https://ninosaur.com/contact" target="_blank" rel="noopener">ninosaur.com/contact</a>. See also our <NuxtLink to="/privacy" target="_blank" rel="noopener">privacy policy</NuxtLink>.</p>
        </section>
      </div>
    </div>
  </article>
</template>
