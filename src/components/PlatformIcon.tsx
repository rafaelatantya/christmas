import {
  siApplemusic,
  siDeezer,
  siSpotify,
  siTiktok,
  siYoutube,
  siYoutubemusic,
} from 'simple-icons'
import type { PlatformId } from '../data/epData'

interface PlatformIconProps {
  platform: PlatformId
  className?: string
}

const ICON_MAP = {
  spotify: siSpotify,
  apple: siApplemusic,
  youtubeMusic: siYoutubemusic,
  youtube: siYoutube,
  deezer: siDeezer,
  tiktok: siTiktok,
} as const

export function PlatformIcon({
  platform,
  className = 'w-5 h-5',
}: PlatformIconProps) {
  const icon = ICON_MAP[platform]
  return (
    <svg
      role="img"
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
      className={className}
    >
      <path d={icon.path} />
    </svg>
  )
}
