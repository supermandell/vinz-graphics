import { useEffect, useId, useRef, useState } from 'react'
import type { Project } from '../data/portfolio'
import { useLockBodyScroll } from '../hooks/useLockBodyScroll'
import { M8Crest, M8Flame } from './M8Ornaments'
import { MaltinerText } from './MaltinerText'

type ProjectModalProps = {
  project: Project
  onClose: () => void
}

export function ProjectModal({ project, onClose }: ProjectModalProps) {
  const titleId = useId()
  const closeRef = useRef<HTMLButtonElement>(null)
  const touchStartX = useRef<number | null>(null)
  const [index, setIndex] = useState(0)
  const total = project.images.length
  const current = project.images[index]
  const hasMultiple = total > 1

  useLockBodyScroll(true)

  useEffect(() => {
    const previouslyFocused = document.activeElement as HTMLElement | null
    closeRef.current?.focus()

    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onClose()
      if (!hasMultiple) return
      if (event.key === 'ArrowRight') {
        setIndex((value) => (value + 1) % total)
      }
      if (event.key === 'ArrowLeft') {
        setIndex((value) => (value - 1 + total) % total)
      }
    }

    window.addEventListener('keydown', onKey)
    return () => {
      window.removeEventListener('keydown', onKey)
      previouslyFocused?.focus()
    }
  }, [hasMultiple, onClose, total])

  const showPrevious = () => setIndex((value) => (value - 1 + total) % total)
  const showNext = () => setIndex((value) => (value + 1) % total)

  return (
    <div className="modal-root" role="presentation">
      <button
        className="modal-backdrop"
        type="button"
        aria-label="Close project details"
        onClick={onClose}
      />
      <div
        className="modal-panel m8-frame"
        role="dialog"
        aria-modal="true"
        aria-labelledby={titleId}
      >
        <span className="m8-crest" aria-hidden="true">
          <M8Crest />
        </span>
        <span className="m8-corner m8-corner-tl" aria-hidden="true" />
        <span className="m8-corner m8-corner-tr" aria-hidden="true" />
        <span className="m8-corner m8-corner-bl" aria-hidden="true" />
        <span className="m8-corner m8-corner-br" aria-hidden="true" />
        <div className="modal-scroll">
        <div className="modal-top">
          <p className="project-category">{project.category}</p>
          <button
            ref={closeRef}
            className="modal-close"
            type="button"
            onClick={onClose}
          >
            Close
          </button>
        </div>
        <div className="modal-layout">
          <div className="project-gallery">
            <div
              className="gallery-stage"
              onTouchStart={(event) => {
                touchStartX.current = event.changedTouches[0]?.clientX ?? null
              }}
              onTouchEnd={(event) => {
                if (!hasMultiple || touchStartX.current == null) return
                const delta = event.changedTouches[0].clientX - touchStartX.current
                touchStartX.current = null
                if (Math.abs(delta) < 40) return
                if (delta < 0) showNext()
                else showPrevious()
              }}
            >
              <img
                src={current.src}
                alt={`${project.name} visual ${index + 1} of ${total}`}
                width={current.width}
                height={current.height}
              />
            </div>
            {hasMultiple ? (
              <div className="gallery-meta">
                <div className="gallery-controls">
                  <button
                    className="gallery-nav"
                    type="button"
                    aria-label="Previous visual"
                    onClick={showPrevious}
                  >
                    Prev
                  </button>
                  <p className="gallery-count">
                    {index + 1} / {total}
                  </p>
                  <button
                    className="gallery-nav"
                    type="button"
                    aria-label="Next visual"
                    onClick={showNext}
                  >
                    Next
                  </button>
                </div>
                <div className="gallery-thumbs">
                  {project.images.map((image, imageIndex) => (
                    <button
                      key={image.src}
                      className={`gallery-thumb${imageIndex === index ? ' is-active' : ''}`}
                      type="button"
                      aria-label={`Show visual ${imageIndex + 1}`}
                      aria-current={imageIndex === index ? 'true' : undefined}
                      onClick={() => setIndex(imageIndex)}
                    >
                      <img src={image.src} alt="" />
                    </button>
                  ))}
                </div>
              </div>
            ) : null}
          </div>
          <div className="modal-copy">
            <h3 id={titleId}>
              <MaltinerText text={project.name} />
            </h3>
            <p className="modal-facts">
              <span>{project.year}</span>
              <span aria-hidden="true"> / </span>
              <span>{project.tools.join(' · ')}</span>
            </p>
            <div className="modal-rule" aria-hidden="true" />
            <p className="modal-description">{project.description}</p>
            <p className="modal-objective">
              <span>Design objective</span>
              {project.objective}
            </p>
            <a
              className="behance-link"
              href={project.behanceUrl}
              target="_blank"
              rel="noopener noreferrer"
            >
              View on Behance
            </a>
          </div>
        </div>
        </div>
        <span className="m8-flame" aria-hidden="true">
          <M8Flame />
        </span>
      </div>
    </div>
  )
}
