"""The owner's pack (WO-A3, the split). python3 tools/tests/owner_test.py FOLDER
Every name and value here is invented: no real pack, link, title or room name of the owner's is used.
  1. The one check refuses what is not a house key (not JSON, another kind, a newer house, a key that opens nothing, an older key).
  2. An invented v2 pack: every row of the owner's takes its label and act from the pack by neutral key; labels set in code too;
     the six rooms take the pack's names; every page key gives a link.
  3. A hostile pack (markup in a label and a room name, a javascript: address, an unknown act, a bad page id, __proto__):
     what fails is left out, drawn as the plain row; no act outside the known forms; nothing polluted.
  4. A v1 pack (links only) still opens the house, with plain rows and neutral room names.
  4b. The pack's extra record joins its room on his device; with a v1 pack (or none) nothing shows.
  4c. The house's own name: the pack's on his device (title, brand line, main building); Kairos Manor with none, a v1 pack or a bad name.
  5. A stub (a pack past 32 KB) is kept and asks for its file; a wrong file is refused by its SHA-256, the right one is kept.
Exit 1 on any failure."""
import sys, os, json, base64, hashlib
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from harness import serve, open_estate
from playwright.sync_api import sync_playwright
folder = sys.argv[1]; fails = []
def check(name, ok, detail=''):
    print('  %-74s %s %s' % (name, 'ok' if ok else 'FAIL', detail if not ok else ''))
    if not ok: fails.append(name)
KIND = 'kairos-manor/master'
URLS = {'golem': 'https://golem.invalid/', 'datahub': 'https://datahub.invalid/', 'globe': 'https://globe.invalid/', 'chat': 'https://chat.invalid/', 'pardes': 'https://pardes.invalid/'}
SIX = ['The Study', 'The Belvedere', 'The Bedchamber', 'The Dressing Room', 'The Bathroom', 'The Crypt Study']
RID = ['your-study', 'your-belvedere', 'your-bedchamber', 'your-dressing-room', 'your-bath', 'crypt-study']
ACTS = [lambda i: ['nx', 'inv%d' % i], lambda i: ['v23', 'inv%d' % i], lambda i: ['doc', 'manual'], lambda i: ['cat', None], lambda i: ['info', 'Invented note %d.' % i]]
def invented(keys, issued):
    rec, tit = {}, {}
    for i, k in enumerate(keys, 1):
        if k.startswith(('code:', 'plain:')):
            rec[k] = {'label': 'Invented label %d' % i, 'act': ['code', None]}
        else:
            rec[k] = {'label': 'Invented record %d: invented title %d' % (i, i), 'act': ACTS[i % 5](i)}
            tit[k] = 'invented title %d' % i
    return {'kind': KIND, 'v': 2, 'issued': issued, 'source': {'commit': 'invented'}, 'urls': dict(URLS, **{'extra:1': 'https://extra.invalid/map'}), 'docs': {'manual': 'https://docs.invalid/manual'},
            'housedocs': {}, 'house': 'Invented House Name', 'places': {'lower-manor': 'Invented Vale', 'manor-green': 'Invented Common', 'manor-arms': 'The Invented Inn'}, 'rooms': {r: 'Invented Room %s' % c for r, c in zip(RID, 'ABCDEF')}, 'titles': tit, 'records': rec,
            'extra': [{'room': 'your-belvedere', 'label': 'An invented extra record', 'act': ['url', 'extra:1']}]}
