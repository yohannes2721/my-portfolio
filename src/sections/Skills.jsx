import SectionTitle from '../components/SectionTitle.jsx'
import skillGroups from '../data/skills.js'

function Skills() {
  return (
    <section className="section skills-section container">
      <SectionTitle eyebrow="What I bring" title="A thoughtful mix of skills." description="The right combination of ideas, craft, and care for the details." />
      <div className="skill-groups">
        {skillGroups.map((group, index) => (
          <article className="skill-group" key={group.title}>
            <span className="skill-group__number">0{index + 1}</span>
            <h3>{group.title}</h3>
            <ul>{group.skills.map((skill) => <li key={skill}>{skill}</li>)}</ul>
          </article>
        ))}
      </div>
    </section>
  )
}

export default Skills
