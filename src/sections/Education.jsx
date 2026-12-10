const education = [
  {
    period: '2024 — 2028',
    school: 'Bahir Dar University',
    qualification: 'Bachelor of Technology · Computer Engineering',
  },
  {
    period: '2019 — 2023',
    school: 'Tenta High School',
    qualification: 'Secondary School',
  },
]

function Education() {
  return (
    <section className="section education-section container">
      <div className="section-title">
        <span className="eyebrow">Education</span>
        <h2>Learning, then building.</h2>
        <p>My academic background and the foundation for what I build next.</p>
      </div>
      <div className="education-list">
        {education.map((item) => (
          <article className="education-item" key={item.school}>
            <span className="education-period">{item.period}</span>
            <div>
              <h3>{item.school}</h3>
              <p>{item.qualification}</p>
            </div>
          </article>
        ))}
      </div>
      <div className="language-note"><span className="eyebrow">Languages</span><p>English <span>·</span> Amharic</p></div>
    </section>
  )
}

export default Education
