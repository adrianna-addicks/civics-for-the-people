"""Cuts the paper: banners, flowers, medals and frames in public/papel. All drawn here from simple shapes."""
from math import sin, cos, pi
from pathlib import Path

OUT = Path(__file__).parent.parent / 'public' / 'papel'
OUT.mkdir(parents=True, exist_ok=True)
NS = 'xmlns="http://www.w3.org/2000/svg"'
HOT, AQUA, LIME, NAVY, BLUSH, WHITE = '#d60a70', '#19c9dd', '#b8ee3a', '#0c1446', '#ff8cc4', '#ffffff'

def save(name, box, body, size=''):
    (OUT / f'{name}.svg').write_text(f'<svg {NS} viewBox="{box}"{size}>{body}</svg>')

def petals(n, r, rx, ry, extra='', turn=0):
    return ''.join(f'<ellipse cx="0" cy="{-r}" rx="{rx}" ry="{ry}" transform="rotate({360 / n * i + turn:.2f})"{extra}/>' for i in range(n))

def star(n, R, r):
    return 'M' + 'L'.join(f'{(R if i % 2 == 0 else r) * sin(pi * i / n):.1f} {-(R if i % 2 == 0 else r) * cos(pi * i / n):.1f}' for i in range(2 * n)) + 'Z'

# Paper flowers
def flower(name, a, b, c, eye):
    save(name, '-100 -100 200 200', f'<g fill="{a}">{petals(14, 66, 17, 32)}</g><g fill="{b}">{petals(12, 44, 14, 27, turn=9)}</g><g fill="{c}">{petals(10, 24, 10, 18)}</g><circle r="13" fill="{eye}"/>'
         + f'<g fill="{eye}">{"".join(f"<circle cx=\'{76 * sin(2 * pi * i / 14):.1f}\' cy=\'{-76 * cos(2 * pi * i / 14):.1f}\' r=\'4\'/>" for i in range(14))}</g>')

flower('flower-lime', LIME, WHITE, HOT, NAVY)
flower('flower-aqua', AQUA, NAVY, LIME, WHITE)
flower('flower-blush', BLUSH, WHITE, AQUA, HOT)
flower('flower-hot', HOT, BLUSH, WHITE, NAVY)
flower('flower-navy', NAVY, AQUA, WHITE, HOT)

# Banner of cut-paper sheets
MOTIF = {
    'flower': petals(8, 17, 6, 11) + '<circle r="4"/>',
    'star': f'<path d="{star(5, 30, 13)}"/>',
    'vote': '<path fill-rule="evenodd" d="M-28 -6H28V28H-28ZM-14 2V8H14V2ZM-13 -32H13V-10H-13ZM-7 -22L-2 -16L8 -28L5 -30L-2 -21L-5 -25Z"/>',
    'heart': '<path d="M0 28C-46 -4 -24 -34 0 -14C24 -34 46 -4 0 28Z"/>',
}

def sheet(x, color, motif, i):
    w, h = 188, 118
    fringe = ''.join(f'<circle cx="{11.75 + 23.5 * k}" cy="{h}" r="11.75"/>' for k in range(8))
    holes = ''.join(f'<circle cx="{11.75 + 23.5 * k}" cy="{h + 1}" r="4"/>' for k in range(8))
    holes += ''.join(f'<path d="M{10 + 24 * k} 16l6 -7 6 7 -6 7Z"/>' for k in range(8) if 10 + 24 * k + 12 < w)
    for sx in (24, w - 24):
        holes += f'<g transform="translate({sx} 62)">{petals(6, 11, 4, 7)}</g>' + ''.join(f'<path d="M{sx - 5} {y}l5 -7 5 7 -5 7Z"/>' for y in (36, 90))
    for sx in (52, w - 52):
        holes += f'<path d="M{sx} 34q9 13 0 27q-9 -14 0 -27ZM{sx} 66q9 13 0 27q-9 -14 0 -27Z"/>'
    holes += f'<g transform="translate({w / 2} 63)">{MOTIF[motif]}</g>'
    return (f'<g transform="translate({x} 6)"><mask id="m{i}"><g fill="#fff"><path d="M0 0H{w}V{h}H0Z"/>{fringe}</g><g fill="#000">{holes}</g></mask>'
            f'<path mask="url(#m{i})" fill="{color}" d="M0 0H{w}V{h + 12}H0Z"/></g>')

sheets = [(AQUA, 'flower'), (LIME, 'vote'), (NAVY, 'star'), (BLUSH, 'heart')]
save('banner', '0 0 800 140', ''.join(sheet(6 + 200 * i, c, m, i) for i, (c, m) in enumerate(sheets)) + f'<path d="M0 6H800" stroke="{NAVY}" stroke-width="3"/>', ' width="800" height="140"')

