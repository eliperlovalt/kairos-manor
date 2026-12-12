"""master_pack.py: the master pack format v2, shared by check_master_pack.py, extract_master.py and make_master_link.py.

THE ARCHIVE of GOLEM, WO-A2 part 1, 28 Nov 2026. Plan: Kairos\\golem\\SUPER_DOC.md 7.3; Kairos\\golem\\ARCHIVE_PLAN.md section 6.
Holds no private value. Run by KAIROS II only on the real house; the crews test on invented data.

The pack (master.json), v2:
  kind      "kairos-manor/master"
  v         2
  issued    ISO time; a pack is taken only if newer than the one stored
  registry  optional, the registry version
  minHouse  optional, the lowest estate version it serves
  source    optional {"commit": "<sha>"}: the house commit the names were lifted from
  urls      {name: https url}   his private links (today's eh-links urls)
  docs      {name: https url}
  housedocs {house id: [[title, https url], ...]}
  rooms     {neutral room id: his room name}       e.g. "your-study": "<his name for it>"
  titles    {record key: his private page title}   record key = "<room id>:<slot>"
  records   {record key: {"label": his label, "act": [kind, arg], "own": true if the label itself is his wording}}
  book      a House Book v2 through the allow-list below, or null
A v1 pack (today's eh-links: no "kind"; urls, docs, housedocs) still reads: normalize() lifts it to v2 with the rest empty.

The book's allow-list (vault topics impossible by construction):
  whole Houses left out: obsidian (the body), silver (money), pink (people), and anything with no House;
  every free-text field left out: notes, reviews, entry records. Goals, their steps, orders and step records of the other
  eleven Houses go in, with visitor, the theme (of prefs) and memory (memory's refs to dropped things fall away in clean()).
"""
import base64
import hashlib
import json
import os
import re
import subprocess

KIND = 'kairos-manor/master'
V = 2
LINK_MAX = 32768          # characters of the link's payload; past this the pack travels as a file
LEFT_OUT = {'obsidian', 'silver', 'pink'}
HOUSES = {'gold', 'silver', 'white', 'copper', 'blue', 'yellow', 'green', 'violet', 'orange', 'grey', 'obsidian', 'brown', 'pink', 'red'}
TOP = {'kind', 'v', 'issued', 'registry', 'minHouse', 'source', 'urls', 'docs', 'housedocs', 'rooms', 'titles', 'records', 'book', 'extra', 'house', 'places'}
ACTS = {'nx', 'v23', 'cat', 'info', 'doc', 'code'}    # code: a label set in the house's code or a key of PLAIN, not a room row
HERE = os.path.dirname(os.path.abspath(__file__))
# the House Book's clean(): beside GOLEM's tools (..\archive), or named by EH_HOUSE_BOOK when these run from the house repo's tools/
HOUSE_BOOK = os.environ.get('EH_HOUSE_BOOK') or os.path.normpath(os.path.join(HERE, '..', 'archive', 'house-book.js'))
ISO_RE = re.compile(r'^\d{4}-\d\d-\d\dT\d\d:\d\d:\d\d(\.\d{1,6})?Z$')

# things that must never be in a pack: his Kairos worker (eh-kairos) and anything shaped like a key or token
SECRET_KEYS = re.compile(r'^(eh-kairos|p|pass|passphrase|password|secret|token|apikey|api_key|access_token|auth)$', re.I)
SECRET_VALUES = [
    re.compile(r'sk-[A-Za-z0-9_-]{16,}'), re.compile(r'gh[pousr]_[A-Za-z0-9]{20,}'), re.compile(r'AKIA[0-9A-Z]{16}'),
    re.compile(r'xox[abpr]-[A-Za-z0-9-]{8,}'), re.compile(r'-----BEGIN [A-Z ]*KEY-----'),
    re.compile(r'eyJ[A-Za-z0-9_-]{10,}\.[A-Za-z0-9_-]{10,}\.'), re.compile(r'[?&](key|token|sig|signature|pass|password)=', re.I),
    re.compile(r'workers\.dev', re.I),
]


def blank(issued=None):
    return {'kind': KIND, 'v': V, 'issued': issued, 'urls': {}, 'docs': {}, 'housedocs': {}, 'rooms': {}, 'titles': {}, 'records': {}, 'book': None}


