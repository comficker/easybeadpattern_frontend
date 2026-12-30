import {expect, test} from 'bun:test'
import {cleanUrl} from '../app/helper/clean-url'

const B = 'https://easybeadpattern.com'
test('sign-in tokens are cut from URLs, the rest stays', () => {
    expect(cleanUrl(`${B}/auth/callback?next=%2Fdesigner&access_token=a.b.c&refresh_token=d`)).toBe(`${B}/auth/callback?next=%2Fdesigner`)
    expect(cleanUrl(`${B}/auth/callback#access_token=a`)).toBe(`${B}/auth/callback`)
    expect(cleanUrl(`${B}/?next=${encodeURIComponent('/auth/callback?access_token=a')}`)).toBe(`${B}/`)
    expect(cleanUrl('/x?access_token=a')).toBe('/x')
    expect(cleanUrl(`${B}/designer?art=x&utm_source=y`)).toBe(`${B}/designer?art=x&utm_source=y`)
    expect(cleanUrl('')).toBe('')
})
