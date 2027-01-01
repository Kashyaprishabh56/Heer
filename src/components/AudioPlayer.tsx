import { Music2, Pause, Play, Volume2, VolumeX } from 'lucide-react'

type AudioTrack = 'hawa' | 'khaab' | 'aaj-se-teri'

type AudioPlayerProps = {
  playing: boolean
  track: AudioTrack
  volume: number
  onToggle: () => void
  onVolume: (volume: number) => void
}

export function AudioPlayer({ playing, track, volume, onToggle, onVolume }: AudioPlayerProps) {
  const titles: Record<AudioTrack, string> = {
    hawa: 'Hawa Banke',
    khaab: 'Khaab',
    'aaj-se-teri': 'Aaj Se Teri',
  }
  const title = titles[track]
  return (
    <aside className="music-player" aria-label="Music controls">
      <button
        type="button"
        className="music-player__play"
        onClick={onToggle}
        aria-label={playing ? `Pause ${title}` : `Play ${title}`}
        aria-pressed={playing}
      >
        {playing ? <Pause size={18} fill="currentColor" /> : <Play size={18} fill="currentColor" />}
      </button>
      <div className="music-player__details">
        <span className="flex items-center gap-1.5 text-[10px] font-bold uppercase tracking-[0.16em] text-wine-700">
          <Music2 size={11} aria-hidden="true" /> Now playing
        </span>
        <strong>{title}</strong>
      </div>
      <label className="music-player__volume">
        <span className="sr-only">Music volume</span>
        {volume === 0 ? <VolumeX size={16} aria-hidden="true" /> : <Volume2 size={16} aria-hidden="true" />}
        <input
          type="range"
          min="0"
          max="1"
          step="0.05"
          value={volume}
          onChange={(event) => onVolume(Number(event.target.value))}
          aria-label="Music volume"
        />
      </label>
    </aside>
  )
}
