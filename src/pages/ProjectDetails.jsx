import { Link } from '../components/RouteLink.jsx'
import Button from '../components/Button.jsx'
import NotFound from './NotFound.jsx'
import projects from '../data/projects.js'

function ProjectDetails({ slug }) {
  const project = projects.find((item) => item.slug === slug)
  if (!project) return <NotFound />

  return (
    <main className="inner-page project-detail">
      <section className="container detail-intro">
        <Link className="back-link" href="/projects">← All projects</Link>
        <span className="eyebrow">{project.category}</span>
        <h1>{project.name}<span className="accent-text">.</span></h1>
        <p>{project.description}</p>
        <div className="detail-meta">
          <div><span>My role</span><strong>{project.role}</strong></div>
          <div><span>Year</span><strong>{project.year}</strong></div>
          <div><span>Focus</span><strong>{project.stack.join(' · ')}</strong></div>
        </div>
      </section>
      <div className={`container detail-art project-art project-art--${project.visual}${project.image ? ' project-art--has-image' : ''}`}>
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
      </div>
      <section className="container detail-story">
        <div><span className="eyebrow">The overview</span><h2>{project.name}, from idea to application.</h2></div>
        <div><p>{project.overview}</p><h3>The challenge</h3><p>{project.challenge}</p><h3>The outcome</h3><p>{project.outcome}</p></div>
      </section>
      <section className="container detail-next">
        <span className="eyebrow">More good work</span>
        <Link href="/projects">Explore all projects <span aria-hidden="true">↗</span></Link>
        <Button href="/#contact" variant="outline">Start a conversation <span aria-hidden="true">↗</span></Button>
      </section>
    </main>
  )
}

export default ProjectDetails
