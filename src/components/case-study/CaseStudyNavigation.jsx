
import { useEffect, useRef, useState } from 'react'

const sections = [
  { id: 'problem', label: 'Problem' },
  { id: 'research', label: 'Research' },
  { id: 'design-process', label: 'Process' },
  { id: 'design-solutions', label: 'Solutions' },
  { id: 'contributions', label: 'My Role' },
  { id: 'usability-testing', label: 'Testing' },
  { id: 'final-product', label: 'Final Product' },
  { id: 'reflection', label: 'Reflection' },
]

function CaseStudyNavigation() {
  const [active, setActive] = useState('problem')
  const [headerHeight, setHeaderHeight] = useState(88)
  const navRef = useRef(null)
  const trackRef = useRef(null)

  useEffect(() => {
    const header = document.querySelector('.site-header')

    function measure() {
      setHeaderHeight(header?.offsetHeight || 88)
    }

    measure()

    const observer = new ResizeObserver(measure)

    if (header) observer.observe(header)

    return () => observer.disconnect()
  }, [])

  useEffect(() => {
    let frame = 0

    function updateActiveSection() {
      const offset =
        headerHeight + (navRef.current?.offsetHeight || 60) + 36

      let current = sections[0].id

      for (const section of sections) {
        const element = document.getElementById(section.id)

        if (element && element.getBoundingClientRect().top <= offset) {
          current = section.id
        }
      }

      setActive(current)
    }

    function handleScroll() {
      cancelAnimationFrame(frame)
      frame = requestAnimationFrame(updateActiveSection)
    }

    updateActiveSection()

    window.addEventListener('scroll', handleScroll, { passive: true })
    window.addEventListener('resize', handleScroll)

    return () => {
      cancelAnimationFrame(frame)
      window.removeEventListener('scroll', handleScroll)
      window.removeEventListener('resize', handleScroll)
    }
  }, [headerHeight])

  useEffect(() => {
    const track = trackRef.current
    const button = track?.querySelector('[aria-current="location"]')

    if (!track || !button) return

    const trackRect = track.getBoundingClientRect()
    const buttonRect = button.getBoundingClientRect()

    if (
      buttonRect.left < trackRect.left ||
      buttonRect.right > trackRect.right
    ) {
      track.scrollLeft +=
        buttonRect.left - trackRect.left -
        (track.clientWidth - button.clientWidth) / 2
    }
  }, [active])

  function scrollToSection(id) {
    const section = document.getElementById(id)

    if (!section) return

    const offset =
      headerHeight + (navRef.current?.offsetHeight || 60) + 24

    const position =
      section.getBoundingClientRect().top +
      window.scrollY -
      offset

    const reduceMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches

    window.scrollTo({
      top: Math.max(0, position),
      behavior: reduceMotion ? 'instant' : 'smooth',
    })
  }

  return (
    <nav
      ref={navRef}
      className="interactive-case-nav"
      aria-label="Case study navigation"
      style={{ top: headerHeight }}
    >
      <div className="container interactive-case-nav__inner">
        <div className="case-nav-label">
          Case Study
        </div>

        <div
          ref={trackRef}
          className="case-nav-track"
        >
          {sections.map((section, index) => (
            <button
              key={section.id}
              type="button"
              aria-current={
                active === section.id ? 'location' : undefined
              }
              className={
                'case-nav-button' +
                (active === section.id ? ' is-active' : '')
              }
              onClick={() => scrollToSection(section.id)}
            >
              <span>{String(index + 1).padStart(2, '0')}</span>
              {section.label}
            </button>
          ))}
        </div>
      </div>
    </nav>
  )
}

export default CaseStudyNavigation
