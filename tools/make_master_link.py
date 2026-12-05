"""make_master_link.py: master.json in, His Grace's master key link out (or, past 32 KB, the pack as a file and a short link).

  python make_master_link.py master.json --out LINKFILE [--base https://kairosmanor.com/] [--stored previous.json]

Runs check_master_pack's checks first and stops on any problem. Writes the link to --out (refused inside a git repo) and prints
only its length: the link opens his master copy, so it is never printed, posted, committed or pasted into a shared chat.
Past 32 KB the whole pack is written beside the link file as <name>.pack.json, and the link carries only a stub naming that
file and its SHA-256, so his device asks him to load the file from his vault. The pack is never hosted.
RUN ONLY BY KAIROS II, after the split is on main. THE ARCHIVE, WO-A2 part 1. Holds no private value.
"""
import argparse
import json
import os
import sys

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import master_pack as MP  # noqa: E402


def main(argv=None):
    a = argparse.ArgumentParser(description='Make the master key link from master.json.')
    a.add_argument('pack')
    a.add_argument('--out', required=True, help='where the link is written (outside every git repo)')
    a.add_argument('--base', default='https://kairosmanor.com/')
    a.add_argument('--stored', help='the pack already on his device (its issued must be older)')
    o = a.parse_args(argv)
    if not o.base.startswith('https://'):
        print('Refused: the base must be an https address.')
        return 2
    if MP.inside_git(o.out):
        print('Refused: ' + o.out + ' is inside a git repo. Write the link to the vault, outside every repo.')
        return 2
    with open(o.pack, encoding='utf-8') as f:
        p = json.load(f)
    stored = None
    if o.stored:
        with open(o.stored, encoding='utf-8') as f:
            stored = MP.normalize(json.load(f)).get('issued')
    problems, mode = MP.check(p, stored)
    if problems:
        print('No link made: the pack fails its check.')
        for x in problems:
            print('  - ' + x)
        return 1
    base = o.base.split('#')[0]
    if mode == 'link':
        link = base + '#links=' + MP.payload(p)
        MP.write_safe(o.out, link + '\n')
        print('Link written to ' + o.out + ' (' + str(len(link)) + ' characters). Not printed.')
        return 0
    text = json.dumps(p, ensure_ascii=False, separators=(',', ':'))
    name = os.path.splitext(os.path.basename(o.out))[0] + '.pack.json'
    MP.write_safe(os.path.join(os.path.dirname(os.path.abspath(o.out)), name), text)
    stub = {'kind': MP.KIND, 'v': MP.V, 'issued': p['issued'], 'file': name, 'sha256': MP.sha256(text)}
    link = base + '#links=' + MP.payload(stub)
    MP.write_safe(o.out, link + '\n')
    print('Past 32 KB: the pack is written as ' + name + ' beside the link; the link (' + str(len(link)) + ' characters) names it. Not printed.')
    return 0


if __name__ == '__main__':
    sys.exit(main())
