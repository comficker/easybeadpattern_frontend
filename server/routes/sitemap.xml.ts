// The address given to Google, Bing and robots.txt. An index of two files, so
// Search Console reports the main pages and the patterns separately.
export default defineEventHandler((event) => {
    const site = useRuntimeConfig(event).public.siteUrl as string
    setHeader(event, 'content-type', 'application/xml; charset=utf-8')
    return `<?xml version="1.0" encoding="UTF-8"?><sitemapindex xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">`
        + ['pages', 'patterns'].map(n => `<sitemap><loc>${site}/sitemap-${n}.xml</loc></sitemap>`).join('') + '</sitemapindex>'
})
