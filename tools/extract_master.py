"""extract_master.py: lifts His Grace's own names out of the house source into a master pack, and checks a build for leftovers.

  python extract_master.py extract --repo PATH --commit SHA --out FILE [--links FILE] [--book FILE] [--issued ISO]
  python extract_master.py dry     --repo PATH --commit SHA
  python extract_master.py leak    --pack FILE (--tree DIR | --repo PATH --commit SHA)

extract: reads src/index.html and room-register.json at the commit, by `git show` only (no checkout, no write to the repo), and
  writes master.json (master_pack.py's format) to --out. It refuses any --out inside a git repo. --links is his eh-links JSON
  (a v1 pack) for urls, docs and housedocs; --book is his House Book file, put through the allow-list.
  RUN ONLY BY KAIROS II. master.json stays in the vault; no crew reads it.
dry: the same reading, printing counts only (and line numbers of things that look like his but fit none of the three kinds).
leak: every string the pack lifted, and his six old room names, looked for as substrings (so a caption is caught) in a tree
  (src/index.html, the built root index.html, kits.json, room-register.json, src/estate-plan.json, depot/*.json)
  or in those files at a commit. Prints counts only, never the strings. Exit 1 if any is still present.

The three kinds it lifts:
  titles   a record row's label "Base: Title": the title is his page's (the source keeps "Base")
  records  rows whose label carries a title, whose base is one of his names (the keys of the visitor table PLAIN),
           or whose act opens his pages (V, V23 or doc); with the act. Also every label set in code (o.n='...' and
           {n:'...', a:...}) as code:<n>, and every key of PLAIN as plain:<n> (GOLEM II's ruling 5)
  rooms    room-register.json names starting "His Grace's", or "Name, the ..." (the crypt study under its private name)
THE ARCHIVE, WO-A2 part 1. Holds no private value.
"""
import argparse
import datetime
import json
import os
import re
import subprocess
import sys

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import master_pack as MP  # noqa: E402

HOUSE = 'gold|silver|white|copper|blue|yellow|green|violet|orange|grey|obsidian|brown|pink|red'
STR = r"(?P<{n}q>['\"])(?P<{n}>(?:(?!(?P={n}q))[^\\\n]|\\.)*)(?P={n}q)"    # a quoted string never spans a line
ROOM_RE = re.compile(r"\[\s*" + STR.format(n='room') + r"\s*,\s*'(?:" + HOUSE + r")'\s*,\s*'[A-Z]+'\s*,")
ACT = (r"(?P<act>V\(\s*'(?P<nx>[^']*)'\s*\)|V23\(\s*'(?P<v23>[^']*)'\s*\)|CAT\(\s*(?:null|'(?P<cat>[^']*)')\s*\)"
       r"|INFO\(\s*" + STR.format(n='info') + r"\s*\)|\[\s*'doc'\s*,(?P<doc>[^\]]*)\])")
ROW_RE = re.compile(r"\[\s*" + STR.format(n='label') + r"\s*,\s*" + ACT + r"\s*,\s*(?P<kq>['\"])(?P<key>[\w-]*)(?P=kq)\s*\]")
PLAIN_RE = re.compile(r"\bPLAIN\s*=\s*\{(?P<body>[^}]*)\}")
PAIR_RE = re.compile(STR.format(n='k') + r"\s*:\s*" + STR.format(n='v'))
# the house's own name: the name of the main building (the building() call with main:1), by rule, never by spelling
HOUSE_RE = re.compile(r"building\(\{\s*name\s*:\s*" + STR.format(n='h') + r"[^}]*?\bmain\s*:\s*1\b")
PUBLIC_HOUSE = 'Kairos Manor'
# rows whose label is public but whose act is his (an information line about his own matters), by neutral key (VOXEL III's ruling)
LIFT_ACT = {'muniment-room:chest2'}
CODE_LABEL_RE = re.compile(r"(?:\.n\s*=\s*" + STR.format(n='s') + r"|\{\s*n\s*:\s*" + STR.format(n='t') + r"\s*,\s*a\s*:)")   # o.n='...', and records {n:'...',a:...}


