import { AudioLines, CloudRain, Headphones, Music2, Radio, Waves, Wind, type LucideIcon } from 'lucide-react'
import type { FocusNoise } from '../../types'

export const focusDurations = [15, 25, 45, 60] as const

export const blockableApps = [
  'iMessage',
  'WhatsApp',
  'Facebook',
  'YouTube',
  'Instagram',
  'Outlook',
  'X',
  'Chrome',
  'Games',
]

export const noiseOptions: Array<{ id: FocusNoise; label: string; playingLabel: string; icon: LucideIcon }> = [
  { id: 'music', label: 'Music', playingLabel: 'Music playing', icon: Music2 },
  { id: 'lofi', label: 'Lofi', playingLabel: 'Lofi beats playing', icon: Headphones },
  { id: 'ocean', label: 'Ocean', playingLabel: 'Ocean waves playing', icon: Waves },
  { id: 'rain', label: 'Rain', playingLabel: 'Rain sounds playing', icon: CloudRain },
  { id: 'white', label: 'White noise', playingLabel: 'White noise playing', icon: Radio },
  { id: 'brown', label: 'Brown noise', playingLabel: 'Brown noise playing', icon: AudioLines },
  { id: 'pink', label: 'Pink noise', playingLabel: 'Pink noise playing', icon: Wind },
]
