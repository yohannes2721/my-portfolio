import Button from '../components/Button.jsx'
import SocialIcon from '../components/SocialIcon.jsx'
import profile from '../data/profile.js'
import profilePhoto from '../assets/yohannes.jpg'

function Hero() {
  return (
    <section className="hero container">
      <div className="hero-copy">
        <div className="availability"><span /> Computer Engineering student · {profile.location}</div>
        <h1>Building useful<br />web tools for<br /><span>real life.</span></h1>
        <p className="hero-intro">I’m {profile.name}, a {profile.role.toLowerCase()} who enjoys turning practical problems into clear, useful software to solve real-world challenges.</p>
        <div className="hero-actions">
          <Button href="#work">Explore my work <span aria-hidden="true">↘</span></Button>
          <a className="text-link" href={profile.resume} download>Download CV <span aria-hidden="true">↓</span></a>
        </div>
        <div className="hero-socials" aria-label="Social profiles">
          <a href={profile.github} target="_blank" rel="noreferrer" aria-label="GitHub" title="GitHub">
            <SocialIcon type="github" />
          </a>
          <a href={profile.linkedin} target="_blank" rel="noreferrer" aria-label="LinkedIn" title="LinkedIn">
            <SocialIcon type="linkedin" />
          </a>
        </div>
      </div>
      <img
        className="hero-art hero-photo"
        src={profilePhoto}
        alt="Portrait of Yohannes Talema"
      />
      <a className="scroll-cue" href="#about"><span /> Scroll to explore</a>
    </section>
  )
}

export default Hero
