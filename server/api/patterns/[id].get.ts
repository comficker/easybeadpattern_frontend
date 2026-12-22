// One catalog entry. Only public originals are in the catalog, so this is also
// the gate for which pattern pages exist. Carries the counts of its own themes
// so the page does not need the whole facet list.
export default defineEventHandler(async (event) => {
    const id = getRouterParam(event, 'id')
    const {items, tags} = await getCatalog()
    const item = items.find(i => i.id_string === id)
    if (!item) throw createError({statusCode: 404, statusMessage: 'Pattern not found'})
    const counts = Object.fromEntries(tags.filter(t => item.tags.includes(t.id_string)).map(t => [t.id_string, t.count]))
    // Same subject at other sizes (the library often has a 16 × 16 and a 32 × 32).
    const key = item.name.trim().toLowerCase()
    const siblings = items
        .filter(i => i !== item && i.indexable && i.name.trim().toLowerCase() === key)
        .slice(0, 6)
        .map(i => ({id_string: i.id_string, width: i.width, height: i.height}))
    return {...item, tagCounts: counts, siblings}
})
