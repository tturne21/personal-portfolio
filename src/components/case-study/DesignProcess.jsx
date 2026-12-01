import { Tabs, Carousel } from './InteractiveControls'

import categorySketch from '../../assets/projects/temu/sketches/category.webp'
import homepageSketch from '../../assets/projects/temu/sketches/homepage.webp'
import checkoutSketch from '../../assets/projects/temu/sketches/checkout.webp'
import mobileSketch from '../../assets/projects/temu/sketches/mobile.webp'
import searchSketch from '../../assets/projects/temu/sketches/search.webp'

import desktopWireframe from '../../assets/projects/temu/wireframes/desktop.png'
import mobileWireframe from '../../assets/projects/temu/wireframes/mobile.png'

import homepagePrototype from '../../assets/projects/temu/prototype/homepage.png'
import productPrototype from '../../assets/projects/temu/prototype/product-details.png'
import checkoutPrototype from '../../assets/projects/temu/prototype/quick-checkout.png'
import { getImageDimensions } from '../../utils/imageDimensions'

const designGoals = [
  {
    title: 'Visual Clarity',
    description:
      'Reduce competing information, improve spacing, and establish a clearer visual hierarchy.',
  },
  {
    title: 'Efficient Navigation',
    description:
      'Help shoppers find relevant products through clearer navigation, search, and filtering.',
  },
  {
    title: 'User Control',
    description:
      'Reduce unnecessary interruptions and provide shoppers with greater control over purchasing decisions.',
  },
  {
    title: 'Accessibility & Feedback',
    description:
      'Provide accessible controls, immediate form feedback, and alternative display preferences such as dark mode.',
  },
]

const sketches = [
  {
    image: homepageSketch,
    title: 'Homepage',
    description:
      'Exploring a more organized homepage with clearer separation between product sections.',
  },
  {
    image: categorySketch,
    title: 'Category Results',
    description:
      'Exploring how products and categories could be presented more clearly.',
    rotated: true,
  },
  {
    image: searchSketch,
    title: 'Product Search',
    description:
      'Exploring a structured layout for finding and browsing products.',
  },
  {
    image: checkoutSketch,
    title: 'Checkout',
    description:
      'Exploring a more direct and understandable purchasing process.',
  },
  {
    image: mobileSketch,
    title: 'Mobile Experience',
    description:
      'Considering how the shopping experience could adapt to smaller screens.',
  },
]

const prototypes = [
  {
    image: homepagePrototype,
    title: 'Homepage Prototype',
    description:
      'A structured product layout with navigation and a theme control.',
  },
  {
    image: productPrototype,
    title: 'Product Details Prototype',
    description:
      'A dedicated space for product information, reviews, quantity selection, and cart actions.',
  },
  {
    image: checkoutPrototype,
    title: 'Quick Checkout Prototype',
    description:
      'A focused purchase flow with shipping, billing, payment methods, and order totals.',
  },
]

function DesignFigure({
  image,
  title,
  description,
  type = '',
}) {
  return (
    <figure className={`design-figure ${type}`}>

      <a
        href={image}
        target="_blank"
        rel="noopener noreferrer"
        className="design-figure__image-link"
        aria-label={`View full-size ${title}`}
      >
        <img
          src={image}
          alt={title}
          {...getImageDimensions(image)}
          loading="lazy"
          decoding="async"
        />
      </a>

      <figcaption>
        <h4>{title}</h4>

        <p>{description}</p>

        <a
          href={image}
          target="_blank"
          rel="noopener noreferrer"
          className="design-figure__expand"
        >
          View full image ↗
        </a>
      </figcaption>

    </figure>
  )
}

