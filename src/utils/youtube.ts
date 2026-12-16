const ID = /^[\w-]{11}$/
const HOSTS = new Set(['youtube.com', 'm.youtube.com', 'youtube-nocookie.com'])

// Whole seconds from a link's time: 90, 90s, 1m30s or 1h2m3s.
function seconds(time: string | null): number {
  const parts = time?.match(/^(?:(\d+)h)?(?:(\d+)m)?(?:(\d+)s?)?$/)
  if (!parts) return 0
  const [h, m, s] = parts.slice(1).map((part) => Number(part ?? 0))
  return h * 3600 + m * 60 + s
}

// The video to store from a watch, youtu.be, share, shorts, live or embed link, or an already
// stored value: its ID, then ?t=<seconds> when the link has a start time.
export function youTubeVideo(input: string): string | undefined {
  const value = input.trim()
  const bare = /^[\w-]{11}(\?|$)/.test(value)
  const url = URL.parse(
    bare ? `https://youtu.be/${value}` : /^[a-z]+:\/\//i.test(value) ? value : `https://${value}`,
  )
  if (!url) return undefined
  const host = url.hostname.toLowerCase().replace(/^www\./, '')
  let id: string | null | undefined
  if (host === 'youtu.be') id = url.pathname.split('/')[1]
  else if (HOSTS.has(host)) {
    const [kind, rest] = url.pathname.split('/').slice(1)
    id =
      kind === 'watch'
        ? url.searchParams.get('v')
        : ['shorts', 'live', 'embed'].includes(kind)
          ? rest
          : undefined
  }
  if (!id || !ID.test(id)) return undefined
  const start = seconds(url.searchParams.get('t') ?? url.searchParams.get('start'))
  return start ? `${id}?t=${start}` : id
}

// Both take the stored value.
export function youTubeEmbed(video: string): string {
  const [id, start] = video.split('?t=')
  return `https://www.youtube-nocookie.com/embed/${id}?autoplay=1&rel=0${start ? `&start=${start}` : ''}`
}

export const youTubeThumbnail = (video: string) =>
  `https://i.ytimg.com/vi/${video.split('?t=')[0]}/hqdefault.jpg`
