// A page whose data could not be loaded is not a page that does not exist.
//
// Answering 404 while the coloring API is down tells Google to drop the page,
// and answering 200 with an empty list looks like a soft 404. 503 says "come
// back later" and keeps the page in the index.
export function assertLoaded(...errors: ({ statusCode?: number } | null | undefined)[]) {
    if (!errors.some(e => e && e.statusCode !== 404)) return
    useResponseHeader('retry-after').value = '120'
    throw createError({statusCode: 503, statusMessage: 'Patterns are not available right now, please try again in a minute', fatal: true})
}