def unq(s):
    return re.sub(r"\\(.)", r"\1", s)


# the six rooms by their new names (after the rename), to the neutral ids the pack's rooms are keyed by
NEW_ROOM_IDS = {'The Study': 'your-study', 'The Belvedere': 'your-belvedere', 'The Bedchamber': 'your-bedchamber',
                'The Dressing Room': 'your-dressing-room', 'The Bathroom': 'your-bath', 'The Crypt Study': 'crypt-study'}


def neutral_id(name):
    """A room's neutral id: the owner's own study is your-study; "Name, the crypt study" is crypt-study; "The Map Room" is map-room."""
    s = name.lower()
    if ', the ' in s:
        s = s.split(', the ', 1)[1]
    s = re.sub(r"^his grace's ", 'your ', s).replace("'", '')
    s = re.sub(r'^the ', '', s)
    return re.sub(r'[^a-z0-9]+', '-', s).strip('-')[:60]


def git_show(repo, commit, path):
    r = subprocess.run(['git', '-C', repo, 'show', commit + ':' + path], capture_output=True, timeout=120)
    if r.returncode:
        raise SystemExit('git show ' + commit + ':' + path + ' failed: ' + r.stderr.decode('utf-8', 'replace').strip()[:200])
    return r.stdout.decode('utf-8')


def his_rooms(register):
    names = []
    for r in json.loads(register).get('rooms', []):
        n = r.get('name', '')
        if (n.startswith("His Grace's ") or re.match(r"^[A-Z][a-z]+, the [a-z]", n)) and n not in names:
            names.append(n)
    return names


def house_name(src):
    """The main building's name at this commit, or None when it is already the public name (or not a literal)."""
    m = HOUSE_RE.search(src)
    h = unq(m.group('h')) if m else None
    return h if h and h != PUBLIC_HOUSE else None


def place_names(src, pairs):
    """His names for the places of the grounds, from the private map's place entries (not the main building, which is house):
    {neutral id of the new name: old name} for each old name found in the source at the commit. The tool spells none of them."""
    return {neutral_id(new): old for old, new in pairs if new != PUBLIC_HOUSE and old in src}


def lift(src, register):
    """The three kinds, from the source text and the register text. Returns (titles, records, rooms, others)."""
    plain = set()
    m = PLAIN_RE.search(src)
    if m:
        plain = {unq(p.group('k')) for p in PAIR_RE.finditer(m.group('body'))}
    heads = [(h.start(), unq(h.group('room'))) for h in ROOM_RE.finditer(src)]
    titles, records = {}, {}
    for r in ROW_RE.finditer(src):
        label = unq(r.group('label'))
        room = 'house'
        for pos, name in heads:
            if pos < r.start():
                room = name
            else:
                break
        base, _, title = label.partition(': ')
        if r.group('nx') is not None:
            act = ['nx', r.group('nx')]
        elif r.group('v23') is not None:
            act = ['v23', r.group('v23')]
        elif r.group('doc') is not None:
            d = re.findall(r'\.(\w+)\s*\|\|', r.group('doc'))      # (PRIV.docs||{}).manual||null: the last one, manual
            act = ['doc', d[-1] if d else None]
        elif r.group('act').startswith('CAT'):
            act = ['cat', r.group('cat')]
        else:
            act = ['info', unq(r.group('info'))]
        key = neutral_id(room) + ':' + (r.group('key') or 'r')
        k, i = key, 2
        while k in records:
            k, i = key + '-' + str(i), i + 1
        if not (title or base in plain or act[0] in ('nx', 'v23', 'doc') or k in LIFT_ACT):
            continue
        records[k] = {'label': label, 'act': act}
        if title or base in plain:
            records[k]['own'] = True      # the label itself is his wording (a leak if it stays in the public source)
        if title:
            titles[k] = title
    # labels set in code: his, and lifted, unless the same string is also set in the visitor's path (then it is public wording)
    public, i = visitor_strings(src), 0
    for c in CODE_LABEL_RE.finditer(src):
        label = unq(c.group('s') if c.group('s') is not None else c.group('t'))
        if not label or label in public:
            continue
        i += 1
        if ':' not in label and label not in plain:
            continue    # WO-A3: a visitor is shown this label as it stands (no title, no name of his), so it is public; its number is kept
        records['code:' + str(i)] = {'label': label, 'act': ['code', None], 'own': True}
        if ': ' in label:
            titles['code:' + str(i)] = label.partition(': ')[2]
    # every key of PLAIN is one of his names (ruling 5), the one that matches no row included
    for i, k in enumerate(sorted(plain), 1):
        records['plain:' + str(i)] = {'label': k, 'act': ['code', None], 'own': True}
    rooms = {neutral_id(n): n for n in his_rooms(register)}
    others = {'his-grace-not-a-room-name': _his_strings(src, set(rooms.values()))}
    return titles, records, rooms, others


