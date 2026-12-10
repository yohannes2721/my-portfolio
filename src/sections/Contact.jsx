import Button from '../components/Button.jsx'
import profile from '../data/profile.js'

function Contact() {
  return (
    <section className="contact-section container" id="contact">
      <div>
        <span className="eyebrow">Get in touch</span>
        <h2>Have a project in mind?<br /><span>Let’s build it.</span></h2>
        <div className="contact-details">
          <a href={`mailto:${profile.email}`}>{profile.email}</a>
          <a href={`tel:${profile.phone}`}>{profile.phone}</a>
          <span>{profile.location}</span>
        </div>
      </div>
      <Button href={`mailto:${profile.email}`}>Say hello <span aria-hidden="true">↗</span></Button>
    </section>
  )
}

export default Contact
