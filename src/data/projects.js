// Add project images under public/images/projects and use root-relative paths.
// Add a project object here; listings and project detail pages read from this array.
// Keep coverImage, gallery and interiorGallery together for each project.

const projects = [
  {
    id: 1,
    slug: 'courtyard-residence',
    name: 'Courtyard Residence',
    location: 'Chennai, Tamil Nadu',
    category: 'Residential',
    status: 'Completed',
    year: 2025,

    siteArea: '4,500 sq.ft',
    builtUpArea: '3,200 sq.ft',
    client: 'Private Client',
    designBy: 'AURA Studio',
    interiorDesignBy: 'AURA Studio',

    statement:
      'A contemporary residence organized around a central courtyard, drawing daylight and cross-ventilation into every room while keeping the street elevation quiet and private.',

    coverImage: '/images/projects/courtyard-residence-exterior.webp',
    gallery: [
      '/images/projects/courtyard-residence-exterior.webp',
      '/images/projects/courtyard-residence-courtyard.webp',
    ],
    interiorGallery: [
      '/images/projects/courtyard-residence-interior-01.webp',
      '/images/projects/courtyard-residence-interior-02.webp',
    ],
  },
  {
    id: 2,
    slug: 'harbor-view-offices',
    name: 'Harbor View Offices',
    location: 'Kochi, Kerala',
    category: 'Commercial',
    status: 'Ongoing',
    year: 2026,

    siteArea: '12,000 sq.ft',
    builtUpArea: '9,800 sq.ft',
    client: 'Confidential',
    designBy: 'AURA Studio',
    interiorDesignBy: 'AURA Studio',

    statement:
      'A low-rise commercial campus that steps back from the waterfront in shaded terraces, giving every floor plate a view without overheating the workspace below.',

    coverImage: '/images/projects/harbor-view-offices-cover.webp',
    gallery: [
      '/images/projects/harbor-view-offices-cover.webp',
      '/images/projects/harbor-view-offices-exterior.webp',
    ],
    interiorGallery: [
      '/images/projects/harbor-view-offices-interior.webp',
    ],
  },
  {
    id: 3,
    slug: 'palm-grove-landscape',
    name: 'Palm Grove Landscape',
    location: 'Coimbatore, Tamil Nadu',
    category: 'Landscape',
    status: 'Completed',
    year: 2024,

    siteArea: '2 acres',
    builtUpArea: '—',
    client: 'Private Client',
    designBy: 'AURA Studio',
    interiorDesignBy: '—',

    statement:
      'A landscape masterplan that keeps an existing palm grove intact, threading walking paths and a stepped water channel between the mature trees.',

    coverImage: '/images/projects/palm-grove-landscape-cover.webp',
    gallery: [
      '/images/projects/palm-grove-landscape-cover.webp',
      '/images/projects/palm-grove-view-02.webp',
      '/images/projects/palm-grove-view-03.webp',
    ],
  },
]

export function getProjectMapUrls(location) {
  const destination = encodeURIComponent(`${location}, India`)

  return {
    embed: `https://www.google.com/maps?q=${destination}&output=embed`,
    directions: `https://www.google.com/maps/dir/?api=1&destination=${destination}`,
  }
}

export default projects
