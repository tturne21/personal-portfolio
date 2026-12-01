
import { Link } from 'react-router-dom'
import '../styles/footer.css'

function Footer() {
  const currentYear = new Date().getFullYear()

  return (
    <footer className="portfolio-footer">
      <div className="container">

        <div className="footer-main">

          <div className="footer-brand">

            <Link
              to="/"
              className="footer-logo"
              aria-label="TT — Tiana Turner, Home"
            >
              TT
            </Link>

            <h2>Tiana Turner</h2>

            <p>
              Combining analytical thinking,
              thoughtful design, and technology
              to create meaningful digital experiences.
            </p>

          </div>

          <div className="footer-navigation">

            <h3>Explore</h3>

            <Link to="/">Home</Link>

            <Link to="/?section=projects">
              Projects
            </Link>

            <Link to="/projects/temu-redesign">
              Temu Redesign
            </Link>

          </div>

          <div className="footer-navigation">

            <h3>Connect</h3>

            <a
              href="https://github.com/tturne21"
              target="_blank"
              rel="noopener noreferrer"
            >
              GitHub ↗
            </a>

          </div>

        </div>

        <div className="footer-bottom">

          <p>
            © {currentYear} Tiana Turner.
            All rights reserved.
          </p>

          <p>
            Designed and developed by Tiana Turner.
          </p>

        </div>

      </div>
    </footer>
  )
}

export default Footer
