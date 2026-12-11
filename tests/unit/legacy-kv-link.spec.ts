import { describe, expect, it, vi } from 'vitest'
import { parseLegacyKvLink } from '../../shared/schemas/link'

// shared/schemas/link reads useAppConfig() and useRuntimeConfig() while it
// loads, which only exist inside the Nuxt build, so stub them here.
vi.hoisted(() => {
  Object.assign(globalThis, {
    useAppConfig: () => ({ slugRegex: /^[a-z0-9]+(?:-[a-z0-9]+)*$/i, reserveSlug: ['dashboard'] }),
    useRuntimeConfig: () => ({ public: { slugDefaultLength: '6', maxUrlLength: '16384' } }),
  })
})

describe('parseLegacyKvLink', () => {
  it('parses the production link:npm record whose optional fields are null', () => {
    const parsed = parseLegacyKvLink({
      id: 'qwmcmr9tg8',
      url: 'https://www.npmjs.com/~alanlu-zyl',
      slug: 'npm',
      comment: null,
      createdAt: 1770902800,
      updatedAt: 1770902800,
      title: null,
      description: null,
      image: null,
      apple: null,
      google: null,
      cloaking: false,
      redirectWithQuery: false,
      password: null,
    }, 'npm')

    expect(parsed.success, parsed.success ? undefined : parsed.error.issues).toBe(true)
    if (!parsed.success)
      return

    expect(parsed.data).toMatchObject({
      id: 'qwmcmr9tg8',
      url: 'https://www.npmjs.com/~alanlu-zyl',
      slug: 'npm',
      createdAt: 1770902800,
      updatedAt: 1770902800,
      cloaking: false,
      redirectWithQuery: false,
    })
    expect(parsed.data.comment).toBeUndefined()
    expect(parsed.data.title).toBeUndefined()
    expect(parsed.data.description).toBeUndefined()
    expect(parsed.data.image).toBeUndefined()
    expect(parsed.data.apple).toBeUndefined()
    expect(parsed.data.google).toBeUndefined()
    expect(parsed.data.password).toBeUndefined()
  })

  it('treats null geo, expiration, tags, domain, and booleans as absent', () => {
    const parsed = parseLegacyKvLink({
      id: 'null-fields-id',
      url: 'https://example.com',
      slug: 'null-fields',
      createdAt: 1770902800,
      updatedAt: 1770902800,
      domain: null,
      expiration: null,
      geo: null,
      tags: null,
      cloaking: null,
      redirectWithQuery: null,
      disableOg: null,
      proxy: null,
      unsafe: null,
      favicon: null,
    }, 'null-fields')

    expect(parsed.success, parsed.success ? undefined : parsed.error.issues).toBe(true)
    if (!parsed.success)
      return

    expect(parsed.data.domain).toBeUndefined()
    expect(parsed.data.expiration).toBeUndefined()
    expect(parsed.data.geo).toBeUndefined()
    expect(parsed.data.tags).toEqual([])
    expect(parsed.data.cloaking).toBeUndefined()
    expect(parsed.data.redirectWithQuery).toBeUndefined()
    expect(parsed.data.disableOg).toBeUndefined()
    expect(parsed.data.proxy).toBeUndefined()
    expect(parsed.data.unsafe).toBeUndefined()
    expect(parsed.data.favicon).toBeUndefined()
  })

  it('keeps non-null optional values unchanged', () => {
    const parsed = parseLegacyKvLink({
      id: 'kept-values-id',
      url: 'https://example.com',
      slug: 'kept-values',
      createdAt: 1770902800,
      updatedAt: 1770902800,
      comment: 'a note',
      geo: { TW: 'https://example.com/tw' },
      tags: ['Example'],
      cloaking: true,
    }, 'kept-values')

    expect(parsed.success).toBe(true)
    if (!parsed.success)
      return

    expect(parsed.data.comment).toBe('a note')
    expect(parsed.data.geo).toEqual({ TW: 'https://example.com/tw' })
    expect(parsed.data.tags).toEqual(['example'])
    expect(parsed.data.cloaking).toBe(true)
  })

  it('still rejects a record with a null url', () => {
    const parsed = parseLegacyKvLink({
      id: 'bad-url-id',
      url: null,
      slug: 'bad-url',
      createdAt: 1770902800,
      updatedAt: 1770902800,
    }, 'bad-url')

    expect(parsed.success).toBe(false)
  })
})
