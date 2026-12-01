import { Tabs, Expandable } from './InteractiveControls'

const tasks = [
  {
    number: '01',
    task: 'Switch display theme',
    time: 2,
    misclicks: 0,
    observation:
      'Quickly located the theme toggle and preferred dark mode.',
  },
  {
    number: '02',
    task: 'Search for a phone accessory',
    time: 20,
    misclicks: 1,
    observation:
      'Attempted to type into the search field before finding the product in the Popular section.',
  },
  {
    number: '03',
    task: 'Change color and add to cart',
    time: 4,
    misclicks: 0,
    observation:
      'Selected the blue phone case and received an add-to-cart confirmation.',
  },
  {
    number: '04',
    task: 'Complete a quick purchase',
    time: 15,
    misclicks: 0,
    observation:
      'Selected the black phone case and completed the Buy Now process.',
  },
  {
    number: '05',
    task: 'Checkout and confirmation',
    time: 40,
    misclicks: 0,
    observation:
      'Encountered a payment validation error, corrected the issue, and received confirmation.',
  },
]

const peerFindings = [
  {
    title: 'Product selection',
    description:
      'Participants hesitated when locating size and color options and were sometimes unsure what would happen when selecting a product.',
  },
  {
    title: 'Navigation and categories',
    description:
      'Participants expected related products to appear under familiar categories and suggested clearer menu organization.',
  },
  {
    title: 'Interactive elements',
    description:
      'Some buttons, icons, and filters were difficult to identify as interactive elements.',
  },
  {
    title: 'Checkout visibility',
    description:
      'Participants suggested making payment methods and purchasing controls easier to locate.',
  },
]

const iterations = [
  {
    finding: 'Product options were difficult to locate.',
    response:
      'Introduced interactive color swatches and size selection directly within product cards.',
    status: 'Implemented',
  },
  {
    finding: 'Users needed clearer feedback for incomplete selections.',
    response:
      'Added contextual size validation to guide users before adding products to their cart.',
    status: 'Implemented',
  },
  {
    finding: 'Some icons and controls were difficult to see.',
    response:
      'Identified clearer labels, stronger contrast, and increased control visibility as design priorities.',
    status: 'Design recommendation',
  },
  {
    finding: 'Users expected to type into search and checkout fields.',
    response:
      'Identified functional search and editable form fields as priorities for the implemented website.',
    status: 'Design recommendation',
  },
  {
    finding: 'Users experienced difficulty navigating between pages.',
    response:
      'Recommended consistent header navigation and functional links between shopping pages.',
    status: 'Design recommendation',
  },
  {
    finding: 'Checkout pricing and payment requirements caused confusion.',
    response:
      'Recommended consistent pricing, clearer payment requirements, and more visible checkout controls.',
    status: 'Design recommendation',
  },
]

