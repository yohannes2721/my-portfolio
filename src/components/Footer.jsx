import { Link } from './RouteLink.jsx'
import SocialIcon from './SocialIcon.jsx'
import profile from '../data/profile.js'
import profilePhoto from '../assets/yohannes.jpg'

const currentYear = new Date().getFullYear()

function Footer() {
  return (
    <footer className="site-footer">
      <div className="container footer-main">
        <div>
          <span className="eyebrow">Have a project in mind?</span>
          <h2>Let’s build something<br /><span>useful together.</span></h2>
        </div>
        <a className="footer-cta" href={`mailto:${profile.email}`} aria-label={`Email ${profile.name}`}>↗</a>
      </div>
      <div className="container footer-bottom">
        <Link className="brand" href="/">
          <img className="brand-mark" src={profilePhoto} alt="" />
          <span>{profile.name}<span className="brand-dot">.</span></span>
        </Link>
        <p>{profile.location} · © {currentYear}</p>
        <div className="footer-links">
          <a href={profile.github} target="_blank" rel="noreferrer" aria-label="GitHub" title="GitHub"><SocialIcon type="github" /></a>
          <a href={profile.linkedin} target="_blank" rel="noreferrer" aria-label="LinkedIn" title="LinkedIn"><SocialIcon type="linkedin" /></a>
          <a href={`mailto:${profile.email}`}>Email ↗</a>
          <a href={profile.resume} download>Resume ↓</a>
        </div>
      </div>
    </footer>
  )
}

export default Footer
