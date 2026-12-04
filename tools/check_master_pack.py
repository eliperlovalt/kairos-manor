"""check_master_pack.py: checks a master pack before any link is made. Prints problems by field, never values.

  python check_master_pack.py master.json [--stored previous.json | --stored-issued ISO]

Checks: the v2 schema; the book passes the House Book's clean() unchanged; nothing from obsidian, silver, pink or no House;
no free-text field (notes, reviews, entry records); no secret (eh-kairos, keys, tokens, a worker address); the size
(past 32 KB the pack travels as a file); issued newer than the stored pack's. Exit 0 if it passes, 1 if not.
THE ARCHIVE, WO-A2 part 1. Holds no private value.
"""
import argparse
import json
import os
import sys

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import master_pack as MP  # noqa: E402


def main(argv=None):
    a = argparse.ArgumentParser(description='Check a Kairos Manor master pack.')
    a.add_argument('pack')
    a.add_argument('--stored', help='the pack already on his device (its issued must be older)')
    a.add_argument('--stored-issued', help='or just that pack\'s issued time')
    o = a.parse_args(argv)
    try:
        with open(o.pack, encoding='utf-8') as f:
            p = json.load(f)
    except (OSError, ValueError) as e:
        print('FAIL: the pack could not be read as JSON (' + type(e).__name__ + ')')
        return 1
    stored = o.stored_issued
    if o.stored:
        with open(o.stored, encoding='utf-8') as f:
            stored = MP.normalize(json.load(f)).get('issued')
    problems, mode = MP.check(p, stored)
    if problems:
        print('FAIL: ' + str(len(problems)) + ' problem(s)')
        for x in problems:
            print('  - ' + x)
        return 1
    n = {k: len(p.get(k) or {}) for k in ('urls', 'docs', 'housedocs', 'rooms', 'titles', 'records')}
    b = p.get('book')
    print('PASS: travels as a ' + mode + '. Counts: ' + ', '.join(k + ' ' + str(v) for k, v in n.items())
          + ('; book: %d goals, %d orders, %d records' % (len(b['goals']), len(b['orders']), len(b['records'])) if b else '; no book'))
    return 0


if __name__ == '__main__':
    sys.exit(main())