def normalize(p):
    """Any pack (v1 or v2) to the v2 shape. A v1 pack is today's eh-links object: no kind, with urls, docs and housedocs."""
    if not isinstance(p, dict):
        raise ValueError('a pack is a JSON object')
    if 'kind' not in p:
        q = blank(None)
        for k in ('urls', 'docs', 'housedocs'):
            if isinstance(p.get(k), dict):
                q[k] = p[k]
        q['v'] = 1          # read as v1: no issued, so any v2 pack is newer
        return q
    q = blank(p.get('issued'))
    q.update(p)
    return q


def node_clean(book, issued):
    """The House Book's own clean(), run in Node, with the clock at the pack's issued time."""
    js = ("const HB=require(process.argv[1]);let s='';process.stdin.on('data',d=>s+=d).on('end',()=>{"
          "const o=JSON.parse(s);process.stdout.write(JSON.stringify(HB.clean(o.book,{now:()=>o.now,rnd:()=>0.5})))})")
    r = subprocess.run(['node', '-e', js, HOUSE_BOOK], input=json.dumps({'book': book, 'now': issued}),
                       capture_output=True, text=True, encoding='utf-8', timeout=60)
    if r.returncode:
        raise RuntimeError('house-book.js clean() failed: ' + r.stderr.strip()[:300])
    return json.loads(r.stdout)


def filter_book(book, issued):
    """The allow-list: a House Book in, the pack's book out (cleaned, nothing of a left-out House, no free text)."""
    b = node_clean(book, issued)
    keep = [g for g in b['goals'] if g.get('house') and g['house'] not in LEFT_OUT]
    ids = {g['id'] for g in keep}
    b['goals'] = keep
    b['orders'] = [o for o in b['orders'] if o.get('house') not in LEFT_OUT and (o.get('goal') is None or o['goal'] in ids)]
    b['records'] = [r for r in b['records'] if r.get('kind') != 'entry' and r.get('goal') in ids]
    b['notes'] = []
    b['reviews'] = []
    # tier 1 (WO-A2): the house's own name and motto are free text, and the persona is the visitor's; only the theme travels
    b['prefs'] = {k: v for k, v in (b.get('prefs') or {}).items() if k == 'theme'}
    return node_clean(b, issued)


def payload(p):
    """The link's payload: base64url of the pack's UTF-8 JSON, as the house's #links= reader decodes it."""
    raw = json.dumps(p, ensure_ascii=False, separators=(',', ':')).encode('utf-8')
    return base64.urlsafe_b64encode(raw).decode('ascii')


def sha256(text):
    return hashlib.sha256(text.encode('utf-8')).hexdigest()


def _strings(x, path='$'):
    if isinstance(x, dict):
        for k, v in x.items():
            yield path + '.' + str(k), k, None
            yield from _strings(v, path + '.' + str(k))
    elif isinstance(x, list):
        for i, v in enumerate(x):
            yield from _strings(v, '%s[%d]' % (path, i))
    elif isinstance(x, str):
        yield path, None, x