def block(src, i):
    """The text of the {...} block whose opening brace is at i, skipping quoted strings, template text and comments."""
    depth, j, n = 0, i, len(src)
    while j < n:
        c = src[j]
        if c in '\'"`':
            q, j = c, j + 1
            while j < n and src[j] != q:
                j += 2 if src[j] == '\\' else 1
        elif src.startswith('/*', j):
            j = src.find('*/', j + 2) + 1 or n
        elif src.startswith('//', j) and (j == 0 or src[j - 1] not in ':\\'):
            j = src.find('\n', j) if src.find('\n', j) >= 0 else n
        elif c == '{':
            depth += 1
        elif c == '}':
            depth -= 1
            if depth == 0:
                return src[i:j + 1]
        j += 1
    return src[i:]


def visitor_strings(src):
    """Every string in the visitor's path: the body of visitorWire, the blocks or statements under if(VISITOR),
    and the first branch of VISITOR?a:b. A label set in code that is also set here is public wording."""
    lit = re.compile(STR.format(n='s'))
    parts = []
    for m in re.finditer(r'function\s+visitorWire\s*\([^)]*\)\s*\{', src):
        parts.append(block(src, m.end() - 1))
    for m in re.finditer(r'if\s*\(\s*VISITOR\s*\)\s*', src):
        j = m.end()
        parts.append(block(src, j) if src[j:j + 1] == '{' else src[j:src.find(';', j) + 1])
    for m in re.finditer(r'\bVISITOR\s*\?\s*' + STR.format(n='s'), src):
        parts.append(m.group(0))
    return {unq(x.group('s')) for p in parts for x in lit.finditer(p)}


def _his_strings(src, rooms):
    """Every "His Grace" outside block comments that is not part of one of his six room names: count and line numbers.
    Read line by line, so a quote inside a string cannot run a false literal across the file."""
    code = re.sub(r'/\*[\s\S]*?\*/', lambda m: re.sub(r'[^\n]', ' ', m.group(0)), src)
    hits = []
    for n, line in enumerate(code.split('\n'), 1):
        for m in re.finditer(r"His Grace", line):
            tail = line[m.start():].replace("\\'", "'")
            if not any(tail.startswith(r) for r in rooms):
                hits.append(n)
    return len(hits), sorted(set(hits))


def variants(s):
    """A string in every form a file may hold it: plain, JS-escaped, HTML-escaped, curly, and JSON's \\u0027."""
    return {s, s.replace("'", "\\'"), s.replace("'", '&#39;'), s.replace("'", '&rsquo;'), s.replace("'", '’'), s.replace("'", '\\u0027'), s.replace("'", '\\u2019')}


def lifted(p):
    """Every string the pack lifted, with its neutral key: [(kind, key, string)]. Rooms are keyed 'room #n (<neutral id>)'."""
    p = MP.normalize(p)
    out = [('titles', k, v) for k, v in p['titles'].items()]
    out += [('labels', k, r['label']) for k, r in p['records'].items() if r.get('own')]
    out += [('rooms', 'room #%d (%s)' % (i, k), v) for i, (k, v) in enumerate(p['rooms'].items(), 1)]
    out += [('acts', k, r['act'][1]) for k, r in p['records'].items() if k in LIFT_ACT and r['act'][0] == 'info' and r['act'][1]]
    out += [('places', k, v) for k, v in (p.get('places') or {}).items() if isinstance(v, str) and v]
    if isinstance(p.get('house'), str) and p['house']:
        out.append(('house', 'house', p['house']))
    return out


