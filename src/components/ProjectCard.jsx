
import '../styles/projects.css'

function ProjectCard({ project }) {
  return (
    <article className="project-card">

      <div className="project-card__visual">
        <img
          src={project.image}
          alt={project.imageAlt}
          width={763}
          height={605}
          className="project-card__image"
          loading="lazy"
        />
      </div>

      <div className="project-card__content">

        <p className="project-card__category">
          {project.number} / {project.category}
        </p>

        <h3 className="project-card__title">
          {project.title}
        </h3>

        <p className="project-card__subtitle">
          {project.subtitle} · {project.year}
        </p>

        <p className="project-card__description">
          {project.description}
        </p>

        <ul
          className="project-card__tags"
          aria-label="Project skills"
        >
          {project.tags.map((tag) => (
            <li key={tag} className="project-card__tag">
              {tag}
            </li>
          ))}
        </ul>

        <div className="project-card__actions">

          <a
            href={project.caseStudyUrl}
            className="button button--primary"
          >
            View Case Study
            <span aria-hidden="true">→</span>
          </a>

          <a
            href={project.liveUrl}
            className="project-card__live-link"
            target="_blank"
            rel="noopener noreferrer"
          >
            Live Website
            <span aria-hidden="true">↗</span>
          </a>

        </div>

      </div>
    </article>
  )
}

export default ProjectCard
