import SectionTitle from '../components/SectionTitle.jsx'
import profile from '../data/profile.js'
import profilePhoto from '../assets/yohannes.jpg'

function About() {
  return (
    <section className="section about-section container" id="about">
      <SectionTitle eyebrow="Profile" title={<>Curious by nature.<br /><span className="accent-text">Built to keep learning.</span></>} />
      <div className="about-content">
        <p className="about-lead">I’m a motivated Computer Engineering student and aspiring full-stack developer.</p>
        <div className="about-copy">
          <p>I work with JavaScript, React, Java, HTML, and CSS, and I’m passionate about building modern web applications, solving problems, and developing practical software solutions.</p>
          <p>My current work includes AI MedGuard, a medicine inventory management project, and contributing to an NGO Management System’s LMS module.</p>
          <div className="about-signoff"><img className="signoff-photo" src={profilePhoto} alt="Portrait of Yohannes Talema" /><span>{profile.location}<br />{profile.role}</span></div>
        </div>
      </div>
      <div className="about-stats">
        <div><strong>2028</strong><span>Expected graduation<br />Bahir Dar University</span></div>
        <div><strong>03</strong><span>Featured projects<br />and contributions</span></div>
        <div><strong>02</strong><span>Languages<br />English · Amharic</span></div>
      </div>
    </section>
  )
}

export default About
