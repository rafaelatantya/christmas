export type PlatformId = 'spotify' | 'apple' | 'youtube'

export interface StreamingPlatform {
  id: PlatformId
  name: string
  url: string
}

export const EP_INFO = {
  title: 'A Tantastic Christmas',
  artist: 'Rafael Atantya',
  coverImage: './images/cover.jpg',
  coverChristmasLayer: './images/cover-christmas-3d.png',
  coverRafaelLayer: './images/cover-rafael-3d.png',
  spotifyEmbedUrl:
    'https://open.spotify.com/embed/album/6USE1XwVMU6VAIPTIQ9X9t?utm_source=generator&theme=0',
} as const

export const STREAMING_PLATFORMS: StreamingPlatform[] = [
  {
    id: 'spotify',
    name: 'Spotify',
    url: 'https://open.spotify.com/album/6USE1XwVMU6VAIPTIQ9X9t',
  },
  {
    id: 'apple',
    name: 'Apple Music',
    url: 'https://music.apple.com/id/album/a-tantastic-christmas-ep/6850330117',
  },
  {
    id: 'youtube',
    name: 'YouTube',
    url: 'https://www.youtube.com/watch?v=QxdOhiVHA58&list=OLAK5uy_lKo-EHmol7wpOqpxrxdq4gLkUj20exsiE',
  },
]
