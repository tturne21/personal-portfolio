import { Carousel, Expandable } from './InteractiveControls'

import homepage from '../../assets/projects/temu/final/homepage.webp'
import productDetails from '../../assets/projects/temu/final/product-details.webp'
import checkout from '../../assets/projects/temu/final/checkout.webp'
import darkMode from '../../assets/projects/temu/final/dark-mode.webp'
import { getImageDimensions } from '../../utils/imageDimensions'

const finalScreens = [
  {
    image: homepage,
    title: 'Homepage',
    description:
      'A more organized shopping experience with consistent product cards and clearer visual hierarchy.',
  },
  {
    image: productDetails,
    title: 'Product Details',
    description:
      'Dedicated product information with interactive purchasing options.',
  },
  {
    image: checkout,
    title: 'Checkout Experience',
    description:
      'A structured purchasing flow with clearly presented order information.',
  },
  {
    image: darkMode,
    title: 'Dark Mode',
    description:
      'An alternative display theme that maintains visual consistency throughout the website.',
  },
]

const validationAreas = [
  {
    title: 'Product Interactions',
    description:
      'Reviewed color selection, dynamic product images, size selection, and required product options.',
  },
  {
    title: 'Cart Functionality',
    description:
      'Checked product information and the consistency of selected product variations within the cart.',
  },
  {
    title: 'Checkout Consistency',
    description:
      'Reviewed checkout summaries, product information, pricing, and purchasing controls.',
  },
  {
    title: 'Responsive Layout',
    description:
      'Reviewed alignment, spacing, navigation, and interface behavior across different screen sizes.',
  },
  {
    title: 'Theme Consistency',
    description:
      'Reviewed light and dark mode styling across pages and reusable interface components.',
  },
  {
    title: 'Accessibility Review',
    description:
      'Used Lighthouse and manual interface checks to evaluate accessibility and identify potential issues.',
  },
]

const lessons = [
  {
    number: '01',
    title: 'Design with the user in mind.',
    description:
      'This project reinforced the importance of understanding how users interact with an interface before making design decisions. A visually appealing website must also provide clear navigation, useful feedback, and predictable interactions.',
  },
  {
    number: '02',
    title: 'Build reusable and consistent components.',
    description:
      'Developing the product card and implementing the website-wide theme demonstrated how reusable components and consistent styling can support maintainability and create a unified user experience.',
  },
  {
    number: '03',
    title: 'Use feedback to guide improvements.',
    description:
      'Conducting usability testing and reviewing peer feedback helped me recognize issues that may not be obvious during development. Testing provided a foundation for refining interactions and evaluating design decisions.',
  },
  {
    number: '04',
    title: 'Connect design with development.',
    description:
      'Transforming sketches and prototypes into a functional React website strengthened my understanding of how design decisions translate into component architecture, state management, responsive styling, and deployment.',
  },
]

function FinalOutcome() {
  return (
    <section
      id="final-product"
      className="case-section final-outcome"
      aria-labelledby="outcome-heading"
    >
      <div className="container">

        <div className="case-section__heading">

          <p className="eyebrow">
            07 / Final Product
          </p>

          <h2 id="outcome-heading">
            A more intentional shopping experience.
          </h2>

          <p>
            Our final redesign brings together
            the research, design concepts, usability
            findings, and development work completed
            throughout the project.
          </p>

          <p>
            The result is a functional e-commerce
            website prototype designed to provide
            clearer information, consistent styling,
            improved purchasing controls, and
            greater user control.
          </p>

        </div>

        {/* Final website gallery */}

        <Carousel
    label="Final redesigned website screenshots"
    labels={finalScreens.map(screen => screen.title)}
  >

          {finalScreens.map((screen) => (
            <figure
              className="outcome-screen"
              key={screen.title}
            >

              <a
                href={screen.image}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`View full-size ${screen.title}`}
              >
                <img
                  src={screen.image}
                  alt={`${screen.title} of the redesigned Temu website`}
                  {...getImageDimensions(screen.image)}
                  loading="lazy"
                  decoding="async"
                />
              </a>

              <figcaption>

                <h3>{screen.title}</h3>

                <p>{screen.description}</p>

              </figcaption>

            </figure>
          ))}

        </Carousel>

        {/* Final validation */}

        <div className="outcome-stage">

          <p className="eyebrow">
            Final Implementation Review
          </p>

          <h3>
            Evaluating the completed experience.
          </h3>

          <p className="outcome-stage__description">
            Following implementation, the website
            underwent functional, visual, responsive,
            and accessibility checks to identify
            inconsistencies and verify expected
            interface behavior.
          </p>

          <Expandable title="View final validation and quality checks">
    <div className="validation-grid">

            {validationAreas.map((area) => (
              <article
                className="validation-card"
                key={area.title}
              >

                <span
                  className="validation-icon"
                  aria-hidden="true"
                >
                  ✓
                </span>

                <h4>{area.title}</h4>

                <p>{area.description}</p>

              </article>
            ))}

          </div></Expandable>

          <p className="outcome-note">
            These implementation checks evaluated
            the functionality and consistency of
            the redesigned website. They do not
            represent a controlled comparison
            against the original Temu website
            or establish full accessibility
            compliance.
          </p>

        </div>

        {/* Personal reflection */}

        <div
          id="reflection"
          className="outcome-stage"
        >

          <p className="eyebrow">
            08 / Personal Reflection
          </p>

          <h3>
            What this project taught me.
          </h3>

          <p className="outcome-stage__description">
            This project allowed me to strengthen
            my technical and design skills while
            working collaboratively to solve
            real-world usability problems.
          </p>

          <div className="reflection-grid">

            {lessons.map((lesson) => (
              <article
                className="reflection-card"
                key={lesson.number}
              >

                <span className="reflection-number">
                  {lesson.number}
                </span>

                <h4>{lesson.title}</h4>

                <p>{lesson.description}</p>

              </article>
            ))}

          </div>

        </div>

        {/* Future improvements */}

        <Expandable title="Explore future improvements">
    <div className="future-improvements">

          <p className="eyebrow">
            Looking Ahead
          </p>

          <h3>
            Opportunities for continued improvement.
          </h3>

          <p>
            Given additional development time,
            I would continue refining the website
            through broader usability testing,
            more comprehensive accessibility
            evaluations, and further testing
            across devices and screen sizes.
          </p>

          <p>
            I would also conduct comparative
            usability testing between the original
            website and our redesign to better
            understand whether the implemented
            changes improve task efficiency,
            error rates, and user satisfaction.
          </p>

        </div></Expandable>

        {/* Final project call to action */}

        <div className="outcome-cta">

          <p className="eyebrow">
            Explore the Final Project
          </p>

          <h3>
            From concept to implementation.
          </h3>

          <p>
            Experience the redesigned shopping
            interface, explore product interactions,
            switch between light and dark mode,
            and navigate the implemented purchasing
            experience.
          </p>

          <div className="outcome-cta__actions">

            <a
              href="https://tturne21.github.io/Temu-Redesign/"
              target="_blank"
              rel="noopener noreferrer"
              className="button button--primary"
            >
              View Live Website ↗
            </a>

            <a
              href="https://github.com/tturne21/Temu-Redesign"
              target="_blank"
              rel="noopener noreferrer"
              className="button button--secondary"
            >
              View Source Code ↗
            </a>

          </div>

          <p className="outcome-cta__disclaimer">
            Academic redesign project created
            for educational purposes. Not affiliated
            with or endorsed by Temu.
          </p>

        </div>

      </div>
    </section>
  )
}

export default FinalOutcome
