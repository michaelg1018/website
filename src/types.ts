export type ProjectStatus = 'shipped' | 'in-progress' | 'archived'

export interface Project {
  id: string
  name: string
  status: ProjectStatus
  period: string
  summary: string
  stack: string[]
  repo: string
}

export interface NowPlayingData {
  isPlaying: boolean
  track: string
  artist: string
  album: string
  image: string | null
}