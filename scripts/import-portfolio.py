#!/usr/bin/env python3
"""Import Silkroad Research Network activities from Tanzil Multazam's portfolio.

The portfolio (github.com/tanzilmultazam/mtanzilmultazam) keeps every talk,
visit, agreement, award and grant as YAML. This script picks out everything
connected with Central Asia, writes it to src/data/activities.ts and copies
the matching photographs into public/media/central-asia/.

Usage:
    git clone --depth 1 https://github.com/tanzilmultazam/mtanzilmultazam /tmp/portfolio
    python3 scripts/import-portfolio.py /tmp/portfolio

Re-run whenever the portfolio is updated. Edit the portfolio, not the output.
"""
import json
import re
import shutil
import sys
from pathlib import Path

import yaml

CENTRAL_ASIA = {'KZ', 'UZ', 'KG', 'TJ', 'TM'}
COUNTRY = {'KZ': 'Kazakhstan', 'UZ': 'Uzbekistan', 'KG': 'Kyrgyzstan', 'TJ': 'Tajikistan', 'TM': 'Turkmenistan', 'ID': 'Indonesia'}
MONTHS = 'Jan Feb Mar Apr May Jun Jul Aug Sep Oct Nov Dec'.split()
KIND = {'keynote': 'Keynote', 'invited-talk': 'Talk', 'presentation': 'Talk', 'lecture': 'Guest lecture', 'workshop': 'Training', 'meeting': 'Meeting'}

# Activities the portfolio does not hold but the network’s own records do.
EXTRA = [
    {
        'id': 'net-2026-02-airi', 'date': '2026-02-27', 'kind': 'Agreement',
        'title': 'Three-party cooperation agreement with AIRI.uz',
        'place': 'Tashkent', 'country': 'Uzbekistan',
        'institutions': ['AIRI.uz (Research Institute for the Development of Digital Technologies and Artificial Intelligence)', 'Relawan Jurnal Indonesia'],
        'summary': 'Agreement on academic exchange, researcher capacity building, PhD opportunities and joint events.',
        'url': '/events/airi-uz-collaboration/',
    },
]


# Places for entries that record none, keyed by entry id or institution.
PLACE_BY_ID = {'act-arsip-1': ('Samarkand', 'Uzbekistan')}
PLACE_BY_INST = {'esil': ('Astana', 'Kazakhstan'), 'eagi': ('Astana', 'Kazakhstan'), 'tsuc': ('Khujand', 'Tajikistan'), 'tsue': ('Samarkand', 'Uzbekistan')}

# The portfolio is written in the first person; the network site is not.
REWRITE = [
    ('; see Honours and awards.', '.'),
    ('Led a delegation', 'The network’s director led a delegation'),
    ('a required textbook that I co-edited', 'a required textbook co-edited by the network’s director'),
    ('conferred on me', 'conferred on the network’s director'),
    ('Forum literasi AI untuk dosen dan mahasiswa', 'AI literacy forum for lecturers and students'),
    (', cabang Samarkand', ', Samarkand branch'),
]
# Visits where only some of the institutions met signed an agreement.
SIGNED_AT_VISIT = {'visit-almaty-0': {'kaznaru', 'kadi'}, 'visit-kokshetau-0': {'kokshetau-abai'}}
EXTRA_INSTITUTIONS = [{'name': 'AIRI.uz, Research Institute for the Development of Digital Technologies and Artificial Intelligence', 'country': 'Uzbekistan', 'relations': ['Agreement']}]

SUMMARY_BY_ID = {
    'grant-2026-inspire21': 'Coordinated by the A.K. Kussayinov Eurasian Humanities Institute, a network partner. Universitas Muhammadiyah Sidoarjo, host of the network, is one of nine partners from six countries; the network’s director is its partner coordinator.',
}


def clean(text: str) -> str:
    for a, b in REWRITE:
        text = text.replace(a, b)
    return re.sub(r'University of Economic\b', 'University of Economics', text)


