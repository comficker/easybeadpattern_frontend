<script setup lang="ts">
useSeo({
    title: 'DMCA policy',
    description: 'How to report a bead pattern on EasyBeadPattern that infringes your copyright, and how to send a counter-notice.',
    path: '/dmca',
    jsonLd: [ldBreadcrumbs([{name: 'Home', path: '/'}, {name: 'DMCA policy'}])],
})
</script>

<template>
  <article class="section section-first">
    <div class="wrap">
      <div class="prose guide">
        <h1>DMCA policy</h1>
        <p class="lead">Last updated 22 December 2026. Patterns in our library are shared by users. If one of them copies your work, tell us and we will take it down.</p>

        <section>
          <h2>Sending a takedown notice</h2>
          <p>Send your notice through <a href="https://ninosaur.com/contact" target="_blank" rel="noopener">ninosaur.com/contact</a> with "DMCA takedown" in the subject. Please include:</p>
          <ul>
            <li>Your physical or electronic signature, as the copyright owner or someone allowed to act for them.</li>
            <li>The work you say is copied.</li>
            <li>The exact URL of each pattern on EasyBeadPattern.com.</li>
            <li>Your name, postal address, phone number and email address.</li>
            <li>A statement that you believe in good faith the use is not authorised by the owner, its agent or the law.</li>
            <li>A statement, under penalty of perjury, that the notice is accurate and that you are the owner or authorised to act for them.</li>
          </ul>
        </section>

        <section>
          <h2>What happens next</h2>
          <p>We review valid notices within 5 business days, remove or disable the pattern if the notice meets the requirements, and tell the user who shared it. Removing a pattern from the shared library also removes it from our other sites that show the same library.</p>
        </section>

        <section>
          <h2>Counter-notice</h2>
          <p>If your pattern was removed and you believe that was a mistake, send a counter-notice the same way, including:</p>
          <ul>
            <li>Your physical or electronic signature.</li>
            <li>The pattern that was removed and the URL where it appeared.</li>
            <li>A statement, under penalty of perjury, that you believe in good faith it was removed by mistake or misidentification.</li>
            <li>Your name, address and phone number, and your consent to the jurisdiction of the federal court for your address (or, outside the US, any court where we can be found).</li>
          </ul>
        </section>

        <section>
          <h2>Repeat infringers</h2>
          <p>Accounts that receive repeated valid notices are closed.</p>
        </section>

        <section>
          <h2>False claims</h2>
          <p>Knowingly sending a false notice or counter-notice can make you liable for damages under 17 U.S.C. § 512(f). Only send one if you own the work or are authorised to act for the owner.</p>
          <p>See also our <NuxtLink to="/terms" target="_blank" rel="noopener">terms of use</NuxtLink>.</p>
        </section>
      </div>
    </div>
  </article>
</template>
