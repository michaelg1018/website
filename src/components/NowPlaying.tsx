import type { NowPlayingData } from '../types'

// Hardcoded for now. Later this comes from /api/now-playing.
const FAKE: NowPlayingData = {
  isPlaying: true,
  track: 'Track title',
  artist: 'Artist name',
  album: 'Album name',
  image: null,
}

export default function NowPlaying({ data = FAKE }: { data?: NowPlayingData }) {
  return (
    <div className="now-playing">
      <div className="art" aria-hidden="true">
        {data.image && <img src={data.image} alt="" />}
      </div>
      <div className="track">
        <p className="track-title">{data.track}</p>
        <p className="track-artist">{data.artist}</p>
        <p className="track-album">{data.album}</p>
      </div>
      <div className={`eq ${data.isPlaying ? 'eq-on' : ''}`} aria-hidden="true">
        <span /><span /><span /><span /><span />
      </div>
    </div>
  )
}