import { Link } from 'react-router-dom'
import { ArrowUpRight } from 'lucide-react'
import './ProjectCard.css'

export default function ProjectCard({ project, index = 0, featured = false }) {
  return (
    <Link
      to={`/projects/${project.slug}`}
      className={`pcard${featured ? ' pcard-featured' : ''}`}
      data-reveal
      style={{ '--reveal-delay': `${Math.min(index * 90, 360)}ms` }}
    >
      <div className="pcard-image">
        <img src={project.coverImage} alt={project.name} loading="lazy" />
        {featured && (
          <>
            <span className="pcard-index">
              {String(index + 1).padStart(2, '0')} / SELECTED
            </span>
            <span className="pcard-arrow" aria-hidden="true">
              <ArrowUpRight size={18} strokeWidth={1.5} />
            </span>
          </>
        )}
        <span className={`status-badge ${project.status.toLowerCase()}`}>
          {project.status}
        </span>
      </div>
      <div className="pcard-info">
        <h3 className="pcard-name">{project.name}</h3>
        <p className="pcard-location">{project.location}</p>
        <p className="pcard-meta">{project.category} · {project.year}</p>
      </div>
    </Link>
  )
}
