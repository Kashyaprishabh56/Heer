import { ArrowRight } from 'lucide-react'
import { MemoryGallery } from '../components/MemoryGallery'
import type { SitePage } from '../data'

type MemoriesPageProps = {
  navigate: (page: SitePage) => void
}

export function MemoriesPage({ navigate }: MemoriesPageProps) {
  return (
    <section className="page-shell memories-page" aria-labelledby="memories-title">
      <div className="page-intro">
        <p className="eyebrow">Chapter one</p>
        <h1 id="memories-title">The memories I keep coming back to.</h1>
        <p>Some stories are made of grand moments. Ours is also made of chai, shared glances, laughter, and all the small things that became everything.</p>
      </div>
      <MemoryGallery />
      <div className="page-next-cta">
        <div>
          <p className="eyebrow">Next chapter</p>
          <h2>There are words waiting in the diary.</h2>
        </div>
        <button className="primary-button" type="button" onClick={() => navigate('diary')}>
          Open my diary <ArrowRight size={18} aria-hidden="true" />
        </button>
      </div>
    </section>
  )
}
