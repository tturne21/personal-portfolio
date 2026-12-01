
import {
  Children,
  useState,
  useId,
  useRef,
} from 'react'

export function Accordion({
  items,
  label = 'Expandable details',
  defaultOpen = -1,
}) {
  const [expanded, setExpanded] = useState(defaultOpen)
  const id = useId()

  return (
    <div className="interactive-accordion" aria-label={label}>
      {items.map((item, index) => {
        const isOpen = expanded === index
        const buttonId = id + '-button-' + index
        const panelId = id + '-panel-' + index

        return (
          <article
            key={item.title}
            className={
              'accordion-item' + (isOpen ? ' is-open' : '')
            }
          >
            <h3 className="accordion-heading">
              <button
                id={buttonId}
                type="button"
                className="accordion-trigger"
                aria-expanded={isOpen}
                aria-controls={panelId}
                onClick={() =>
                  setExpanded(isOpen ? -1 : index)
                }
              >
                <span className="interactive-number">
                  {String(index + 1).padStart(2, '0')}
                </span>

                <span className="accordion-title">
                  {item.title}
                </span>

                <span className="accordion-icon" aria-hidden="true">
                  {isOpen ? '−' : '+'}
                </span>
              </button>
            </h3>

            <div
              id={panelId}
              role="region"
              aria-labelledby={buttonId}
              className="accordion-panel"
              hidden={!isOpen}
            >
              {isOpen && item.content}
            </div>
          </article>
        )
      })}
    </div>
  )
}

export function Tabs({
  labels,
  children,
  label = 'Choose a section',
}) {
  const [active, setActive] = useState(0)
  const id = useId()
  const buttons = useRef([])
  const panels = Children.toArray(children)

  function select(index) {
    setActive(index)
    buttons.current[index]?.focus()
  }

  function handleKey(event, index) {
    let next

    switch (event.key) {
      case 'ArrowRight':
        next = (index + 1) % labels.length
        break
      case 'ArrowLeft':
        next = (index - 1 + labels.length) % labels.length
        break
      case 'Home':
        next = 0
        break
      case 'End':
        next = labels.length - 1
        break
      default:
        return
    }

    event.preventDefault()
    select(next)
  }

  return (
    <div className="interactive-tabs">
      <div
        className="interactive-tablist"
        role="tablist"
        aria-label={label}
      >
        {labels.map((name, index) => (
          <button
            key={name}
            ref={element => {
              buttons.current[index] = element
            }}
            id={id + '-tab-' + index}
            type="button"
            role="tab"
            aria-selected={active === index}
            aria-controls={id + '-panel-' + index}
            tabIndex={active === index ? 0 : -1}
            className={
              'interactive-tab' +
              (active === index ? ' is-active' : '')
            }
            onClick={() => setActive(index)}
            onKeyDown={event => handleKey(event, index)}
          >
            <span className="interactive-number">
              {String(index + 1).padStart(2, '0')}
            </span>
            {name}
          </button>
        ))}
      </div>

      {panels.map((panel, index) => (
        <div
          key={index}
          id={id + '-panel-' + index}
          role="tabpanel"
          aria-labelledby={id + '-tab-' + index}
          tabIndex={0}
          hidden={active !== index}
          className="interactive-tabpanel"
        >
          {active === index && panel}
        </div>
      ))}
    </div>
  )
}

export function Carousel({
  children,
  labels = [],
  label = 'Screenshot gallery',
}) {
  const slides = Children.toArray(children)
  const [active, setActive] = useState(0)
  const total = slides.length
  const id = useId()
  const touchStart = useRef(null)

  if (!total) return null

  const current = Math.min(active, total - 1)

  function move(direction) {
    setActive(previous =>
      (previous + direction + total) % total
    )
  }

  function handleKey(event) {
    if (event.target !== event.currentTarget) return

    if (event.key === 'ArrowRight') {
      event.preventDefault()
      move(1)
    }

    if (event.key === 'ArrowLeft') {
      event.preventDefault()
      move(-1)
    }
  }

  function handleTouchEnd(event) {
    if (!touchStart.current) return

    const touch = event.changedTouches[0]
    const dx = touch.clientX - touchStart.current.x
    const dy = touch.clientY - touchStart.current.y

    if (Math.abs(dx) > 60 && Math.abs(dx) > Math.abs(dy)) {
      move(dx < 0 ? 1 : -1)
    }

    touchStart.current = null
  }

  return (
    <section
      className="interactive-carousel"
      aria-roledescription="carousel"
      aria-label={label}
      tabIndex={0}
      onKeyDown={handleKey}
    >
      <div className="carousel-toolbar">
        <div>
          <p className="eyebrow">Explore the Gallery</p>

          <p className="carousel-counter" aria-live="polite">
            {String(current + 1).padStart(2, '0')}
            {' / '}
            {String(total).padStart(2, '0')}
            {labels[current] && ' — ' + labels[current]}
          </p>
        </div>

        <div className="carousel-arrows">
          <button
            type="button"
            aria-label="Previous slide"
            aria-controls={id}
            disabled={total < 2}
            onClick={() => move(-1)}
          >
            ←
          </button>

          <button
            type="button"
            aria-label="Next slide"
            aria-controls={id}
            disabled={total < 2}
            onClick={() => move(1)}
          >
            →
          </button>
        </div>
      </div>

      <div
        id={id}
        className="carousel-slide"
        role="group"
        aria-roledescription="slide"
        aria-label={(current + 1) + ' of ' + total}
        onTouchStart={event => {
          touchStart.current = {
            x: event.touches[0].clientX,
            y: event.touches[0].clientY,
          }
        }}
        onTouchEnd={handleTouchEnd}
      >
        {slides[current]}
      </div>

      {total > 1 && (
        <div className="carousel-pagination">
          {slides.map((_, index) => (
            <button
              key={index}
              type="button"
              className={
                'carousel-dot' +
                (current === index ? ' is-active' : '')
              }
              aria-label={
                'View slide ' + (index + 1) +
                (labels[index] ? ': ' + labels[index] : '')
              }
              aria-current={
                current === index ? 'true' : undefined
              }
              onClick={() => setActive(index)}
            >
              <span />
            </button>
          ))}
        </div>
      )}

      <p className="carousel-hint">
        Use the arrows, swipe on mobile, or select a slide.
      </p>
    </section>
  )
}

export function Expandable({ title, children, open = false }) {
  return (
    <details className="interactive-details" open={open || undefined}>
      <summary>
        <span>{title}</span>
        <span className="details-icon" aria-hidden="true" />
      </summary>

      <div className="interactive-details__content">
        {children}
      </div>
    </details>
  )
}
