import { Tabs } from './InteractiveControls'

import productCards from '../../assets/projects/temu/final/product-cards.webp'
import productDetails from '../../assets/projects/temu/final/product-details.webp'
import sizeValidation from '../../assets/projects/temu/final/size-validation.webp'
import backToTop from '../../assets/projects/temu/final/back-to-top.webp'
import homepage from '../../assets/projects/temu/final/homepage.webp'
import darkMode from '../../assets/projects/temu/final/dark-mode.webp'
import { getImageDimensions } from '../../utils/imageDimensions'

const contributions = [
  {
    number: '01',
    title: 'Reusable Product Card Development',
    category: 'Component Development',
    description:
      'I designed and developed the reusable product card component that serves as a core element of our redesigned shopping experience.',
    implementation:
      'The component brings together product images, names, pricing, color options, size selection, and purchasing controls within a consistent layout. Its reusable structure allows different products to be displayed throughout the website.',
    impact:
      'A consistent product card layout supports easier product comparison, improves readability, and creates a more cohesive shopping experience.',
    skills: [
      'React',
      'Component Architecture',
      'Props',
      'CSS',
      'Reusable Components',
    ],
    image: productCards,
    imageAlt: 'Reusable product cards displaying product information and purchasing controls',
  },
  {
    number: '02',
    title: 'Website-Wide Theme Implementation',
    category: 'Design System',
    description:
      'I implemented the visual theme throughout the redesigned website to establish a consistent appearance across pages and components.',
    implementation:
      'I applied consistent colors, typography, spacing, backgrounds, and interface styling throughout the website to support our team’s design direction.',
    impact:
      'Maintaining a consistent visual identity helps users recognize familiar interface elements and creates a more unified shopping experience.',
    skills: [
      'CSS',
      'Design Systems',
      'Visual Hierarchy',
      'UI Styling',
      'Visual Consistency',
    ],
    image: homepage,
    imageAlt: 'Redesigned homepage demonstrating the website-wide visual theme',
  },
  {
    number: '03',
    title: 'Light and Dark Mode Implementation',
    category: 'Theme Development',
    description:
      'I implemented light and dark mode functionality throughout the website, allowing users to choose their preferred display theme.',
    implementation:
      'The interface responds to theme changes by updating backgrounds, text, buttons, product cards, and other interface elements while maintaining a consistent visual structure.',
    impact:
      'Providing multiple display themes gives users greater control over their browsing experience and accommodates different viewing preferences.',
    skills: [
      'Theme Management',
      'Dynamic Styling',
      'CSS Variables',
      'React',
      'Accessibility Considerations',
    ],
    image: darkMode,
    imageAlt: 'Redesigned website displayed in dark mode',
    secondaryImage: homepage,
    secondaryImageAlt: 'Redesigned website displayed in light mode',
  },
  {
    number: '04',
    title: 'Interactive Product Color Selection',
    category: 'Interaction Design',
    description:
      'I implemented interactive color swatches directly on product cards, allowing shoppers to explore available product variations without leaving the browsing page.',
    implementation:
      'The product image dynamically updates when a different color is selected, providing immediate visual feedback.',
    impact:
      'This feature was designed to make product exploration more efficient and reduce unnecessary navigation.',
    skills: [
      'React',
      'State Management',
      'Event Handling',
      'Interaction Design',
    ],
    image: productCards,
    imageAlt: 'Product cards with interactive color swatches',
  },
  {
    number: '05',
    title: 'Product Selection and State Preservation',
    category: 'Front-End Development',
    description:
      'I implemented product size selection and worked on preserving selected product variations when users navigate between product cards and product details.',
    implementation:
      'Product selection state allows shoppers to continue interacting with a product without unnecessarily repeating their previous selections.',
    impact:
      'Preserving selections supports a more consistent and predictable shopping experience.',
    skills: [
      'React State',
      'Component Communication',
      'Dynamic Rendering',
    ],
    image: productDetails,
    imageAlt: 'Product details with color and size selection',
  },
  {
    number: '06',
    title: 'Inline Validation and Error Prevention',
    category: 'Usability and Feedback',
    description:
      'I implemented inline validation to prevent shoppers from adding products to their cart without selecting a required size.',
    implementation:
      'When a required selection is missing, the interface displays a validation message near the relevant control instead of unnecessarily redirecting the user.',
    impact:
      'This approach provides immediate feedback and helps users identify and correct incomplete selections.',
    skills: [
      'Conditional Rendering',
      'Input Validation',
      'Error Prevention',
      'User Feedback',
    ],
    image: sizeValidation,
    imageAlt: 'Inline validation for a missing size selection',
  },
  {
    number: '07',
    title: 'Responsive Back-to-Top Navigation',
    category: 'Responsive Design',
    description:
      'I developed a Back-to-Top button that allows shoppers to quickly return to the beginning of long product listings.',
    implementation:
      'The button becomes available as users scroll down the page and provides a convenient way to return to the top.',
    impact:
      'This feature was designed to reduce repetitive scrolling and improve navigation across different screen sizes.',
    skills: [
      'JavaScript',
      'Scroll Events',
      'Responsive CSS',
      'Navigation Design',
    ],
    image: backToTop,
    imageAlt: 'Back-to-Top button displayed while browsing products',
  },
]

