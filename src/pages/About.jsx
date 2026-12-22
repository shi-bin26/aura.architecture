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

      <section className="about-visual" data-reveal="scale" aria-labelledby="about-visual-title">
        <div className="about-visual-image">
          <img
            src="/images/about/light-study.webp"
            alt="Sunlight crossing a thoughtfully composed living space"
            loading="lazy"
          />
          <span className="about-visual-index"> SITE STUDY </span>
          <svg
            className="about-visual-diagram"
            viewBox="0 0 160 160"
            fill="none"
            aria-hidden="true"
          >
            <circle cx="80" cy="80" r="64" />
            <circle cx="80" cy="80" r="42" />
            <path d="M80 4v152M4 80h152M26 26l108 108M134 26 26 134M80 36 118 102H42L80 36Z" />
          </svg>
        </div>
        <div className="about-visual-copy">
          <span className="eyebrow">01 / Light &amp; place</span>
          <div>
            <h2 id="about-visual-title">Light becomes part of the architecture.</h2>
            <p>
              We observe how daylight moves through a space, then shape
              openings, materials and transitions around that experience.
            </p>
          </div>
          <span className="about-visual-footer">OBSERVE / INTERPRET / RESPOND</span>
        </div>
      </section>

      <section className="about-site" data-reveal aria-labelledby="about-site-title">
        <div className="about-site-copy">
          <span className="eyebrow">Built from the site</span>
          <h2 id="about-site-title">Start with what the place already knows.</h2>
          <p>
            Every site has a quiet set of instructions. We read its terrain,
            daylight, wind and daily rhythms, then turn those forces into
            spaces that feel inevitable there.
          </p>
          <ul className="about-site-points">
            <li><span>01</span> Read the ground and its living systems</li>
            <li><span>02</span> Trace light, wind and movement</li>
            <li><span>03</span> Shape a response that belongs</li>
          </ul>
        </div>

        <div
          className="about-site-diagram"
          role="img"
          aria-label="Site study diagram mapping terrain, sunlight, wind and a building footprint"
        >
          <span className="about-site-label about-site-label-top">FIELD STUDY / 01</span>
          <svg viewBox="0 0 600 420" fill="none" aria-hidden="true">
            <g className="about-site-draw">
              <path d="M24 276C79 215 123 310 184 263S285 214 345 268 458 307 574 226" />
              <path d="M24 311C89 254 128 341 197 293S292 249 358 298 471 334 574 263" />
              <path d="M24 344C94 294 139 372 207 326S302 281 370 329 482 363 574 300" />
              <path d="M169 86H443V320H169z" />
              <path d="M224 145h158v116H224zM224 145l79-42 79 42M303 103v158" />
              <path d="M303 56v284M131 202h350" />
              <path d="M183 86l-22-22M443 86l22-22M443 320l22 22M169 320l-22 22" />
            </g>
            <path className="about-site-sun-path" d="M208 112C269 35 369 35 430 112" />
            <circle className="about-site-sun" cx="320" cy="67" r="10" />
            <path className="about-site-wind" d="M40 143c38-24 70-24 104 0s64 24 96 0" />
            <path className="about-site-wind about-site-wind-second" d="M38 174c30-18 54-18 80 0s48 18 73 0" />
          </svg>
          <span className="about-site-label about-site-label-bottom">GROUND / LIGHT / FORM</span>
        </div>
      </section>

      <section className="about-method" data-reveal>
        <div className="about-section-heading">
          <span className="eyebrow">From place to experience</span>
          <h2>Our approach</h2>
          <p>We don’t begin with a form. We begin with a place.</p>
        </div>
        <ol className="about-process">
          {process.map((step, index) => (
            <li
              key={step.number}
              data-reveal
              style={{ '--reveal-delay': `${index * 90}ms` }}
            >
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
            <li
              key={name}
              data-reveal
              style={{ '--reveal-delay': `${(index % 4) * 80}ms` }}
            >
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
