// Firebase loads after the page is idle, so it never competes with the first
// paint, and only once the bot gate opens (utils/botGate.ts).
import {cleanUrl} from '~/helper/clean-url'

export default defineNuxtPlugin(nuxtApp => {
    // ?analytics_debug forces analytics on (for testing bots or dev builds).
    if (import.meta.dev && !/[?&]analytics_debug\b/.test(location.search)) return
    const gate = gateFor()
    if (gate === 'never') return
    const router = useRouter()
    const pageView = () => track('page_view', {page_location: cleanUrl(location.href), page_title: document.title})

    // Not before the page has mounted: /auth/callback first cuts the tokens from its URL.
    const mounted = new Promise<void>(resolve => nuxtApp.hook('app:mounted', () => {
        // GA's own first page_view is off (initAnalytics), so every view is sent
        // here. Views made while the gate is shut wait in track()'s queue. Leave
        // "browser history events" off in GA, or they double.
        pageView()
        let last = location.pathname
        router.afterEach(to => {
            if (to.path === last) return
            last = to.path
            // After the new title is set.
            setTimeout(pageView, 300)
        })
        resolve()
    }))

    const start = () => { initAnalytics().catch(() => {}) }
    const idle = () => ('requestIdleCallback' in window ? requestIdleCallback(start, {timeout: 4000}) : setTimeout(start, 2000))
    whenHuman(() => mounted.then(() => {
        if (document.readyState === 'complete') idle()
        else window.addEventListener('load', idle, {once: true})
    }), gate)
})
