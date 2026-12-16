import { getPayload, type Payload } from 'payload'
import { afterAll, beforeAll, describe, expect, it } from 'vitest'

import config from '@/payload.config'
import type { Media } from '@/payload-types'
import { pladrrPage } from '@/seed/pladrr'
import { fileSize } from '@/utils/fileSize'

const PREFIX = 'documents-int'

describe('fileSize', () => {
  it.each([
    [400, '1 KB'],
    [340_000, '340 KB'],
    [1_000_000, '1 MB'],
    [2_450_000, '2.5 MB'],
  ])('shows %i bytes as %s', (bytes, label) => {
    expect(fileSize(bytes)).toBe(label)
  })

  it('shows nothing for an unknown size', () => {
    expect(fileSize(null)).toBeUndefined()
  })
})

describe('Document gallery', () => {
  let payload: Payload

  // Straight to the database, as CI has no file storage.
  const media = (filename: string, mimeType: string) =>
    payload.db.create({
      collection: 'media',
      data: { alt: PREFIX, filename: `${PREFIX}-${filename}`, mimeType },
    }) as Promise<Media>
  const page = (slug: string, file: number) =>
    payload.create({
      collection: 'pages',
      data: {
        title: slug,
        slug: `${PREFIX}-${slug}`,
        layout: [{ blockType: 'documents', background: 'white', items: [{ title: 'One', file }] }],
        _status: 'published',
      },
      context: { disableRevalidate: true },
    })

  beforeAll(async () => {
    payload = await getPayload({ config: await config })
  })

  afterAll(async () => {
    await payload.delete({
      collection: 'pages',
      where: { slug: { like: PREFIX } },
      context: { disableRevalidate: true },
    })
    await payload.db.deleteMany({ collection: 'media', where: { alt: { equals: PREFIX } } })
  })

  it('takes PDFs', async () => {
    const { id } = await media('a.pdf', 'application/pdf')
    const { layout } = await page('pdf', id)
    expect(layout?.[0]).toMatchObject({ items: [{ title: 'One', file: { id } }] })
  })

  it('rejects other files', async () => {
    const { id } = await media('b.png', 'image/png')
    await expect(page('png', id)).rejects.toThrow(/PDF/)
  })

  it('sits just above "Who the meeting is for" on the PLADRR page', () => {
    const blocks = pladrrPage.layout!.map(({ blockType }) => blockType)
    expect(blocks.indexOf('documents')).toBe(blocks.indexOf('comparison') - 1)
  })
})