def leak_count(p, files):
    """files: {path: text}. Returns {kind: (total, present)}, {path: strings present}, [keys present]."""
    items, res, by, keys, seen = lifted(p), {}, {}, [], {}
    for kind, key, s in items:
        hit = False
        vs = variants(s)
        for f, text in files.items():
            if any(v in text for v in vs):
                by[f] = by.get(f, 0) + 1
                hit = True
        seen.setdefault(kind, set())
        tot, pre = res.get(kind, (0, 0))
        res[kind] = (tot + 1, pre + hit)
        if hit:
            keys.append(kind + ' ' + key)
    return res, by, keys


def words_scan(o):
    """Each given word (whole word, any case) in every text file of a tree or a commit, in the two groups: line numbers for what a
    visitor is served and for src/, counts for the rest. The words come from the command line or the private map, and are
    told by number (#1, #2, ...), never printed. Exit 0: this is for a person to look, not a gate."""
    words = list(o.words or [])
    if o.words_map:
        with open(o.words_map, encoding='utf-8') as f:
            words += [w for w in json.load(f).get('_words', []) if isinstance(w, str) and w.strip()]
    if not words:
        print('leak --words needs words (on the command line, or a _words list in the map)')
        return 2
    if o.tree:
        files = MP.tree_texts(o.tree)
    elif o.repo and o.commit:
        files = MP.commit_texts(o.repo, o.commit)
    else:
        print('leak --words needs --tree, or --repo and --commit')
        return 2
    print('Words: %d; text files read: %d. Words are told by number, in the order given.' % (len(words), len(files)))
    for i, w in enumerate(words, 1):
        rx = re.compile(r'(?<![\w])' + re.escape(w) + r'(?![\w])', re.I)
        near, rest, total = [], [], 0
        for f in sorted(files):
            t = files[f]
            hits = [t.count('\n', 0, m.start()) + 1 for m in rx.finditer(t)]
            if not hits:
                continue
            total += len(hits)
            if served(f) or f.startswith('src/'):
                near.append('%s%s lines %s' % (f, ' [served]' if served(f) else '', ', '.join(map(str, sorted(set(hits))[:40]))))
            else:
                rest.append('%s (%d)' % (f, len(hits)))
        print('word #%d: %d in all' % (i, total))
        for x in near:
            print('  ' + x)
        if rest:
            print('  the rest of the repo: ' + ', '.join(rest))
    return 0


