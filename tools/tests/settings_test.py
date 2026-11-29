"""The Settings button and the web keys (v1.8.0). python3 tools/tests/settings_test.py FOLDER
His Grace, 28 Nov: the version line and the Stats leave the main screen for one Settings button, in every version; on a computer the
phone's touch controls are not drawn and every one has a key. The house is opened twice, as a computer (?ui=web) and as a phone (?ui=phone).
Exit 1 on any failure."""
import sys, os
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from harness import serve, open_estate
from playwright.sync_api import sync_playwright
folder = sys.argv[1]; fails = []
def check(name, ok, detail=''):
    print('  %-70s %s %s' % (name, 'ok' if ok else 'FAIL', '' if ok else detail))
    if not ok: fails.append(name)
SEEN = "(id)=>{const e=document.getElementById(id);if(!e)return false;const r=e.getBoundingClientRect();return getComputedStyle(e).display!=='none'&&!e.closest('[hidden]')&&r.width>0&&r.height>0}"
def key(pg, k):
    pg.evaluate("(k)=>{dispatchEvent(new KeyboardEvent('keydown',{key:k,bubbles:true,cancelable:true}));dispatchEvent(new KeyboardEvent('keyup',{key:k,bubbles:true,cancelable:true}))}", k)
with serve(folder) as base, sync_playwright() as p:
    # as a computer
    b, pg, err = open_estate(p, base, page='index.html?ui=web')
    pg.evaluate("()=>{__vx.setMode('over')}")
    seen = lambda i: pg.evaluate(SEEN, i)
    check('a computer is taken as the web version', pg.evaluate("()=>document.body.classList.contains('web')"))
    check('the main screen shows Settings', seen('bSet'))
    check('the Stats button is not on the main screen', not seen('bStats'))
    check('the version line is not on the main screen', not seen('brandS'), pg.evaluate("()=>document.getElementById('brandS').textContent"))
    pg.evaluate("()=>document.getElementById('bSet').click()")
    ver = pg.evaluate("()=>document.getElementById('setver').textContent")
    check('Settings opens, with the version line', seen('setsheet') and 'v1.' in ver, ver)
    check('the Stats button is in Settings', seen('bStats'))
    nk = pg.evaluate("()=>document.querySelectorAll('#setkeys kbd').length")
    check('Settings lists the keys on a computer (%d)' % nk, seen('setkeys') and nk >= 10)
    key(pg, 'Escape')
    check('Esc closes Settings', not seen('setsheet'))
    pg.evaluate("()=>{__vx.setMode('walk')}")
    check('walking on a computer: no stick', not seen('joy'))
    check('walking on a computer: no Home, Auto, Jump, Sprint pad', not seen('wpad'))
    pg.evaluate("()=>{const P=__vx.PL;P.x=10;P.z=20;P.auto=0}")
    key(pg, 'h')
    at = pg.evaluate("()=>[__vx.PL.x,__vx.PL.z]")
    check('H takes the walker back to the front lawn', abs(at[0]) < .01 and abs(at[1] - 58) < .01, str(at))
    key(pg, 'q'); a1 = pg.evaluate("()=>__vx.PL.auto"); key(pg, 'q'); a2 = pg.evaluate("()=>__vx.PL.auto")
    check('Q starts and stops the walk on by itself', a1 == 1 and a2 == 0, '%s %s' % (a1, a2))
    check('no errors on the page', not err, str(err[:3]))
    b.close()
    # as a phone
    b, pg, err = open_estate(p, base, page='index.html?ui=phone')
    seen = lambda i: pg.evaluate(SEEN, i)
    pg.evaluate("()=>{__vx.setMode('over')}")
    check('a phone is not taken as the web version', not pg.evaluate("()=>document.body.classList.contains('web')"))
    check('the phone shows Settings too, and not Stats', seen('bSet') and not seen('bStats'))
    pg.evaluate("()=>document.getElementById('bSet').click()")
    check('the phone\'s Settings has the version and Stats, no list of keys', seen('setsheet') and seen('bStats') and not seen('setkeysW'))
    pg.evaluate("()=>document.getElementById('setx').click()")
    pg.evaluate("()=>{__vx.setMode('walk')}")
    check('walking on a phone: the stick and the pad are drawn', seen('joy') and seen('wpad'))
    check('no errors on the page', not err, str(err[:3]))
    b.close()
print('settings_test:', 'FAIL ' + ', '.join(fails) if fails else 'ok')
sys.exit(1 if fails else 0)
