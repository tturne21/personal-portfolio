
import headshot from '../assets/headshot.webp'
import '../styles/hero.css'
import { Link } from 'react-router-dom'

function Hero() {
  return (
    <section id="home" className="hero section">
      <div className="container hero-container">

        <div className="hero-content">

          <p className="eyebrow">
            Welcome to my portfolio
          </p>

          <div
            className="hero-accent"
            aria-hidden="true"
          />

          <h1 className="hero-title">
            Tiana Turner.
          </h1>

          <h2 className="hero-subtitle">
            Technology, Analytics &amp; Design
          </h2>

          <p className="hero-description">
            Combining analytical thinking, technology,
            and user-centered design to solve real-world
            problems and create meaningful digital
            experiences.
          </p>

          <Link
            to="/?section=projects"
            className="button button--primary"
            onClick={() => {
                document
                .getElementById('projects')
                ?.scrollIntoView()
            }}
            >
            Explore My Work
            <span aria-hidden="true">↓</span>
            </Link>

        </div>

        <div className="hero-visual">
          <div className="hero-image-frame">
            <img
              src={headshot}
              alt="Professional portrait of Tiana Turner"
              width={1000}
              height={1500}
              className="hero-image"
              fetchPriority="high"
              loading="eager"
              decoding="async"
            />
          </div>
        </div>

      </div>
    </section>
  )
}

export default Hero
