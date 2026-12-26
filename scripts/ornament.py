"""Draws the engraved linework in public/ornament. Every pattern is generated here; none is copied from a real certificate."""
from math import sin, cos, pi
from pathlib import Path

OUT = Path(__file__).parent.parent / 'public' / 'ornament'
OUT.mkdir(parents=True, exist_ok=True)
NS = 'xmlns="http://www.w3.org/2000/svg"'
TEAL, GOLD, INK, RED, PAPER, CARD = '#0b5f66', '#b8791a', '#211c18', '#bf3a22', '#fbf6ea', '#fffdf6'

def line(pts, close=False):
    return 'M' + 'L'.join(f'{x:.1f} {y:.1f}' for x, y in pts) + ('Z' if close else '')

def ring(i, R, A, n, strands, w, inner=0):
    """One lace ring: a wavy circle repeated at even turns."""
    steps = n * 10
    pts = []
    for s in range(steps):
        t = 2 * pi * s / steps
        r = R + A * cos(n * t) + inner * cos(2 * n * t)
        pts.append((r * cos(t), r * sin(t)))
    turn = 360 / n / strands
    return (f'<path id="{i}" d="{line(pts, True)}" stroke-width="{w}"/>'
            + ''.join(f'<use href="#{i}" transform="rotate({turn * k:.3f})"/>' for k in range(1, strands)))

def rosette(name, color, fill, core):
    """core: radius left clear for words."""
    body = (ring('a', 88, 9, 18, 6, .55) + ring('b', 74, 12, 24, 5, .5) + ring('c', 60, 8, 36, 4, .5, 2)
            + f'<circle r="{core + 3}" fill="{fill}" stroke-width="1.4"/><circle r="{core}" stroke-width=".6"/>')
    edge = [((97 + 2.6 * cos(36 * t)) * cos(t), (97 + 2.6 * cos(36 * t)) * sin(t)) for t in (2 * pi * s / 360 for s in range(360))]
    (OUT / f'{name}.svg').write_text(f'<svg {NS} viewBox="-100 -100 200 200"><path d="{line(edge, True)}" fill="{fill}"/><g fill="none" stroke="{color}">{body}</g></svg>')

rosette('seal-yes', TEAL, CARD, 48)
rosette('seal-no', '#8f5a08', CARD, 48)
rosette('seal-other', '#5f564c', CARD, 48)
rosette('seal-red', RED, CARD, 48)

def wheel(name, color, w=.5):
    """A large open wheel used as background."""
    b = ring('a', 88, 11, 30, 8, w) + ring('b', 68, 15, 20, 8, w) + ring('c', 44, 14, 15, 7, w) + ring('d', 22, 9, 10, 6, w)
    (OUT / f'{name}.svg').write_text(f'<svg {NS} viewBox="-100 -100 200 200"><g fill="none" stroke="{color}">{b}</g></svg>')

wheel('wheel-light', CARD)
wheel('wheel-gold', '#e3a63a')
wheel('wheel-ink', INK, .4)

def waves(width, mid, amp, strands, k=1):
    out = ''
    for s in range(strands):
        ph = 2 * pi * s / strands
        out += f'<path d="{line([(x * width / 40, mid + amp * sin(2 * pi * k * x / 40 + ph)) for x in range(41)])}"/>'
    return out

def border(name, color, back):
    """Nine-part frame: 48px corners, one repeating 48px edge."""
    edge = (f'<g id="e"><path d="M0 3H48M0 6H48M0 42H48M0 45H48" stroke-width="1.1"/><g stroke-width=".6">{waves(48, 24, 15, 6)}{waves(48, 24, 6, 4, 2)}</g></g>')
    corner = (f'<g id="k"><path d="M3 48V3H48M6 48V6H48M45 48V45H48M42 48V42H48" stroke-width="1.1"/><g transform="translate(24 24)" stroke-width=".6">'
              + ring('q', 13, 4.5, 12, 5, .55) + '<circle r="7"/><circle r="4.6" fill="' + color + '"/></g></g>')
    parts = f'{corner}<g transform="translate(48 0)">{edge}</g>'
    spin = ''.join(f'<use href="#side" transform="rotate({a} 72 72)"/>' for a in (90, 180, 270))
    (OUT / f'{name}.svg').write_text(f'<svg {NS} width="144" height="144" viewBox="0 0 144 144"><path fill="{back}" d="M1 1h142v142H1z"/><g fill="none" stroke="{color}"><g id="side">{parts}</g>{spin}</g></svg>')

border('frame', TEAL, CARD)

def ticket(name, color):
    """Coupon with scooped corners and a double line."""
    def outline(i, r):
        a, b = i, 60 - i
        return f'M{a + r} {a}H{b - r}A{r} {r} 0 0 0 {b} {a + r}V{b - r}A{r} {r} 0 0 0 {b - r} {b}H{a + r}A{r} {r} 0 0 0 {a} {b - r}V{a + r}A{r} {r} 0 0 0 {a + r} {a}Z'
    (OUT / f'{name}.svg').write_text(f'<svg {NS} width="60" height="60" viewBox="0 0 60 60"><path d="{outline(1, 12)}" fill="{CARD}" stroke="{color}" stroke-width="1.6"/><path d="{outline(5, 11)}" fill="none" stroke="{color}" stroke-width=".7"/></svg>')

for n, c in (('ticket-yes', TEAL), ('ticket-no', '#a86c0f'), ('ticket-other', '#5f564c'), ('ticket-ink', INK)):
    ticket(n, c)

def strip(name, color, h=20):
    (OUT / f'{name}.svg').write_text(f'<svg {NS} width="60" height="{h}" viewBox="0 0 60 {h}"><g fill="none" stroke="{color}" stroke-width=".7">{waves(60, h / 2, h / 2 - 2, 6)}{waves(60, h / 2, h / 5, 4, 2)}</g></svg>')

strip('strip-gold', '#e3a63a')
strip('strip-ink', INK, 14)
strip('strip-red', RED, 14)

def field(name, color, w, o=1):
    """Fine all-over linework, tiles both ways."""
    out = ''
    for r in range(12):
        y = r * 10
        out += f'<path d="{line([(x * 3, y + 7 * sin(2 * pi * x / 40) + 3 * sin(4 * pi * x / 40 + r * pi / 6)) for x in range(41)])}"/>'
        out += f'<path d="{line([(x * 3, y - 7 * sin(2 * pi * x / 40)) for x in range(41)])}"/>'
    tile = f'<g id="t">{out}</g><use href="#t" y="120"/><use href="#t" y="-120"/>'
    (OUT / f'{name}.svg').write_text(f'<svg {NS} width="120" height="120" viewBox="0 0 120 120"><g fill="none" stroke="{color}" stroke-width="{w}" opacity="{o}">{tile}</g></svg>')

field('field-paper', '#eadfc4', .6)
field('field-light', CARD, .5, .3)
field('field-dark', INK, .5, .22)
