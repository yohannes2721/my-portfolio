function SectionTitle({ eyebrow, title, description, id }) {
  return (
    <div className="section-title" id={id}>
      {eyebrow && <span className="eyebrow">{eyebrow}</span>}
      <h2>{title}</h2>
      {description && <p>{description}</p>}
    </div>
  )
}

export default SectionTitle
