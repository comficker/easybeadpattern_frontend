// Firebase loads after the page is idle, so it never competes with the first paint.
import {cleanUrl} from '~/helper/clean-url'

export default defineNuxtPlugin(nuxtApp => {
    // ?analytics_debug forces analytics on (for testing bots or dev builds).
    const force = /[?&]analytics_debug\b/.test(location.search)
    if (import.meta.dev && !force) return
    // Crawlers and headless browsers run JS too; keep them out of the numbers (the site still serves them).
    const bot =
        navigator.webdriver ||
        /bot|crawl|spider|slurp|headless|lighthouse|chrome-lighthouse|pagespeed|gtmetrix|pingdom|prerender|phantom|puppeteer|playwright|python|curl|wget|node-fetch|axios|scrapy|httpclient|preview|monitor|scanner|scan/i.test(navigator.userAgent)
    if (bot && !force) return
    // GA sends page_view for the first load only, so each later path change
    // sends its own. Leave "browser history events" off in GA, or they double.
    const router = useRouter()
    const start = () => initAnalytics().then(() => {
        let last = location.pathname
        router.afterEach(to => {
            if (to.path === last) return
            last = to.path
            // After the new title is set.
            setTimeout(() => track('page_view', {page_location: cleanUrl(location.href), page_title: document.title}), 300)
        })
    }).catch(() => {})
    const idle = () => ('requestIdleCallback' in window ? requestIdleCallback(start, {timeout: 4000}) : setTimeout(start, 2000))
    // Not before the page has mounted: /auth/callback first cuts the tokens from its URL.
    nuxtApp.hook('app:mounted', () => {
        if (document.readyState === 'complete') idle()
        else window.addEventListener('load', idle, {once: true})
    })
})
