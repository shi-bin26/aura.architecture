import { Link } from 'react-router-dom'
import projects from '../data/projects.js'
import services from '../data/services.js'
import ProjectCard from '../components/ProjectCard.jsx'
import './Home.css'

export default function Home() {
  const featured = projects.slice(0, 3)
  const ongoing = projects.find((p) => p.status === 'Ongoing')

  return (
    <div>
      <section className="home-hero">
        <img
          src="/images/home/hero-interior.webp"
          alt="Daylight entering a contemporary home interior"
          fetchPriority="high"
          decoding="async"
          className="home-hero-image"
        />
        <div className="home-hero-grid" aria-hidden="true" />
        <div className="home-hero-text wrap">
          <h1 data-reveal>
            We design buildings<br />around how light falls.
          </h1>
          <p data-reveal style={{ '--reveal-delay': '140ms' }}>AURA Architecture Studio — KanyaKumari, India</p>
        </div>
      </section>

      <section className="wrap home-intro" data-reveal>
        <p className="home-intro-text">
          AURA is a small studio working across residential, commercial and
          landscape architecture. We take on a limited number of projects at
          a time, so every one gets the same attention from first sketch to
          final handover.
        </p>
        <Link to="/about" className="btn btn-outline">About the studio</Link>
      </section>

      <section className="wrap home-section" data-reveal>
        <div className="home-section-head">
          <h2>Selected Projects</h2>
          <Link to="/projects" className="home-section-link">View all →</Link>
        </div>
        <div className="home-featured-grid">
          {featured.map((p, index) => (
            <ProjectCard key={p.id} project={p} index={index} featured />
          ))}
        </div>
      </section>

      <section className="wrap home-section" data-reveal>
        <h2>Services</h2>
        <ul className="home-services-list">
          {services.map((s, index) => (
            <li
              key={s.id}
              data-reveal="left"
              style={{ '--reveal-delay': `${Math.min(index * 80, 320)}ms` }}
            >
              <Link to="/services" className="home-service-row">
                <span>{s.name}</span>
                <span className="home-service-arrow">→</span>
              </Link>
            </li>
          ))}
        </ul>
      </section>

      {ongoing && (
        <section className="wrap home-section home-ongoing" data-reveal="scale">
          <span className="eyebrow">Currently building</span>
          <Link to={`/projects/${ongoing.slug}`} className="home-ongoing-card">
            <img src={ongoing.coverImage} alt={ongoing.name} loading="lazy" decoding="async" />
            <div>
              <h3>{ongoing.name}</h3>
              <p>{ongoing.location} — {ongoing.category}, {ongoing.year}</p>
            </div>
          </Link>
        </section>
      )}

      <section className="wrap home-philosophy" data-reveal>
        <h2>
          Every project starts with the site — its light, its climate, and
          what was already there before we arrived.
        </h2>
      </section>

      <section className="wrap home-cta" data-reveal>
        <h2>Have a project in mind?</h2>
        <Link to="/contact" className="btn">Start a Project</Link>
      </section>
    </div>
  )
}
