/**
 * Media manifest.
 *
 * Every image the site uses is listed here with:
 *   - `local`:  where the file should live under /public (what the site serves)
 *   - `remote`: where it was found on the old WordPress site
 *
 * `npm run fetch-media` (or the "Fetch media from old site" GitHub Action)
 * downloads each `remote` into `public{local}`. Until a file exists locally,
 * the site falls back to the remote URL so pages never show broken images.
 * Once the domain moves away from WordPress, every file must be local.
 */
const OLD = 'https://silkroadrn.org/wp-content/uploads';

export interface MediaItem {
  local: string;
  remote: string;
  alt: string;
}

const m = (local: string, path: string, alt: string): MediaItem => ({
  local,
  remote: `${OLD}/${path}`,
  alt,
});

export const logoMark = m('/media/brand/logo.png', '2024/01/logo-tr.png', 'Silkroad Research Network logo');

export const team = {
  tanzil: m('/media/team/tanzil-multazam.jpg', '2024/01/unnamed-1.jpg', 'Portrait of Mochammad Tanzil Multazam'),
  arbain: m('/media/team/arbain.png', '2024/01/Screenshot_2024-01-27_130226-removebg-preview.png', 'Portrait of Arbain'),
  bobur: m('/media/team/bobur-sobirov.png', '2024/01/Screenshot-2024-01-27-125229-2.png', 'Portrait of Bobur Sobirov'),
  azamat: m('/media/team/azamat-esanov.jpeg', '2024/02/WhatsApp-Image-2024-02-06-at-22.49.41-1.jpeg', 'Portrait of Azamat Esanov'),
};

export const logos = {
  umsida: m('/media/partners/umsida-library.png', '2024/02/download-1-150x150.png', 'Universitas Muhammadiyah Sidoarjo Library'),
  rji: m('/media/partners/rji.webp', '2024/01/logo_rji_new_website2.webp', 'Relawan Jurnal Indonesia'),
  crossref: m('/media/partners/crossref.png', '2024/01/Crossref_Logo_Stacked_RGB_SMALL.png', 'Crossref'),
  uwgm: m('/media/partners/uwgm.jpeg', '2024/02/606_1-150x150.jpeg', 'Universitas Widya Gama Mahakam'),
  sbtsue: m('/media/partners/sbtsue.webp', '2024/02/download-150x150.webp', 'Samarkand Branch of Tashkent State University of Economics'),
  kaznaru: m('/media/partners/kaznaru.png', '2024/02/kaznaru-150x150.png', 'Kazakh National Agrarian Research University'),
  eiu: m('/media/partners/eiu-kyrgyzstan.png', '2024/02/EIU-Kyrgyztan-150x150.png', 'EIU Kyrgyzstan'),
  bukhara: m('/media/partners/bukhara-state-university.png', '2024/02/buhara-state-university-1-150x150.png', 'Bukhara State University'),
  esil: m('/media/partners/esil-university.png', '2024/02/logo-esu-85x85-1.png', 'Esil University'),
  ualikhanov: m('/media/partners/ualikhanov-university.png', '2024/02/ualikhanov-university-150x150.png', 'Sh. Ualikhanov Kokshetau University'),
};

const scopusFiles = [
  '2025/07/IMG_4177-1-1024x768.jpg',
  '2025/07/IMG_4331-1.jpg',
  '2025/07/IMG_4346-Copy-1-1024x768.jpg',
  '2025/07/IMG_4338-Copy-2-1024x768.jpg',
  '2025/07/IMG_4336-Copy-1-1024x768.jpg',
  '2025/07/IMG_4196-1-1024x768.jpg',
  '2025/07/IMG_4178-1-1024x768.jpg',
  '2025/07/1753340730890-1-1024x768.jpg',
  '2025/07/1753340730814-1-1024x768.jpg',
  '2025/07/1753340730278-1-1024x768.jpg',
  '2025/07/1753340729643-1-1024x768.jpg',
  '2025/07/IMG_4177-2-1024x768.jpg',
  '2025/07/1753340730192-1024x575.jpg',
];

