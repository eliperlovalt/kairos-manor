#!/usr/bin/env python3
"""Embed the carving line's pieces into the page (WO-M4).

usage: py tools/fine_sync.py          write: the kit and every kind named in depot/fine/LIVE.txt, in name order, between the markers
       py tools/fine_sync.py --check  check only: exit 1 if the page's copy differs from the files

The block sits in src/index.html between /* <fine-pieces> */ and /* </fine-pieces> */, right after the last props block (the last '})(PROPS);'
before propHalf), so a piece of the same name replaces the old carving. A piece is live only when its kind is in LIVE.txt, and a kind goes into
LIVE.txt only inside a gated part. No carver edits src/index.html; this tool is the only writer of the block.
"""
import os, re, sys
ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
FINE = os.path.join(ROOT, 'depot', 'fine'); PAGE = os.path.join(ROOT, 'src', 'index.html')
A, B = '/* <fine-pieces> */', '/* </fine-pieces> */'

def block():
    live = []
    lp = os.path.join(FINE, 'LIVE.txt')
    if os.path.exists(lp):
        live = sorted({l.split('#')[0].strip() for l in open(lp, encoding='utf-8') if l.split('#')[0].strip()})
    parts = [open(os.path.join(FINE, '_kit.js'), encoding='utf-8').read().rstrip('\n')]
    for k in live:
        f = os.path.join(FINE, k + '.js')
        if not os.path.exists(f): sys.exit('LIVE.txt names %s but depot/fine/%s.js is missing' % (k, k))
        parts.append(open(f, encoding='utf-8').read().rstrip('\n'))
    return A + '\n' + '\n'.join(parts) + '\n' + B, live

def main():
    s = open(PAGE, encoding='utf-8').read(); blk, live = block()
    m = re.search(re.escape(A) + r'[\s\S]*?' + re.escape(B), s)
    if '--check' in sys.argv:
        ok = bool(m) and m.group(0) == blk
        print('fine_sync: the page matches depot/fine (%d live)' % len(live) if ok else 'fine_sync: the page differs from depot/fine; run tools/fine_sync.py')
        sys.exit(0 if ok else 1)
    if m: s = s[:m.start()] + blk + s[m.end():]
    else:
        ph = s.index('function propHalf('); end = max(x.end() for x in re.finditer(r'\}\)\(PROPS\);', s) if x.end() < ph)
        s = s[:end] + '\n' + blk + s[end:]
    open(PAGE, 'w', encoding='utf-8', newline='\n').write(s); print('fine_sync: wrote the kit and %d live pieces: %s' % (len(live), ' '.join(live) or '(none)'))

if __name__ == '__main__': main()
