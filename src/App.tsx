import { useCallback, useEffect, useRef, useState } from 'react'
import { ArrowUp } from 'lucide-react'
import { AudioPlayer } from './components/AudioPlayer'
import { IntroGate } from './components/IntroGate'
import { PetalField } from './components/PetalField'
import { SiteHeader } from './components/SiteHeader'
import { media, type SitePage } from './data'
import { DiaryPage } from './pages/DiaryPage'
import { FinalSurprisePage } from './pages/FinalSurprisePage'
import { HomePage } from './pages/HomePage'
import { LetterPage } from './pages/LetterPage'
import { MemoriesPage } from './pages/MemoriesPage'
import { NewYearPage } from './pages/NewYearPage'

const validPages: SitePage[] = ['home', 'memories', 'diary', 'letter', 'new-year', 'final-surprise']

type AudioTrack = 'hawa' | 'khaab' | 'aaj-se-teri'

function readPage(): SitePage {
  const route = window.location.hash.replace(/^#\/?/, '') || 'home'
  return validPages.includes(route as SitePage) ? (route as SitePage) : 'home'
}

function App() {
  const [page, setPage] = useState<SitePage>(readPage)
  const [entered, setEntered] = useState(false)
  const [playing, setPlaying] = useState(false)
  const [track, setTrack] = useState<AudioTrack>('hawa')
  const [volume, setVolume] = useState(0.55)
  const [audioProblem, setAudioProblem] = useState(false)
  const audioRef = useRef<HTMLAudioElement>(null)

  const getTrackFile = (trackName: AudioTrack): string => {
    switch (trackName) {
      case 'hawa':
        return 'hawa-banke.mp3'
      case 'khaab':
        return 'khaab.mp3'
      case 'aaj-se-teri':
        return 'aaj-se-teri.mp3'
    }
  }

  const switchTrack = useCallback(async (nextTrack: AudioTrack) => {
    const audio = audioRef.current
    if (!audio) return
    const target = media(getTrackFile(nextTrack))
    if (!audio.src.endsWith(target.replace('./', '/'))) {
      audio.pause()
      audio.src = target
      audio.load()
    }
    setTrack(nextTrack)
    try {
      await audio.play()
      setPlaying(true)
      setAudioProblem(false)
    } catch {
      setPlaying(false)
      setAudioProblem(true)
    }
  }, [])

  const toggleAudio = useCallback(() => {
    const audio = audioRef.current
    if (!audio) return
    if (audio.paused) {
      void switchTrack(track)
    } else {
      audio.pause()
      setPlaying(false)
    }
  }, [switchTrack, track])

  const startExperience = () => {
    setEntered(true)
    void switchTrack('hawa')
  }

  const navigate = (destination: SitePage) => {
    window.location.hash = destination === 'home' ? '/' : `/${destination}`
  }

  useEffect(() => {
    const onHashChange = () => setPage(readPage())
    window.addEventListener('hashchange', onHashChange)
    return () => window.removeEventListener('hashchange', onHashChange)
  }, [])

  // Switch to "Aaj Se Teri" when entering Diary page
  // Switch back to "Hawa Banke" when leaving Diary page (unless on final-surprise with Khaab)
  useEffect(() => {
    if (!entered) return

    if (page === 'diary' && track !== 'aaj-se-teri') {
      void switchTrack('aaj-se-teri')
    } else if (page !== 'diary' && page !== 'final-surprise' && track === 'aaj-se-teri') {
      void switchTrack('hawa')
    } else if (page === 'final-surprise' && track !== 'khaab') {
      // Final surprise page handles its own track switch via onStartFinalSong
    } else if (page !== 'final-surprise' && track === 'khaab') {
      void switchTrack('hawa')
    }

    window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior })
  }, [entered, page, switchTrack, track])

  const setAudioVolume = (nextVolume: number) => {
    const audio = audioRef.current
    if (audio) audio.volume = nextVolume
    setVolume(nextVolume)
  }

  let content
  if (page === 'memories') content = <MemoriesPage navigate={navigate} />
  else if (page === 'diary') content = <DiaryPage navigate={navigate} />
  else if (page === 'letter') content = <LetterPage navigate={navigate} />
  else if (page === 'new-year') content = <NewYearPage navigate={navigate} />
  else if (page === 'final-surprise') content = <FinalSurprisePage onStartFinalSong={() => void switchTrack('khaab')} />
  else content = <HomePage navigate={navigate} />

  return (
    <div className={page === 'final-surprise' ? 'site site--final' : 'site'}>
      <audio ref={audioRef} preload="metadata" loop onPlay={() => setPlaying(true)} onPause={() => setPlaying(false)} />
      {!entered && <IntroGate onOpen={startExperience} audioProblem={audioProblem} />}
      <a className="skip-link" href="#main-content">Skip to content</a>
      {page !== 'final-surprise' && <PetalField />}
      {page !== 'final-surprise' && <SiteHeader page={page} navigate={navigate} />}
      <main id="main-content" className={page === 'final-surprise' ? '' : 'site-main'}>{content}</main>
      {page !== 'final-surprise' && <footer className="site-footer">Made with all my love, for Heer. <span>♡</span></footer>}
      {entered && <AudioPlayer playing={playing} track={track} volume={volume} onToggle={toggleAudio} onVolume={setAudioVolume} />}
      {page !== 'final-surprise' && (
        <button className="back-to-top" type="button" onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })} aria-label="Back to top">
          <ArrowUp size={17} />
        </button>
      )}
    </div>
  )
}

export default App
