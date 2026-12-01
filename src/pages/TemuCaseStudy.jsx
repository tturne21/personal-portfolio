
import { useEffect } from 'react'
import { Link } from 'react-router-dom'
import projects from '../data/projects'
import '../styles/case-study.css'
import '../styles/interactive-case-study.css'
import ProblemSection from '../components/case-study/ProblemSection'
import DesignProcess from '../components/case-study/DesignProcess'
import DesignSolutions from '../components/case-study/DesignSolutions'
import IndividualContributions from '../components/case-study/IndividualContributions'
import UsabilityTesting from '../components/case-study/UsabilityTesting'
import FinalOutcome from '../components/case-study/FinalOutcome'
import CaseStudyNavigation from '../components/case-study/CaseStudyNavigation'

function TemuCaseStudy() {
  const project = projects.find(
    (item) => item.id === 'temu-redesign'
  )

  useEffect(() => {
    window.scrollTo(0, 0)
  }, [])

  return (
    <main className="case-study">

      <section className="case-study__hero">
        <div className="container">

          <Link
            to="/?section=projects"
            className="case-study__back"
          >
            ← Back to Projects
          </Link>

          <p className="eyebrow">
            UX/UI Case Study · ITIS 4390
          </p>

          <h1 className="case-study__title">
            Temu Redesign
          </h1>

          <p className="case-study__subtitle">
            Reimagining the online shopping experience.
          </p>

          <p className="case-study__intro">
            A collaborative redesign of the Temu
            e-commerce website focused on improving
            usability, accessibility, navigation,
            and user control throughout the
            shopping experience.
          </p>

          <a
            href={project.liveUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="button button--primary"
          >
            Explore Live Website ↗
          </a>

          <dl className="case-study__metadata">

            <div>
              <dt>Project Type</dt>
              <dd>Academic Group Project</dd>
            </div>

            <div>
              <dt>My Role</dt>
              <dd>UX/UI & Front-End Development</dd>
            </div>

            <div>
              <dt>Course</dt>
              <dd>ITIS 4390</dd>
            </div>

            <div>
              <dt>Year</dt>
              <dd>2026</dd>
            </div>

          </dl>

          <div className="case-study__cover">
            <img
              src={project.image}
              alt={project.imageAlt}
              width={763}
              height={605}
              fetchPriority="high"
            />
          </div>

        </div>
      </section>

      <CaseStudyNavigation />

        <ProblemSection />
        
        <DesignProcess />

        <DesignSolutions />

        <IndividualContributions />

        <UsabilityTesting />

        <FinalOutcome />

    </main>
  )
}

export default TemuCaseStudy
