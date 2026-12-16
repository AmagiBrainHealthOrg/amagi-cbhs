import { getPayload, type Payload } from 'payload'
import { afterAll, beforeAll, describe, expect, it } from 'vitest'

import config from '@/payload.config'
import { pladrrPage } from '@/seed/pladrr'
import { fileSize } from '@/utils/fileSize'

const PREFIX = 'documents-int'
const PNG =
  'iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mNk+M9QDwADhgGAWjR9awAAAABJRU5ErkJggg=='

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

  const upload = (name: string, mimetype: string, data: Buffer) =>
    payload.create({
      collection: 'media',
      data: { alt: `${PREFIX} ${name}` },
      file: { name: `${PREFIX}-${name}`, mimetype, data, size: data.length },
    })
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
    await payload.delete({ collection: 'media', where: { alt: { like: PREFIX } } })
  })

  it('takes PDFs', async () => {
    const { id } = await upload('a.pdf', 'application/pdf', Buffer.from('%PDF-1.4\n%%EOF\n'))
    const { layout } = await page('pdf', id)
    expect(layout?.[0]).toMatchObject({ items: [{ title: 'One', file: { id } }] })
  })

  it('rejects other files', async () => {
    const { id } = await upload('b.png', 'image/png', Buffer.from(PNG, 'base64'))
    await expect(page('png', id)).rejects.toThrow()
  })

  it('sits just above "Who the meeting is for" on the PLADRR page', () => {
    const blocks = pladrrPage.layout!.map(({ blockType }) => blockType)
    expect(blocks.indexOf('documents')).toBe(blocks.indexOf('comparison') - 1)
  })
})
