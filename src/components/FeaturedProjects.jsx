
import ProjectCard from './ProjectCard'
import projects from '../data/projects'
import '../styles/projects.css'

function FeaturedProjects() {
  return (
    <section
      id="projects"
      className="featured-projects section"
      aria-labelledby="projects-heading"
    >
      <div className="container">

        <div className="featured-projects__heading">

          <p className="eyebrow">
            Selected Work
          </p>

          <h2 id="projects-heading">
            Featured Projects
          </h2>

          <p className="featured-projects__description">
            A collection of projects focused on solving
            real-world problems through technology,
            analytical thinking, and thoughtful design.
          </p>

        </div>

        <div className="featured-projects__grid">

          {projects.map((project) => (
            <ProjectCard
              key={project.id}
              project={project}
            />
          ))}

        </div>

      </div>
    </section>
  )
}

export default FeaturedProjects