def history(p, o):
    """Every commit reachable from every ref of the repo: each text blob is read once (git cat-file, streamed), every lifted string
    and old room name is looked for in it, and the hits are told by kind, by path (served or the rest) and by commit count. Counts and keys only."""
    g = ['git', '-C', o.repo]
    refs = [r for r in subprocess.run(g + ['for-each-ref', '--format=%(refname)'], capture_output=True, text=True, check=True).stdout.split() if r]
    commits = [c for c in subprocess.run(g + ['rev-list', '--all'], capture_output=True, text=True, check=True).stdout.split() if c]
    where = {}                          # blob -> {path: [commits]}
    for c in commits:
        ls = subprocess.run(g + ['ls-tree', '-r', '-z', c], capture_output=True, check=True).stdout
        for e in ls.split(b'\0'):
            if not e:
                continue
            meta, path = e.split(b'\t', 1)
            mode, kind, sha = meta.split()
            if kind == b'blob':
                where.setdefault(sha.decode(), {}).setdefault(path.decode('utf-8', 'replace'), []).append(c)
    items = [(k, key, variants(s)) for k, key, s in lifted(p)]
    hit_items, by_path, bad_commits, texts = set(), {}, set(), 0
    cat = subprocess.Popen(g + ['cat-file', '--batch'], stdin=subprocess.PIPE, stdout=subprocess.PIPE)
    try:
        for sha, paths in where.items():
            cat.stdin.write(sha.encode() + b'\n')
            cat.stdin.flush()
            head = cat.stdout.readline().split()
            size = int(head[2])
            body = cat.stdout.read(size)
            cat.stdout.read(1)
            t = MP._text(body)
            if t is None:
                continue
            texts += 1
            found = [(k, key) for k, key, vs in items if any(v in t for v in vs)]
            if not found:
                continue
            hit_items.update(found)
            for path, cs in paths.items():
                by_path[path] = by_path.get(path, set()) | {key for _, key in found}
                bad_commits.update(cs)
    finally:
        cat.stdin.close()
        cat.wait()
    kinds = {}
    for k, key, _ in items:
        n, h = kinds.get(k, (0, 0))
        kinds[k] = (n + 1, h + ((k, key) in hit_items))
    print('History: %d refs, %d commits, %d text blobs read once each.' % (len(refs), len(commits), texts))
    print('Lifted strings: %d; still present somewhere in the history: %d (%s).' % (len(items), len(hit_items), ', '.join('%s %d of %d' % (k, h, n) for k, (n, h) in kinds.items())))
    print('Commits holding any of them: %d of %d.' % (len(bad_commits), len(commits)))
    first = {f: len(v) for f, v in by_path.items() if served(f)}
    rest = {f: len(v) for f, v in by_path.items() if not served(f)}
    print('Served to a visitor (at some commit): ' + (', '.join('%s (%d strings)' % (f, n) for f, n in sorted(first.items())) or 'none'))
    print('The rest of the repo (at some commit): ' + (', '.join('%s (%d strings)' % (f, n) for f, n in sorted(rest.items())) or 'none'))
    if o.keys:
        for k, key in sorted(hit_items):
            print('  still present: %s %s' % (k, key))
    bad = first or any(f.startswith('src/') for f in rest) or (o.strict and rest)
    return 1 if bad else 0


def served(path):
    return path in MP.SERVED


