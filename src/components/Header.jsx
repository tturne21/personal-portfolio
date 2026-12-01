
import { Link, useLocation } from 'react-router-dom'
import '../styles/header.css'

function Header() {
  const { pathname, search } = useLocation()

  const isHome =
    pathname === '/' && search === ''

  const isProjects =
    pathname.startsWith('/projects') ||
    search === '?section=projects'

  return (
    <header className="site-header">
      <div className="container header-container">

        <Link
          to="/"
          className="header-brand"
          aria-label="TT Tiana Turner Personal Portfolio — Home"
          onClick={() => window.scrollTo(0, 0)}
        >
          <span
            className="header-logo"
            aria-hidden="true"
          >
            TT
          </span>

          <div className="header-brand-text">
            <span className="header-name">
              Tiana Turner
            </span>

            <span className="header-tagline">
              Personal Portfolio
            </span>
          </div>
        </Link>

        <nav
          className="header-nav"
          aria-label="Main navigation"
        >
          <Link
            to="/"
            className="header-nav-link"
            aria-current={isHome ? 'page' : undefined}
            onClick={() => window.scrollTo(0, 0)}
          >
            Home
          </Link>

          <Link
            to="/?section=projects"
            className="header-nav-link"
            aria-current={
              isProjects ? 'location' : undefined
            }
            onClick={() => {
              if (pathname === '/') {
                document
                  .getElementById('projects')
                  ?.scrollIntoView()
              }
            }}
          >
            Projects
          </Link>
        </nav>

      </div>
    </header>
  )
}

export default Header
