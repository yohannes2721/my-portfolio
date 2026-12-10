import SectionTitle from '../components/SectionTitle.jsx'
import experience from '../data/experience.js'

function Experience() {
  return (
    <section className="section experience-section container" id="experience">
      <div className="experience-intro">
        <SectionTitle eyebrow="The path so far" title="Learning by making." description="A few chapters, with plenty of good people along the way." />
      </div>
      <div className="experience-list">
        {experience.map((item) => (
          <article className="experience-item" key={item.period}>
            <span className="experience-period">{item.period}</span>
            <div className="experience-description">
              <h3>{item.title}</h3>
              <span>{item.company}</span>
              <p>{item.description}</p>
            </div>
            <span className="experience-plus" aria-hidden="true">↗</span>
          </article>
        ))}
      </div>
    </section>
  )
}

export default Experience