def main(argv=None):
    a = argparse.ArgumentParser(description='Lift His Grace\'s names into a master pack, or check a build for leftovers.')
    sub = a.add_subparsers(dest='cmd', required=True)
    for name in ('extract', 'dry'):
        s = sub.add_parser(name)
        s.add_argument('--repo', required=True)
        s.add_argument('--commit', required=True)
        if name == 'extract':
            s.add_argument('--out', required=True)
            s.add_argument('--links')
            s.add_argument('--book')
            s.add_argument('--map', help='the private room map: its place entries give his names for the places of the grounds')
            s.add_argument('--extra', help='a small JSON file in the vault: [{room, label, url}], records that are not in the source (WO-A3 step 6)')
            s.add_argument('--issued')
    lk = sub.add_parser('leak')
    lk.add_argument('--pack', help='the pack (not needed for --words alone)')
    lk.add_argument('--words', nargs='+', help='words to count in every text file, for a person to look at (never printed back: told by number)')
    lk.add_argument('--words-map', help="a private map whose '_words' list gives the words")
    lk.add_argument('--tree')
    lk.add_argument('--repo')
    lk.add_argument('--commit')
    lk.add_argument('--history', action='store_true', help='with --repo: every commit reachable from every ref (WO-A2 part 4); point it at a fresh clone')
    lk.add_argument('--strict', action='store_true', help='also fail on what is left in the rest of the repo')
    lk.add_argument('--keys', action='store_true', help='print the neutral key of each string still present (never the string)')
    o = a.parse_args(argv)

    if o.cmd in ('extract', 'dry'):
        if o.cmd == 'extract' and MP.inside_git(o.out):
            print('Refused: ' + o.out + ' is inside a git repo. Write the pack to the vault, outside every repo.')
            return 2
        src = git_show(o.repo, o.commit, 'src/index.html')
        reg = git_show(o.repo, o.commit, 'room-register.json')
        titles, records, rooms, others = lift(src, reg)
        if o.cmd == 'dry':
            print('Would lift: %d titles, %d record labels and acts, %d room names, %d house name (commit %s).' % (len(titles), len(records), len(rooms), 1 if house_name(src) else 0, o.commit))
            for k, (n, lines) in others.items():
                print('  looks like his, fits none of the three: %s: %d (lines %s)' % (k, n, ', '.join(map(str, lines[:30])) or 'none'))
            return 0
        issued = o.issued or datetime.datetime.now(datetime.timezone.utc).strftime('%Y-%m-%dT%H:%M:%S.000Z')
        p = MP.blank(issued)
        p['source'] = {'commit': o.commit}
        p.update(titles=titles, records=records, rooms=rooms, house=house_name(src))
        if getattr(o, 'map', None):
            with open(o.map, encoding='utf-8') as f:
                m = json.load(f)
            p['places'] = place_names(src, [(k, v['new']) for k, v in m.items() if not k.startswith('_') and isinstance(v, dict) and v.get('place') is True])
        if o.links:
            with open(o.links, encoding='utf-8') as f:
                v1 = MP.normalize(json.load(f))
            p.update(urls=v1['urls'], docs=v1['docs'], housedocs=v1['housedocs'])
        if o.book:
            with open(o.book, encoding='utf-8') as f:
                p['book'] = MP.filter_book(json.load(f), issued)
        if o.extra:
            with open(o.extra, encoding='utf-8') as f:
                ex = json.load(f)
            p['extra'] = []
            for i, e in enumerate(ex if isinstance(ex, list) else [ex], 1):
                room = NEW_ROOM_IDS.get(e.get('room'), e.get('room'))
                room = room if re.match(r'^[a-z0-9-]{1,60}$', str(room)) else neutral_id(str(room))
                p['urls']['extra:%d' % i] = e.get('url')
                p['extra'].append({'room': room, 'label': e.get('label'), 'act': ['url', 'extra:%d' % i]})
        problems, mode = MP.check(p)
        if problems:
            print('Not written: the pack fails its check.')
            for x in problems:
                print('  - ' + x)
            return 1
        MP.write_safe(o.out, json.dumps(p, ensure_ascii=False, indent=1) + '\n')
        print('Written: %d titles, %d records, %d rooms, %d urls, %s; travels as a %s.' % (
            len(titles), len(records), len(rooms), len(p['urls']), 'a book' if p['book'] else 'no book', mode))
        return 0

    if o.words or o.words_map:
        return words_scan(o)
    if not o.pack:
        print('leak needs --pack')
        return 2
    with open(o.pack, encoding='utf-8') as f:
        p = json.load(f)
    if o.history:
        if not o.repo:
            print('leak --history needs --repo (a fresh clone of the remote)')
            return 2
        return history(p, o)
    if o.tree:
        files = MP.tree_texts(o.tree)
    elif o.repo and o.commit:
        files = MP.commit_texts(o.repo, o.commit)
    else:
        print('leak needs --tree, or --repo and --commit')
        return 2
    res, by, keys = leak_count(p, files)
    total = sum(n for n, _ in res.values())
    present = sum(k for _, k in res.values())
    print('Lifted strings: %d; still present: %d (%s). Text files read: %d.' % (total, present, ', '.join('%s %d of %d' % (k, h, n) for k, (n, h) in res.items()), len(files)))
    first = {f: n for f, n in by.items() if served(f)}
    rest = {f: n for f, n in by.items() if not served(f)}
    print('Served to a visitor: ' + (', '.join('%s (%d hits)' % (f, n) for f, n in sorted(first.items())) or 'none'))
    print('The rest of the repo: ' + (', '.join('%s (%d hits)' % (f, n) for f, n in sorted(rest.items())) or 'none'))
    if o.keys:
        for k in keys:
            print('  still present: ' + k)
    bad = first or any(f.startswith('src/') for f in rest) or (o.strict and rest)
    return 1 if bad else 0


if __name__ == '__main__':
    sys.exit(main())
