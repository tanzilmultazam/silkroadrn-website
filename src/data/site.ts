import { team as teamPhotos, logos } from './media';

export const site = {
  name: 'Silkroad Research Network',
  short: 'Silkroad RN',
  description:
    'A research network connecting universities in Indonesia and Central Asia through publishing training, editorial capacity building, joint events and institutional partnerships.',
  whatsapp: 'https://wa.me/628112728080',
  phone: '+62 811 2728 080',
  address: ['Universitas Muhammadiyah Sidoarjo Library', 'Jl. Majapahit 666 B', 'Sidoarjo, East Java, Indonesia'],
  hours: 'Monday to Friday, 09:00 to 17:00 (UTC+7)',
};

/** Main menu, shown in the header on wide screens. */
export const nav = [
  { href: '/about/', label: 'About' },
  { href: '/why-silk-road/', label: 'Why Silk Road' },
  { href: '/research/', label: 'Research' },
  { href: '/programs/', label: 'Programs' },
  { href: '/impact/', label: 'Impact' },
  { href: '/activities/', label: 'Activities' },
  { href: '/partners/', label: 'Partners' },
  { href: '/work-with-us/', label: 'Work with us' },
];

/** Further pages, shown in the mobile menu and the footer. */
export const navMore = [
  { href: '/team/', label: 'Team' },
  { href: '/events/', label: 'Events' },
  { href: '/resources/', label: 'Resources' },
  { href: '/gallery/', label: 'Gallery' },
  { href: '/contact/', label: 'Contact' },
];

/** What the network actually does — taken from the old About page. */
export const programs = [
  {
    title: 'Writing and editorial training',
    body: 'Workshops on manuscript writing, journal selection and editorial management, led by editors of Scopus- and DOAJ-indexed journals.',
  },
  {
    title: 'Publishing support',
    body: 'Guidance that helps researchers in the region prepare work for international, indexed journals and reach a global readership.',
  },
  {
    title: 'Joint conferences and seminars',
    body: 'Co-organised events with partner universities where researchers present work and start cross-border projects.',
  },
  {
    title: 'Research recognition',
    body: 'A ranking and awards programme that recognises the research output of individual scholars and institutions in the network.',
  },
  {
    title: 'Open learning resources',
    body: 'Recorded webinars for editors and researchers on literature reviews, research identifiers, publication ethics and bibliometrics.',
  },
];

export const team = [
  {
    name: 'Mochammad Tanzil Multazam',
    role: 'Founder and Director',
    country: 'Indonesia',
    bio: 'Associate Professor and Director of the Library, Universitas Muhammadiyah Sidoarjo. Elected to the Crossref Board of Directors for 2027–2029. Honorary Professor at Esil University and the A.K. Kussayinov Eurasian Humanities Institute.',
    photo: teamPhotos.tanzil,
    links: [
      { label: 'ORCID', href: 'https://orcid.org/0000-0002-6373-1199' },
      { label: 'Scopus', href: 'https://www.scopus.com/authid/detail.uri?authorId=57200559335' },
      { label: 'LinkedIn', href: 'https://www.linkedin.com/in/mochammad-tanzil-multazam' },
    ],
  },
  {
    name: 'Arbain',
    role: 'Co-founder, International Relations',
    country: 'Indonesia',
    bio: 'Professor at Universitas Widya Gama Mahakam, Samarinda, and Chair of Relawan Jurnal Indonesia.',
    photo: teamPhotos.arbain,
    links: [
      { label: 'ORCID', href: 'https://orcid.org/0000-0002-2517-4942' },
      { label: 'Scopus', href: 'https://www.scopus.com/authid/detail.uri?authorId=57213520295' },
      { label: 'Google Scholar', href: 'https://scholar.google.co.id/citations?user=VRNa6-EAAAAJ' },
    ],
  },
  {
    name: 'Bobur Sobirov',
    role: 'Co-founder, International Relations',
    country: 'Uzbekistan',
    bio: 'Advocate of research collaboration between Uzbekistan and Indonesia; co-author of the Samarkand and Java book series.',
    photo: teamPhotos.bobur,
    links: [
      { label: 'ORCID', href: 'https://orcid.org/0000-0002-7434-8996' },
      { label: 'Scopus', href: 'https://www.scopus.com/authid/detail.uri?authorId=57221666230' },
      { label: 'Google Scholar', href: 'https://scholar.google.es/citations?user=lyfb9BkAAAAJ' },
      { label: 'Website', href: 'https://www.bobursobirov.uz/' },
    ],
  },
  {
    name: 'Azamat Esanov',
    role: 'Co-director, Law',
    country: 'Uzbekistan',
    photo: teamPhotos.azamat,
    links: [{ label: 'LinkedIn', href: 'https://www.linkedin.com/in/azamat-esanov-a91ba21b2/' }],
  },
];

