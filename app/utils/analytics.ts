import {cleanAddressBar, cleanUrl} from '../helper/clean-url'
import {analyticsGranted} from '../helper/consent'

// Firebase (GA4 property G-LV2P7252XL). The web config is public by design.
const firebaseConfig = {
    apiKey: 'AIzaSyB6jLM3okoGPrYvKIFiYIO63E8ew0vKB98',
    authDomain: 'beadpattern-b965c.firebaseapp.com',
    projectId: 'beadpattern-b965c',
    storageBucket: 'beadpattern-b965c.firebasestorage.app',
    messagingSenderId: '165605052422',
    appId: '1:165605052422:web:973d558c25092801aa7387',
    measurementId: 'G-LV2P7252XL',
}

type Params = Record<string, string | number | boolean>
type Log = (name: string, params?: Params) => void

let log: Log | null = null
const queue: [string, Params?][] = []

let applyConsent: ((granted: boolean) => void) | null = null

// Called once from the client plugin, when the bot gate opens. GA's own first
// page view is off: the plugin sends one per route, the first included, because
// the visitor may have moved on by the time GA loads. The consent
// default is set before initializeAnalytics(), so a visitor who has not accepted in
// the EEA/UK/CH sends only cookieless pings (gcs=G100) and gets no _ga cookie.
export async function initAnalytics() {
    const [{initializeApp}, {initializeAnalytics, isSupported, logEvent, setConsent}] = await Promise.all([
        import('firebase/app'), import('firebase/analytics'),
    ])
    if (!(await isSupported())) return
    applyConsent = granted => {
        const s = granted ? 'granted' : 'denied'
        setConsent({analytics_storage: s, ad_storage: s, ad_user_data: s, ad_personalization: s})
    }
    applyConsent(analyticsGranted())
    // Second guard against sign-in tokens: GA reads the address bar and the referrer.
    cleanAddressBar()
    const referrer = cleanUrl(document.referrer)
    const analytics = initializeAnalytics(initializeApp(firebaseConfig), {
        config: {send_page_view: false, ...(referrer === document.referrer ? {} : {page_referrer: referrer})},
    })
    log = (name, params) => logEvent(analytics, name, params)
    for (const [name, params] of queue.splice(0)) log(name, params)
}

// The banner's Accept / Reject. Before Firebase has loaded there is nothing to
// update: initAnalytics() reads the saved choice when it starts.
export function setAnalyticsConsent(granted: boolean) {
    applyConsent?.(granted)
}

// Safe to call anywhere: events before Firebase has loaded are queued, and
// the server never sends any. A queued event keeps the page it happened on.
export function track(name: string, params?: Params) {
    if (import.meta.server) return
    if (log) log(name, params)
    else if (queue.length < 50) queue.push([name, {page_location: cleanUrl(location.href), ...params}])
}