const airiFiles = [
  '2026/02/WhatsApp-Image-2026-02-27-at-15.50.10-1024x682.jpeg',
  '2026/02/WhatsApp-Image-2026-02-27-at-15.50.10-1-1024x682.jpeg',
  '2026/02/WhatsApp-Image-2026-02-27-at-15.50.11-1024x682.jpeg',
  '2026/02/WhatsApp-Image-2026-02-27-at-15.50.11-1-1024x682.jpeg',
  '2026/02/WhatsApp-Image-2026-02-27-at-15.50.11-2-1024x682.jpeg',
  '2026/02/WhatsApp-Image-2026-02-27-at-15.50.12-1024x682.jpeg',
  '2026/02/WhatsApp-Image-2026-02-27-at-15.50.12-1-1024x682.jpeg',
  '2026/02/WhatsApp-Image-2026-02-27-at-15.50.12-2-1024x682.jpeg',
  '2026/02/WhatsApp-Image-2026-02-27-at-15.50.12-3-1024x682.jpeg',
  '2026/02/WhatsApp-Image-2026-02-27-at-15.50.13-1024x682.jpeg',
];

const pad = (n: number) => String(n).padStart(2, '0');
const ext = (p: string) => p.slice(p.lastIndexOf('.'));

export const gallery = {
  scopusCamp: scopusFiles.map((p, i) =>
    m(`/media/events/scopus-camp-2025/${pad(i + 1)}${ext(p)}`, p, `Scopus Camp 2025 in Samarkand, photo ${i + 1}`),
  ),
  airi: airiFiles.map((p, i) =>
    m(`/media/events/airi-uz-2026/${pad(i + 1)}${ext(p)}`, p, `Visit to AIRI.uz in Tashkent, photo ${i + 1}`),
  ),
};

export const scopusCover = m(
  '/media/events/scopus-camp-2025/cover.jpeg',
  '2025/07/WhatsApp-Image-2025-07-13-at-16.03.43-1-1-scaled.jpeg',
  'Scopus Camp 2025 announcement',
);

export const allMedia: MediaItem[] = [
  logoMark,
  ...Object.values(team),
  ...Object.values(logos),
  ...gallery.scopusCamp,
  ...gallery.airi,
  scopusCover,
];

/**
 * Openly licensed photographs from Wikimedia Commons (CC BY-SA 4.0).
 * Credit and licence must be shown wherever these are used.
 */
export interface CreditedMedia extends MediaItem {
  credit: string;
  license: string;
  page: string;
}
const x = (local: string, remote: string, alt: string, credit: string, page: string): CreditedMedia => ({
  local, remote, alt, credit, page, license: 'CC BY-SA 4.0',
});

export const commons = {
  rukhabad: x(
    '/media/samarkand/rukhabad.jpg',
    'https://commons.wikimedia.org/wiki/Special:FilePath/Rukhabad.jpg?width=1600',
    'Rukhabad mausoleum in Samarkand, the tomb of Shaykh Burhan al-Din Sagarji',
    'Nassima Chahboun',
    'https://commons.wikimedia.org/wiki/File:Rukhabad.jpg',
  ),
  shahiZinda: x(
    '/media/samarkand/shah-i-zinda.jpg',
    'https://commons.wikimedia.org/wiki/Special:FilePath/Portal_and_turquoise_dome_of_mausoleum_at_Shah-i_Zinda_Samarkand.jpg?width=1600',
    'Portal and turquoise dome of a mausoleum at Shah-i-Zinda, Samarkand',
    'Panpanchik',
    'https://commons.wikimedia.org/wiki/File:Portal_and_turquoise_dome_of_mausoleum_at_Shah-i_Zinda_Samarkand.jpg',
  ),
};
