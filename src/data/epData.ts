export type PlatformId =
  | 'spotify'
  | 'apple'
  | 'youtubeMusic'
  | 'youtube'
  | 'deezer'
  | 'tiktok'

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
    id: 'youtubeMusic',
    name: 'YouTube Music',
    url: 'https://music.youtube.com/playlist?list=OLAK5uy_lUdBEva2siBmcayu8XBn-dbNcIva059kY',
  },
  {
    id: 'youtube',
    name: 'YouTube',
    url: 'https://www.youtube.com/watch?v=QxdOhiVHA58&list=OLAK5uy_lKo-EHmol7wpOqpxrxdq4gLkUj20exsiE',
  },
  {
    id: 'deezer',
    name: 'Deezer',
    url: 'https://www.deezer.com/us/album/1175008441',
  },
  {
    id: 'tiktok',
    name: 'TikTok',
    url: 'https://www.tiktok.com/@atantya',
  },
]
