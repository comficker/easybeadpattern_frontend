// Google sign-in comes back to /auth/callback with the tokens in the query.
// They must never reach analytics, so they are cut from every URL it can see.
const SECRET = /^(access_token|refresh_token)$/i

export function cleanUrl(url: string): string {
    if (!/(access|refresh)_token/i.test(url)) return url
    try {
        const u = new URL(url)
        for (const k of [...u.searchParams.keys()]) {
            // A nested URL (?next=…) can carry them too.
            if (SECRET.test(k) || /(access|refresh)_token/i.test(u.searchParams.get(k) || '')) u.searchParams.delete(k)
        }
        if (/(access|refresh)_token/i.test(u.hash)) u.hash = ''
        return u.href
    } catch {
        return url.split(/[?#]/)[0]!
    }
}

// Cut them from the address bar, keeping the router's history state.
export function cleanAddressBar() {
    const url = cleanUrl(location.href)
    if (url !== location.href) history.replaceState(history.state, '', url)
}
