/**
 * Organisation facts used on About, Research, Impact and Work with us.
 *
 * Rule for this file: only facts that can be shown to a funder with
 * evidence. Leave a value as null until it is confirmed; sections that
 * depend on it are hidden while it is null.
 */

export const org = {
  founded: 2023,
  mission:
    'To connect universities, journal editors and researchers in Indonesia and Central Asia so that research from both regions is published well, openly and together, and to study the history that has linked them for centuries.',
  vision:
    'A living scholarly Silk Road: a network in which knowledge travels between Central Asia and Southeast Asia in both directions, as it did when books from Samarkand were taught in Java.',
  host: 'Library of Universitas Muhammadiyah Sidoarjo, Indonesia',
  // Confirm before publishing: legal status and the body that signs grant agreements.
  legalStatus: null as string | null,
  // Confirm before publishing: e.g. 'info@silkroadrn.org'.
  email: null as string | null,
};

/**
 * Reach figures not derived from the activity record.
 * Figures from the record (talks, agreements, cities, institutions) are computed in src/lib/activityStats.ts.
 */
export const reach: { value: string; label: string }[] = [
  { value: '11', label: 'countries with members or partners' },
  { value: '9', label: 'open webinars for editors and researchers' },
];

/** Dated record of what the network has done. Newest first. */
export const milestones: { date: string; label: string; title: string; body: string; href?: string }[] = [
  {
    date: '2026-12', label: 'December 2026',
    title: 'Book 1 of the Samarkand and Java series completed',
    body: 'First volume of a three-volume connected history of Samarkand and Java, written by a team from Indonesia and Uzbekistan.',
    href: '/research/',
  },
  {
    date: '2026-11', label: 'November 2026',
    title: 'Erasmus+ project with network partners in Kazakhstan and Uzbekistan',
    body: 'INSPIRE 21 (2026–2029), an EU Erasmus+ Capacity Building in Higher Education project, is coordinated by the A.K. Kussayinov Eurasian Humanities Institute, a network partner. Universitas Muhammadiyah Sidoarjo, host of the network, is one of nine partners from six countries.',
    href: 'https://egi.edu.kz/en/2026/10/30/eagi-stal-koordinatorom-novogo-proekta-erasmus-cbhe-inspire-21/',
  },
  {
    date: '2026-11', label: 'November 2026',
    title: 'Two honorary professorships in Astana',
    body: 'Esil University and the A.K. Kussayinov Eurasian Humanities Institute named the network’s director Honorary Professor during an academic visit with a keynote, a guest lecture and a round table.',
    href: 'https://umsida.ac.id/dosen-umsida-raih-2-gelar-honorary-professor/',
  },
  {
    date: '2026-10', label: 'October 2026',
    title: 'Network director elected to the Crossref Board',
    body: 'Elected by Crossref’s members to its Board of Directors for 2027–2029.',
    href: 'https://www.crossref.org/blog/good-infrastructure-is-patient-work-%23crossref2026-highlights/',
  },
  {
    date: '2026-08', label: 'August 2026',
    title: 'Crossref support for universities in Tashkent and Samarkand',
    body: 'A week of hands-on help with DOI registration and metadata at Tashkent State Transport University and Zarmed University.',
    href: '/activities/#y2026',
  },
  {
    date: '2026-02-27', label: 'February 2026',
    title: 'Cooperation agreement with AIRI.uz, Tashkent',
    body: 'Three-party agreement between AIRI.uz, Relawan Jurnal Indonesia and Silkroad Research Network.',
    href: '/events/airi-uz-collaboration/',
  },
  {
    date: '2026-02', label: 'February 2026',
    title: 'Global Summit on Diamond Open Access, Bengaluru',
    body: 'The network’s director presented a model for a sustainable, high-integrity Diamond Open Access ecosystem built around the article rather than the journal.',
  },
  {
    date: '2025-09', label: 'September 2025',
    title: 'Recognition from Tajikistan',
    body: 'The Institute of Economy and Trade of the Tajik State University of Commerce, Khujand, thanked the network’s director for guiding the development of its scientific journal.',
    href: 'https://library.umsida.ac.id/direktur-perpustakaan-umsida-raih-apresiasi-internasional-dari-tajikistan/',
  },
  {
    date: '2025-07-18', label: 'July 2025',
    title: 'Scopus Camp 2025, Samarkand',
    body: 'Two days of academic writing and journal management training led by ten editors of Scopus- and DOAJ-indexed journals.',
    href: '/events/scopus-camp-2025/',
  },
  {
    date: '2024-11', label: 'November 2024',
    title: 'International award in Samarkand; partnership agenda in Makassar',
    body: 'The Samarkand Branch of Tashkent State University of Economics honoured the network’s director for advancing education and research in Central Asia through the network. The same month, STIEM Bongaya in Makassar held a partnership agenda with universities from Kazakhstan and Uzbekistan.',
    href: 'https://library.umsida.ac.id/direktur-perpustakaan-universitas-muhammadiyah-sidoarjo-terima-penghargaan-internasional-dari-samarkand-branch-of-tashkent-state-university-of-economics/',
  },
  {
    date: '2024-10', label: 'October 2024',
    title: 'Astana and Tashkent: agreements, keynote and training',
    body: 'Agreements with Alem University, the A.K. Kussayinov Eurasian Humanities Institute and the Tashkent branch of Plekhanov Russian University of Economics; a keynote and three days of article-writing training at Esil University.',
    href: '/activities/#y2024',
  },
  {
    date: '2024-02', label: 'February 2024',
    title: 'Network tour of Kazakhstan, Uzbekistan and Kyrgyzstan',
    body: 'Visits to Almaty, Astana, Kokshetau, Shymkent, Tashkent and Bishkek, with agreements signed by four Kazakh universities.',
    href: '/activities/#y2024',
  },
  {
    date: '2023-10', label: 'October 2023',
    title: 'Network founded',
    body: 'Silkroad Research Network founded in Sidoarjo and Samarkand as a cooperation between the UMSIDA Library and Relawan Jurnal Indonesia, with co-founders in Uzbekistan.',
  },
  {
    date: '2023-06', label: 'June to August 2023',
    title: 'Groundwork in Uzbekistan and Tajikistan',
    body: 'An agreement with Bukhara State University on journal management, then partnership meetings with seven universities in Samarkand, Bukhara and Khujand.',
    href: '/activities/#y2023',
  },
];

