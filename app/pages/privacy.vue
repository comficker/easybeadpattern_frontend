<script setup lang="ts">
useSeo({
    title: 'Privacy policy',
    description: 'What EasyBeadPattern collects, why, who else sees it, how long it is kept, and how to see, change or delete your data.',
    path: '/privacy',
    jsonLd: [ldBreadcrumbs([{name: 'Home', path: '/'}, {name: 'Privacy policy'}])],
})
const consentOpen = useState('consent-open', () => false)
</script>

<template>
  <article class="section section-first">
    <div class="wrap">
      <div class="prose guide">
        <h1>Privacy policy</h1>
        <p class="lead">Last updated 30 December 2026. EasyBeadPattern.com is run by Ninosaur, a small studio that also makes SimplePixelArt.com.</p>

        <section>
          <h2>Your images stay in your browser</h2>
          <p>When you turn a photo or picture into a pattern, the image is read and converted on your own device. It is never uploaded to our server. The converter keeps your last image, settings and edits in your browser's local storage so they are still there when you come back; clearing the site's data in your browser removes them.</p>
          <p>Other things kept only in your browser: the bead colours you mark as owned, your progress in build mode, and your cookie choice.</p>
        </section>

        <section>
          <h2>Accounts and saved patterns</h2>
          <p>You can use every tool without an account. If you sign in with Google, our server (touch.ninosaur.com) receives your name, email address and Google account ID from Google and creates an account; the sign-in tokens are kept in two cookies on this site.</p>
          <p>When you save a pattern, we store the bead grid (positions and colours, not your original image), the name, description and tags you typed, and the bead brand and craft. A saved pattern is private to your account until you tick "Share in the pattern library". Shared patterns are reviewed before they appear, then become public on EasyBeadPattern.com and in the same shared library on our other sites, such as SimplePixelArt.com.</p>
        </section>

        <section>
          <h2>Feedback</h2>
          <p>When you send feedback, we store what you wrote, the page you sent it from and the page's language. Leaving your email address is optional. We use it only to reply to your feedback, for example to thank you or to tell you when something is fixed. To have it deleted, write to <a href="mailto:hello@easybeadpattern.com">hello@easybeadpattern.com</a>.</p>
        </section>

        <section>
          <h2>Analytics</h2>
          <p>We use Google Analytics (through Firebase) to count visits and see which tools, brands and downloads are used. It records pages viewed, the events we send (for example "downloaded a PDF"), your approximate location, device and browser. We do not send your images, patterns, feedback, name or email to it.</p>
          <p>In the EEA, the UK and Switzerland, analytics cookies are off until you accept them; before that, Google only receives cookieless signals that cannot be tied to you. Elsewhere they are on by default. Bots and automated browsers are not counted.</p>
          <p><button type="button" class="btn btn-small" @click="consentOpen = true">Change cookie settings</button></p>
          <p>This site shows no ads.</p>
        </section>

        <section>
          <h2>Who else handles your data</h2>
          <ul>
            <li>Google: sign-in, and Google Analytics / Firebase as described above.</li>
            <li>Our hosting provider, which runs the server for the site and the account database.</li>
          </ul>
          <p>We do not sell your data or share it for advertising.</p>
        </section>

        <section>
          <h2>How long we keep it</h2>
          <p>Account data and saved patterns are kept until you delete them or ask us to delete your account. Google Analytics deletes event data after the retention period set in our Google Analytics property. Like any website, our web server also keeps standard access logs (IP address, page requested, browser) for security and troubleshooting.</p>
        </section>

        <section>
          <h2>Your rights</h2>
          <p>Wherever you live, and in particular under the GDPR and UK GDPR, you can ask to see the data we hold about you, correct it, delete it, or get a copy, and you can withdraw consent to analytics at any time with the button above. You can delete any saved pattern yourself on <NuxtLink to="/my-patterns">My patterns</NuxtLink>. To delete your whole account, follow <a href="https://ninosaur.com/delete-account" target="_blank" rel="noopener">ninosaur.com/delete-account</a>; we act on requests within 30 days. You can also complain to your local data protection authority.</p>
        </section>

        <section>
          <h2>Children</h2>
          <p>The tools need no account and collect nothing personal unless you choose to leave an email address with feedback. Accounts are not meant for children under 13 (under 16 in the EEA) without a parent's permission.</p>
        </section>

        <section>
          <h2>Contact</h2>
          <p>Questions about privacy: <a href="https://ninosaur.com/contact" target="_blank" rel="noopener">ninosaur.com/contact</a>. If this policy changes, the date at the top changes with it.</p>
        </section>
      </div>
    </div>
  </article>
</template>