def check(p, stored_issued=None, with_node=True):
    """Every check on a v2 pack. Returns (problems, mode): problems is a list of plain lines naming fields, never their values;
    mode is 'link' or 'file' (past 32 KB the pack travels as a file)."""
    out = []
    if not isinstance(p, dict):
        return ['the pack is not a JSON object'], None
    if p.get('kind') != KIND:
        out.append('kind is not ' + KIND)
    if p.get('v') != V:
        out.append('v is not 2')
    extra = sorted(set(p) - TOP)
    if extra:
        out.append('unknown fields: ' + ', '.join(extra))
    issued = p.get('issued')
    if not (isinstance(issued, str) and ISO_RE.match(issued)):
        out.append('issued is not an ISO time')
    elif stored_issued and not issued > stored_issued:
        out.append('issued is not newer than the pack already stored')
    for k in ('registry', 'minHouse'):
        if k in p and not isinstance(p[k], str):
            out.append(k + ' is not text')
    if 'source' in p and not (isinstance(p['source'], dict) and set(p['source']) <= {'commit'} and isinstance(p['source'].get('commit', ''), str)):
        out.append('source is not {commit}')
    for k in ('urls', 'docs'):
        d = p.get(k)
        if not isinstance(d, dict) or any(not isinstance(a, str) or not isinstance(u, str) or not u.startswith('https://') for a, u in d.items()):
            out.append(k + ' is not a map of names to https links')
    hd = p.get('housedocs')
    if not isinstance(hd, dict):
        out.append('housedocs is not a map')
    else:
        for h, rows in hd.items():
            if h not in HOUSES:
                out.append('housedocs has a House that is not one of the fourteen')
            if not isinstance(rows, list) or any(not (isinstance(r, list) and len(r) == 2 and all(isinstance(x, str) for x in r) and r[1].startswith('https://')) for r in rows):
                out.append('housedocs.' + str(h) + ' is not a list of [title, https link]')
    rooms = p.get('rooms')
    if not isinstance(rooms, dict) or any(not re.match(r'^[a-z0-9-]{1,60}$', str(k)) or not isinstance(v, str) or not 0 < len(v) <= 60 for k, v in rooms.items()):
        out.append('rooms is not a map of room ids to names (60 characters at most)')
    titles = p.get('titles')
    if not isinstance(titles, dict) or any(not re.match(r'^[a-z0-9-]{1,60}:[\w-]{1,40}$', str(k)) or not isinstance(v, str) or not 0 < len(v) <= 140 for k, v in titles.items()):
        out.append('titles is not a map of record keys to titles (140 characters at most)')
    recs = p.get('records')
    if not isinstance(recs, dict):
        out.append('records is not a map')
    else:
        for k, r in recs.items():
            ok = (re.match(r'^[a-z0-9-]{1,60}:[\w-]{1,40}$', str(k)) and isinstance(r, dict) and set(r) in ({'label', 'act'}, {'label', 'act', 'own'})
                  and r.get('own', True) is True
                  and isinstance(r['label'], str) and 0 < len(r['label']) <= 200 and isinstance(r['act'], list) and len(r['act']) == 2
                  and r['act'][0] in ACTS and (r['act'][1] is None or isinstance(r['act'][1], str)))
            if not ok:
                out.append('records has an entry that is not {label, act}')
                break
    # WO-A3 step 6: records that are not in the source, given by KAIROS II at extract time (8 at most): a neutral room id,
    # a label, and the act ['url', <a key of urls>], which opens that link on his device
    # the house's own name: one short string, cleaned as the room names are (or null)
    h = p.get('house')
    if h is not None and (not isinstance(h, str) or not 0 < len(h) <= 60 or re.search(r'[<>\x00-\x1f]', h)):
        out.append('house is not a short name (60 characters at most, no markup)')
    pl = p.get('places', {})
    if not isinstance(pl, dict) or len(pl) > 8 or any(not re.match(r'^[a-z0-9-]{1,60}$', str(k)) or not isinstance(v, str) or not 0 < len(v) <= 60
                                                   or re.search(r'[<>\x00-\x1f]', v) for k, v in pl.items()):
        out.append('places is not a map of neutral ids to short names (8 at most, no markup)')
    ex = p.get('extra', [])
    if not isinstance(ex, list) or len(ex) > 8 or any(
            not isinstance(e, dict) or set(e) != {'room', 'label', 'act'} or not re.match(r'^[a-z0-9-]{1,60}$', str(e['room']))
            or not isinstance(e['label'], str) or not 0 < len(e['label']) <= 120 or re.search(r'[<>\x00-\x1f]', e['label'])
            or not (isinstance(e['act'], list) and len(e['act']) == 2 and e['act'][0] == 'url' and e['act'][1] in (p.get('urls') or {}))
            for e in ex):
        out.append('extra is not a list of {room, label, act: [url, a key of urls]} (8 at most)')
    book = p.get('book')
    if book is not None:
        if not isinstance(book, dict) or book.get('kind') != 'house' or book.get('app') != 'kairos-manor':
            out.append('book is not a House Book')
        else:
            goals = {g.get('id'): g for g in book.get('goals', []) if isinstance(g, dict)}
            if any(not g.get('house') or g['house'] in LEFT_OUT for g in goals.values()):
                out.append('book has a goal from a left-out House (obsidian, silver, pink) or with no House')
            if any(o.get('house') in LEFT_OUT or (o.get('goal') is not None and o['goal'] not in goals) for o in book.get('orders', [])):
                out.append('book has an order from a left-out House')
            if book.get('notes'):
                out.append('book has notes (free text is left out)')
            if book.get('reviews'):
                out.append('book has reviews (free text is left out)')
            if set(book.get('prefs') or {}) - {'theme'}:
                out.append('book carries tier 1 fields (the house name, motto or persona); only the theme travels')
            if any(r.get('kind') == 'entry' or r.get('goal') not in goals for r in book.get('records', [])):
                out.append('book has an entry record or a record of a left-out goal')
            if with_node and isinstance(issued, str):
                try:
                    if node_clean(book, issued) != book:
                        out.append('book does not pass clean() unchanged')
                except Exception as e:  # noqa: BLE001
                    out.append('book could not be checked by clean(): ' + str(e)[:120])
    for path, key, val in _strings(p):
        if key is not None and SECRET_KEYS.match(key):
            out.append('a field named like a secret is present at ' + path)
        if val is not None and any(rx.search(val) for rx in SECRET_VALUES):
            out.append('a value shaped like a key, token or worker address is present at ' + path)
    mode = 'file' if len(payload(p)) > LINK_MAX else 'link'
    return out, mode


