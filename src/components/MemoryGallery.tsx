import { ChevronLeft, ChevronRight, Play, X } from 'lucide-react'
import { useEffect, useRef, useState } from 'react'
import { media, photos, videos, type MemoryPhoto } from '../data'

export function MemoryGallery() {
  const [selected, setSelected] = useState<MemoryPhoto | null>(null)
  const dialogRef = useRef<HTMLDialogElement>(null)

  useEffect(() => {
    const dialog = dialogRef.current
    if (!dialog) return
    if (selected && !dialog.open) dialog.showModal()
    if (!selected && dialog.open) dialog.close()
  }, [selected])

  const movePhoto = (direction: number) => {
    if (!selected) return
    const current = photos.findIndex((photo) => photo.id === selected.id)
    const next = (current + direction + photos.length) % photos.length
    setSelected(photos[next])
  }

  return (
    <>
      <div className="memory-grid" aria-label="Photo memories">
        {photos.map((photo, index) => (
          <button
            className={`memory-card memory-card--${(index % 5) + 1}`}
            type="button"
            key={photo.id}
            onClick={() => setSelected(photo)}
            aria-label={`Open photo: ${photo.caption}`}
          >
            <span className="memory-card__image-wrap">
              <img src={media(photo.file)} alt={photo.alt} loading={index > 1 ? 'lazy' : 'eager'} />
            </span>
            <span className="memory-card__caption">
              <strong>{photo.caption}</strong>
              <small>tap to hold this moment close</small>
            </span>
          </button>
        ))}
      </div>

      <section className="mt-20" aria-labelledby="moving-memories-title">
        <div className="section-heading max-w-2xl">
          <p className="eyebrow">Moving memories</p>
          <h2 id="moving-memories-title">The little moments that still move me.</h2>
        </div>
        <div className="video-grid mt-9">
          {videos.map((video) => (
            <article className="video-card" key={video.id}>
              <div className="video-card__frame">
                <video controls playsInline preload="metadata" poster={media(video.poster)} aria-label={video.title}>
                  <source src={media(video.file)} type="video/mp4" />
                  Your browser cannot play this memory.
                </video>
                <span className="video-card__badge"><Play size={13} fill="currentColor" aria-hidden="true" /> video memory</span>
              </div>
              <h3>{video.title}</h3>
              <p>{video.description}</p>
            </article>
          ))}
        </div>
      </section>

      <dialog
        className="memory-dialog"
        ref={dialogRef}
        onClose={() => setSelected(null)}
        onClick={(event) => {
          if (event.target === event.currentTarget) setSelected(null)
        }}
        aria-label={selected ? selected.caption : 'Photo memory'}
      >
        {selected && (
          <div className="memory-dialog__content">
            <button className="memory-dialog__close" type="button" onClick={() => setSelected(null)} aria-label="Close photo">
              <X size={20} />
            </button>
            <img src={media(selected.file)} alt={selected.alt} />
            <div className="memory-dialog__copy">
              <p className="eyebrow">a little memory</p>
              <h3>{selected.caption}</h3>
              <p>{selected.note}</p>
            </div>
            <div className="memory-dialog__pager">
              <button type="button" onClick={() => movePhoto(-1)} aria-label="Previous photo"><ChevronLeft size={20} /></button>
              <span>{photos.findIndex((photo) => photo.id === selected.id) + 1} / {photos.length}</span>
              <button type="button" onClick={() => movePhoto(1)} aria-label="Next photo"><ChevronRight size={20} /></button>
            </div>
          </div>
        )}
      </dialog>
    </>
  )
}
