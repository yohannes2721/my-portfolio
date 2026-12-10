import { Link } from '../components/RouteLink.jsx'
import ProjectCard from '../components/ProjectCard.jsx'
import SectionTitle from '../components/SectionTitle.jsx'
import projects from '../data/projects.js'

function Projects({ limit }) {
  const visibleProjects = limit ? projects.slice(0, limit) : projects

  return (
    <section className="section projects-section container" id="work">
      <div className="section-heading-row">
        <SectionTitle eyebrow="Selected work" title="A few things I’ve made." description="A selection of ideas turned into useful, real-world experiences." />
        {limit && <Link className="text-link desktop-link" href="/projects">All projects <span aria-hidden="true">↗</span></Link>}
      </div>
      <div className="project-grid">
        {visibleProjects.map((project) => <ProjectCard key={project.slug} project={project} />)}
      </div>
      {limit && <Link className="text-link mobile-link" href="/projects">See all projects <span aria-hidden="true">↗</span></Link>}
    </section>
  )
}

export default Projects