function UsabilityTesting() {
  const totalTime = tasks.reduce(
    (total, task) => total + task.time,
    0
  )

  const totalMisclicks = tasks.reduce(
    (total, task) => total + task.misclicks,
    0
  )

  return (
    <section
      id="usability-testing"
      className="case-section usability-testing"
      aria-labelledby="testing-heading"
    >
      <div className="container">

        <div className="case-section__heading">

          <p className="eyebrow">
            06 / Usability Testing
          </p>

          <h2 id="testing-heading">
            Designing through observation and feedback.
          </h2>

          <p>
            Usability testing helped our team evaluate
            whether the redesigned shopping experience
            addressed the problems identified during
            our initial research.
          </p>

          <p>
            We evaluated early sketches and interactive
            prototypes through task-based testing,
            participant observations, and follow-up
            interviews.
          </p>

        </div>

        {/* Early peer testing */}

        <Tabs
    label="Usability testing and results"
    labels={[
      'Peer Feedback',
      'Methodology',
      'Participant Results',
      'Design Iterations',
    ]}
  >
<div className="testing-stage">

          <p className="eyebrow">
            Round 01 / Early Peer Testing
          </p>

          <h3>Evaluating our initial design concepts.</h3>

          <p className="testing-stage__description">
            During early peer testing, participants
            completed shopping tasks involving product
            discovery, category navigation, size and
            color selection, and quick checkout.
            Their feedback helped identify areas that
            needed further refinement.
          </p>

          <div className="testing-findings-grid">

            {peerFindings.map((finding, index) => (
              <article
                className="testing-finding"
                key={finding.title}
              >
                <span className="testing-finding__number">
                  {String(index + 1).padStart(2, '0')}
                </span>

                <h4>{finding.title}</h4>

                <p>{finding.description}</p>
              </article>
            ))}

          </div>

        </div>

        {/* Prototype testing methodology */}

        <div className="testing-stage">

          <p className="eyebrow">
            Round 02 / Prototype Testing
          </p>

          <h3>Evaluating the interactive prototype.</h3>

          <p className="testing-stage__description">
            Our team conducted individual usability
            testing sessions with four participants.
            Each participant was asked to complete
            five shopping tasks while we recorded
            task times, misclicks, observations,
            and user comments.
          </p>

          <div className="testing-method-grid">

            <div>
              <strong>04</strong>
              <span>Participants</span>
            </div>

            <div>
              <strong>05</strong>
              <span>Tasks per participant</span>
            </div>

            <div>
              <strong>02</strong>
              <span>Interview stages</span>
            </div>

          </div>

          <div className="testing-methodology">

            <h4>Testing Methodology</h4>

            <ol>
              <li>
                Ask participants about their previous
                experience with e-commerce websites.
              </li>

              <li>
                Provide five predefined shopping tasks.
              </li>

              <li>
                Observe interactions without guiding
                participants through the interface.
              </li>

              <li>
                Record task times, misclicks,
                difficulties, and comments.
              </li>

              <li>
                Conduct follow-up interviews to identify
                strengths and areas for improvement.
              </li>
            </ol>

          </div>

        </div>

        {/* Individual testing session */}

        <div className="testing-stage">

          <p className="eyebrow">
            My Individual Testing Session
          </p>

          <h3>Observing a real shopping experience.</h3>

          <p className="testing-stage__description">
            I conducted a usability testing session
            with Participant 3, an experienced online
            shopper with approximately 14 years of
            e-commerce experience.
          </p>

          <p className="testing-stage__description">
            My session evaluated theme switching,
            product discovery, color selection,
            quick purchasing, and checkout navigation.
          </p>

          <div className="testing-metrics">

            <article className="testing-metric">
              <span>Tasks Tested</span>
              <strong>{tasks.length}</strong>
            </article>

            <article className="testing-metric">
              <span>Total Task Time</span>
              <strong>{totalTime}s</strong>
            </article>

            <article className="testing-metric">
              <span>Recorded Misclicks</span>
              <strong>{totalMisclicks}</strong>
            </article>

          </div>

          {/* Task time visualization */}

          <div className="testing-chart">

            <h4>Individual Participant Task Times</h4>

            <p className="testing-chart__subtitle">
              Prototype testing — Participant 3
            </p>

            {tasks.map((task) => (
              <div
                className="testing-chart__item"
                key={task.number}
              >

                <div className="testing-chart__label">
                  <span>{task.task}</span>
                  <strong>{task.time}s</strong>
                </div>

                <div
                  className="testing-chart__track"
                  aria-hidden="true"
                >
                  <div
                    className="testing-chart__bar"
                    style={{
                      width: `${(task.time / 40) * 100}%`,
                    }}
                  />
                </div>

              </div>
            ))}

            <p className="testing-chart__note">
              Recorded task times reflect one
              participant's prototype session and
              are not representative of all users.
            </p>

          </div>

          {/* Detailed observations */}

          <div className="testing-table-wrapper">

            <table className="testing-table">

              <caption>
                Participant 3 — Task Observations
              </caption>

              <thead>
                <tr>
                  <th scope="col">Task</th>
                  <th scope="col">Time</th>
                  <th scope="col">Misclicks</th>
                  <th scope="col">Observation</th>
                </tr>
              </thead>

              <tbody>

                {tasks.map((task) => (
                  <tr key={task.number}>
                    <th scope="row">{task.task}</th>
                    <td>{task.time}s</td>
                    <td>{task.misclicks}</td>
                    <td>{task.observation}</td>
                  </tr>
                ))}

              </tbody>

            </table>

          </div>

          <div className="participant-feedback">

            <p className="eyebrow">
              Participant Feedback
            </p>

            <blockquote>
              “Easy to navigate.”
            </blockquote>

            <p>
              — Participant 3, describing what
              they liked most about the design
            </p>

            <div className="participant-feedback__summary">

              <div>
                <h4>Positive Feedback</h4>
                <p>
                  The participant preferred dark mode,
                  found navigation straightforward,
                  and described checkout as easy.
                </p>
              </div>

              <div>
                <h4>Areas for Improvement</h4>
                <p>
                  The participant wanted functional
                  text input fields and suggested
                  introducing more color while
                  respecting the brand's identity.
                </p>
              </div>

            </div>

          </div>

        </div>

        {/* Design iterations */}

        <div className="testing-stage">

          <p className="eyebrow">
            Feedback to Implementation
          </p>

          <h3>Turning usability findings into action.</h3>

          <p className="testing-stage__description">
            Feedback from peer and prototype testing
            helped our team identify priorities for
            refining the shopping experience.
            The following examples connect observed
            usability issues to implemented features
            and documented design recommendations.
          </p>

          <div className="iteration-list">

            {iterations.map((item, index) => (
              <article
                className="iteration-item"
                key={item.finding}
              >

                <span className="iteration-number">
                  {String(index + 1).padStart(2, '0')}
                </span>

                <div>
                  <h4>Usability Finding</h4>
                  <p>{item.finding}</p>
                </div>

                <div>
                  <h4>Design Response</h4>
                  <p>{item.response}</p>

                  <span
                    className={
                      item.status === 'Implemented'
                        ? 'iteration-status iteration-status--complete'
                        : 'iteration-status'
                    }
                  >
                    {item.status}
                  </span>
                </div>

              </article>
            ))}

          </div>

        </div>
</Tabs>

        {/* Testing limitations */}

        <Expandable title="Testing limitations and scope">
    <div className="testing-limitations">

          <p className="eyebrow">
            Testing Limitations
          </p>

          <h3>Understanding the scope of our results.</h3>

          <p>
            Our prototype testing involved a small
            participant group and simulated shopping
            interactions. Certain prototype limitations,
            including restricted text input, affected
            how participants completed tasks.
          </p>

          <p>
            These observations provided useful
            qualitative feedback but do not establish
            statistically significant improvements
            or measurable performance differences
            between the original Temu website and
            our final implementation.
          </p>

        </div></Expandable>

        <p className="case-source">
          Sources: Assignment 4 — Peer Usability
          Testing; Assignment 8 — Prototype User
          Testing Report.
        </p>

      </div>
    </section>
  )
}

export default UsabilityTesting