# Little garland beside headings
def pennant(x, c):
    return f'<path fill="{c}" fill-rule="evenodd" d="M{x} 2H{x + 26}V16a4.33 4.33 0 0 1 -8.67 0a4.33 4.33 0 0 1 -8.66 0a4.33 4.33 0 0 1 -8.67 0ZM{x + 13} 5l4 5 -4 5 -4 -5Z"/>'
save('garland', '0 0 120 24', ''.join(pennant(2 + 30 * i, c) for i, c in enumerate((HOT, AQUA, NAVY, LIME))) + f'<path d="M0 2H120" stroke="{NAVY}" stroke-width="1.6"/>', ' width="120" height="24"')

# Frame: cut-paper band, nine parts of 44
def frame(name, color, fill):
    edge = '<path d="M0 11H44V44H0Z"/><circle cx="11" cy="11" r="11"/><circle cx="33" cy="11" r="11"/>'
    cut = '<path d="M22 17l7 9 -7 9 -7 -9Z"/><circle cx="4.5" cy="26" r="3.5"/><circle cx="39.5" cy="26" r="3.5"/><circle cx="11" cy="10" r="3.4"/><circle cx="33" cy="10" r="3.4"/>'
    body, holes = '', ''
    for a in (0, 90, 180, 270):
        t = f'transform="rotate({a} 66 66) translate(44 0)"'
        body += f'<g {t}>{edge}</g>'; holes += f'<g {t}>{cut}</g>'
        c = f'transform="rotate({a} 66 66) translate(23 23)"'
        body += f'<g {c}><path d="M-6 -6H21V21H-6Z"/>{petals(8, 13, 7, 9)}<circle r="14"/></g>'
        holes += f'<g {c}>{petals(8, 9, 2.6, 5)}</g>'
    save(name, '0 0 132 132', f'<mask id="m"><g fill="#fff">{body}<path d="M43 43H89V89H43Z"/></g><g fill="#000">{holes}</g></mask><path fill="{fill}" d="M42 42H90V90H42Z"/><path fill="{color}" mask="url(#m)" fill-rule="evenodd" d="M0 0H132V132H0ZM44 44V88H88V44Z"/>', ' width="132" height="132"')

frame('frame-hot', HOT, HOT)
frame('frame-navy', NAVY, WHITE)

# Fiesta-style medals: ribbon above, flower-edged disc below
def medal(name, stripes, petal, ring, dot, line=NAVY):
    w = 88 / len(stripes)
    ribbon = ''.join(f'<path fill="{c}" d="M{56 + w * i:.1f} 0h{w + .3:.1f}V92h-{w + .3:.1f}Z"/>' for i, c in enumerate(stripes))
    dots = ''.join(f'<circle cx="{67 * sin(2 * pi * i / 20):.1f}" cy="{-67 * cos(2 * pi * i / 20):.1f}" r="4.4"/>' for i in range(20))
    save(name, '0 0 200 260', f'{ribbon}<path fill="none" stroke="{line}" stroke-width="3" d="M56 0V92M144 0V92"/><g transform="translate(100 160)"><g fill="{petal}" stroke="{line}" stroke-width="3">{petals(16, 80, 15, 16)}</g><circle r="78" fill="{ring}"/><g fill="{dot}">{dots}</g><circle r="56" fill="#fff" stroke="{line}" stroke-width="3"/></g>')

medal('medal-yes', (WHITE, AQUA, LIME, AQUA, WHITE), LIME, HOT, WHITE)
medal('medal-no', (NAVY, HOT, WHITE, HOT, NAVY), WHITE, HOT, LIME)
medal('medal-other', (WHITE, '#aab6d6', WHITE, '#aab6d6', WHITE), WHITE, '#aab6d6', WHITE)
medal('medal-passed', (LIME, WHITE, HOT, WHITE, LIME), WHITE, LIME, NAVY)
medal('medal-failed', (NAVY, WHITE, NAVY, WHITE, NAVY), '#dfe7f7', WHITE, NAVY)
medal('medal-seat', (AQUA, WHITE, HOT, WHITE, AQUA), AQUA, HOT, WHITE)

# Browser tab
(OUT.parent / 'icon.svg').write_text(f'<svg {NS} viewBox="-50 -50 100 100"><g fill="{HOT}">{petals(12, 34, 12, 15)}<circle r="36"/></g><path fill="none" stroke="#fff" stroke-width="13" stroke-linecap="round" stroke-linejoin="round" d="M-19 1L-5 15L20 -14"/></svg>')
