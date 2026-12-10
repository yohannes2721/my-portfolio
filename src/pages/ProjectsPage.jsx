import Projects from '../sections/Projects.jsx'

function ProjectsPage() {
  return (
    <main className="inner-page">
      <section className="page-intro container">
        <span className="eyebrow">Selected projects</span>
        <h1>Building practical<br /><span className="accent-text">software solutions.</span></h1>
        <p>Medicine inventory, student accommodation, and learning management projects.</p>
      </section>
      <Projects />
    </main>
  )
}

export default ProjectsPage
