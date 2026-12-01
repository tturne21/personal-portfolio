
import { useEffect } from 'react'
import { useLocation } from 'react-router-dom'
import Hero from '../components/Hero'
import FeaturedProjects from '../components/FeaturedProjects'

function Home() {
  const { search } = useLocation()

  useEffect(() => {
    const section = new URLSearchParams(search).get('section')

    if (section === 'projects') {
      document.getElementById('projects')?.scrollIntoView({
        block: 'start',
      })
    } else {
      window.scrollTo(0, 0)
    }
  }, [search])

  return (
    <main>
      <Hero />
      <FeaturedProjects />
    </main>
  )
}

export default Home
