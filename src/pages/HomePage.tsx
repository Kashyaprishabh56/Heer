import { ArrowRight, BookHeart, HeartHandshake, Images } from 'lucide-react'
import { media, type SitePage } from '../data'

type HomePageProps = {
  navigate: (page: SitePage) => void
}

export function HomePage({ navigate }: HomePageProps) {
  return (
    <>
      <section className="hero-section" aria-labelledby="home-title">
        <div className="hero-section__copy">
          <p className="eyebrow">a love letter in five little chapters</p>
          <h1 id="home-title">Heer, you make every ordinary day feel like a <em>khwaab.</em></h1>
          <p className="hero-section__lede">
            This is a small place for our laughter, the memories I hold closest, and every beautiful thing I still want to tell you.
          </p>
          <div className="hero-section__actions">
            <button className="primary-button" type="button" onClick={() => navigate('memories')}>
              See our memories <ArrowRight size={18} aria-hidden="true" />
            </button>
            <button className="text-button" type="button" onClick={() => navigate('diary')}>
              Open the diary
            </button>
          </div>
          <p className="hero-section__signature">Made for you, always.</p>
        </div>
        <div className="hero-section__art" aria-label="A treasured memory">
          <div className="hero-section__halo" aria-hidden="true" />
          <div className="hero-photo hero-photo--main">
            <img src={media('memory-whatsapp-20260916-3.jpg')} alt="A warm chai-stall portrait of a couple sharing a quiet moment" />
          </div>
          <div className="hero-photo hero-photo--small">
            <img src={media('memory-whatsapp-20260916-5.jpg')} alt="A couple smiling at each other in a car" loading="lazy" />
          </div>
          <p className="hero-section__caption">us, in all the little ways</p>
        </div>
      </section>

      <section className="chapter-section" aria-labelledby="chapters-title">
        <div className="section-heading text-center">
          <p className="eyebrow">Take your time</p>
          <h2 id="chapters-title">There is a little something in every page.</h2>
          <p>Start anywhere, but save the last page for when you are ready.</p>
        </div>
        <div className="chapter-grid">
          <button className="chapter-card" type="button" onClick={() => navigate('memories')}>
            <span className="chapter-card__number">01</span>
            <Images size={25} strokeWidth={1.5} aria-hidden="true" />
            <h3>Our memories</h3>
            <p>The frames I never want to forget.</p>
            <span>Hold them close <ArrowRight size={15} aria-hidden="true" /></span>
          </button>
          <button className="chapter-card" type="button" onClick={() => navigate('diary')}>
            <span className="chapter-card__number">02</span>
            <BookHeart size={25} strokeWidth={1.5} aria-hidden="true" />
            <h3>My diary</h3>
            <p>A few honest pages from my heart.</p>
            <span>Turn a page <ArrowRight size={15} aria-hidden="true" /></span>
          </button>
          <button className="chapter-card" type="button" onClick={() => navigate('letter')}>
            <span className="chapter-card__number">03</span>
            <HeartHandshake size={25} strokeWidth={1.5} aria-hidden="true" />
            <h3>One letter</h3>
            <p>The words I want you to keep forever.</p>
            <span>Read it slowly <ArrowRight size={15} aria-hidden="true" /></span>
          </button>
        </div>
      </section>

      <section className="home-note" aria-label="A note for Heer">
        <div className="home-note__photo"><img src={media('memory-whatsapp-20260916-2.jpg')} alt="A warm vintage-style portrait of a couple sitting together" loading="lazy" /></div>
        <div className="home-note__copy">
          <p className="eyebrow">A small promise</p>
          <blockquote>“Tumhari muskaan mere din ko roshan kar deti hai.”</blockquote>
          <p>Everything here begins with that simple truth.</p>
          <button className="text-button" type="button" onClick={() => navigate('letter')}>Read the letter <ArrowRight size={16} aria-hidden="true" /></button>
        </div>
      </section>
    </>
  )
}
