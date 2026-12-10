import { Link } from './RouteLink.jsx'

function ProjectCard({ project }) {
  return (
    <Link className="project-card" href={`/projects/${project.slug}`}>
      <div className={`project-art project-art--${project.visual}${project.image ? ' project-art--has-image' : ''}`}>
        <div className="art-window">
          {project.image ? (
            <img className="art-window__image" src={project.image} alt={`${project.name} website preview`} />
          ) : (
            <>
              <div className="art-window__bar"><i /><i /><i /></div>
              <div className="art-window__content">
                <span className="art-kicker">{project.name}</span>
                <span className="art-shape art-shape--one" />
                <span className="art-shape art-shape--two" />
                <span className="art-shape art-shape--three" />
              </div>
            </>
          )}
        </div>
        <span className="art-index">{project.number}</span>
        <span className="project-open" aria-hidden="true">↗</span>
      </div>
      <div className="project-card__details">
        <div>
          <span className="project-meta">{project.category}</span>
          <h3>{project.name}</h3>
          <p>{project.description}</p>
        </div>
        <span className="project-arrow" aria-hidden="true">↗</span>
      </div>
    </Link>
  )
}

export default ProjectCard