function DesignProcess() {
  return (
    <section
      id="design-process"
      className="case-section design-process"
      aria-labelledby="design-heading"
    >
      <div className="container">

        <div className="case-section__heading">

          <p className="eyebrow">
            03 / Design Process
          </p>

          <h2 id="design-heading">
            From ideas to interaction.
          </h2>

          <p>
            Following our heuristic evaluation, our team
            established a design concept focused on
            reducing information overload and creating
            a more organized, transparent, and
            user-friendly shopping experience.
          </p>

          <p>
            Rather than immediately developing the
            website, we explored potential solutions
            through paper sketches, digital wireframes,
            and Figma prototypes.
          </p>

        </div>

        {/* Design goals */}

        <div className="design-goals-grid">

          {designGoals.map((goal, index) => (
            <article
              className="design-goal"
              key={goal.title}
            >
              <span className="design-goal__number">
                {String(index + 1).padStart(2, '0')}
              </span>

              <h3>{goal.title}</h3>

              <p>{goal.description}</p>
            </article>
          ))}

        </div>

        {/* Paper sketches */}

        <Tabs
    label="Design process stages"
    labels={['Sketches', 'Wireframes', 'Prototype']}
  >
<div className="design-stage">

          <div className="design-stage__heading">
            <p className="eyebrow">
              Stage 01 / Explore
            </p>

            <h3>Low-Fidelity Sketches</h3>

            <p>
              Paper sketches allowed our team to explore
              potential layouts before committing to
              detailed visual designs. We considered
              homepage organization, category browsing,
              product search, checkout, and the mobile
              shopping experience.
            </p>
          </div>

          <Carousel
    label="Low-fidelity sketches"
    labels={sketches.map(item => item.title)}
  >

            {sketches.map((sketch) => (
              <DesignFigure
                key={sketch.title}
                {...sketch}
                type="design-figure--sketch"
              />
            ))}

          </Carousel>

          <p className="case-source">
            Source: Assignment 3 — Design Concept
            &amp; Low-Fidelity Sketches.
          </p>

        </div>

        {/* Wireframes */}

        <div className="design-stage">

          <div className="design-stage__heading">

            <p className="eyebrow">
              Stage 02 / Refine
            </p>

            <h3>Desktop &amp; Mobile Wireframes</h3>

            <p>
              Our initial usability testing revealed
              uncertainty about which elements were
              clickable, difficulty locating product
              filters, and confusion about navigation
              and payment actions.
            </p>

            <p>
              We responded by introducing clearer button
              labels, improving navigation, making
              filters easier to recognize, and creating
              a more apparent payment process.
            </p>

          </div>

          <Carousel
    label="Desktop and mobile wireframes"
    labels={['Desktop Wireframes', 'Mobile Wireframes']}
  >

            <DesignFigure
              image={desktopWireframe}
              title="Desktop Wireframes"
              description="Exploring the organization and navigation of the desktop shopping experience."
            />

            <DesignFigure
              image={mobileWireframe}
              title="Mobile Wireframes"
              description="Adapting shopping interactions and page layouts to smaller screens."
            />

          </Carousel>

          <div className="design-links">

            <a
              href="https://www.figma.com/proto/67WlKhD23WhVIKW8wC9TzP/Temu-Desktop---Mobile-Wireframes?node-id=2-4"
              target="_blank"
              rel="noopener noreferrer"
              className="button button--secondary"
            >
              Desktop Wireframes ↗
            </a>

            <a
              href="https://www.figma.com/proto/67WlKhD23WhVIKW8wC9TzP/Temu-Desktop---Mobile-Wireframes?node-id=43-81"
              target="_blank"
              rel="noopener noreferrer"
              className="button button--secondary"
            >
              Mobile Wireframes ↗
            </a>

          </div>

          <p className="case-source">
            Source: Assignment 5 — Wireframe Creation.
          </p>

        </div>

        {/* Prototype */}

        <div className="design-stage">

          <div className="design-stage__heading">

            <p className="eyebrow">
              Stage 03 / Prototype
            </p>

            <h3>Figma Prototype</h3>

            <p>
              The prototype brought our proposed
              layouts together into a shopping
              experience that could be evaluated
              before implementation.
            </p>

            <p>
              Our focus was on making product discovery,
              product selection, and checkout easier
              to understand while maintaining a
              consistent interface.
            </p>

          </div>

          <Carousel
    label="Interactive prototypes"
    labels={prototypes.map(item => item.title)}
  >

            {prototypes.map((prototype) => (
              <DesignFigure
                key={prototype.title}
                {...prototype}
              />
            ))}

          </Carousel>

          <p className="case-source">
            Source: Team Figma prototype export.
          </p>

        </div>
</Tabs>

      </div>
    </section>
  )
}

export default DesignProcess
