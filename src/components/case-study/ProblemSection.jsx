import { Accordion } from './InteractiveControls'

import dealCategories from '../../assets/projects/temu/original/deal-categories.webp'
import productNavigation from '../../assets/projects/temu/original/product-navigation.webp'
import promotionalPopup from '../../assets/projects/temu/original/promotional-popup.webp'
import discountTimer from '../../assets/projects/temu/original/discount-timer.png'
import minimumOrder from '../../assets/projects/temu/original/minimum-order.webp'
import productTitles from '../../assets/projects/temu/original/product-titles.png'
import homepageClutter from '../../assets/projects/temu/original/homepage-clutter.webp'
import searchResults from '../../assets/projects/temu/original/search-results.webp'
import { getImageDimensions } from '../../utils/imageDimensions'

const findings = [
  {
    title: 'Crowded deal categories',
    heuristic: 'Aesthetic and Minimalist Design',
    description:
      'Limited spacing and dense promotional information made it difficult to distinguish between deal categories.',
    image: dealCategories,
  },
  {
    title: 'Inefficient product navigation',
    heuristic: 'Flexibility and Efficiency of Use',
    description:
      'Selecting a product redirected shoppers to another deal page instead of directly opening the selected product.',
    image: productNavigation,
  },
  {
    title: 'Intrusive promotional pop-ups',
    heuristic: 'User Control and Freedom',
    description:
      'Small or obscured close buttons made promotional pop-ups difficult to dismiss.',
    image: promotionalPopup,
  },
  {
    title: 'Misleading promotional patterns',
    heuristic: 'Visibility of System Status and Consistency',
    description:
      'Resetting countdown timers and potentially misleading price comparisons created purchasing pressure and reduced transparency.',
    image: discountTimer,
  },
  {
    title: 'Interrupted checkout experience',
    heuristic: 'Error Prevention and User Control',
    description:
      'Minimum-order requirements interrupted checkout and pressured shoppers to add unwanted products.',
    image: minimumOrder,
  },
  {
    title: 'Overly complicated product titles',
    heuristic: 'Match Between System and the Real World',
    description:
      'Keyword-heavy product titles increased cognitive load and made products more difficult to identify.',
    image: productTitles,
  },
  {
    title: 'Competing homepage promotions',
    heuristic: 'Aesthetic and Minimalist Design',
    description:
      'Multiple banners, promotional labels, and product sections competed for attention without a clear visual hierarchy.',
    image: homepageClutter,
  },
  {
    title: 'Irrelevant search results',
    heuristic: 'Match Between System and the Real World and Efficiency of Use',
    description:
      'Search results displayed unrelated products, making it difficult for shoppers to find what they intended to purchase.',
    image: searchResults,
  },
]

function ProblemSection() {
  return (
    <section
      id="problem"
      className="case-section problem-section"
      aria-labelledby="problem-heading"
    >
      <div className="container">

        <div className="case-section__heading">
          <p className="eyebrow">
            01 / The Problem
          </p>

          <h2 id="problem-heading">
            When shopping becomes overwhelming.
          </h2>

          <p>
            Temu offers a wide variety of affordable
            products, but its original website presents
            usability challenges that can make online
            shopping overwhelming and inefficient.
            Dense promotional content, unclear navigation,
            intrusive pop-ups, and misleading promotional
            patterns create unnecessary friction throughout
            the shopping experience.
          </p>

          <p>
            These issues particularly affect shoppers who
            want to find products quickly, compare options,
            and complete purchases without unnecessary
            distractions or pressure.
          </p>
        </div>

        <div className="case-goal">
          <p className="eyebrow">Our Goal</p>

          <p>
            Create a cleaner, more accessible shopping
            experience that prioritizes clarity,
            transparency, efficiency, and user control.
          </p>
        </div>

        <div
          id="research"
          className="case-section__heading"
        >
          <p className="eyebrow">
            02 / Research &amp; Evaluation
          </p>

          <h2>Understanding the original experience.</h2>

          <p>
            Our team conducted a heuristic evaluation
            of Temu using Nielsen's usability heuristics.
            We identified eight usability problems across
            the browsing, product selection, search,
            and checkout experiences.
          </p>
        </div>

        
        <Accordion
          label="Eight heuristic evaluation findings"
          items={findings.map((finding, index) => ({
            title: finding.title,
            content: (
              <article className="research-detail">
                <div className="research-detail__text">
                  <p className="eyebrow">
                    Finding {String(index + 1).padStart(2, '0')}
                  </p>

                  <h4>Usability heuristic</h4>
                  <p>{finding.heuristic}</p>

                  <h4>Identified problem</h4>
                  <p>{finding.description}</p>
                </div>

                <figure className="research-detail__image">
                  <a
                    href={finding.image}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`View full-size ${finding.title}`}
                  >
                    <img
                      src={finding.image}
                      alt={`Annotated Temu evaluation: ${finding.title}`}
                      {...getImageDimensions(finding.image)}
                      loading="lazy"
                      decoding="async"
                    />
                  </a>

                  <figcaption>
                    Original Temu website — Heuristic evaluation.
                    Select the image to enlarge.
                  </figcaption>
                </figure>
              </article>
            ),
          }))}
        />
        

        <p className="case-source">
          Source: Team Wolf — Heuristic Evaluation
          &amp; Website Critique, ITIS 4390.
        </p>

      </div>
    </section>
  )
}

export default ProblemSection
