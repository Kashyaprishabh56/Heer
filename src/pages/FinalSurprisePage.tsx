import { Heart, Music2, Sparkles } from 'lucide-react'
import { useState } from 'react'
import { media, photos } from '../data'
import { PetalField } from '../components/PetalField'

type FinalSurprisePageProps = {
  onStartFinalSong: () => void
}

export function FinalSurprisePage({ onStartFinalSong }: FinalSurprisePageProps) {
  const [revealed, setRevealed] = useState(false)
  const [celebrating, setCelebrating] = useState(false)

  const reveal = () => {
    onStartFinalSong()
    setRevealed(true)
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
        <div className="final-page__reveal">
          <div className="final-page__collage" aria-label="Our favourite memories">
            {photos.map((photo, index) => (
              <figure className={`final-photo final-photo--${index + 1}`} key={photo.id}>
                <img src={media(photo.file)} alt={photo.alt} loading={index > 1 ? 'lazy' : 'eager'} />
              </figure>
            ))}
          </div>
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
