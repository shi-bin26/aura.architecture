import { Link, useParams } from 'react-router-dom'
import projects from '../data/projects.js'
import { getProjectMapUrls } from '../data/projects.js'
import ProjectGallery from '../components/ProjectGallery.jsx'
import './ProjectDetails.css'

const INFO_ROWS = [
  ['Project Name', 'name'],
  ['Location', 'location'],
  ['Type', 'category'],
  ['Status', 'status'],
  ['Year', 'year'],
  ['Site Area', 'siteArea'],
  ['Build-up Area', 'builtUpArea'],
  ['Client', 'client'],
  ['Design By', 'designBy'],
  ['Interior Design By', 'interiorDesignBy'],
]

export default function ProjectDetails() {
  const { slug } = useParams()
  const project = projects.find((p) => p.slug === slug)

  if (!project) {
    return (
      <div className="wrap page">
        <h1>Project not found</h1>
        <p>
          <Link to="/projects" className="home-section-link">← Back to projects</Link>
        </p>
      </div>
    )
  }

  const related = projects.filter((p) => p.slug !== slug && p.category === project.category).slice(0, 3)
  const mapUrls = getProjectMapUrls(project.location)

  return (
    <div>
      <div className="pd-hero">
        <img src={project.coverImage} alt={project.name} fetchPriority="high" decoding="async" />
      </div>

      <div className="wrap pd-body">
        <header className="pd-head" data-reveal>
          <h1>{project.name}</h1>
          <p>{project.location}, India</p>
        </header>

        <p className="pd-statement" data-reveal>{project.statement}</p>

        <section className="pd-location" aria-labelledby="project-location-heading" data-reveal="scale">
          <div className="pd-location-head">
            <h2 id="project-location-heading">Location</h2>
            <a
              href={mapUrls.directions}
              target="_blank"
              rel="noreferrer"
              className="pd-directions"
            >
              Get directions
              <span aria-hidden="true">↗</span>
            </a>
          </div>
          <iframe
            className="pd-map"
            title={`Map of ${project.name}`}
            src={mapUrls.embed}
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            allowFullScreen
          />
        </section>

        <table className="pd-table" data-reveal="left">
          <tbody>
            {INFO_ROWS.map(([label, key]) => (
              <tr key={key}>
                <th>{label}</th>
                <td>{project[key]}</td>
              </tr>
            ))}
          </tbody>
        </table>

        {project.interiorGallery?.length > 0 && (
          <section className="pd-interior-section" aria-labelledby="project-interior-heading" data-reveal>
            <div className="pd-interior-heading">
              <div>
                <span className="eyebrow">Interior design · {project.interiorDesignBy}</span>
                <h2 id="project-interior-heading">Interior spaces</h2>
              </div>
              <p>
                Interior design developed alongside the architecture, shaped by
                light, material and everyday use.
              </p>
            </div>
            <div className="pd-interior-gallery">
              <ProjectGallery
                images={project.interiorGallery}
                projectName={`${project.name} interior`}
              />
            </div>
          </section>
        )}

        <section className="pd-gallery-section">
          <h2 data-reveal>Gallery</h2>
          <ProjectGallery images={project.gallery} projectName={project.name} />
        </section>

        {related.length > 0 && (
          <section className="pd-related" data-reveal>
            <h2>Related Projects</h2>
            <div className="pd-related-list">
              {related.map((p, index) => (
                <Link
                  key={p.id}
                  to={`/projects/${p.slug}`}
                  className="pd-related-item"
                  data-reveal
                  style={{ '--reveal-delay': `${Math.min(index * 90, 270)}ms` }}
                >
                  <img src={p.coverImage} alt={p.name} loading="lazy" decoding="async" />
                  <span>{p.name}</span>
                </Link>
              ))}
            </div>
          </section>
        )}
      </div>
    </div>
  )
}
