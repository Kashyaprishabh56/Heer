import { ArrowRight, Heart, MailOpen } from 'lucide-react'
import { useState } from 'react'
import { proposalLetter, type SitePage } from '../data'

type LetterPageProps = {
  navigate: (page: SitePage) => void
}

export function LetterPage({ navigate }: LetterPageProps) {
  const [isOpen, setIsOpen] = useState(false)

  return (
    <section className="page-shell letter-page" aria-labelledby="letter-title">
      <div className="page-intro page-intro--center">
        <p className="eyebrow">Chapter three</p>
        <h1 id="letter-title">A letter with my whole heart in it.</h1>
        <p>There are some things that deserve to be read slowly, quietly, and more than once.</p>
      </div>
      <div className={`letter-stage ${isOpen ? 'letter-stage--open' : ''}`}>
        {!isOpen ? (
          <div className="sealed-letter">
            <div className="sealed-letter__flap" aria-hidden="true" />
            <div className="sealed-letter__seal" aria-hidden="true"><Heart size={23} fill="currentColor" /></div>
            <div className="sealed-letter__copy">
              <MailOpen size={25} strokeWidth={1.4} aria-hidden="true" />
              <p className="eyebrow">To my dearest Heer</p>
              <h2>There is a letter inside.</h2>
              <button className="primary-button" type="button" onClick={() => setIsOpen(true)}>
                Unseal my letter <ArrowRight size={18} aria-hidden="true" />
              </button>
            </div>
          </div>
        ) : (
          <article className="love-letter" aria-label="Love letter for Heer">
            <div className="love-letter__header">
              <p>For Heer,</p>
              <Heart size={18} fill="currentColor" aria-hidden="true" />
            </div>
            <p className="love-letter__body">{proposalLetter}</p>
            <p className="love-letter__signoff">Hamesha tumhara.</p>
          </article>
        )}
      </div>
      {isOpen && (
        <div className="final-invitation">
          <div>
            <p className="eyebrow">One last page</p>
            <h2>There is one final surprise.</h2>
          </div>
          <button className="wine-button" type="button" onClick={() => navigate('final-surprise')}>
            Save this for last <ArrowRight size={18} aria-hidden="true" />
          </button>
        </div>
      )}
    </section>
  )
}
