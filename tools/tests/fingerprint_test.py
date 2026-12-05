"""The furnishing fingerprint (THE ARCHIVE, 28 Nov, for VOXEL III's proof that the split moves no chair).
  python3 tools/tests/fingerprint_test.py dump FOLDER OUT.json [--owner]
  python3 tools/tests/fingerprint_test.py compare A.json B.json
dump: opens the built house in FOLDER (as a visitor; with --owner, as the owner with an invented pack: an invented house name, room
  names and place names, nothing real), waits until no more pieces are placed, and writes a sorted list of every placed piece
  (building index, kind, options, x, y, z, turn) and of every room (building index, level, rectangle, plan type). Rooms are keyed by
  what the rename does not change, never by a name. Prints the counts and the list's SHA-256.
compare: the two lists must be the same, byte for byte. The plan type is compared only where both sides record it (v1.78 does not;
  the branch keeps it as R.ptype). Exit 1 on any difference, with the first few by line.
Run every browser job through with_browser.sh. Exit 1 on failure."""
import sys, os, json, hashlib
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))

PACK = {'kind': 'kairos-manor/master', 'v': 2, 'issued': '2026-11-28T10:00:00Z',
        'urls': {'golem': 'https://golem.invalid/', 'datahub': 'https://datahub.invalid/', 'globe': 'https://globe.invalid/', 'chat': 'https://chat.invalid/', 'pardes': 'https://pardes.invalid/'},
        'docs': {}, 'housedocs': {}, 'titles': {}, 'records': {}, 'house': 'Invented House Name',
        'rooms': {r: 'Invented Room %s' % c for r, c in zip(['your-study', 'your-belvedere', 'your-bedchamber', 'your-dressing-room', 'your-bath', 'crypt-study'], 'ABCDEF')},
        'places': {'lower-manor': 'Invented Vale', 'manor-green': 'Invented Common', 'manor-arms': 'The Invented Inn'}}
SNAP = """()=>{const f=v=>(Math.round(v*1e4)/1e4).toFixed(4),P=[],R=[];
  for(const p of __vx.pq)P.push(['p',p.bid|0,p.r.kind,JSON.stringify(p.r.o||{}),f(p.x),f(p.y),f(p.z),f(p.th||0)].join('\\t'));
  __vx.BLD.forEach((B,b)=>{if(B&&B.rooms)for(const r of B.rooms)R.push(['r',b,r.l,r.y,r.x0,r.z0,r.x1,r.z1,r.ptype==null?'?':r.ptype].join('\\t'))});
  return P.concat(R)}"""

def dump(folder, out, owner):
    from harness import serve, open_estate
    from playwright.sync_api import sync_playwright
    init = "try{localStorage.setItem('eh-links',%s)}catch(e){}" % json.dumps(json.dumps(PACK)) if owner else None
    with serve(folder) as base, sync_playwright() as p:
        b, pg, err = open_estate(p, base, owner=False, init=init)
        n, still = -1, 0
        for _ in range(40):                      # until the count of placed pieces holds for three looks running
            pg.wait_for_timeout(1500)
            m = pg.evaluate('()=>__vx.pq.length')
            still = still + 1 if m == n else 0
            n = m
            if still >= 3:
                break
        lines = sorted(pg.evaluate(SNAP))
        who = pg.evaluate('()=>__vx.pack&&__vx.pack.owner?__vx.pack.owner():false')
        b.close()
    if owner and who is not True:
        print('FAIL: the invented pack did not open the house as the owner\'s'); return 1
    text = '\n'.join(lines) + '\n'
    with open(out, 'w', encoding='utf-8', newline='\n') as fh:
        fh.write(text)
    print('pieces %d, rooms %d, held at %d; sha256 %s; page errors %d' % (sum(l[0] == 'p' for l in lines), sum(l[0] == 'r' for l in lines), n,
                                                                         hashlib.sha256(text.encode()).hexdigest(), len(err)))
    return 1 if err else 0

def compare(a, b):
    A = open(a, encoding='utf-8').read().splitlines(); B = open(b, encoding='utf-8').read().splitlines()
    cut = lambda l: l.rsplit('\t', 1)[0] if l.startswith('r\t') else l
    typed = lambda l: l.startswith('r\t') and not l.endswith('\t?')
    both = all(typed(l) for l in A if l.startswith('r\t')) and all(typed(l) for l in B if l.startswith('r\t'))
    A2, B2 = (A, B) if both else ([cut(l) for l in A], [cut(l) for l in B])
    if A2 == B2:
        print('SAME: %d lines%s' % (len(A2), '' if both else ' (plan types not compared: one side does not record them)'))
        return 0
    sa, sb = set(A2), set(B2)
    print('DIFFERENT: %d lines only in %s, %d only in %s' % (len(sa - sb), a, len(sb - sa), b))
    for l in sorted(sa - sb)[:6]: print('  - ' + l)
    for l in sorted(sb - sa)[:6]: print('  + ' + l)
    return 1

if __name__ == '__main__':
    a = sys.argv[1:]
    if a[:1] == ['dump'] and len(a) >= 3:
        sys.exit(dump(a[1], a[2], '--owner' in a))
    if a[:1] == ['compare'] and len(a) == 3:
        sys.exit(compare(a[1], a[2]))
    print(__doc__); sys.exit(2)