/** Research outputs with persistent links. */
export const outputs: { kind: string; title: string; detail: string; href?: string; status: string }[] = [
  {
    kind: 'Book',
    title: 'Samarkand and Java, Book 1',
    detail: 'Mochammad Tanzil Multazam, Bobur Sobirov, Arbain, Nishanova Dildora Komiljanovna and Durdona Rasulova.',
    status: 'Completed, in preparation for publication',
  },
  {
    kind: 'Article',
    title: 'Life-cycle rituals and material culture in Samarkand and Java',
    detail: 'Mochammad Tanzil Multazam, Muhlasin Amrullah, Durdona Rasulova and Baurzhan Sarsekeyev. Preprint on SocArXiv.',
    href: 'https://osf.io/preprints/socarxiv/q8ngw_v1',
    status: 'Preprint; under journal review',
  },
  {
    kind: 'Webinars',
    title: 'Open webinar series for editors and researchers',
    detail: 'Nine sessions on editorial work, literature reviews, research identifiers, publication ethics, bibliometrics and Scopus.',
    href: '/resources/',
    status: 'Open to all',
  },
];

/** Frameworks the network’s work contributes to. */
export const alignment = [
  {
    title: 'UNESCO Recommendation on Open Science (2021)',
    body: 'Open learning resources, persistent identifiers and support for Diamond Open Access journals build the open science capacity the Recommendation calls for, in regions where it is still thin.',
  },
  {
    title: 'UNESCO Silk Roads Programme',
    body: 'The Samarkand and Java research recovers a little-known thread of Silk Roads heritage: the movement of books, teachers and faith between Central and Southeast Asia.',
  },
  {
    title: 'Sustainable Development Goal 4',
    body: 'Training for early-career researchers and journal editors improves the quality of higher education and research in both regions.',
  },
  {
    title: 'Sustainable Development Goal 17',
    body: 'South–South partnerships between universities in Indonesia, Uzbekistan, Kazakhstan, Kyrgyzstan and Tajikistan.',
  },
];

/** Programmes ready for funding. Each builds on work already piloted. */
export const fundable = [
  {
    slug: 'editors-academy',
    title: 'Silk Road Editors Academy',
    problem: 'Many young journals in Central Asia and Indonesia publish valuable research but lack the editorial practice, metadata and policies needed for international indexing and Diamond Open Access.',
    activities: ['Yearly camps in Central Asia and Indonesia, building on Scopus Camp 2025', 'Mentoring of selected journals by experienced Scopus and DOAJ editors', 'Open, bilingual training materials and recorded sessions'],
    outcomes: ['Journals meeting DOAJ criteria', 'Editors trained in peer review, ethics and metadata', 'A shared pool of trainers in both regions'],
    pilot: 'Piloted: Scopus Camp 2025, Samarkand; nine open webinars.',
  },
  {
    slug: 'samarkand-java',
    title: 'Samarkand and Java: a connected history',
    problem: 'The historical links between Central Asia and Java are told mostly as oral tradition. Manuscripts, ethnographies and archives in Uzbek, Russian, Persian, Javanese and Dutch have never been studied together.',
    activities: ['Completing a three-volume book series with authors from both regions', 'Surveying Javanese manuscripts of Central Asian texts, such as the Asmarakandhi, held in pesantren', 'Comparative fieldwork on life-cycle rituals and shrine pilgrimage in Samarkand and Java'],
    outcomes: ['Open access books and articles with persistent identifiers', 'A catalogue of manuscripts at risk, ready for digitisation', 'Teaching materials on shared heritage for universities in both regions'],
    pilot: 'Under way: Book 1 completed; preprint published; funded so far by the network, Relawan Jurnal Indonesia and Universitas Muhammadiyah Sidoarjo.',
  },
  {
    slug: 'open-infrastructure',
    title: 'Open research infrastructure for Central Asia',
    problem: 'Many universities and journals in the region still publish without DOIs, ORCID iDs, institutional identifiers or repositories, so their research is hard to find, cite and preserve.',
    activities: ['Helping journals register DOIs and rich metadata', 'Onboarding researchers and institutions to ORCID and ROR', 'Setting up or improving institutional repositories'],
    outcomes: ['Research outputs findable and citable worldwide', 'Institutions able to report their output reliably', 'A regional help desk run by trained local staff'],
    pilot: 'Builds on the director’s work with Crossref and on the network’s training in research identifiers.',
  },
];

/** Who funds the work today. */
export const currentSupport = [
  'Library of Universitas Muhammadiyah Sidoarjo: host of the secretariat, staff time and funding',
  'Relawan Jurnal Indonesia: trainers and editorial expertise',
  'Partner universities: venues and local organisation of events',
];
