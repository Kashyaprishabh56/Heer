import { ArrowRight } from 'lucide-react'
import { DiaryBook } from '../components/DiaryBook'
import type { SitePage } from '../data'
import { useState } from 'react'

type DiaryPageProps = {
  navigate: (page: SitePage) => void
}

export function DiaryPage({ navigate }: DiaryPageProps) {
  const [currentChapter, setCurrentChapter] = useState(1)
  const totalChapters = 16

  return (
    <section className="page-shell diary-page" aria-labelledby="diary-title">
      <div className="page-intro page-intro--center">
        <p className="eyebrow">Chapter {currentChapter} of {totalChapters}</p>
        <h1 id="diary-title">A few pages from my heart.</h1>
        <p>Take your time with these. Every page has been saved for you.</p>
      </div>
      <DiaryBook onPageChange={(page) => setCurrentChapter(page)} />
      <div className="page-next-cta page-next-cta--paper">
        <div>
          <p className="eyebrow">Still to come</p>
          <h2>One letter, written only for you.</h2>
        </div>
        <button className="primary-button" type="button" onClick={() => navigate('letter')}>
          Read the letter <ArrowRight size={18} aria-hidden="true" />
        </button>
      </div>
    </section>
  )
}
