import { gallery, scopusCover, type MediaItem } from './media';

export interface EventItem {
  slug: string;
  title: string;
  date: string; // ISO, for sorting
  dateLabel: string;
  place: string;
  summary: string;
  cover: MediaItem;
  photos: MediaItem[];
  body: string[];
  facts?: { label: string; value: string }[];
  people?: { name: string; detail: string }[];
  videos?: { src: string; caption: string }[];
}

export const events: EventItem[] = [
  {
    slug: 'airi-uz-collaboration',
    title: 'Cooperation agreement with AIRI.uz',
    date: '2026-02-27',
    dateLabel: 'February 2026',
    place: 'Tashkent, Uzbekistan',
    summary:
      'Silkroad Research Network and Relawan Jurnal Indonesia visited the Research Institute for the Development of Digital Technologies and Artificial Intelligence and signed a three-party cooperation agreement.',
    cover: gallery.airi[0],
    photos: gallery.airi,
    body: [
      'Mochammad Tanzil Multazam and Dr. Arbain represented Relawan Jurnal Indonesia (RJI) and Silkroad Research Network on a working visit to AIRI.uz, the Research Institute for the Development of Digital Technologies and Artificial Intelligence in Tashkent.',
      'AIRI.uz Director A. Kadirov opened the meeting with an overview of the institute’s research, technology development and AI strategy, and underlined the value of cross-institutional and international collaboration.',
      'The delegations discussed cooperation in scholarly publishing and higher education: academic exchanges, capacity building for researchers, PhD opportunities, and joint courses, seminars and conferences.',
      'The visit closed with a cooperation agreement signed by AIRI.uz, Relawan Jurnal Indonesia and Silkroad Research Network.',
    ],
  },
  {
    slug: 'scopus-camp-2025',
    title: 'Scopus Camp 2025',
    date: '2025-07-18',
    dateLabel: '18–19 July 2025',
    place: 'Samarkand, Uzbekistan',
    summary:
      'Two days of academic writing and journal management training with ten editors of Scopus- and DOAJ-indexed journals, hosted by the Samarkand Branch of Tashkent State University of Economics.',
    cover: gallery.scopusCamp[0],
    photos: [scopusCover, ...gallery.scopusCamp],
    body: [
      'Scopus Camp brought Indonesian journal editors to Samarkand to build academic writing and journal management skills among researchers preparing work for international publication.',
      'The programme combined direct discussions with editors of Scopus-indexed journals on improving acceptance rates, training for DOAJ and Scopus journal editors, and an academic writing course.',
      'The camp was organised by Relawan Jurnal Indonesia together with the Samarkand Branch of Tashkent State University of Economics and Silkroad Research Network.',
    ],
    facts: [
      { label: 'Dates', value: '18–19 July 2025, 08:00–17:00' },
      { label: 'Venue', value: 'Samarkand Branch of Tashkent State University of Economics' },
      { label: 'Organisers', value: 'Relawan Jurnal Indonesia, SBTSUE, Silkroad Research Network' },
    ],
    people: [
      { name: 'Mochammad Tanzil Multazam', detail: 'Scopus Q3 editor, DOAJ Ambassador — Universitas Muhammadiyah Sidoarjo' },
      { name: 'Dr. Arbain', detail: 'Scopus Q1 editor, DOAJ Associate Editor — Universitas Widya Gama Mahakam' },
      { name: 'Dr. Busro', detail: 'Scopus Q1 editor, DOAJ Associate Editor — UIN Sunan Gunung Djati Bandung' },
      { name: 'Ikhwan Arief', detail: 'Scopus Q3 editor, DOAJ Ambassador and Managing Editor — Universitas Andalas' },
      { name: 'Handoko', detail: 'Scopus Q4 editor, DOAJ Associate Editor — Universitas Andalas' },
      { name: 'Dr. Muhammad Luthfi Hamzah', detail: 'Scopus Q4 editor — UIN Sultan Syarif Kasim Riau' },
      { name: 'Dr. Hariyanto', detail: 'Scopus Q4 editor — UIN Prof. K.H. Saifuddin Zuhri Purwokerto' },
      { name: 'Muhammad Ilham Bakhtiar', detail: 'Vice Chairman, Relawan Jurnal Indonesia — Universitas Negeri Makassar' },
      { name: 'Rahmat Hidayat', detail: 'Scopus Q3 editor — Politeknik Negeri Padang' },
      { name: 'Alde Alanda', detail: 'Scopus Q3 editor — Politeknik Negeri Padang' },
    ],
    videos: [
      { src: 'https://silkroadrn.org/wp-content/uploads/2025/07/WhatsApp-Video-2025-07-29-at-10.59.18.mp4', caption: 'Scopus Camp 2025' },
      { src: 'https://silkroadrn.org/wp-content/uploads/2025/07/WhatsApp-Video-2025-07-29-at-11.01.18.mp4', caption: 'International seminar at Alfraganus University' },
      { src: 'https://silkroadrn.org/wp-content/uploads/2025/07/7.mp4', caption: 'News coverage by Samarqand Yangiliklari' },
    ],
  },
];

export const sortedEvents = [...events].sort((a, b) => b.date.localeCompare(a.date));