def text(p): return json.dumps(p, separators=(',', ':'))
SNAP = "()=>({objs:__vx.OBJ.filter(o=>o.k!=='kairos'&&o.k!=='globe').map(o=>({n:o.n,a:o.a,pk:o.pk||'',k:o.k||''})),rooms:%s.map(n=>__vx.roomName(n)),owner:__vx.pack.owner(),urls:__vx.pack.urls(),polluted:({}).polluted||Object.prototype.polluted||null,places:['Lower Manor','Manor Green','The Manor Arms'].map(n=>__vx.roomName(n)),house:{title:document.title,brand:(document.querySelector('#brandS')||{}).textContent||'',main:((__vx.BLD.find(b=>b&&b.main)||__vx.BLD[1]||{}).name)||''}})" % json.dumps(SIX)
def reload(pg):
    pg.reload(wait_until='domcontentloaded'); pg.wait_for_function('window.__vx && window.__vx.BLD', timeout=180000); pg.wait_for_timeout(2500)
take = lambda pg, t: pg.evaluate('(t)=>__vx.pack.take(t)', t)
with serve(folder) as base, sync_playwright() as p:
    b, pg, err = open_estate(p, base, owner=False); pg.wait_for_timeout(1500)
    keys = pg.evaluate('()=>__vx.pack.keys()')
    rows = [k for k in keys if not k.startswith(('code:', 'plain:'))]
    check('the page names %d neutral keys (%d rows of the owner\'s)' % (len(keys), len(rows)), len(rows) >= 30 and len(keys) > len(rows))
    # 1. refusals
    P = invented(keys, '2026-11-28T10:00:00Z')
    for name, t in [('not JSON', 'house key, honest'), ('another kind', text({'kind': 'other', 'urls': URLS})),
                    ('a newer house', text(dict(P, v=3))), ('a key that opens nothing', text(dict(P, urls={'golem': 'javascript:alert(1)'})))]:
        r = take(pg, t)
        check('refused, with a reason: %s' % name, not r.get('ok') and bool(r.get('why')), str(r))
    check('nothing kept by a refusal', pg.evaluate("()=>localStorage.getItem('eh-links')") is None)
    # 1b. the fold in the house sheet (step 4): a paste is refused with a reason; the wording names no one; a pasted link is taken and the house reloads
    pg.evaluate("()=>__vx.run(['you',-1])"); pg.wait_for_timeout(300)
    if pg.is_visible('#yName'): pg.click('[data-y=skip]'); pg.evaluate("()=>__vx.run(['you',-1])"); pg.wait_for_timeout(300)
    pg.click('#yKeyD summary'); pg.fill('#yKey', 'not a key at all'); pg.click('[data-y=key]'); pg.wait_for_timeout(200)
    w = pg.inner_text('#yKeyW'); fold = pg.inner_text('#yKeyD')
    check('the fold refuses a paste that is no key, and says why', 'not a house key' in w, w)
    check('the fold names no one (no owner, no form of address)', not any(x in fold for x in ('owner', 'His', 'Grace', 'GOLEM')), fold)
    pg.fill('#yKey', base + 'index.html#links=' + base64.urlsafe_b64encode(text(P).encode()).decode())
    with pg.expect_navigation(timeout=30000): pg.click('[data-y=key]')
    pg.wait_for_function('window.__vx && window.__vx.BLD', timeout=180000); pg.wait_for_timeout(1500)
    check("a pasted link is taken and the house opens as the owner's", pg.evaluate('()=>__vx.pack.owner()') is True)
    # 2. the invented pack
    r = take(pg, text(P)); check('the invented pack is taken', bool(r.get('ok')), str(r))
    r = take(pg, text(dict(P, issued='2026-11-01T10:00:00Z'))); check('an older key is refused', not r.get('ok') and 'older' in (r.get('why') or ''), str(r))
    reload(pg); O = pg.evaluate(SNAP)
    pko = [o for o in O['objs'] if o['pk'] and not o['pk'].startswith(('code:', 'plain:'))]
    def want(k):
        a = P['records'][k]['act']; return ['doc', 'https://docs.invalid/manual'] if a[0] == 'doc' else a
    bad = [o['pk'] for o in pko if o['k'] != 'c2' and (o['n'] != P['records'][o['pk']]['label'] or o['a'] != want(o['pk']))]
    check('owner: all %d rows take label, title and act from the pack' % len(pko), pko and not bad and ({o['pk'] for o in pko} <= set(rows)) and all(k.split(':')[-1] in ('kairos', 'globe') for k in set(rows) - {o['pk'] for o in pko}), 'bad %s; rows %d, keys seen %d; missing %s; extra %s' % (bad[:4], len(rows), len({o['pk'] for o in pko}), sorted(set(rows) - {o['pk'] for o in pko})[:6], sorted({o['pk'] for o in pko} - set(rows))[:6]))
    check('owner: labels set in code come from the pack', any(o['n'].startswith('Invented label') for o in O['objs']))
    check('owner: the six rooms take the pack\'s names', O['rooms'] == ['Invented Room %s' % c for c in 'ABCDEF'], str(O['rooms']))
    nx = sorted({o['a'][1] for o in pko if o['a'][0] in ('nx', 'v23')})
    urls = pg.evaluate("(ks)=>ks.map(k=>__vx.viewUrl(k))", nx)
    check('owner: every page key gives a link (%d)' % len(nx), nx and all(u and u.startswith('https://golem.invalid/') for u in urls), str(urls[:3]))
    check('owner: this device is the owner\'s', O['owner'] is True)
    hn = O['house']
    check('owner: the house takes its name from the pack (title, brand line, main building)', hn['title'] == 'Invented House Name' and hn['brand'].startswith('Invented House Name v') and hn['main'] == 'Invented House Name', str(hn))
    check('owner: the three places take the pack\'s names', O['places'] == ['Invented Vale', 'Invented Common', 'The Invented Inn'], str(O['places']))
    ex = pg.evaluate("()=>__vx.OBJ.filter(o=>o.k==='extra').map(o=>({n:o.n,a:o.a,room:o.room.n}))")
    check('owner: the extra record joins its room, and opens its link', ex == [{'n': 'An invented extra record', 'a': ['doc', 'https://extra.invalid/map'], 'room': 'The Belvedere'}], str(ex))
    kinds = {o['a'][0] for o in O['objs'] if o['a']}
    # 3. a hostile pack
    H = invented(keys, '2026-11-28T11:00:00Z'); r0, r1, r2, r3 = rows[0], rows[1], rows[2], rows[3]
    H['records'][r0] = {'label': '<img src=x onerror=alert(1)>', 'act': ['nx', 'inv']}
    H['records'][r1] = {'label': 'Invented plain one', 'act': ['nx', 'javascript:alert(1)']}
    H['records'][r2] = {'label': 'Invented plain two', 'act': ['eval', 'alert(1)']}
    H['records'][r3] = {'label': 'Invented plain three', 'act': ['doc', '../../x']}
    H['records']['__proto__'] = {'label': 'x', 'act': ['nx', 'a']}
    H['urls'] = dict(URLS, globe='javascript:alert(1)'); H['docs'] = {'manual': 'javascript:alert(1)'}
    H['rooms'] = dict(H['rooms'], **{'your-study': '<b>x</b>'}); H['house'] = '<b>Invented</b>'; H['places'] = dict(H['places'], **{'manor-green': '<i>x</i>'})
    t = text(H).replace('"records":{', '"records":{"__proto__":{"polluted":"yes"},', 1).replace('"urls":{', '"urls":{"__proto__":{"polluted":"yes"},', 1)
    r = take(pg, t); check('a hostile pack with a good golem address is taken, and cleaned', bool(r.get('ok')), str(r))
    reload(pg); X = pg.evaluate(SNAP)
    byk = {o['pk']: o for o in X['objs'] if o['pk']}
    check('hostile: no label with markup is drawn', not any('<' in o['n'] for o in X['objs']), str([o['n'] for o in X['objs'] if '<' in o['n']][:2]))
    check('hostile: the four bad rows are drawn plain and open nothing', all(byk[k]['a'][0] == 'info' and 'Invented' not in byk[k]['n'] for k in (r0, r1, r2, r3)), str([byk[k] for k in (r0, r1, r2, r3)])[:300])
    xk = {o['a'][0] for o in X['objs'] if o['a']}
    check('hostile: no act outside the known forms', xk <= kinds and 'eval' not in xk, str(xk - kinds))
    check('hostile: no javascript: address anywhere', 'javascript:' not in json.dumps(X), '')
    check('hostile: the bad globe address is dropped', X['urls'].get('globe') is None, str(X['urls'].get('globe')))
    check('hostile: nothing polluted', X['polluted'] is None, str(X['polluted']))
    check('hostile: a place name with markup is left out, the rest kept', X['places'] == ['Invented Vale', 'Manor Green', 'The Invented Inn'], str(X['places']))
    hx = X['house']
    check('hostile: a house name with markup is refused: Kairos Manor in all three places', hx['title'] == 'Kairos Manor' and hx['brand'].startswith('Kairos Manor v') and hx['main'] == 'Kairos Manor', str(hx))
    check('hostile: a room name with markup is left out, the rest kept', X['rooms'][0] == 'The Study' and X['rooms'][1] == 'Invented Room B', str(X['rooms']))
    # 4. a v1 pack
    pg.evaluate("(t)=>localStorage.setItem('eh-links',t)", text({'urls': URLS})); reload(pg); V1 = pg.evaluate(SNAP)
    v1 = [o for o in V1['objs'] if o['pk'] and not o['pk'].startswith(('code:', 'plain:'))]
    check('a v1 pack still opens the house as the owner\'s', V1['owner'] is True and len(v1) == len(pko))
    check('v1: the three places keep their neutral names', V1['places'] == ['Lower Manor', 'Manor Green', 'The Manor Arms'], str(V1['places']))
    h1 = V1['house']
    check('v1: the house is Kairos Manor in all three places', h1['title'] == 'Kairos Manor' and h1['brand'].startswith('Kairos Manor v') and h1['main'] == 'Kairos Manor', str(h1))
    check('v1: no extra record', not any('invented extra' in o['n'] for o in V1['objs']))
    check('v1: the rows are plain and open nothing; the rooms keep neutral names', all(o['a'][0] == 'info' and ':' not in o['n'] for o in v1) and V1['rooms'] == SIX, str(V1['rooms']))
    # 5. a stub
    F = text(P); stub = {'kind': KIND, 'v': 2, 'issued': P['issued'], 'file': 'invented.pack.json', 'sha256': hashlib.sha256(F.encode('utf-8')).hexdigest()}
    pg.evaluate("()=>localStorage.clear()")
    pg.goto(base + 'index.html?stub=1#links=' + base64.urlsafe_b64encode(json.dumps(stub).encode()).decode(), wait_until='domcontentloaded')
    pg.wait_for_function('window.__vx && window.__vx.BLD', timeout=180000); pg.wait_for_timeout(1500)
    st = pg.evaluate("()=>({stub:localStorage.getItem('eh-links-stub'),links:localStorage.getItem('eh-links'),hash:location.hash})")
    check('a stub is kept, holds no link, and the address is cleared', bool(st['stub']) and st['links'] is None and st['hash'] == '', str(st))
    r = pg.evaluate("(t)=>__vx.pack.file(t)", text(dict(P, issued='2026-11-28T10:00:01Z')))
    check('a stub refuses a file with the wrong SHA-256', not r.get('ok') and 'not the one' in (r.get('why') or ''), str(r))
    r = pg.evaluate("(t)=>__vx.pack.file(t)", F)
    check('a stub takes its own file, and is then cleared', bool(r.get('ok')) and pg.evaluate("()=>!!localStorage.getItem('eh-links')&&!localStorage.getItem('eh-links-stub')"), str(r))
    check('no page errors', not err, str(err[:2])); b.close()
print('OWNER TEST %s' % ('PASS' if not fails else 'FAIL (%d)' % len(fails)))
sys.exit(1 if fails else 0)
