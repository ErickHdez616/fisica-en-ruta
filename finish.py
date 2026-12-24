"""Three short comparison functions for the family coding lesson."""
import json
import sys


def finished(dot, flag):
    """A cart finishes when the red dot is at or past the flag."""
    return dot >= flag


def only_past(dot, flag):
    return dot > flag


def only_tied(dot, flag):
    return dot == flag


def examples():
    for flag in range(2, 9):
        for dot in range(1, 10):
            for mode, fn in (('after', only_past), ('reached', finished), ('only', only_tied)):
                yield {'flag': flag, 'dot': dot, 'mode': mode, 'actual': fn(dot, flag)}


if __name__ == '__main__':
    if '--all' in sys.argv:
        print(json.dumps(list(examples())))
    else:
        for position in (5, 6, 7):
            print('Dot', position, 'original', only_past(position, 6),
                  'corrected', finished(position, 6))
        assert [finished(x, 6) for x in (5, 6, 7)] == [False, True, True]
