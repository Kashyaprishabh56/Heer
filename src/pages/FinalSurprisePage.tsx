import { Heart, Music2, Sparkles, ChevronLeft, ChevronRight, Pause, Play } from 'lucide-react'
import { useState, useEffect, useRef, useCallback } from 'react'
import { media, photos } from '../data'
import { PetalField } from '../components/PetalField'

type FinalSurprisePageProps = {
  onStartFinalSong: () => void
}

const SLIDE_DURATION = 10000 // 10 seconds per photo

export function FinalSurprisePage({ onStartFinalSong }: FinalSurprisePageProps) {
  const [revealed, setRevealed] = useState(false)
  const [celebrating, setCelebrating] = useState(false)
  const [currentIndex, setCurrentIndex] = useState(0)
  const [isPlaying, setIsPlaying] = useState(true)
  const [direction, setDirection] = useState<'next' | 'prev' | null>(null)
  const progressRef = useRef(0)
  const lastTickRef = useRef(Date.now())
  const animationFrameRef = useRef<number | null>(null)

  const reveal = () => {
    onStartFinalSong()
    setRevealed(true)
    setCurrentIndex(0)
    setIsPlaying(true)
  }

  const goToSlide = useCallback((index: number, dir: 'next' | 'prev' = 'next') => {
    setDirection(dir)
    setCurrentIndex(index)
    setTimeout(() => setDirection(null), 500)
  }, [])

  const nextSlide = useCallback(() => {
    setCurrentIndex(prev => (prev + 1) % photos.length)
    setDirection('next')
    setTimeout(() => setDirection(null), 500)
  }, [])

  const prevSlide = useCallback(() => {
    setCurrentIndex(prev => (prev - 1 + photos.length) % photos.length)
    setDirection('prev')
    setTimeout(() => setDirection(null), 500)
  }, [])

  const togglePlay = useCallback(() => {
    setIsPlaying(prev => !prev)
  }, [])

  // Slideshow timer - using refs to avoid dependency issues
  const nextSlideRef = useRef(nextSlide)
  nextSlideRef.current = nextSlide

  const isPlayingRef = useRef(isPlaying)
  isPlayingRef.current = isPlaying

  const revealedRef = useRef(revealed)
  revealedRef.current = revealed

  useEffect(() => {
    const tick = () => {
      if (!revealedRef.current || !isPlayingRef.current) {
        animationFrameRef.current = requestAnimationFrame(tick)
        return
      }

      const now = Date.now()
      const elapsed = now - lastTickRef.current
      progressRef.current += elapsed / SLIDE_DURATION
      lastTickRef.current = now

      if (progressRef.current >= 1) {
        progressRef.current = 0
        nextSlideRef.current()
      }
      animationFrameRef.current = requestAnimationFrame(tick)
    }

    lastTickRef.current = Date.now()
    progressRef.current = 0
    animationFrameRef.current = requestAnimationFrame(tick)

    return () => {
      if (animationFrameRef.current) {
        cancelAnimationFrame(animationFrameRef.current)
      }
    }
  }, [])

  // Pause on hover/focus
  const handleMouseEnter = () => setIsPlaying(false)
  const handleMouseLeave = () => setIsPlaying(true)

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'ArrowRight') {
      e.preventDefault()
      nextSlide()
    } else if (e.key === 'ArrowLeft') {
      e.preventDefault()
      prevSlide()
    } else if (e.key === ' ') {
      e.preventDefault()
      togglePlay()
    }
  }

  return (
    <section className={`final-page ${revealed ? 'final-page--revealed' : ''}`} aria-labelledby="final-title">
      <PetalField variant="cream" />
      {!revealed ? (
        <div className="final-page__intro">
          <span className="final-page__crest"><Heart size={22} fill="currentColor" aria-hidden="true" /></span>
          <p className="eyebrow text-rose-100">The final surprise</p>
          <h1 id="final-title">One last page.<br /><em>One important question.</em></h1>
          <p>Put your heart into this one. There is a song waiting for you, too.</p>
          <button className="final-reveal-button" type="button" onClick={reveal}>
            <Music2 size={19} aria-hidden="true" /> Play Khaab &amp; open it
          </button>
        </div>
      ) : (
        <div className="final-page__reveal" onMouseEnter={handleMouseEnter} onMouseLeave={handleMouseLeave} onKeyDown={handleKeyDown} tabIndex={0}>
          {/* Slideshow */}
          <div className="final-slideshow" aria-label="Our memories slideshow" role="region" aria-roledescription="slideshow" aria-live="polite">
            <button
              className="slideshow-nav slideshow-nav--prev"
              type="button"
              onClick={prevSlide}
              aria-label="Previous memory"
            >
              <ChevronLeft size={28} strokeWidth={2.5} aria-hidden="true" />
            </button>

            <div className="slideshow-track">
              {photos.map((photo, index) => (
                <figure
                  key={photo.id}
                  className={`slideshow-slide ${index === currentIndex ? 'is-active' : ''}`}
                  style={{
                    opacity: index === currentIndex ? 1 : 0,
                    pointerEvents: index === currentIndex ? 'auto' : 'none',
                    transition: 'opacity 0.6s cubic-bezier(0.25, 0.46, 0.45, 0.94)'
                  }}
                >
                  <img
                    src={media(photo.file)}
                    alt={photo.alt}
                    loading={index === currentIndex ? 'eager' : 'lazy'}
                  />
                  <figcaption className="slideshow-caption">
                    <strong>{photo.caption}</strong>
                    <span>{photo.note}</span>
                  </figcaption>
                </figure>
              ))}
            </div>

            <button
              className="slideshow-nav slideshow-nav--next"
              type="button"
              onClick={nextSlide}
              aria-label="Next memory"
            >
              <ChevronRight size={28} strokeWidth={2.5} aria-hidden="true" />
            </button>

            {/* Dot indicators only */}
            <div className="slideshow-progress" aria-hidden="true">
              <div className="slideshow-progress__dots">
                {photos.map((_, index) => (
                  <button
                    key={index}
                    type="button"
                    className={`slideshow-dot ${index === currentIndex ? 'is-active' : ''}`}
                    onClick={() => goToSlide(index, index > currentIndex ? 'next' : 'prev')}
                    aria-label={`Go to memory ${index + 1}`}
                    aria-current={index === currentIndex ? 'true' : 'false'}
                  />
                ))}
              </div>
            </div>

            {/* Play/Pause */}
            <button
              className="slideshow-playpause"
              type="button"
              onClick={togglePlay}
              aria-label={isPlaying ? 'Pause slideshow' : 'Play slideshow'}
              aria-pressed={isPlaying}
            >
              {isPlaying ? <Pause size={20} fill="currentColor" /> : <Play size={20} fill="currentColor" />}
            </button>
          </div>

          {/* Proposal Card */}
          <article className="proposal-card">
            <p className="eyebrow text-rose-200">For the rest of our story</p>
            <Sparkles className="proposal-card__sparkle" size={25} strokeWidth={1.4} aria-hidden="true" />
            <h1 id="final-title">Heer, <em>mujhse shaadi karlo.</em></h1>
            <p>aur mujhe duniya ka sabse khushkismat insaan bana do.</p>
            <div className="proposal-card__rule" aria-hidden="true"><Heart size={15} fill="currentColor" /></div>
            <button className="proposal-card__answer" type="button" onClick={() => setCelebrating(true)}>
              <Heart size={17} fill="currentColor" aria-hidden="true" />
              {celebrating ? 'Forever sounds beautiful with you.' : 'A little promise from my heart'}
            </button>
            {celebrating && <p className="proposal-card__note" role="status">Every dream of mine ends with you. ♡</p>}
          </article>
        </div>
      )}
    </section>
  )
}