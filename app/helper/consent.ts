// The visitor's analytics consent. A saved choice wins; with none, visitors in
// the EEA, the UK and Switzerland (read from the time zone, since the site has
// no geo lookup) stay denied until they accept, and everyone else is granted.
// Same rule as simplepixelart's helper/consent.ts.
export const CONSENT_KEY = 'bap:consent'

export type ConsentChoice = 'accepted' | 'rejected'

export function asksForConsent(): boolean {
    try {
        const tz = Intl.DateTimeFormat().resolvedOptions().timeZone || ''
        return tz.startsWith('Europe/') || /^Atlantic\/(Reykjavik|Canary|Madeira|Azores|Faroe)$/.test(tz)
    } catch {
        return true
    }
}

export function savedChoice(): ConsentChoice | null {
    try {
        const raw = localStorage.getItem(CONSENT_KEY)
        if (raw) {
            const c = JSON.parse(raw).choice
            if (c === 'accepted' || c === 'rejected') return c
        }
    } catch {}
    return null
}

export function saveChoice(choice: ConsentChoice) {
    try {
        localStorage.setItem(CONSENT_KEY, JSON.stringify({choice, ts: Date.now()}))
    } catch {}
}

export function analyticsGranted(): boolean {
    const c = savedChoice()
    return c ? c === 'accepted' : !asksForConsent()
}
