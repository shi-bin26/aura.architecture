import './About.css'

const process = [
  {
    number: '01',
    name: 'Read',
    description: 'Understand the site and its context, climate, topography, culture and vegetation.',
  },
  {
    number: '02',
    name: 'Interpret',
    description: 'Find the opportunities and constraints in light, wind, views, movement, edges and material.',
  },
  {
    number: '03',
    name: 'Respond',
    description: 'Translate those conditions into orientation, form, openings, circulation and material.',
  },
  {
    number: '04',
    name: 'Experience',
    description: 'Create spaces that belong through human scale, light, materiality, landscape and atmosphere.',
  },
]

const elements = [
  ['Context', 'Understand the surrounding culture, landscape and built fabric.'],
  ['Climate', 'Respond to sun, wind, rainfall, temperature and seasonal change.'],
  ['Topography', 'Work with the natural terrain rather than against it.'],
  ['Material', 'Choose materials that belong to the place and its character.'],
  ['Light', 'Use natural light to shape atmosphere, orientation and experience.'],
  ['Vegetation', 'Respect existing landscape and the relationship between built and natural systems.'],
  ['Movement', 'Consider how people approach, enter, move through and occupy a place.'],
  ['Human experience', 'Design for scale, views, privacy, comfort, connection and well-being.'],
]

export default function About() {
  return (
    <div className="wrap page about-page">
      <header className="page-head about-head" data-reveal>
        <span className="eyebrow">About AURA</span>
        <h1>Built from the site.</h1>
        <p>Design is discovered, not imposed.</p>
      </header>

      <section className="about-block about-philosophy" data-reveal>
        <div>
          <span className="eyebrow">Our philosophy</span>
          <h2>Every place has its own logic.</h2>
        </div>
        <div className="about-copy">
          <p>
            AURA is an architecture studio shaped by respect for context,
            material and environment. We believe every site holds its own
            logic—and architecture should evolve from it, not be forced upon it.
          </p>
          <p>
            We begin by listening to the land, climate and the way people live.
            From architecture and interiors to landscape, each decision grows
            from the conditions of its place.
          </p>
        </div>
      </section>

      <section className="about-method" data-reveal>
        <div className="about-section-heading">
          <span className="eyebrow">From place to experience</span>
          <h2>Our approach</h2>
          <p>We don’t begin with a form. We begin with a place.</p>
        </div>
        <ol className="about-process">
          {process.map((step) => (
            <li key={step.number}>
              <span className="about-step-number">{step.number}</span>
              <h3>{step.name}</h3>
              <p>{step.description}</p>
            </li>
          ))}
        </ol>
      </section>

      <section className="about-elements" data-reveal>
        <div className="about-section-heading">
          <span className="eyebrow">A site-first mindset</span>
          <h2>Eight elements. One sense of belonging.</h2>
          <p>
            These are the conditions we read and bring together to make
            architecture feel grounded, responsive and at home.
          </p>
        </div>
        <ul className="about-elements-grid">
          {elements.map(([name, description], index) => (
            <li key={name}>
              <span>{String(index + 1).padStart(2, '0')}</span>
              <h3>{name}</h3>
              <p>{description}</p>
            </li>
          ))}
        </ul>
      </section>

    </div>
  )
}
