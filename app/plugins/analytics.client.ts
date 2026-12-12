// Firebase loads after the page is idle, so it never competes with the first paint.
export default defineNuxtPlugin(() => {
    // ?analytics_debug forces analytics on (for testing bots or dev builds).
    const force = /[?&]analytics_debug\b/.test(location.search)
    if (import.meta.dev && !force) return
    // Crawlers and headless browsers run JS too; keep them out of the numbers (the site still serves them).
    const bot =
        navigator.webdriver ||
        /bot|crawl|spider|slurp|headless|lighthouse|chrome-lighthouse|pagespeed|gtmetrix|pingdom|prerender|phantom|puppeteer|playwright|python|curl|wget|node-fetch|axios|scrapy|httpclient|preview|monitor|scanner|scan/i.test(navigator.userAgent)
    if (bot && !force) return
    const start = () => initAnalytics().catch(() => {})
    const idle = () => ('requestIdleCallback' in window ? requestIdleCallback(start, {timeout: 4000}) : setTimeout(start, 2000))
    if (document.readyState === 'complete') idle()
    else window.addEventListener('load', idle, {once: true})
})
