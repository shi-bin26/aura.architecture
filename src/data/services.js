// Store service images under public/images/services and reference them by path here.
const services = [
  {
    id: 1,
    slug: 'architectural-design',
    name: 'Architectural Design',
    summary: 'Full architectural design from concept through construction drawings.',
    heroImage: '/images/services/architectural-design.webp',
    approach:
      'We start from site, light and climate before form — every design is worked out in section as much as in plan.',
    included: [
      'Concept design and massing studies',
      'Design development',
      'Construction drawings and specifications',
      'Site supervision through completion',
    ],
  },
  {
    id: 2,
    slug: 'interior-design',
    name: 'Interior Design',
    summary: 'Interiors resolved alongside the architecture, not applied after it.',
    heroImage: '/images/services/interior-design.webp',
    approach:
      'Material, joinery and lighting are planned in tandem with the shell, so the finished interior reads as one continuous idea.',
    included: [
      'Space planning and layouts',
      'Material and finish palettes',
      'Custom joinery and furniture design',
      'Lighting design',
    ],
  },
  {
    id: 3,
    slug: 'residential-design',
    name: 'Residential Design',
    summary: 'Homes designed around how a family actually lives, not a showroom brief.',
    heroImage: '/images/services/residential-design.webp',
    approach:
      'We begin with a household\u2019s daily rhythm — light in the morning, privacy in the evening — and let the plan follow.',
    included: [
      'Site and vastu-informed planning',
      'Ground-up residential design',
      'Renovation and extension design',
      'Landscape and outdoor living areas',
    ],
  },
  {
    id: 4,
    slug: 'commercial-design',
    name: 'Commercial Design',
    summary: 'Workplaces and commercial buildings designed for daylight, flow and scale.',
    heroImage: '/images/services/commercial-design.webp',
    approach:
      'Efficient floor plates and passive daylighting come first, so the building performs before any finish is chosen.',
    included: [
      'Feasibility and massing studies',
      'Core and shell design',
      'Workplace interior fit-out',
      'Statutory and compliance coordination',
    ],
  },
  {
    id: 5,
    slug: 'landscape-design',
    name: 'Landscape Design',
    summary: 'Outdoor spaces designed with the same rigor as the buildings they surround.',
    heroImage: '/images/services/landscape-design.webp',
    approach:
      'Existing trees and grade are treated as fixed givens — the landscape is planned around them, not over them.',
    included: [
      'Site masterplanning',
      'Planting and hardscape design',
      'Water features and irrigation planning',
      'Outdoor lighting',
    ],
  },
  {
    id: 6,
    slug: 'renovation',
    name: 'Renovation',
    summary: 'Reworking existing buildings to fit how they are used today.',
    heroImage: '/images/services/renovation.webp',
    approach:
      'We survey the existing structure carefully before proposing changes, so new work sits comfortably with the old.',
    included: [
      'Measured survey and condition assessment',
      'Layout and structural revisions',
      'Services upgrades',
      'Interior refresh',
    ],
  },
  {
    id: 7,
    slug: 'restoration',
    name: 'Restoration',
    summary: 'Careful restoration of heritage and older buildings.',
    heroImage: '/images/services/restoration.webp',
    approach:
      'Original materials and detailing are documented and matched wherever possible, with new interventions kept legible.',
    included: [
      'Heritage documentation',
      'Material and craft sourcing',
      'Structural conservation',
      'Statutory heritage approvals',
    ],
  },
  {
    id: 8,
    slug: 'project-management',
    name: 'Project Management',
    summary: 'On-site coordination from groundbreaking to handover.',
    heroImage: '/images/services/project-management.webp',
    approach:
      'One point of contact coordinates contractors, consultants and schedule, so the client deals with a single team.',
    included: [
      'Contractor tendering and selection',
      'Schedule and budget tracking',
      'Quality and site supervision',
      'Handover documentation',
    ],
  },
]

export default services
