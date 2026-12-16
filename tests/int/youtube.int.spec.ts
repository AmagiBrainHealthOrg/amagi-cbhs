import { getPayload, type Payload } from 'payload'
import { afterAll, beforeAll, describe, expect, it } from 'vitest'

import config from '@/payload.config'
import { youTubeEmbed, youTubeThumbnail, youTubeVideo } from '@/utils/youtube'

const ID = 'dQw4w9WgXcQ'

describe('youTubeVideo', () => {
  it.each([
    `https://www.youtube.com/watch?v=${ID}`,
    `https://m.youtube.com/watch?feature=share&v=${ID}`,
    `https://youtu.be/${ID}`,
    `https://youtu.be/${ID}?si=abc123`,
    `https://www.youtube.com/shorts/${ID}`,
    `https://www.youtube.com/live/${ID}?si=abc`,
    `https://www.youtube-nocookie.com/embed/${ID}`,
    `youtube.com/watch?v=${ID}`,
    `  ${ID}  `,
  ])('reads the ID from %s', (link) => {
    expect(youTubeVideo(link)).toBe(ID)
  })

  it.each([
    [`https://youtu.be/${ID}?t=90`, 90],
    [`https://youtu.be/${ID}?si=abc123&t=90`, 90],
    [`https://www.youtube.com/watch?v=${ID}&t=42s`, 42],
    [`https://www.youtube.com/watch?v=${ID}&t=1h2m3s`, 3723],
    [`https://www.youtube.com/embed/${ID}?start=15`, 15],
    [`${ID}?t=90`, 90],
  ])('keeps the start time from %s', (link, start) => {
    expect(youTubeVideo(link)).toBe(`${ID}?t=${start}`)
  })

  it.each(['0', '', 'soon', '-5'])('ignores the start time "%s"', (time) => {
    expect(youTubeVideo(`https://youtu.be/${ID}?t=${time}`)).toBe(ID)
  })

  it('starts the player at the stored time', () => {
    expect(youTubeEmbed(`${ID}?t=90`)).toBe(`${youTubeEmbed(ID)}&start=90`)
    expect(youTubeThumbnail(`${ID}?t=90`)).toBe(youTubeThumbnail(ID))
  })

  it.each([
    `https://vimeo.com/123456789`,
    `https://example.com/watch?v=${ID}`,
    `https://youtube.com.evil.com/watch?v=${ID}`,
    'https://www.youtube.com/@amagihealthltd',
    'https://www.youtube.com/watch?v=short',
    'not a link',
    '',
  ])('rejects %s', (link) => {
    expect(youTubeVideo(link)).toBeUndefined()
  })
})

describe('Session YouTube video field', () => {
  const prefix = 'youtube-int'
  let payload: Payload
  let location: number

  beforeAll(async () => {
    payload = await getPayload({ config: await config })
    location = (
      await payload.create({
        collection: 'session-locations',
        data: { name: `${prefix} location`, timeZone: 'America/Cayman', _status: 'published' },
      })
    ).id
  })

  afterAll(async () => {
    await payload.delete({ collection: 'sessions', where: { slug: { like: prefix } } })
    await payload.delete({ collection: 'session-locations', where: { name: { like: prefix } } })
  })

  it('keeps only the video ID', async () => {
    const session = await payload.create({
      collection: 'sessions',
      data: {
        title: `${prefix} relay`,
        slug: '',
        location,
        youtubeVideo: `https://youtu.be/${ID}?si=x`,
      },
    })
    expect(session.youtubeVideo).toBe(ID)
  })

  it('keeps the start time when the session is saved again', async () => {
    const { id } = await payload.create({
      collection: 'sessions',
      data: {
        title: `${prefix} timed`,
        slug: '',
        location,
        youtubeVideo: `https://youtu.be/${ID}?si=x&t=90`,
      },
    })
    const saved = await payload.update({ collection: 'sessions', id, data: { venue: 'Hall' } })
    expect(saved.youtubeVideo).toBe(`${ID}?t=90`)
  })

  it('rejects links that are not from YouTube', async () => {
    await expect(
      payload.create({
        collection: 'sessions',
        data: {
          title: `${prefix} vimeo`,
          slug: '',
          location,
          youtubeVideo: 'https://vimeo.com/123',
        },
      }),
    ).rejects.toThrow(/YouTube/)
  })
})