def label(date: str) -> str:
    parts = str(date).split('-')
    if len(parts) == 3:
        return f'{int(parts[2])} {MONTHS[int(parts[1]) - 1]} {parts[0]}'
    if len(parts) == 2:
        return f'{MONTHS[int(parts[1]) - 1]} {parts[0]}'
    return parts[0]


def main(portfolio: Path) -> None:
    data = portfolio / 'src' / '_data'
    out_root = Path(__file__).resolve().parent.parent
    load = lambda name: yaml.safe_load((data / name).read_text(encoding='utf-8'))

    places = {p['name']: p.get('country') for p in load('places.yml')}
    institutions = load('institutions.yml')
    inst_name = lambda key: institutions.get(key, {}).get('name', key) if isinstance(institutions.get(key), dict) else key
    ca_inst = {k for k, v in institutions.items() if isinstance(v, dict) and v.get('country') in CENTRAL_ASIA}

    photos = {}
    for p in load('photos.yml'):
        for key in ('activity', 'visit'):
            if p.get(key):
                photos.setdefault(p[key], p)

    items = []
    relations = {}  # institution key -> set of relation kinds

    def relate(keys, kind):
        for k in keys or []:
            if k in ca_inst:
                relations.setdefault(k, set()).add(kind)

    def photo_for(item_id):
        p = photos.get(item_id)
        if not p:
            return None
        src = portfolio / 'src' / 'assets' / 'photos' / f"{p['file']}.jpg"
        if not src.exists():
            return None
        dest = out_root / 'public' / 'media' / 'central-asia' / f"{p['file']}.jpg"
        dest.parent.mkdir(parents=True, exist_ok=True)
        shutil.copyfile(src, dest)
        return {'src': f"/media/central-asia/{p['file']}.jpg", 'caption': p.get('caption', '')}

    for a in load('activities.yml'):
        country = places.get(a.get('city'))
        countries = set(a.get('countries') or []) | ({country} if country else set())
        if not (countries & CENTRAL_ASIA or set(a.get('inst') or []) & ca_inst):
            continue
        c = next((COUNTRY[x] for x in a.get('countries') or [] if x in CENTRAL_ASIA), COUNTRY.get(country, ''))
        relate(a.get('inst'), 'Training or talk')
        items.append({
            'id': a['id'], 'date': str(a['date']), 'kind': KIND.get(a.get('type'), 'Talk'),
            'title': a.get('title_en') or a.get('title'),
            'place': a.get('city') or '', 'country': c,
            'institutions': [clean(a['host'])] if a.get('host') else [inst_name(i) for i in a.get('inst') or []],
            'summary': clean(a.get('event') or ''),
            'url': a.get('url') or '',
            'online': a.get('mode') in ('online', 'hybrid'),
            'photo': photo_for(a['id']),
        })

    visits = load('visits.yml')
    if isinstance(visits, dict):
        visits = [x for v in visits.values() if isinstance(v, list) for x in v]
    for v in visits:
        cities = v.get('cities') or []
        countries = {places.get(c) for c in cities}
        touches_ca = (countries & CENTRAL_ASIA or set(v.get('inst') or []) & ca_inst
                      or any(w in v.get('title', '') for w in ('Kazakhstan', 'Uzbekistan', 'Kyrgyzstan', 'Tajikistan')))
        if not touches_ca:
            continue
        title = v.get('title', '')
        kind = 'Agreement' if any(w in title + (v.get('summary') or '') for w in ('MoU', 'MoA')) else 'Visit'
        place_country = sorted({COUNTRY.get(places.get(c), '') for c in cities} - {''})
        signed = SIGNED_AT_VISIT.get(v['id'], set(v.get('inst') or []) if kind == 'Agreement' else set())
        relate([k for k in v.get('inst') or [] if k in signed], 'Agreement')
        relate([k for k in v.get('inst') or [] if k not in signed], 'Visit or meeting')
        items.append({
            'id': v['id'], 'date': str(v['date']), 'kind': kind,
            'title': title.rstrip('.'),
            'place': ', '.join(cities), 'country': ', '.join(place_country),
            'institutions': [inst_name(i) for i in v.get('inst') or []],
            'summary': clean(v.get('summary') or ''),
            'url': v.get('url') or '',
            'online': False,
            'photo': photo_for(v['id']),
        })

    funding = load('funding.yml')
    if isinstance(funding, dict):
        funding = [x for v in funding.values() if isinstance(v, list) for x in v]
    for f in funding:
        if not isinstance(f, dict) or not set(f.get('inst') or []) & ca_inst:
            continue
        is_grant = f.get('type') == 'grant'
        relate(f.get('inst'), 'Joint grant' if is_grant else 'Award or honour')
        if is_grant:
            relate(f.get('partners'), 'Joint grant')
        items.append({
            'id': f['id'], 'date': str(f.get('date') or f.get('start')),
            'kind': 'Grant' if is_grant else ('Honour' if 'Honorary' in f.get('title', '') else 'Award'),
            'title': f['title'] if is_grant else f"{f['title']}, {f.get('org', '')}",
            'place': next((PLACE_BY_INST[i][0] for i in f.get('inst') or [] if i in PLACE_BY_INST), ''),
            'country': next((PLACE_BY_INST[i][1] for i in f.get('inst') or [] if i in PLACE_BY_INST), ''),
            'institutions': [inst_name(i) for i in f.get('inst') or [] if i in ca_inst],
            'summary': SUMMARY_BY_ID.get(f['id']) or clean(f.get('role') if is_grant else f.get('note', '')),
            'funder': f.get('funder', '').split(';')[0] if is_grant else None,
            'url': f.get('url') or '',
            'online': False,
            'photo': None,
        })

    items += [dict(x, online=False, photo=None) for x in EXTRA]
    for it in items:
        if not it['place']:
            if it['id'] in PLACE_BY_ID:
                it['place'], it['country'] = PLACE_BY_ID[it['id']]
        it['title'] = clean(it['title'])
    for it in items:
        it['label'] = label(it['date'])
    items.sort(key=lambda x: x['date'], reverse=True)

    header = (
        '// Generated by scripts/import-portfolio.py from github.com/tanzilmultazam/mtanzilmultazam.\n'
        '// Do not edit by hand: change the portfolio data and re-run the script.\n\n'
        'export interface Activity {\n'
        '  id: string; date: string; label: string;\n'
        "  kind: 'Keynote' | 'Talk' | 'Guest lecture' | 'Training' | 'Meeting' | 'Visit' | 'Agreement' | 'Award' | 'Honour' | 'Grant';\n"
        '  title: string; place: string; country: string; institutions: string[];\n'
        '  summary: string; url: string; online: boolean; funder?: string | null;\n'
        '  photo: { src: string; caption: string } | null;\n'
        '}\n\n'
    )
    body = 'export const activities: Activity[] = ' + json.dumps(items, ensure_ascii=False, indent=2) + ';\n'
    inst_list = sorted(
        ({'name': inst_name(k), 'country': COUNTRY.get(institutions[k].get('country'), ''), 'relations': sorted(r)}
         for k, r in relations.items()),
        key=lambda x: (x['country'], x['name']),
    )
    inst_list = sorted(inst_list + EXTRA_INSTITUTIONS, key=lambda x: (x['country'], x['name']))
    body += ('\n/** Central Asian institutions the network has worked with, and how. */\n'
             'export const caInstitutions: { name: string; country: string; relations: string[] }[] = '
             + json.dumps(inst_list, ensure_ascii=False, indent=2) + ';\n')
    (out_root / 'src' / 'data' / 'activities.ts').write_text(header + body, encoding='utf-8')
    print(f'{len(items)} items written; photos: {sum(1 for i in items if i["photo"])}; institutions: {len(inst_list)}')


if __name__ == '__main__':
    if len(sys.argv) != 2:
        sys.exit(__doc__)
    main(Path(sys.argv[1]))