/** Institutions shown as supporters on the old site. */
export const partners = [
  { name: 'Universitas Muhammadiyah Sidoarjo Library', country: 'Indonesia', logo: logos.umsida, kind: 'Host and funder' },
  { name: 'Relawan Jurnal Indonesia', country: 'Indonesia', logo: logos.rji, kind: 'Founding partner' },
  { name: 'Crossref', country: 'International', logo: logos.crossref, kind: 'Supporter' },
  { name: 'Universitas Widya Gama Mahakam', country: 'Indonesia', logo: logos.uwgm, kind: 'University partner' },
  { name: 'Samarkand Branch of Tashkent State University of Economics', country: 'Uzbekistan', logo: logos.sbtsue, kind: 'University partner' },
  { name: 'Bukhara State University', country: 'Uzbekistan', logo: logos.bukhara, kind: 'University partner' },
  { name: 'Kazakh National Agrarian Research University', country: 'Kazakhstan', logo: logos.kaznaru, kind: 'University partner' },
  { name: 'Esil University', country: 'Kazakhstan', logo: logos.esil, kind: 'University partner' },
  { name: 'Sh. Ualikhanov Kokshetau University', country: 'Kazakhstan', logo: logos.ualikhanov, kind: 'University partner' },
  { name: 'EIU Kyrgyzstan', country: 'Kyrgyzstan', logo: logos.eiu, kind: 'University partner' },
];

/** Countries listed in the old partner filter. */
export const partnerCountries = [
  'Uzbekistan', 'Indonesia', 'Kazakhstan', 'Kyrgyzstan', 'Tajikistan',
  'Bangladesh', 'China', 'Georgia', 'India', 'Malaysia', 'Morocco',
];

/**
 * Places plotted on the home-page route map (longitude, latitude).
 * Plotted at city level only where the institution's city is certain.
 */
export const places = [
  { name: 'Sidoarjo', lon: 112.72, lat: -7.45, note: 'Network secretariat, UMSIDA Library', home: true },
  { name: 'Samarinda', lon: 117.15, lat: -0.5, note: 'Universitas Widya Gama Mahakam' },
  { name: 'Tashkent', lon: 69.24, lat: 41.31, note: 'AIRI.uz' },
  { name: 'Samarkand', lon: 66.96, lat: 39.65, note: 'Scopus Camp 2025' },
  { name: 'Bukhara', lon: 64.42, lat: 39.77, note: 'Bukhara State University' },
  { name: 'Almaty', lon: 76.95, lat: 43.24, note: 'KazNARU' },
  { name: 'Astana', lon: 71.43, lat: 51.13, note: 'Esil University' },
  { name: 'Kokshetau', lon: 69.39, lat: 53.28, note: 'Ualikhanov University' },
  { name: 'Bishkek', lon: 74.59, lat: 42.87, note: 'Exploratory meetings, 2024' },
  { name: 'Khujand', lon: 69.62, lat: 40.28, note: 'Tajik State University of Commerce' },
  { name: 'Shymkent', lon: 69.6, lat: 42.32, note: 'Auezov South Kazakhstan University' },
];

export const resources = {
  editors: [
    {
      title: 'The role of the editor in academic journal publishing',
      speaker: 'Fauji Nurdin',
      body: 'How editors connect authors, reviewers and publication; writing clear author guidelines; running submissions and peer review in Open Journal Systems.',
      youtube: 'Tm90PhP14cQ',
    },
    {
      title: 'Starter pack: establishing an academic journal at a university',
      speaker: 'Sucipto',
      body: 'Why universities run journals, the technical setup (domain, server, editorial team), editorial diversity, publication ethics and DOIs.',
      youtube: 'Drn5lGJwk-k',
    },
  ],
  researchers: [
    {
      title: 'How to conduct a literature review with current research platforms',
      speaker: 'Mochammad Tanzil Multazam and Bobur Sobirov',
      body: 'Using AI-assisted tools such as Connected Papers, Consensus and SciSpace to map literature.',
    },
    {
      title: 'ScienceDirect for editors and authors',
      speaker: 'Arbain',
      body: 'Finding articles through ScienceDirect and Scopus, and publishing in indexed journals.',
    },
    {
      title: 'Academic accounts in the publishing workflow',
      speaker: 'Mochammad Tanzil Multazam',
      body: 'DOIs, ORCID iDs, researcher profiles (ResearchGate, SSRN, Zenodo) and promotion tools such as Kudos.',
    },
    {
      title: 'Plagiarism and basic publication ethics',
      speaker: 'Zulidyana Dwi Rusnalasari',
      body: 'Types of plagiarism, author responsibilities, citation practice and detection tools.',
    },
    {
      title: 'Bibliometric analysis',
      speaker: 'Ikhwan Arief',
      body: 'Bibliometric concepts, collecting data from Scopus and Web of Science, and visualising it in Power BI.',
    },
    {
      title: 'Using the Scopus database properly as a researcher',
      speaker: 'Mehrinigor Akhmedova',
      body: 'Choosing reputable journals and using Scopus tools in day-to-day research.',
    },
    {
      title: 'How to state novelty and knowledge gaps',
      speaker: 'Ridwan Arifin',
      body: 'Identifying research gaps, framing research questions and choosing reputable journals.',
    },
  ],
};
