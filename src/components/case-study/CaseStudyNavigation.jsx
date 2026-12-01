
const sections = [
  { id: 'problem', label: 'Problem Statement' },
  { id: 'research', label: 'Research' },
  { id: 'design-process', label: 'Design Process' },
  { id: 'design-solutions', label: 'Design Solutions' },
  { id: 'contributions', label: 'My Contributions' },
  { id: 'usability-testing', label: 'Usability Testing' },
  { id: 'final-product', label: 'Final Product' },
  { id: 'reflection', label: 'Reflection' },
]

function CaseStudyNavigation() {
  function scrollToSection(id) {
    const section = document.getElementById(id)

    if (!section) {
      console.error(`Section not found: ${id}`)
      return
    }

    const header = document.querySelector('header')
    const headerHeight = header?.offsetHeight || 80

    const position =
      section.getBoundingClientRect().top +
      window.scrollY -
      headerHeight -
      24

    const reduceMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches

    window.scrollTo({
      top: position,
      behavior: reduceMotion ? 'instant' : 'smooth',
    })
  }

  return (
    <nav
      className="case-navigation"
      aria-label="Case study table of contents"
    >
      <div className="container">

        <p className="eyebrow">
          Explore the Case Study
        </p>

        <h2>Project Overview</h2>

        <div className="case-navigation__grid">

          {sections.map((section, index) => (
            <button
              key={section.id}
              type="button"
              className="case-navigation__link"
              onClick={() => scrollToSection(section.id)}
            >
              <span className="case-navigation__number">
                {String(index + 1).padStart(2, '0')}
              </span>

              <span>{section.label}</span>

              <span
                className="case-navigation__arrow"
                aria-hidden="true"
              >
                ↘
              </span>
            </button>
          ))}

        </div>

      </div>
    </nav>
  )
}

export default CaseStudyNavigation