function ContributionImage({ image, alt }) {
  return (
    <figure className="contribution-figure">
      <a
        href={image}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={`View full-size ${alt}`}
      >
        <img
          src={image}
          alt={alt}
          {...getImageDimensions(image)}
          loading="lazy"
          decoding="async"
        />
      </a>

      <figcaption>{alt}</figcaption>
    </figure>
  )
}

function IndividualContributions() {
  return (
    <section
      id="contributions"
      className="case-section individual-contributions"
      aria-labelledby="contributions-heading"
    >
      <div className="container">

        <div className="case-section__heading">

          <p className="eyebrow">
            05 / Individual Contributions
          </p>

          <h2 id="contributions-heading">
            My role in bringing the redesign to life.
          </h2>

          <p>
            As part of this collaborative redesign,
            my primary responsibilities included
            developing the reusable product card
            component, implementing the website-wide
            visual theme, and introducing light and
            dark mode functionality.
          </p>

          <p>
            I also developed interactive product
            selection features, inline validation,
            and responsive navigation improvements.
            My work combined interface design and
            front-end development to translate our
            team's design concepts into a functional
            shopping experience.
          </p>

        </div>

        <Tabs
    label="Explore my individual contributions"
    labels={contributions.map(item => item.title)}
  >

          {contributions.map((item) => (
            <article
              key={item.number}
              className="contribution-item"
            >

              <div className="contribution-content">

                <p className="eyebrow">
                  {item.number} / {item.category}
                </p>

                <h3>{item.title}</h3>

                <p>{item.description}</p>

                <div className="contribution-detail">

                  <h4>Implementation</h4>

                  <p>{item.implementation}</p>

                </div>

                <div className="contribution-detail">

                  <h4>User Experience Impact</h4>

                  <p>{item.impact}</p>

                </div>

                <ul
                  className="contribution-skills"
                  aria-label="Skills demonstrated"
                >
                  {item.skills.map((skill) => (
                    <li key={skill}>
                      {skill}
                    </li>
                  ))}
                </ul>

              </div>

              <div className="contribution-images">

                <ContributionImage
                  image={item.image}
                  alt={item.imageAlt}
                />

                {item.secondaryImage && (
                  <ContributionImage
                    image={item.secondaryImage}
                    alt={item.secondaryImageAlt}
                  />
                )}

              </div>

            </article>
          ))}

        </Tabs>

        <div className="deployment-contribution">

          <p className="eyebrow">
            08 / Deployment and Delivery
          </p>

          <h3>
            From development to a live website.
          </h3>

          <p>
            In addition to my interface and development
            contributions, I deployed our team's
            redesigned website using GitHub Pages,
            making the implemented project publicly
            accessible for evaluation and demonstration.
          </p>

          <ul
            className="contribution-skills"
            aria-label="Deployment skills"
          >
            <li>Git</li>
            <li>GitHub</li>
            <li>GitHub Pages</li>
            <li>Vite</li>
          </ul>

          <a
            href="https://tturne21.github.io/Temu-Redesign/"
            target="_blank"
            rel="noopener noreferrer"
            className="button button--primary"
          >
            Explore the Live Website ↗
          </a>

        </div>

      </div>
    </section>
  )
}

export default IndividualContributions