# what GitHub Pages serves to a visitor's browser (visitor_test.py's list); the rest of the repo is reachable by address but not loaded
SERVED = {'index.html', 'kits.json', 'manifest.json', 'golem-registry.json', 'estate-plan.json',
          'src/estate-plan.json'}   # src/golem-registry.json left the repo in WO-A3


def _text(b):
    if b'\0' in b[:8192]:
        return None
    try:
        return b.decode('utf-8')
    except UnicodeDecodeError:
        return None


def tree_texts(tree):
    """Every text file under a folder (not .git): {relative path with /: text}."""
    out = {}
    for root, dirs, names in os.walk(tree):
        dirs[:] = [d for d in dirs if d != '.git']
        for n in names:
            fp = os.path.join(root, n)
            with open(fp, 'rb') as f:
                t = _text(f.read())
            if t is not None:
                out[os.path.relpath(fp, tree).replace('\\', '/')] = t
    return out


def commit_texts(repo, commit):
    """Every tracked text file at a commit, read by git cat-file (no checkout): {path: text}."""
    ls = subprocess.run(['git', '-C', repo, 'ls-tree', '-r', '-z', commit], capture_output=True, timeout=120)
    if ls.returncode:
        raise SystemExit('git ls-tree ' + commit + ' failed')
    rows = []
    for e in ls.stdout.split(b'\0'):
        if not e:
            continue
        meta, path = e.split(b'\t', 1)
        mode, kind, sha = meta.split()
        if kind == b'blob':
            rows.append((sha.decode(), path.decode('utf-8', 'replace')))
    cat = subprocess.run(['git', '-C', repo, 'cat-file', '--batch'], input=b''.join(s.encode() + b'\n' for s, _ in rows), capture_output=True, timeout=300)
    out, buf, i = {}, cat.stdout, 0
    for sha, path in rows:
        head_end = buf.index(b'\n', i)
        size = int(buf[i:head_end].split()[2])
        body = buf[head_end + 1: head_end + 1 + size]
        i = head_end + 1 + size + 1
        t = _text(body)
        if t is not None:
            out[path] = t
    return out


def inside_git(path):
    """True if path (a file to be written) would land inside a git repo or worktree."""
    d = os.path.dirname(os.path.abspath(path))
    while True:
        if os.path.exists(os.path.join(d, '.git')):
            return True
        up = os.path.dirname(d)
        if up == d:
            break
        d = up
    try:
        r = subprocess.run(['git', '-C', os.path.dirname(os.path.abspath(path)) or '.', 'rev-parse', '--is-inside-work-tree'],
                           capture_output=True, text=True, timeout=30)
        return r.returncode == 0 and r.stdout.strip() == 'true'
    except (OSError, subprocess.SubprocessError):
        return False


def write_safe(path, text):
    """Write text to path, refusing any path inside a git repo. The folder must already exist."""
    if inside_git(path):
        raise SystemExit('Refused: ' + path + ' is inside a git repo. Write the pack to the vault, outside every repo.')
    if not os.path.isdir(os.path.dirname(os.path.abspath(path))):
        raise SystemExit('Refused: the folder for ' + path + ' does not exist.')
    with open(path, 'w', encoding='utf-8', newline='\n') as f:
        f.write(text)
