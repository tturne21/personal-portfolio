import { Tabs } from './InteractiveControls'

import originalHomepage from '../../assets/projects/temu/original/homepage-clutter.webp'
import originalNavigation from '../../assets/projects/temu/original/product-navigation.webp'
import originalTitles from '../../assets/projects/temu/original/product-titles.png'
import originalCheckout from '../../assets/projects/temu/original/minimum-order.webp'

import finalHomepage from '../../assets/projects/temu/final/homepage.webp'
import finalProductDetails from '../../assets/projects/temu/final/product-details.webp'
import finalProductCards from '../../assets/projects/temu/final/product-cards.webp'
import finalCheckout from '../../assets/projects/temu/final/checkout.webp'
import sizeValidation from '../../assets/projects/temu/final/size-validation.webp'
import darkMode from '../../assets/projects/temu/final/dark-mode.webp'
import { getImageDimensions } from '../../utils/imageDimensions'

const solutions = [
  {
    title: 'Reducing visual clutter',
    problem:
      'The original homepage contained competing promotions, dense product listings, and limited visual separation.',
    solution:
      'Our redesign introduced clearer product sections, consistent spacing, and a more organized visual hierarchy.',
    rationale:
      'Reducing competing information helps shoppers focus on product discovery without unnecessary distractions.',
    before: originalHomepage,
    after: finalHomepage,
    beforeLabel: 'Original Temu homepage',
    afterLabel: 'Redesigned homepage',
    heuristic: 'Aesthetic and Minimalist Design',
  },
  {
    title: 'Simplifying product navigation',
    problem:
      'The original website introduced unnecessary navigation steps when users attempted to view certain products.',
    solution:
      'Our redesign provides a dedicated product details page with product information and purchasing controls.',
    rationale:
      'Direct navigation reduces unnecessary steps and creates a more predictable browsing experience.',
    before: originalNavigation,
    after: finalProductDetails,
    beforeLabel: 'Original product navigation',
    afterLabel: 'Redesigned product details',
    heuristic: 'Flexibility and Efficiency of Use',
  },
  {
    title: 'Improving product readability',
    problem:
      'Long, keyword-heavy product titles made it difficult to quickly identify and compare products.',
    solution:
      'The redesigned product cards use simplified product names, consistent layouts, and clearer purchasing controls.',
    rationale:
      'Concise information supports faster scanning and reduces the amount of information shoppers must process.',
    before: originalTitles,
    after: finalProductCards,
    beforeLabel: 'Original product titles',
    afterLabel: 'Redesigned product cards',
    heuristic: 'Match Between System and the Real World',
  },
  {
    title: 'Creating a clearer checkout experience',
    problem:
      'Unexpected minimum-order requirements interrupted the original checkout experience.',
    solution:
      'Our redesign presents checkout information and order totals in a more structured purchasing flow.',
    rationale:
      'Presenting essential purchasing information clearly supports transparency and informed decision-making.',
    before: originalCheckout,
    after: finalCheckout,
    beforeLabel: 'Original checkout interruption',
    afterLabel: 'Redesigned checkout',
    heuristic: 'User Control and Freedom',
  },
  {
    title: 'Improving product selection and feedback',
    problem:
      'Shoppers need clear feedback when selecting product variations and completing required purchasing options.',
    solution:
      'Interactive color swatches, dynamic product images, size selection, and inline validation were introduced.',
    rationale:
      'Immediate visual feedback and validation help shoppers understand their selections and prevent incomplete purchasing actions.',
    before: finalProductCards,
    after: sizeValidation,
    beforeLabel: 'Interactive product selection',
    afterLabel: 'Inline size validation',
    comparisonType: 'feature',
    heuristic: 'Error Prevention and Visibility of System Status',
  },
  {
    title: 'Supporting different display preferences',
    problem:
      'A single display theme does not accommodate every viewing preference.',
    solution:
      'Our redesign includes both light and dark mode options.',
    rationale:
      'Allowing users to choose their preferred theme provides greater control over the viewing experience.',
    before: finalHomepage,
    after: darkMode,
    beforeLabel: 'Light mode',
    afterLabel: 'Dark mode',
    comparisonType: 'theme',
    heuristic: 'Flexibility and Efficiency of Use',
  },
]

function ComparisonImage({ image, label, status }) {
  return (
    <figure className="comparison-image">

      <div className="comparison-image__heading">
        <span
          className={`comparison-label comparison-label--${status}`}
        >
          {status === 'before'
            ? 'Before'
            : status === 'after'
              ? 'After'
              : 'Feature'}
        </span>

        <span>{label}</span>
      </div>

      <a
        href={image}
        target="_blank"
        rel="noopener noreferrer"
        className="comparison-image__link"
        aria-label={`View full-size ${label}`}
      >
        <img
          src={image}
          alt={label}
          {...getImageDimensions(image)}
          loading="lazy"
          decoding="async"
        />
      </a>

      <figcaption>
        <a
          href={image}
          target="_blank"
          rel="noopener noreferrer"
        >
          View full image ↗
        </a>
      </figcaption>

    </figure>
  )
}

function DesignSolutions() {
  return (
    <section
  id="design-solutions"
  className="case-section design-solutions"
  aria-labelledby="solutions-heading"
>
      <div className="container">

        <div className="case-section__heading">

          <p className="eyebrow">
            04 / Design Solutions
          </p>

          <h2 id="solutions-heading">
            Turning problems into solutions.
          </h2>

          <p>
            Our design decisions were guided by the
            usability problems identified during our
            initial evaluation and the feedback
            received throughout development.
          </p>

          <p>
            The following comparisons demonstrate how
            our team translated these findings into
            practical interface improvements.
          </p>

        </div>

        <Tabs
    label="Explore design solutions"
    labels={solutions.map(item => item.title)}
  >

          {solutions.map((item, index) => (
            <article
              key={item.title}
              className="solution-item"
            >

              <div className="solution-item__heading">

                <span className="solution-item__number">
                  {String(index + 1).padStart(2, '0')}
                </span>

                <div>
                  <h3>{item.title}</h3>

                  <p className="solution-item__heuristic">
                    {item.heuristic}
                  </p>
                </div>

              </div>

              <div className="solution-description-grid">

                <div>
                  <h4>The Problem</h4>
                  <p>{item.problem}</p>
                </div>

                <div>
                  <h4>Our Solution</h4>
                  <p>{item.solution}</p>
                </div>

              </div>

              <div className="comparison-grid">

                <ComparisonImage
                  image={item.before}
                  label={item.beforeLabel}
                  status={
                    item.comparisonType
                      ? 'feature'
                      : 'before'
                  }
                />

                <ComparisonImage
                  image={item.after}
                  label={item.afterLabel}
                  status={
                    item.comparisonType
                      ? 'feature'
                      : 'after'
                  }
                />

              </div>

              <div className="solution-rationale">

                <p className="eyebrow">
                  Design Rationale
                </p>

                <p>{item.rationale}</p>

              </div>

            </article>
          ))}

        </Tabs>

        <p className="case-source">
          Sources: Team heuristic evaluation,
          design concept, and implemented Temu
          redesign website.
        </p>

      </div>
    </section>
  )
}

export default DesignSolutions
