#!/usr/bin/env python3
"""Validate reviewed original commentary, then emit transactional publish SQL."""
import hashlib, json, re, sys, unicodedata
from urllib.parse import urlparse
from pathlib import Path
def encoded(obj):
    return json.dumps(obj, ensure_ascii=False, sort_keys=True, separators=(',', ':'))
def quote(value):
    return "'" + value.replace("'", "''") + "'"
def main():
    data = json.loads(Path(sys.argv[1]).read_bytes())
    assert data['schemaVersion'] == 1
    groups, ids = {}, set()
    for c in data['cards']:
        if c.get('type') != 'commentary' or c.get('editorialStatus') != 'reviewed':
            continue
        s, ref, cid = (c[k] for k in ('parsha', 'sourceRef', 'id'))
        if s == 'shemini':
            s = 'shmini'
        p = urlparse(c['sourceUrl'])
        assert re.fullmatch('[a-z]{2,32}', s) and cid and ref and cid not in ids, (s, cid, ref)
        if p.scheme != 'https' or p.hostname not in ('www.sefaria.org','sefaria.org','he.wikisource.org') or p.username or p.password or p.port:
            print(f'Skipping unsupported primary link: {cid}', file=sys.stderr)
            continue
        exp = c['excerpt'].strip()
        assert len(exp.split()) >= 8 and len(exp) <= 900 and not re.search(r'^linked to |read the source on sefaria', exp, re.I)
        assert c.get('attribution') and c.get('license'), cid
        ids.add(cid)
        k = ''.join(ch for ch in unicodedata.normalize('NFKC', ref).casefold() if ch.isalnum())
        if k in groups.setdefault(s, {}):
            continue
        groups[s][k] = dict(c, parsha=s)
    assert groups, 'No reviewed commentary; publishing an empty catalog is refused'
    print('begin;')
    for slug, card_map in sorted(groups.items()):
        cards = list(card_map.values())
        revision = hashlib.sha256(encoded(cards).encode()).hexdigest()[:32]
        pages = [cards[i:i+60] for i in range(0,len(cards),60)]
        def insert(edition, p, value, update):
            blob = encoded(value)
            assert len(blob.encode()) <= 495000
            val = ','.join((quote(slug),quote(edition), str(p), quote(blob)+'::jsonb'))
            conflict = 'do update set payload=excluded.payload' if update else 'do nothing'
            print('insert into public.torahscroll_catalog_pages (portion,edition,page,payload) values ('+val+') on conflict (portion,edition,page) '+conflict+';')
        for i,page in enumerate(pages,1):
            insert(revision,i,dict(schemaVersion=1,cards=page),False)
        insert('current',0,dict(schemaVersion=1,count=len(cards),pageSize=60,pages=len(pages),revision=revision),True)
    print('commit;')
    print(f'{sum(map(len,groups.values()))} approved cards in {len(groups)} portions', file=sys.stderr)
if __name__ == '__main__':
    main()
