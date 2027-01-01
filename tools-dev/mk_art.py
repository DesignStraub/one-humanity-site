#!/usr/bin/env python3
"""Draws the project pictures img/art-*.svg in the same flat black-and-white
style as the One Humanity OS pictures (img/os-*.svg):

  background #e8e8ed, white surfaces with a soft drop shadow, black #1d1d1f,
  greys only as #f5f5f7 / #d2d2d7 or #1d1d1f with opacity, no gradients,
  2.4–4 px strokes where lines are needed.

Usage: python3 tools-dev/mk_art.py img
Every picture is 1200 × 900 with the subject inside the middle band, because
cards crop to 4:3 and 16:10.
"""
import math
import os
import sys

OUT = sys.argv[1] if len(sys.argv) > 1 else 'img'
K = '#1d1d1f'
HEART = ('M20 28c0-5.5 4.5-10 10-10 3.1 0 6 1.5 7.9 4 1.9-2.5 4.8-4 7.9-4 '
         '5.5 0 10 4.5 10 10 0 11.8-18.1 19.4-18.1 19.4S20 39.8 20 28z')

HEAD = '''<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1200 900" width="1200" height="900" font-family="-apple-system, BlinkMacSystemFont, 'Inter', 'Helvetica Neue', Arial, sans-serif">
  <title>{title}</title>
  <defs>
    <filter id="s" x="-10%" y="-10%" width="120%" height="130%"><feDropShadow dx="0" dy="2" stdDeviation="4" flood-color="#000" flood-opacity=".08"/></filter>
    <filter id="d" x="-20%" y="-20%" width="140%" height="160%"><feDropShadow dx="0" dy="14" stdDeviation="22" flood-color="#000" flood-opacity=".16"/></filter>
  </defs>
  <rect width="1200" height="900" fill="#e8e8ed"/>
'''


def svg(name, title, body):
    with open(os.path.join(OUT, name), 'w') as f:
        f.write(HEAD.format(title=title) + body + '\n</svg>\n')


def heart(x, y, scale, fill='#fff', opacity=1):
    return (f'<path transform="translate({x} {y}) scale({scale})" d="{HEART}" '
            f'fill="{fill}" opacity="{opacity}"/>')


def bar(x, y, w, h=12, o=.22, fill=K):
    return f'<rect x="{x}" y="{y}" width="{w}" height="{h}" rx="{h/2}" fill="{fill}" opacity="{o}"/>'


def floor(cx, cy, rx, ry=14, o=.07):
    return f'<ellipse cx="{cx}" cy="{cy}" rx="{rx}" ry="{ry}" fill="{K}" opacity="{o}"/>'


def toggle(x, y, on=True):
    return (f'<rect x="{x}" y="{y}" width="52" height="30" rx="15" fill="{K if on else "#d2d2d7"}"/>'
            f'<circle cx="{x + (37 if on else 15)}" cy="{y + 15}" r="11" fill="#fff"/>')


# --- TubeShield: start page without suggestions + popup with switches ----------
def tubeshield():
    b = '''
  <g filter="url(#d)"><rect x="90" y="130" width="1020" height="640" rx="18" fill="#fff"/></g>
  <line x1="90" y1="194" x2="1110" y2="194" stroke="#e8e8ed" stroke-width="2"/>
  <g fill="#1d1d1f" opacity=".18"><circle cx="126" cy="162" r="8"/><circle cx="152" cy="162" r="8"/><circle cx="178" cy="162" r="8"/></g>
  <rect x="430" y="148" width="340" height="28" rx="14" fill="#f5f5f7"/>
  <rect x="1048" y="146" width="36" height="32" rx="9" fill="#1d1d1f"/>
  <path d="M1066 152 l11 4 v8 c0 7 -5 11 -11 13 c-6 -2 -11 -6 -11 -13 v-8 z" fill="#fff"/>
  <rect x="126" y="226" width="96" height="22" rx="8" fill="#1d1d1f"/>
  <rect x="300" y="430" width="400" height="58" rx="29" fill="#f5f5f7"/>
  <circle cx="338" cy="459" r="11" fill="none" stroke="#1d1d1f" stroke-width="3"/>
  <path d="M346 467 l9 9" stroke="#1d1d1f" stroke-width="3" stroke-linecap="round"/>
''' + bar(370, 453, 150, 12, .2) + bar(390, 530, 220, 10, .12) + '''
  <g filter="url(#d)"><rect x="740" y="210" width="330" height="430" rx="16" fill="#fff"/></g>
  <rect x="770" y="240" width="40" height="40" rx="11" fill="#1d1d1f"/>
  <path d="M790 248 l12 4.5 v9 c0 8 -5.5 12.5 -12 14.5 c-6.5 -2 -12 -6.5 -12 -14.5 v-9 z" fill="#fff"/>
''' + bar(824, 246, 110, 14, .85) + bar(824, 268, 150, 10, .25)
    y = 320
    for w1, w2 in [(150, 110), (128, 150), (160, 96), (120, 140)]:
        b += bar(770, y, w1, 12, .75) + bar(770, y + 22, w2, 9, .22) + toggle(992, y + 2)
        y += 76
    svg('art-tubeshield.svg', 'Drawing of TubeShield: a video start page without suggestions – only a search field – and the TubeShield popup with four switches turned on', b)


# --- Room planner: floor plan in the app window ----------------------------------
def raumplaner():
    b = '''
  <g filter="url(#d)"><rect x="70" y="100" width="1060" height="700" rx="18" fill="#fff"/></g>
  <rect x="92" y="124" width="190" height="652" rx="12" fill="#f5f5f7"/>
  <rect x="918" y="124" width="190" height="652" rx="12" fill="#f5f5f7"/>
''' + bar(112, 148, 110, 14, .85) + bar(112, 182, 150, 34, .08) + bar(112, 240, 70, 12, .7)
    b += ('<rect x="112" y="266" width="44" height="44" rx="10" fill="#1d1d1f"/>'
          '<rect x="164" y="266" width="44" height="44" rx="10" fill="#fff"/><rect x="216" y="266" width="44" height="44" rx="10" fill="#fff"/>'
          '<rect x="126" y="280" width="16" height="16" rx="2" fill="none" stroke="#fff" stroke-width="2.4"/>'
          '<rect x="178" y="280" width="16" height="16" rx="2" fill="none" stroke="#1d1d1f" stroke-width="2.4"/>'
          '<path d="M230 296 l8 -16 l8 16 z" fill="none" stroke="#1d1d1f" stroke-width="2.4" stroke-linejoin="round"/>')
    b += bar(112, 340, 120, 10, .22) + bar(112, 362, 140, 10, .22) + bar(112, 420, 90, 12, .7)
    b += '<rect x="112" y="446" width="70" height="30" rx="8" fill="#fff"/><rect x="190" y="446" width="70" height="30" rx="8" fill="#fff"/>'
    b += bar(938, 148, 70, 14, .85)
    for i, w in enumerate([140, 120, 100, 130, 96, 116]):
        b += f'<circle cx="946" cy="{190 + i * 34}" r="6" fill="#1d1d1f" opacity="{.15 + i * .1:.2f}"/>' + bar(962, 184 + i * 34, w, 12, .35)
    b += '<rect x="938" y="726" width="150" height="34" rx="10" fill="#1d1d1f"/>' + bar(966, 737, 94, 12, 1, '#fff')
    b += '''
  <rect x="320" y="150" width="290" height="300" fill="#f5f5f7"/>
  <rect x="610" y="150" width="270" height="190" fill="#fff"/>
  <rect x="610" y="340" width="270" height="110" fill="#e8e8ed"/>
  <rect x="320" y="450" width="220" height="300" fill="#fff"/>
  <rect x="540" y="450" width="140" height="300" fill="#e8e8ed"/>
  <rect x="680" y="450" width="200" height="300" fill="#f5f5f7"/>
  <g fill="none" stroke="#1d1d1f" stroke-width="12">
    <rect x="320" y="150" width="560" height="600"/>
    <path d="M610 150 V450 M610 340 H880 M320 450 H880 M540 450 V750 M680 450 V750"/>
  </g>
  <g stroke="#fff" stroke-width="16"><path d="M430 450 H490"/><path d="M610 370 V418"/><path d="M750 450 H806"/><path d="M560 750 H640"/></g>
  <g fill="none" stroke="#1d1d1f" stroke-width="2.4" opacity=".4"><path d="M430 450 A60 60 0 0 1 490 390"/><path d="M750 450 A56 56 0 0 0 806 394"/></g>
''' + bar(420, 296, 90, 12, .3) + bar(700, 240, 90, 12, .3) + bar(380, 600, 100, 12, .3) + bar(570, 600, 80, 12, .3) + bar(730, 600, 100, 12, .3)
    svg('art-raumplaner.svg', 'Drawing of the room planner: a floor plan of a three-room flat with thick walls and doors, tools on the left and the list of rooms on the right', b)


# --- LifeBar: the bar display on its stand ---------------------------------------
def lifebar():
    b = floor(600, 640, 420) + '''
  <path d="M520 560 L680 560 L720 640 L480 640 Z" fill="#fff" filter="url(#s)"/>
  <g filter="url(#d)"><rect x="170" y="330" width="860" height="240" rx="34" fill="#1d1d1f"/></g>
  <rect x="214" y="370" width="772" height="160" rx="14" fill="#2c2c2e"/>
  <text x="250" y="478" font-size="88" font-weight="700" fill="#fff" letter-spacing="-3">16:29</text>
''' + bar(254, 498, 170, 12, .4, '#fff') + bar(560, 398, 150, 12, .75, '#fff') + bar(560, 424, 110, 10, .35, '#fff')
    for i in range(8):
        b += f'<rect x="{560 + i * 40}" y="{462}" width="30" height="40" rx="6" fill="#fff" opacity="{.85 if i < 5 else .18}"/>'
    b += heart(841, 365, 2.6)
    svg('art-lifebar.svg', 'Drawing of the LifeBar: a long black bar display with the time, a progress bar of the day and the world heart, on a small white stand', b)


# --- GlideSplit: two halves seen from above, each with a mouse grip ---------------
def glidesplit():
    def half(cx, rot, accent):
        g = f'<g transform="translate({cx} 430) rotate({rot})">'
        g += ('<g filter="url(#d)"><path d="M-96 60 C-96 30 -56 18 0 18 C56 18 96 30 96 60 L108 196 '
              'C108 246 62 270 0 270 C-62 270 -108 246 -108 196 Z" fill="#fff"/></g>'
              '<rect x="-8" y="70" width="16" height="44" rx="8" fill="#1d1d1f"/>'
              '<path d="M0 130 V258" stroke="#e8e8ed" stroke-width="3"/>'
              '<g filter="url(#d)"><rect x="-200" y="-130" width="400" height="216" rx="26" fill="#fff"/></g>')
        for j in range(3):
            for i in range(6):
                fill = '#d2d2d7' if (accent and j == 1 and i in (2, 3)) else K
                g += f'<rect x="{-174 + i * 58}" y="{-104 + j * 58}" width="50" height="50" rx="10" fill="{fill}"/>'
        return g + '</g>'
    b = (half(345, -7, False) + half(855, 7, True) +
         '<path d="M530 500 C590 550 610 550 670 500" fill="none" stroke="#1d1d1f" stroke-width="5" stroke-linecap="round"/>')
    svg('art-glidesplit.svg', 'Drawing of the GlideSplit: two angled keyboard halves seen from above, each with a mouse grip at the back, joined by a cable', b)


# --- Nixie clock -------------------------------------------------------------------
def nixie():
    b = '<g filter="url(#d)"><rect x="120" y="290" width="960" height="320" rx="22" fill="#1d1d1f"/></g>'
    for x, d in [(200, 1), (390, 2), (660, 4), (850, 8)]:
        b += (f'<rect x="{x}" y="326" width="150" height="248" rx="66" fill="#2c2c2e"/>'
              + ''.join(f'<path d="M{x + 22} {352 + i * 18} H{x + 128}" stroke="#fff" stroke-opacity=".06" stroke-width="2"/>' for i in range(11)) +
              f'<text x="{x + 75}" y="502" text-anchor="middle" font-size="140" font-weight="500" fill="#fff">{d}</text>'
              f'<rect x="{x}" y="326" width="150" height="248" rx="66" fill="none" stroke="#fff" stroke-opacity=".4" stroke-width="4"/>'
              f'<path d="M{x + 28} 388 C{x + 26} 360 {x + 42} 344 {x + 64} 340" stroke="#fff" stroke-opacity=".5" stroke-width="6" stroke-linecap="round" fill="none"/>')
    b += '<circle cx="600" cy="420" r="8" fill="#fff" opacity=".6"/><circle cx="600" cy="480" r="8" fill="#fff" opacity=".6"/>'
    svg('art-nixie.svg', 'Drawing of the Nixie clock: four glass tubes on a dark bar, showing the digits 1, 2, 4 and 8', b)


# --- Ringwheel drone, seen from above ----------------------------------------------
def ringwheel():
    b = ''
    centers = [(380, 250), (820, 250), (380, 650), (820, 650)]
    for cx, cy in centers:
        b += f'<path d="M600 450 L{cx} {cy}" stroke="#fff" stroke-width="34" stroke-linecap="round" filter="url(#s)"/>'
    for n, (cx, cy) in enumerate(centers):
        a = math.radians(25 + n * 40)
        dx, dy = 118 * math.cos(a), 118 * math.sin(a)
        b += (f'<circle cx="{cx}" cy="{cy}" r="150" fill="#fff" opacity=".55"/>'
              f'<circle cx="{cx}" cy="{cy}" r="150" fill="none" stroke="#1d1d1f" stroke-width="26" filter="url(#s)"/>'
              f'<path d="M{cx - dx:.0f} {cy - dy:.0f} L{cx + dx:.0f} {cy + dy:.0f}" stroke="#1d1d1f" stroke-width="16" stroke-linecap="round" opacity=".85"/>'
              f'<circle cx="{cx}" cy="{cy}" r="26" fill="#1d1d1f"/><circle cx="{cx}" cy="{cy}" r="9" fill="#fff" opacity=".6"/>')
    b += ('<g filter="url(#d)"><rect x="500" y="340" width="200" height="220" rx="60" fill="#fff"/></g>'
          '<rect x="550" y="380" width="100" height="56" rx="16" fill="#1d1d1f"/>'
          '<circle cx="578" cy="408" r="10" fill="#fff" opacity=".7"/>' + bar(598, 402, 36, 12, .5, '#fff') +
          bar(550, 470, 100, 10, .15) + bar(565, 492, 70, 10, .15))
    svg('art-ringwheel.svg', 'Drawing of the Ringwheel drone seen from above: a white body with four arms, each carrying a propeller inside a ring', b)


# --- Laptop badge: world heart on a laptop lid --------------------------------------
def badge():
    b = '''
  <g filter="url(#d)"><rect x="230" y="170" width="740" height="500" rx="30" fill="#fff"/></g>
  <rect x="230" y="640" width="740" height="30" rx="0" fill="#f5f5f7"/>
  <path d="M230 640 H970 V650 C970 662 960 670 948 670 H252 C240 670 230 662 230 650 Z" fill="#f5f5f7"/>
  <rect x="160" y="670" width="880" height="26" rx="13" fill="#d2d2d7"/>
  <rect x="520" y="670" width="160" height="12" rx="6" fill="#1d1d1f" opacity=".15"/>
  <g filter="url(#d)"><circle cx="600" cy="410" r="120" fill="#1d1d1f"/></g>
  <circle cx="600" cy="410" r="104" fill="none" stroke="#fff" stroke-opacity=".15" stroke-width="3"/>
''' + heart(440, 274, 4.2)
    svg('art-badge.svg', 'Drawing of the laptop badge: the black-and-white world heart as a round badge on a white laptop lid', b)


# --- LifeBar stand -------------------------------------------------------------------
def lifebar_stand():
    b = floor(600, 668, 440) + '''
  <path d="M200 650 L250 340 L950 340 L1000 650 Z" fill="#fff" filter="url(#d)"/>
  <path d="M250 340 L950 340 L960 372 L240 372 Z" fill="#f5f5f7"/>
  <rect x="290" y="400" width="620" height="200" rx="16" fill="#1d1d1f"/>
  <rect x="318" y="426" width="420" height="148" rx="10" fill="#2c2c2e"/>
  <text x="344" y="518" font-size="72" font-weight="700" fill="#fff" letter-spacing="-2">16:29</text>
''' + bar(348, 538, 140, 10, .4, '#fff') + bar(560, 452, 150, 10, .7, '#fff') + bar(590, 474, 120, 10, .35, '#fff') + heart(687, 383, 3.6)
    svg('art-lifebar-stand.svg', 'Drawing of the LifeBar stand: a white printed stand holding the bar display, with the world heart next to the screen', b)


# --- Low-profile keycaps ----------------------------------------------------------------
def keycaps():
    b = '<g filter="url(#d)"><rect x="110" y="250" width="980" height="400" rx="28" fill="#fff"/></g>'
    rows = [[1] * 14, [1.5] + [1] * 12 + [1.5], [1.75] + [1] * 11 + [2.25], [2.25] + [1] * 10 + [2.75], [1.25] * 3 + [6.25] + [1.25] * 4]
    u = 64
    y = 280
    for r, row in enumerate(rows):
        x = 140
        for i, w in enumerate(row):
            ww = w * u - 8
            dark = (r == 0 and i == 0) or (r == 2 and i == len(row) - 1) or (r == 4 and w > 5)
            b += f'<rect x="{x:.0f}" y="{y}" width="{ww:.0f}" height="{u - 8}" rx="12" fill="{K if dark else "#f5f5f7"}" filter="url(#s)"/>'
            if not dark and r < 4 and i in (2, 7):
                b += f'<rect x="{x + 18:.0f}" y="{y + 22}" width="{ww - 36:.0f}" height="8" rx="4" fill="{K}" opacity=".18"/>'
            x += w * u
        y += u + 8
    svg('art-keycaps.svg', 'Drawing of the low-profile keycaps: a white keyboard seen from above with flat light keycaps and three black accent keys', b)


# --- Skadis desk wall -------------------------------------------------------------------
def skadis():
    b = floor(600, 760, 470, 16, .08)
    b += '<g filter="url(#d)"><rect x="200" y="120" width="800" height="520" rx="18" fill="#fff"/></g>'
    for j in range(9):
        for i in range(19):
            x = 236 + i * 40 + (20 if j % 2 else 0)
            if x < 960:
                b += f'<rect x="{x}" y="{150 + j * 54}" width="10" height="28" rx="5" fill="#e8e8ed"/>'
    b += '''
  <rect x="140" y="660" width="920" height="40" rx="10" fill="#fff" filter="url(#s)"/>
  <rect x="140" y="700" width="920" height="10" fill="#d2d2d7"/>
  <g fill="#1d1d1f">
    <rect x="300" y="640" width="40" height="90" rx="6"/><rect x="860" y="640" width="40" height="90" rx="6"/>
  </g>
  <rect x="290" y="250" width="170" height="16" rx="8" fill="#1d1d1f"/>
  <rect x="300" y="196" width="40" height="54" rx="6" fill="#1d1d1f" opacity=".85"/><rect x="350" y="210" width="40" height="40" rx="6" fill="#d2d2d7"/><rect x="400" y="186" width="44" height="64" rx="6" fill="#1d1d1f" opacity=".6"/>
  <path d="M560 200 v40" stroke="#1d1d1f" stroke-width="6" stroke-linecap="round"/>
  <rect x="546" y="238" width="28" height="70" rx="12" fill="#1d1d1f"/><rect x="556" y="306" width="8" height="120" rx="4" fill="#1d1d1f" opacity=".6"/>
  <path d="M650 200 v30" stroke="#1d1d1f" stroke-width="6" stroke-linecap="round"/>
  <path d="M640 230 C630 300 646 340 660 420 M680 230 C690 300 674 340 660 420" fill="none" stroke="#1d1d1f" stroke-width="16" stroke-linecap="round"/>
  <circle cx="660" cy="250" r="10" fill="#fff" stroke="#1d1d1f" stroke-width="5"/>
  <circle cx="800" cy="260" r="62" fill="none" stroke="#1d1d1f" stroke-width="22"/>
  <path d="M800 190 v12" stroke="#1d1d1f" stroke-width="6" stroke-linecap="round"/>
  <rect x="290" y="470" width="200" height="16" rx="8" fill="#1d1d1f"/>
  <rect x="300" y="400" width="80" height="70" rx="8" fill="#f5f5f7" stroke="#1d1d1f" stroke-width="3"/><rect x="390" y="420" width="90" height="50" rx="8" fill="#f5f5f7" stroke="#1d1d1f" stroke-width="3"/>
  <rect x="720" y="430" width="190" height="130" rx="12" fill="#1d1d1f"/>
  <rect x="736" y="446" width="158" height="98" rx="6" fill="#2c2c2e"/>
''' + bar(752, 470, 90, 10, .6, '#fff') + bar(752, 492, 120, 10, .3, '#fff')
    svg('art-skadis.svg', 'Drawing of the Skadis desk wall: a white pegboard clamped to the desk, with a small shelf, screwdriver, pliers, a cable roll, boxes and a small screen', b)


# --- Yellow-bag holder, side view ---------------------------------------------------------
def trash():
    b = floor(640, 790, 330, 16, .08) + '''
  <g filter="url(#d)"><rect x="80" y="250" width="1040" height="56" rx="10" fill="#fff"/></g>
  <rect x="80" y="296" width="1040" height="10" fill="#d2d2d7"/>
  <path d="M440 640 C430 760 850 760 840 640 Z" fill="#f5f5f7"/>
  <path d="M440 640 C450 700 520 740 640 744" fill="none" stroke="#1d1d1f" stroke-opacity=".08" stroke-width="4"/>
  <rect x="420" y="600" width="440" height="40" rx="10" fill="none" stroke="#1d1d1f" stroke-width="16"/>
  <path d="M456 600 L470 360 M824 600 L810 360" stroke="#1d1d1f" stroke-width="16" stroke-linecap="round"/>
'''
    for cx in (470, 810):
        b += (f'<rect x="{cx - 50}" y="216" width="100" height="40" rx="10" fill="#1d1d1f"/>'
              f'<rect x="{cx - 50}" y="216" width="30" height="170" rx="10" fill="#1d1d1f"/>'
              f'<rect x="{cx - 50}" y="330" width="100" height="56" rx="12" fill="#1d1d1f"/>'
              f'<rect x="{cx + 12}" y="306" width="14" height="26" fill="#d2d2d7"/>'
              f'<rect x="{cx - 4}" y="300" width="46" height="14" rx="7" fill="#d2d2d7"/>'
              + heart(cx - 31, 334, 1.2))
    svg('art-trash.svg', 'Drawing of the yellow-bag holder from the side: two black clamps under the table top carry a frame with the bag hanging in it', b)


# --- Pfandpanik --------------------------------------------------------------------------
def pfandpanik():
    def bottle(x, y, rot, s=1.0):
        return (f'<g transform="translate({x} {y}) rotate({rot}) scale({s})">'
                '<path d="M-20 -14 C-20 -30 -9 -36 -8 -50 V-66 H8 V-50 C9 -36 20 -30 20 -14 V36 C20 42 16 44 10 44 H-10 C-16 44 -20 42 -20 36 Z" fill="#fff" filter="url(#s)"/>'
                '<rect x="-20" y="2" width="40" height="18" fill="#1d1d1f"/>'
                '<rect x="-10" y="-76" width="20" height="12" rx="3" fill="#1d1d1f"/>'
                '<path d="M-10 -22 V-4" stroke="#1d1d1f" stroke-opacity=".12" stroke-width="5" stroke-linecap="round"/></g>')

    def pigeon(x, y, flip=1, s=1.0):
        return (f'<g transform="translate({x} {y}) scale({flip * s} {s})">'
                '<path d="M-52 -2 C-30 -30 20 -34 40 -14 C52 -2 46 24 20 30 C-10 36 -36 26 -52 -2 Z" fill="#1d1d1f"/>'
                '<path d="M-52 -2 L-84 -14 L-74 10 Z" fill="#1d1d1f"/>'
                '<path d="M-20 -6 C0 -18 22 -14 28 4" fill="none" stroke="#fff" stroke-opacity=".25" stroke-width="5" stroke-linecap="round"/>'
                '<circle cx="44" cy="-26" r="20" fill="#1d1d1f"/>'
                '<path d="M62 -28 L80 -22 L62 -18 Z" fill="#1d1d1f" opacity=".6"/>'
                '<circle cx="50" cy="-30" r="5" fill="#fff"/>'
                '<path d="M-2 30 V44 M14 30 V44" stroke="#1d1d1f" stroke-width="5" stroke-linecap="round"/></g>')
    b = floor(600, 700, 170, 18, .08) + '''
  <path d="M496 530 C496 478 536 456 600 456 C664 456 704 478 704 530 L716 668 C716 688 700 698 680 698 L520 698 C500 698 484 688 484 668 Z" fill="#1d1d1f"/>
  <path d="M600 478 V696" stroke="#fff" stroke-opacity=".15" stroke-width="4"/>
  <circle cx="582" cy="548" r="7" fill="#fff" opacity=".4"/><circle cx="582" cy="598" r="7" fill="#fff" opacity=".4"/>
  <path d="M486 570 C452 590 442 630 452 662" stroke="#1d1d1f" stroke-width="40" stroke-linecap="round" fill="none"/>
  <path d="M714 570 C752 580 772 608 774 640" stroke="#1d1d1f" stroke-width="40" stroke-linecap="round" fill="none"/>
''' + bottle(790, 656, 18, .8) + '''
  <circle cx="600" cy="398" r="92" fill="#fff" filter="url(#d)"/>
  <path d="M522 430 C540 520 660 520 678 430 C650 474 550 474 522 430 Z" fill="#d2d2d7"/>
  <circle cx="566" cy="400" r="10" fill="#1d1d1f"/><circle cx="634" cy="400" r="10" fill="#1d1d1f"/>
  <ellipse cx="600" cy="430" rx="14" ry="10" fill="#e8e8ed"/>
  <path d="M506 376 C506 296 694 296 694 376 Z" fill="#1d1d1f"/>
  <rect x="500" y="362" width="200" height="34" rx="14" fill="#1d1d1f"/>
  <path d="M520 379 H680" stroke="#fff" stroke-opacity=".2" stroke-width="4" stroke-dasharray="10 8"/>
  <path d="M532 306 L540 228 L572 268 L600 212 L628 268 L660 228 L668 306 Z" fill="#fff" stroke="#1d1d1f" stroke-width="7" stroke-linejoin="round"/>
  <circle cx="540" cy="228" r="9" fill="#1d1d1f"/><circle cx="600" cy="212" r="9" fill="#1d1d1f"/><circle cx="660" cy="228" r="9" fill="#1d1d1f"/>
'''
    b += (bottle(330, 560, -22) + bottle(400, 770, 28, .9) + bottle(860, 430, 14, .9) + bottle(250, 360, 40, .8) +
          bottle(980, 700, -12) + bottle(760, 800, -40, .85) + bottle(470, 230, 18, .7) +
          pigeon(230, 200, 1, .9) + pigeon(960, 240, -1, .95) + pigeon(1010, 520, -1, .8) + pigeon(190, 650, 1, .75))
    svg('art-pfandpanik.svg', 'Drawing of Pfandpanik Aachen: a bearded character with a crown on his beanie, surrounded by deposit bottles and pigeons', b)


# --- Kometen & Kronen ---------------------------------------------------------------------
def kometen():
    def person(x, y, kind, s=1.0):
        g = f'<g transform="translate({x} {y}) scale({s})">'
        if kind == 'm':
            g += '<circle cx="-12" cy="-58" r="8" fill="#1d1d1f"/><circle cx="12" cy="-58" r="8" fill="#1d1d1f"/>'
            g += '<circle cx="0" cy="-44" r="18" fill="#1d1d1f"/><rect x="-16" y="-26" width="32" height="44" rx="12" fill="#1d1d1f"/>'
            g += '<rect x="-14" y="14" width="10" height="20" rx="4" fill="#1d1d1f"/><rect x="4" y="14" width="10" height="20" rx="4" fill="#1d1d1f"/>'
        elif kind == 'a':
            g += '<path d="M0 -62 V-76" stroke="#1d1d1f" stroke-width="4"/><circle cx="0" cy="-80" r="6" fill="#1d1d1f"/>'
            g += '<ellipse cx="0" cy="-44" rx="20" ry="18" fill="#fff" filter="url(#s)"/><ellipse cx="-7" cy="-46" rx="5" ry="7" fill="#1d1d1f"/><ellipse cx="7" cy="-46" rx="5" ry="7" fill="#1d1d1f"/>'
            g += '<rect x="-15" y="-26" width="30" height="44" rx="12" fill="#fff" filter="url(#s)"/>'
            g += '<rect x="-13" y="14" width="10" height="20" rx="4" fill="#d2d2d7"/><rect x="3" y="14" width="10" height="20" rx="4" fill="#d2d2d7"/>'
        else:
            g += '<path d="M0 -40 C-30 -60 -30 -90 0 -96 C30 -90 30 -60 0 -40 Z" fill="#fff" stroke="#1d1d1f" stroke-width="4"/><path d="M0 -44 V-90" stroke="#1d1d1f" stroke-width="3"/>'
            g += '<rect x="-14" y="-40" width="28" height="58" rx="12" fill="#fff" stroke="#1d1d1f" stroke-width="4"/>'
            g += '<path d="M-8 18 V34 M8 18 V34" stroke="#1d1d1f" stroke-width="6" stroke-linecap="round"/>'
        return g + '</g>'
    b = ''.join(f'<circle cx="{x}" cy="{y}" r="{r}" fill="#1d1d1f" opacity=".2"/>' for x, y, r in
                [(150, 120, 3), (260, 210, 2.5), (420, 110, 2), (520, 190, 3), (1020, 110, 3), (1100, 220, 2), (960, 250, 2.5), (90, 250, 2), (700, 90, 2)])
    b += ''.join(f'<path d="M{880 - 40 * i} {200 - 13 * i} L{840 - 40 * i} {187 - 13 * i}" stroke="#1d1d1f" stroke-width="{8 - i}" stroke-linecap="round" opacity="{.6 - i * .09:.2f}"/>' for i in range(6))
    b += '<circle cx="888" cy="204" r="20" fill="#1d1d1f"/>'
    b += '''
  <path d="M0 590 C220 560 420 560 600 576 C800 594 1000 566 1200 572 V900 H0 Z" fill="#f5f5f7"/>
  <g filter="url(#d)">
    <rect x="190" y="440" width="200" height="146" fill="#fff"/>
    <rect x="540" y="440" width="120" height="146" rx="6" fill="#fff"/>
    <rect x="810" y="450" width="200" height="136" fill="#fff"/>
  </g>
  <path d="M168 452 L290 316 L412 452 Z" fill="#1d1d1f"/>
  <g stroke="#fff" stroke-opacity=".15" stroke-width="3"><path d="M214 424 L290 340 M250 448 L310 374 M330 448 L366 406"/></g>
  <rect x="268" y="506" width="44" height="80" rx="22" fill="#1d1d1f"/>
  <rect x="212" y="476" width="34" height="30" rx="4" fill="#1d1d1f" opacity=".2"/><rect x="334" y="476" width="34" height="30" rx="4" fill="#1d1d1f" opacity=".2"/>
  <circle cx="530" cy="390" r="70" fill="#1d1d1f"/><circle cx="670" cy="390" r="70" fill="#1d1d1f"/><circle cx="600" cy="340" r="88" fill="#1d1d1f"/>
  <rect x="580" y="514" width="40" height="72" rx="20" fill="#1d1d1f"/>
  <path d="M810 452 A100 100 0 0 1 1010 452 Z" fill="#d2d2d7"/>
  <path d="M902 356 L928 356 L922 452 L908 452 Z" fill="#1d1d1f"/>
  <rect x="890" y="512" width="40" height="74" rx="4" fill="#1d1d1f"/>
  <g stroke="#1d1d1f" stroke-width="4"><path d="M290 318 V262"/><path d="M600 252 V214"/><path d="M970 384 V330"/></g>
  <g fill="#1d1d1f"><path d="M292 262 h30 l-7 10 7 10 h-30z"/><path d="M602 214 h30 l-7 10 7 10 h-30z"/><path d="M972 330 h30 l-7 10 7 10 h-30z"/></g>
'''
    for x, y, k, s in [(200, 720, 'm', 1), (280, 780, 'm', .9), (350, 700, 'm', .85), (560, 740, 'p', .95), (650, 790, 'p', .85), (860, 720, 'a', 1), (940, 780, 'a', .9)]:
        b += floor(x, y + 34, 22 * s, 6, .08) + person(x, y, k, s)
    b += ('<g transform="translate(1060 690)"><ellipse rx="66" ry="18" fill="#1d1d1f"/><path d="M-30 -8 A30 26 0 0 1 30 -8 Z" fill="#fff"/>'
          '<g fill="#fff"><circle cx="-36" cy="4" r="4"/><circle cx="0" cy="8" r="4"/><circle cx="36" cy="4" r="4"/></g></g>')
    svg('art-kometen.svg', 'Drawing of Kometen &amp; Kronen: a comet over three bases – a thatched hut, a tree house and a dome – with mammals, living plants and aliens and a flying saucer', b)


# --- Need for Geschwindigkeit ----------------------------------------------------------------
def sprint():
    def wheel(cx, cy, r):
        sp = ''.join(f'<path d="M{cx} {cy} L{cx + r * .58 * math.cos(a):.1f} {cy + r * .58 * math.sin(a):.1f}" stroke="#fff" stroke-opacity=".5" stroke-width="{r * .14:.1f}" stroke-linecap="round"/>'
                     for a in [i * 2 * math.pi / 5 - math.pi / 2 for i in range(5)])
        return (f'<circle cx="{cx}" cy="{cy}" r="{r}" fill="#1d1d1f"/><circle cx="{cx}" cy="{cy}" r="{r * .66:.1f}" fill="#3a3a3c"/>' + sp +
                f'<circle cx="{cx}" cy="{cy}" r="{r * .14:.1f}" fill="#fff" opacity=".6"/>')
    b = '<g fill="#1d1d1f" opacity=".06">'
    for x, w, h in [(70, 90, 250), (170, 70, 300), (250, 110, 220), (850, 80, 280), (940, 70, 330), (1020, 120, 230)]:
        b += f'<rect x="{x}" y="{580 - h}" width="{w}" height="{h}"/>'
    b += '</g><rect x="0" y="580" width="1200" height="320" fill="#f5f5f7"/>'
    b += ''.join(f'<rect x="{60 + i * 320}" y="760" width="150" height="14" rx="7" fill="#fff"/>' for i in range(4))
    b += ''.join(f'<path d="M{x} {y} H{x + w}" stroke="#1d1d1f" stroke-width="{sw}" stroke-linecap="round" opacity=".14"/>' for x, y, w, sw in [(40, 470, 180, 7), (80, 520, 170, 5), (30, 420, 140, 4)])
    b += floor(670, 668, 420, 16, .1) + '''
  <path d="M248 612 C246 580 258 548 300 534 L452 500 C520 446 590 418 690 414 L800 414 C880 418 930 448 990 498 L1052 512 C1086 520 1104 548 1104 590 L1104 612 C1104 630 1092 640 1074 640 L276 640 C258 640 248 630 248 612 Z" fill="#fff" filter="url(#d)"/>
  <path d="M470 504 C540 456 604 434 690 432 L796 432 C860 436 902 460 946 500 Z" fill="#1d1d1f"/>
  <path d="M716 432 L702 504" stroke="#fff" stroke-width="10"/>
  <path d="M300 560 C500 548 800 548 1060 560" stroke="#e8e8ed" stroke-width="3" fill="none"/>
  <path d="M700 512 L700 620" stroke="#e8e8ed" stroke-width="3"/>
''' + bar(760, 530, 44, 8, .35) + '''
  <path d="M990 516 C1030 520 1066 528 1086 540 L1086 556 C1060 548 1020 542 986 540 Z" fill="#1d1d1f"/>
  <path d="M252 560 L300 552 L300 576 L252 584 Z" fill="#1d1d1f"/>
  <path d="M300 640 H1060" stroke="#1d1d1f" stroke-width="10"/>
''' + wheel(420, 636, 64) + wheel(930, 636, 64)
    svg('art-sprint.svg', 'Drawing of Need for Geschwindigkeit: a low white sports car racing along a street past city blocks, with speed lines behind it', b)


# --- Stickers & bookmarks ------------------------------------------------------------------------
def stickers():
    b = '''
  <g filter="url(#d)" transform="rotate(-6 420 450)"><rect x="250" y="280" width="340" height="340" rx="18" fill="#fff"/></g>
  <g transform="rotate(-6 420 450)">
    <rect x="270" y="300" width="300" height="300" rx="8" fill="none" stroke="#1d1d1f" stroke-width="14"/>
''' + heart(230, 258, 5, K) + bar(370, 548, 100, 16, .85) + '''
  </g>
  <g filter="url(#d)" transform="rotate(8 760 450)"><rect x="680" y="200" width="160" height="470" rx="18" fill="#1d1d1f"/></g>
  <g transform="rotate(8 760 450)">
''' + heart(661, 300, 2.6) + bar(712, 420, 96, 10, .35, '#fff') + bar(724, 442, 72, 10, .2, '#fff') + '''
    <circle cx="760" cy="232" r="10" fill="#e8e8ed"/>
    <path d="M760 232 C780 170 740 140 770 100" fill="none" stroke="#1d1d1f" stroke-width="5" stroke-linecap="round"/>
  </g>
  <g filter="url(#d)"><circle cx="930" cy="690" r="70" fill="#fff"/></g>
''' + heart(843, 615, 2.3, K)
    svg('art-stickers.svg', 'Drawing of stickers and bookmarks: a square sticker with the world heart and the word One, a black bookmark with a ribbon and a small round sticker', b)


for fn in [tubeshield, raumplaner, lifebar, glidesplit, nixie, ringwheel, badge, lifebar_stand,
           keycaps, skadis, trash, pfandpanik, kometen, sprint, stickers]:
    fn()
print('ok')



# --- About us: the studio in Aachen ---------------------------------------------------
def desk_base(y=640):
    return (f'<rect x="90" y="{y}" width="1020" height="34" rx="8" fill="#fff" filter="url(#s)"/>'
            f'<rect x="90" y="{y + 34}" width="1020" height="8" fill="#d2d2d7"/>'
            f'<rect x="150" y="{y + 42}" width="22" height="{860 - y}" fill="#1d1d1f"/><rect x="1028" y="{y + 42}" width="22" height="{860 - y}" fill="#1d1d1f"/>')


def studio():
    b = '<rect x="0" y="0" width="1200" height="900" fill="#e8e8ed"/>'
    b += '<g filter="url(#d)"><rect x="760" y="120" width="300" height="380" rx="8" fill="#f5f5f7"/></g>'
    b += '<path d="M910 120 V500 M760 310 H1060" stroke="#fff" stroke-width="10"/>'
    b += desk_base()
    b += ('<g filter="url(#d)"><rect x="300" y="250" width="520" height="320" rx="16" fill="#1d1d1f"/></g>'
          '<rect x="318" y="268" width="484" height="284" rx="8" fill="#fff"/>'
          '<rect x="318" y="268" width="320" height="284" fill="#f5f5f7"/>' + bar(340, 292, 140, 12, .8) + bar(340, 318, 260, 10, .2) +
          bar(340, 338, 230, 10, .2) + bar(340, 358, 250, 10, .2) +
          '<path d="M350 520 L420 470 L470 494 L540 430 L610 460" fill="none" stroke="#1d1d1f" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/>'
          '<rect x="654" y="290" width="130" height="120" rx="10" fill="#1d1d1f"/>' + bar(668, 430, 100, 10, .25) + bar(668, 450, 80, 10, .25) +
          '<rect x="540" y="570" width="40" height="56" fill="#1d1d1f"/><rect x="480" y="622" width="160" height="18" rx="6" fill="#1d1d1f"/>')
    b += '<rect x="400" y="600" width="300" height="34" rx="8" fill="#fff" filter="url(#s)"/>' + ''.join(
        f'<rect x="{412 + i * 24}" y="608" width="18" height="8" rx="2" fill="#1d1d1f" opacity=".25"/><rect x="{412 + i * 24}" y="620" width="18" height="8" rx="2" fill="#1d1d1f" opacity=".25"/>' for i in range(12))
    b += '<rect x="730" y="606" width="40" height="28" rx="14" fill="#fff" filter="url(#s)"/>'
    b += ('<rect x="170" y="440" width="60" height="200" rx="10" fill="#1d1d1f"/><circle cx="200" cy="500" r="20" fill="#3a3a3c"/><circle cx="200" cy="580" r="14" fill="#3a3a3c"/>'
          '<rect x="880" y="440" width="60" height="200" rx="10" fill="#1d1d1f"/><circle cx="910" cy="500" r="20" fill="#3a3a3c"/><circle cx="910" cy="580" r="14" fill="#3a3a3c"/>')
    b += ('<path d="M960 640 L974 560 H1046 L1060 640 Z" fill="#fff" filter="url(#s)"/>'
          '<path d="M1010 560 C990 500 960 470 940 460 M1010 560 C1010 490 1030 450 1050 430 M1010 560 C1030 520 1070 510 1086 500" stroke="#1d1d1f" stroke-width="6" fill="none" stroke-linecap="round"/>'
          '<ellipse cx="940" cy="458" rx="26" ry="12" fill="#1d1d1f" transform="rotate(-30 940 458)"/><ellipse cx="1052" cy="428" rx="26" ry="12" fill="#1d1d1f" transform="rotate(-60 1052 428)"/><ellipse cx="1088" cy="498" rx="26" ry="12" fill="#1d1d1f" transform="rotate(-15 1088 498)"/>')
    svg('art-studio.svg', 'Drawing of the studio in Aachen: a desk by the window with a large monitor, keyboard, speakers and a plant', b)


def ws_bench():
    b = '<g filter="url(#d)"><rect x="150" y="90" width="900" height="460" rx="14" fill="#fff"/></g>'
    for j in range(8):
        for i in range(22):
            b += f'<circle cx="{190 + i * 38}" cy="{124 + j * 52}" r="5" fill="#e8e8ed"/>'
    b += ('<rect x="200" y="132" width="820" height="14" rx="7" fill="#1d1d1f" opacity=".9"/>'
          '<rect x="210" y="146" width="800" height="10" rx="5" fill="#fff" opacity=".9"/>')
    tools = [(260, 'M0 0 V110'), (320, 'M0 0 V90'), (380, 'M0 0 V120')]
    for x, d in tools:
        b += f'<rect x="{x - 12}" y="200" width="24" height="70" rx="10" fill="#1d1d1f"/><rect x="{x - 4}" y="268" width="8" height="90" rx="4" fill="#1d1d1f" opacity=".55"/>'
    b += ('<path d="M470 210 C462 270 478 300 490 360 M510 210 C518 270 502 300 490 360" stroke="#1d1d1f" stroke-width="14" fill="none" stroke-linecap="round"/>'
          '<circle cx="640" cy="290" r="66" fill="none" stroke="#1d1d1f" stroke-width="24"/><circle cx="640" cy="290" r="20" fill="#e8e8ed"/>'
          '<circle cx="800" cy="290" r="54" fill="none" stroke="#1d1d1f" stroke-width="18" opacity=".55"/>'
          '<rect x="880" y="200" width="110" height="170" rx="10" fill="#f5f5f7" stroke="#1d1d1f" stroke-width="3"/>' + bar(900, 230, 70, 10, .5) + bar(900, 252, 50, 10, .25) +
          '<rect x="220" y="420" width="240" height="16" rx="8" fill="#1d1d1f"/>'
          '<rect x="232" y="352" width="60" height="68" rx="6" fill="#f5f5f7" stroke="#1d1d1f" stroke-width="3"/><rect x="304" y="372" width="70" height="48" rx="6" fill="#1d1d1f"/><rect x="386" y="362" width="60" height="58" rx="6" fill="#f5f5f7" stroke="#1d1d1f" stroke-width="3"/>'
          '<rect x="560" y="440" width="440" height="22" rx="11" fill="#1d1d1f"/><rect x="580" y="462" width="400" height="6" fill="#fff"/>')
    b += desk_base(600)
    b += ('<rect x="300" y="540" width="120" height="60" rx="10" fill="#f5f5f7" filter="url(#s)"/>'
          '<rect x="700" y="520" width="200" height="80" rx="12" fill="#1d1d1f"/>' + bar(720, 544, 110, 10, .5, '#fff') + bar(720, 566, 70, 10, .25, '#fff'))
    svg('art-ws-bench.svg', 'Drawing of the workbench: a pegboard with screwdrivers, pliers, cable rolls and boxes under a light bar, a desk with small parts and a screen', b)


def ws_printer():
    b = desk_base(700)
    b += ('<g filter="url(#d)"><rect x="380" y="150" width="440" height="550" rx="22" fill="#1d1d1f"/></g>'
          '<rect x="410" y="180" width="380" height="430" rx="12" fill="#2c2c2e"/>'
          '<rect x="410" y="180" width="380" height="430" rx="12" fill="#fff" opacity=".06"/>'
          '<path d="M430 210 L520 210 L430 330 Z" fill="#fff" opacity=".07"/>'
          '<rect x="440" y="250" width="320" height="10" rx="5" fill="#8e8e93"/>'
          '<rect x="560" y="236" width="60" height="44" rx="8" fill="#d2d2d7"/><path d="M590 280 v16" stroke="#d2d2d7" stroke-width="6"/>'
          '<rect x="450" y="540" width="300" height="16" rx="4" fill="#8e8e93"/>'
          '<path d="M540 540 L548 470 L652 470 L660 540 Z" fill="#fff"/><path d="M548 500 H652 M546 520 H654" stroke="#e8e8ed" stroke-width="4"/>'
          '<rect x="410" y="630" width="160" height="44" rx="10" fill="#2c2c2e"/>' + bar(426, 646, 80, 10, .6, '#fff') +
          '<circle cx="760" cy="652" r="12" fill="#fff" opacity=".7"/>')
    b += ('<rect x="880" y="560" width="160" height="140" rx="14" fill="#fff" filter="url(#s)"/>'
          '<circle cx="960" cy="630" r="50" fill="#1d1d1f"/><circle cx="960" cy="630" r="18" fill="#fff"/>'
          '<path d="M150 700 V600 C150 560 200 560 200 600 V700" fill="#fff" filter="url(#s)"/>'
          '<rect x="210" y="640" width="90" height="60" rx="8" fill="#1d1d1f"/>')
    svg('art-ws-printer.svg', 'Drawing of the 3D printer: a large enclosed printer on the workshop desk with a printed part on the bed and a spool of filament next to it', b)


def ws_electronics():
    b = desk_base(620)
    b += ('<g filter="url(#d)"><rect x="380" y="360" width="440" height="260" rx="16" fill="#1d1d1f"/></g>'
          '<rect x="410" y="390" width="380" height="200" rx="8" fill="#2c2c2e"/>')
    for i in range(6):
        b += f'<rect x="{430 + i * 60}" y="410" width="40" height="40" rx="4" fill="#3a3a3c"/>'
    b += ('<path d="M430 480 H560 V530 H700 M600 470 V560 M470 560 H760" stroke="#8e8e93" stroke-width="5" fill="none" stroke-linecap="round"/>'
          '<rect x="640" y="490" width="80" height="50" rx="6" fill="#d2d2d7"/>'
          '<g filter="url(#s)"><rect x="140" y="420" width="190" height="200" rx="16" fill="#fff"/></g>'
          '<rect x="160" y="440" width="150" height="70" rx="8" fill="#1d1d1f"/>' + '<text x="176" y="492" font-size="40" font-weight="600" fill="#fff">350°</text>' +
          '<circle cx="200" cy="560" r="22" fill="#1d1d1f"/><circle cx="270" cy="560" r="14" fill="#e8e8ed"/>'
          '<path d="M330 520 C380 470 400 400 470 330" stroke="#1d1d1f" stroke-width="6" fill="none"/>'
          '<path d="M470 330 L520 290" stroke="#1d1d1f" stroke-width="22" stroke-linecap="round"/><path d="M520 290 L560 262" stroke="#8e8e93" stroke-width="6" stroke-linecap="round"/>'
          '<g filter="url(#s)"><rect x="880" y="380" width="150" height="240" rx="18" fill="#1d1d1f"/></g>'
          '<rect x="900" y="400" width="110" height="60" rx="6" fill="#d2d2d7"/>' + '<text x="955" y="444" text-anchor="middle" font-size="30" font-weight="600" fill="#1d1d1f">5.00</text>' +
          '<circle cx="955" cy="530" r="36" fill="#3a3a3c"/><path d="M955 530 L975 505" stroke="#fff" stroke-width="5" stroke-linecap="round"/>'
          '<path d="M920 620 C900 700 820 720 780 680 M990 620 C1010 720 1080 740 1100 700" stroke="#1d1d1f" stroke-width="5" fill="none"/>')
    svg('art-ws-electronics.svg', 'Drawing of the electronics corner: a soldering station, a circuit board with chips and a multimeter on the workshop desk', b)


# --- KI-OS: Jarvis on a screen – brain made of lines, chat, a document page --------
def kios():
    w = '#fff'
    b = (floor(600, 806, 230, 12, .08) +
         '<rect x="572" y="748" width="56" height="44" fill="#d2d2d7"/>'
         '<rect x="470" y="786" width="260" height="14" rx="7" fill="#d2d2d7"/>'
         '<g filter="url(#d)"><rect x="150" y="150" width="900" height="600" rx="22" fill="#1d1d1f"/></g>')
    # header: name, connected dot, four buttons (the first one, the wake word, is on)
    b += bar(184, 172, 74, 9, .55, w) + f'<circle cx="276" cy="176.5" r="4.5" fill="{w}" opacity=".55"/>' + bar(286, 172, 54, 9, .25, w)
    for i, o in enumerate((.95, .35, .35, .35)):
        b += f'<circle cx="{934 + i * 28}" cy="177" r="7" fill="{w}" opacity="{o}"/>'
    # brain, side view, drawn with white lines (frontal lobe on the left)
    hirn = ('M-150 20C-165-40-120-95-55-100C0-118 70-110 110-80C150-55 160-5 140 30'
            'C125 55 95 60 70 52C40 70-10 72-45 62C-85 72-140 60-150 20Z')
    falten = [
        ('M-95 25C-60 10-20 20 10 0C30-12 50-10 70-20', .85),
        ('M10-112C0-80 20-60 5-35C-5-20 0-5-5 5', .8),
        ('M-130-20C-110-40-90-30-80-55C-70-75-45-70-40-95', .6),
        ('M-60-40C-40-50-30-30-10-45C5-55 0-75-20-85', .55),
        ('M40-90C50-70 70-75 80-55C90-35 115-40 125-20', .6),
        ('M30-40C50-30 60-45 80-30C95-20 100 0 120 5', .55),
        ('M-125 42C-105 30-85 46-62 38', .5),
        ('M18 30C40 18 62 34 92 24', .5),
        ('M-140-5C-125 0-118-12-100-8', .45),
        ('M60-100C65-92 80-95 92-88', .45),
    ]
    b += '<g transform="translate(380 330)" fill="none" stroke-linecap="round" stroke-linejoin="round">'
    b += f'<path d="{hirn}" stroke="{w}" stroke-width="4"/>'
    for d, o in falten:
        b += f'<path d="{d}" stroke="{w}" stroke-width="3" opacity="{o}"/>'
    # cerebellum with its fine stripes, brain stem
    b += (f'<path d="M60 55C70 40 130 35 145 55C155 75 120 92 90 88C70 85 55 72 60 55Z" stroke="{w}" stroke-width="3.2"/>'
          f'<path d="M72 62C95 52 125 52 140 62M70 72C95 64 125 66 138 74M78 82C98 78 118 80 128 84" stroke="{w}" stroke-width="2.4" opacity=".55"/>'
          f'<path d="M50 74C53 90 55 102 57 114M72 82C72 94 73 104 75 114" stroke="{w}" stroke-width="3" opacity=".75"/>')
    # neural net: nodes on the folds, thin links
    knoten = [(-110, -30), (-62, -62), (-12, -46), (8, -84), (52, -60), (96, -36), (-70, 30), (0, 8), (64, -16), (112, 12)]
    for a, c in [(0, 1), (1, 2), (2, 3), (3, 4), (4, 5), (1, 6), (6, 7), (7, 2), (7, 8), (8, 4), (8, 9), (5, 9)]:
        (x1, y1), (x2, y2) = knoten[a], knoten[c]
        b += f'<line x1="{x1}" y1="{y1}" x2="{x2}" y2="{y2}" stroke="{w}" stroke-width="2" opacity=".28"/>'
    for i, (x, y) in enumerate(knoten):
        if i in (3, 7):
            b += f'<circle cx="{x}" cy="{y}" r="13" fill="{w}" opacity=".16" stroke="none"/>'
        b += f'<circle cx="{x}" cy="{y}" r="5" fill="{w}" stroke="none"/>'
    b += '</g>'
    # platform rings under the brain, status line
    b += (f'<ellipse cx="400" cy="480" rx="160" ry="22" fill="none" stroke="{w}" stroke-width="3" opacity=".4"/>'
          f'<ellipse cx="400" cy="480" rx="198" ry="30" fill="none" stroke="{w}" stroke-width="2" opacity=".2" stroke-dasharray="22 12"/>'
          f'<path d="M446 452L432 480M446 452L460 480" stroke="{w}" stroke-width="1.6" opacity=".3"/>' + bar(370, 520, 60, 7, .4, w))
    # conversation: question (outlined) and the short answer
    b += (f'<rect x="372" y="556" width="236" height="38" rx="10" fill="none" stroke="{w}" stroke-width="2" opacity=".45"/>' + bar(390, 571, 160, 8, .6, w) +
          f'<rect x="182" y="606" width="350" height="76" rx="12" fill="{w}" opacity=".1"/>' +
          bar(204, 626, 270, 9, .8, w) + bar(204, 646, 300, 9, .8, w) + bar(204, 666, 150, 9, .5, w))
    # input field with microphone and send button
    b += (f'<rect x="320" y="700" width="560" height="34" rx="8" fill="{w}" fill-opacity=".05" stroke="{w}" stroke-opacity=".35" stroke-width="2"/>'
          f'<circle cx="340" cy="717" r="11" fill="none" stroke="{w}" stroke-width="2.4" opacity=".7"/>'
          f'<rect x="337" y="710" width="6" height="10" rx="3" fill="{w}" opacity=".7"/>' + bar(362, 713, 110, 8, .3, w) +
          f'<circle cx="862" cy="717" r="12" fill="{w}"/><path d="M856 717h11m-4-4 4 4-4 4" stroke="{K}" stroke-width="2.4" fill="none" stroke-linecap="round" stroke-linejoin="round"/>')
    # the page with the longer answer: title, list, a small table, a quote
    b += ('<g filter="url(#s)"><rect x="650" y="210" width="370" height="462" rx="12" fill="#fff"/></g>'
          '<rect x="650" y="210" width="370" height="54" rx="12" fill="#f5f5f7"/><rect x="650" y="250" width="370" height="14" fill="#f5f5f7"/>' +
          bar(674, 232, 170, 10, .85) + bar(930, 231, 36, 12, .18) + bar(974, 231, 24, 12, .18) +
          bar(674, 290, 130, 12, .8))
    y = 318
    for wb in (280, 250, 300, 210):
        b += f'<circle cx="680" cy="{y + 4}" r="4" fill="{K}" opacity=".5"/>' + bar(694, y, wb, 9, .3)
        y += 26
    b += bar(674, y + 16, 110, 12, .8)
    y += 46
    for i in range(4):
        b += bar(674, y, 60, 9, .55) + bar(760, y, 150 + (i % 2) * 40, 9, .25)
        b += f'<line x1="674" y1="{y + 20}" x2="996" y2="{y + 20}" stroke="{K}" stroke-width="1.5" opacity=".1"/>'
        y += 32
    b += (f'<rect x="680" y="{y + 10}" width="4" height="40" rx="2" fill="{K}" opacity=".55"/>' +
          bar(696, y + 14, 270, 9, .3) + bar(696, y + 34, 200, 9, .3))
    # outside the screen: someone says the wake word
    b += ('<g filter="url(#d)"><rect x="62" y="92" width="268" height="72" rx="36" fill="#fff"/>'
          '<path d="M262 158 L300 196 L232 162 Z" fill="#fff"/></g>'
          '<text x="196" y="140" text-anchor="middle" font-size="36" font-weight="600" fill="#1d1d1f">Hey Jarvis</text>')
    svg('art-ki-os.svg', 'Drawing of KI-OS: a dark screen with a brain made of lines, a short conversation and a document page, and a speech bubble saying “Hey Jarvis”', b)


# --- GEM CSS: a page with the wave button ----- -------------------------
def gemcss():
    def gem(cx, cy, r, line):  # the diamond: one half black, one half white
        return (f'<path d="M{cx} {cy - r}L{cx + r} {cy}L{cx} {cy + r}L{cx - r} {cy}Z" fill="#fff" stroke="#1d1d1f" stroke-width="{line}" stroke-linejoin="round"/>'
                f'<path d="M{cx} {cy - r}L{cx + r} {cy}L{cx} {cy + r}Z" fill="#1d1d1f"/>')
    b = floor(600, 772, 400)
    b += ('<g filter="url(#d)"><rect x="190" y="150" width="820" height="600" rx="26" fill="#fff"/></g>'
          '<rect x="222" y="178" width="756" height="52" rx="26" fill="#f5f5f7"/>'
          f'<path d="M256 190l14 14-14 14-14-14z" fill="{K}"/>' + bar(284, 199, 84, 10, .7))
    for x in (700, 768, 836):
        b += bar(x, 200, 44, 8, .3)
    b += gem(946, 204, 13, 2)
    b += gem(600, 392, 128, 3)
    # the button, half way: black where the wave has been, white where it has not
    b += (f'<clipPath id="g"><rect x="450" y="560" width="300" height="72" rx="36"/></clipPath>'
          f'<g clip-path="url(#g)"><rect x="450" y="560" width="300" height="72" fill="#fff"/><path d="M450 560H640C600 584 652 608 606 632H450Z" fill="{K}"/></g>'
          f'<rect x="450" y="560" width="300" height="72" rx="36" fill="none" stroke="{K}" stroke-width="3"/>' +
          bar(490, 591, 76, 11, .9, '#fff') + bar(662, 591, 50, 11, .8))
    # four icons from the set: heart, bell, eye, leaf
    icons = ['M12 20S4 15 4 9.2A4.200 4.200 0 0 1 12 7.400 4.200 4.200 0 0 1 20 9.200C20 15 12 20 12 20z',
             'M6 16.500V11a6 6 0 0 1 12 0v5.500l1.500 1.500h-15zM10 20.500a2.200 2.200 0 0 0 4 0',
             'M2.500 12S6 5.500 12 5.500 21.500 12 21.500 12 18 18.500 12 18.500 2.500 12 2.500 12zM9.200 12a2.800 2.800 0 1 0 5.600 0 2.800 2.800 0 1 0-5.600 0',
             'M5 19C4 10 9 4.500 19.500 4.500 19.500 15 14 20 5 19zM5 19l8-8']
    for i, d in enumerate(icons):
        b += f'<path transform="translate({445 + i * 90} 668) scale(1.7)" d="{d}" fill="none" stroke="{K}" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/>'
    svg('art-gem-css.svg', 'Drawing of GEM CSS: a web page with a large diamond, a button with a wave crossing it, and four line icons', b)


# --- PadDisplay: the monitor shape fades, the tablet shape fits ----------
def paddisplay():
    b = floor(600, 786, 420)
    # the old 16:9 screen, only an outline
    b += (f'<rect x="78" y="196" width="800" height="450" rx="18" fill="none" stroke="{K}" stroke-width="3" stroke-dasharray="4 14" stroke-linecap="round" opacity=".35"/>')
    # the tablet with a desktop that fills it
    b += (f'<g filter="url(#d)"><rect x="262" y="178" width="840" height="594" rx="44" fill="{K}"/></g>'
          '<rect x="286" y="202" width="792" height="546" rx="24" fill="#f5f5f7"/>'
          '<path d="M286 238v-12a24 24 0 0 1 24-24h744a24 24 0 0 1 24 24v12z" fill="#fff"/>')
    b += f'<circle cx="314" cy="220" r="6" fill="{K}" opacity=".7"/>' + bar(334, 215, 50, 9, .6) + bar(396, 215, 34, 9, .25) + bar(442, 215, 34, 9, .25)
    # one window with large, readable lines and a prompt field
    b += '<g filter="url(#s)"><rect x="318" y="270" width="430" height="446" rx="18" fill="#fff"/></g>'
    b += '<g fill="#1d1d1f" opacity=".18"><circle cx="344" cy="296" r="7"/><circle cx="366" cy="296" r="7"/><circle cx="388" cy="296" r="7"/></g>'
    for i, w in enumerate((250, 330, 290, 180)):
        b += bar(350, 344 + i * 46, w, 20, .8 if i == 0 else .22)
    b += (f'<rect x="346" y="622" width="374" height="62" rx="31" fill="#f5f5f7"/>' + bar(376, 645, 170, 15, .3) +
          f'<circle cx="689" cy="653" r="21" fill="{K}"/><path d="M689 663v-19M680 652l9-9 9 9" fill="none" stroke="#fff" stroke-width="3.4" stroke-linecap="round" stroke-linejoin="round"/>')
    # menu bar icon and its open menu with three resolutions
    b += (f'<rect x="944" y="207" width="40" height="26" rx="8" fill="{K}"/>'
          '<rect x="953" y="213" width="22" height="14" rx="3" fill="none" stroke="#fff" stroke-width="2.4"/>'
          '<g filter="url(#d)"><rect x="780" y="252" width="270" height="246" rx="18" fill="#fff"/></g>'
          f'<rect x="792" y="264" width="246" height="66" rx="12" fill="{K}"/>'
          '<path d="M812 297l8 8 14-16" fill="none" stroke="#fff" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/>')
    b += bar(850, 281, 90, 13, 1, '#fff') + bar(850, 304, 130, 9, .55, '#fff')
    for y in (342, 414):
        b += bar(850, y + 17, 104, 13, .75) + bar(850, y + 40, 130, 9, .25)
    svg('art-paddisplay.svg', 'Drawing of PadDisplay: a tablet filled edge to edge by a Mac desktop with a menu of three resolutions, behind it the dashed outline of a wide monitor', b)


def heimlieger():
    b = floor(600, 792, 440)
    # side view, traced from the CAD drawing sheet
    b += '<g transform="translate(102 1.6) scale(.8)">'
    # raised gullwing door
    b += ('<g filter="url(#d)"><path d="M322 236C330 150 300 108 262 84c200-26 420 10 604 118-52 34-80 96-86 190C640 300 480 240 322 236z" fill="#fff"/></g>'
          f'<path d="M372 206c0-44-14-74-36-96 150-10 310 18 440 88-26 26-42 62-50 112C610 250 490 214 372 206z" fill="{K}" opacity=".1"/>')
    # wheels and battery
    b += f'<rect x="470" y="790" width="286" height="78" rx="8" fill="{K}"/>'
    for x in (287, 938):
        b += (f'<rect x="{x-12}" y="790" width="24" height="60" fill="#d2d2d7"/><circle cx="{x}" cy="897" r="76" fill="{K}"/><circle cx="{x}" cy="897" r="53" fill="#f5f5f7"/>')
        for i in range(5):
            a = math.radians(i * 72)
            b += f'<circle cx="{x+36*math.cos(a):.1f}" cy="{897+36*math.sin(a):.1f}" r="9" fill="{K}" opacity=".75"/>'
    # cabin
    b += '<g filter="url(#d)"><path d="M134 806V408c22-62 48-104 78-128 36-26 100-37 163-37 60 0 110 14 165 40 90 42 170 88 255 130 90 50 170 108 240 159l76 47v187z" fill="#fff"/></g>'
    b += f'<rect x="349" y="205" width="49" height="38" rx="7" fill="{K}"/>'
    # open side: dark inside, lounger and pillow, cup on the armrest
    b += (f'<path d="M318 256c20-3 40-4 57-4 60 0 108 13 161 38 84 40 160 82 238 121v245H318z" fill="{K}"/>'
          '<path d="M318 478l38-26 150 124h268v80H318z" fill="#f5f5f7"/><path d="M318 446c14-16 34-18 50-6l52 42c12 10 12 24 2 34l-18 16-86-70z" fill="#d2d2d7"/>'
          '<path d="M612 516h52l-6 60h-40z" fill="#fff"/><path d="M609 502c0-14 58-14 58 0v16h-58z" fill="#d2d2d7"/>')
    # windscreen, light strip, headlight
    b += (f'<path d="M800 420c84 46 160 101 232 154v56H800z" fill="{K}" opacity=".12"/><path d="M134 660h977" stroke="{K}" stroke-width="7"/>'
          f'<rect x="1098" y="690" width="22" height="66" rx="9" fill="{K}"/>')
    b += '</g>'
    svg('art-heimlieger.svg', 'Drawing of the Heimlieger: a small cabin on four wheels with a raised gullwing door, inside a lounger with a pillow and a drink', b)


# --- Lichtbalken: a long wooden bar on the ceiling, light falling on a sofa ---
def lichtbalken():
    b = '<rect x="0" y="0" width="1200" height="176" fill="#f5f5f7"/>'
    # the light, one flat shape
    b += '<path d="M168 282H1032L1160 786H40z" fill="#fff" opacity=".55"/>'
    b += floor(600, 786, 400)
    # the bar: oak side with grain, black printed ends, three screws
    b += ('<g filter="url(#s)"><rect x="130" y="180" width="940" height="96" rx="8" fill="#fff"/></g>'
          f'<path d="M138 180h32v96h-32a8 8 0 0 1-8-8v-80a8 8 0 0 1 8-8zM1062 180h-32v96h32a8 8 0 0 0 8-8v-80a8 8 0 0 0-8-8z" fill="{K}"/>')
    b += (f'<g fill="none" stroke="{K}" stroke-width="2.4" stroke-linecap="round" opacity=".16">'
          '<path d="M190 206c150-10 260 12 420 4s260-10 390 0M210 232c120 8 300-12 450-2s230 10 340 2M190 256c190-8 330 8 500 2s220-4 300 0"/></g>')
    for x in (258, 582, 942):
        b += f'<circle cx="{x}" cy="204" r="6" fill="{K}"/>'
    b += f'<rect x="170" y="276" width="860" height="9" rx="4.5" fill="#fff"/><rect x="170" y="276" width="860" height="2.4" fill="{K}" opacity=".25"/>'
    # sofa with two cushions
    b += (f'<g fill="{K}"><rect x="342" y="742" width="14" height="42" rx="5"/><rect x="844" y="742" width="14" height="42" rx="5"/></g>'
          '<g filter="url(#d)"><rect x="330" y="528" width="540" height="190" rx="34" fill="#fff"/><rect x="290" y="604" width="90" height="146" rx="30" fill="#fff"/>'
          '<rect x="820" y="604" width="90" height="146" rx="30" fill="#fff"/><rect x="360" y="660" width="480" height="90" rx="18" fill="#fff"/></g>')
    b += f'<path d="M600 664v82" stroke="{K}" stroke-width="2.4" opacity=".16"/>'
    b += f'<rect x="396" y="574" width="96" height="92" rx="18" fill="{K}"/><rect x="716" y="580" width="88" height="84" rx="18" fill="#d2d2d7"/>'
    svg('art-lichtbalken.svg', 'Drawing of the Lichtbalken: a long wooden light bar with black ends on the ceiling, its light falling on a sofa', b)


# --- Zwei Baeumchen: two small tree lamps on one base, on a desk with a mug ---
def baeumchen():
    b = floor(600, 760, 400)
    # soft light around the crowns, flat shapes
    b += '<circle cx="520" cy="300" r="250" fill="#fff" opacity=".45"/><circle cx="742" cy="446" r="190" fill="#fff" opacity=".45"/>'
    # trunks with grain
    for x, y, h in ((476, 380, 300), (698, 520, 160)):
        b += f'<g filter="url(#s)"><rect x="{x}" y="{y}" width="88" height="{h}" rx="5" fill="#fff"/></g>'
        b += (f'<g fill="none" stroke="{K}" stroke-width="2.4" stroke-linecap="round" opacity=".16">'
              + ''.join(f'<path d="M{x+d} {y+16}v{h-32}"/>' for d in (20, 38, 62, 74)) + '</g>')
    # crowns and black lids with slots
    for x, y, w, h in ((410, 196, 220, 188), (654, 384, 176, 138)):
        b += f'<g filter="url(#d)"><path d="M{x+18} {y}h{w-36}l18 18v{h-36}l-18 18h-{w-36}l-18-18v-{h-36}z" fill="#fff" stroke="#fff" stroke-width="10" stroke-linejoin="round"/></g>'
        b += f'<rect x="{x+16}" y="{y-20}" width="{w-32}" height="18" rx="5" fill="{K}"/>'
    # base with seven slots and three keys
    b += f'<g filter="url(#d)"><rect x="392" y="676" width="448" height="80" rx="16" fill="{K}"/></g>'
    b += '<g fill="#fff" opacity=".32">' + ''.join(f'<rect x="{430+16*k}" y="694" width="6" height="44" rx="3"/>' for k in range(7)) + '</g>'
    b += '<g filter="url(#s)">' + ''.join(f'<rect x="{664+48*k}" y="656" width="42" height="24" rx="6" fill="#fff"/>' for k in range(3)) + '</g>'
    # mug
    b += ('<path d="M1000 672h20a26 26 0 0 1 0 52h-20" fill="none" stroke="#fff" stroke-width="13"/>'
          '<g filter="url(#s)"><path d="M904 646h100v92a20 20 0 0 1-20 20h-60a20 20 0 0 1-20-20z" fill="#fff"/></g>')
    svg('art-baeumchen.svg', 'Drawing of Zwei Baeumchen: a desk lamp made of two small trees with wooden trunks, glowing crowns and three keys', b)


# --- Flat PC case: low white box with a heart button and a glass top, next to a monitor ---
def pcgehaeuse():
    b = floor(600, 760, 470)
    # monitor with a calm picture
    b += f'<rect x="806" y="560" width="26" height="176" fill="#d2d2d7"/><rect x="726" y="734" width="186" height="16" rx="8" fill="{K}"/>'
    b += f'<g filter="url(#d)"><rect x="568" y="232" width="502" height="316" rx="16" fill="{K}"/></g>'
    b += '<circle cx="900" cy="356" r="34" fill="#fff" opacity=".9"/><path d="M584 470q90-70 190-20t170-14 110 30v66H584z" fill="#fff" opacity=".22"/><path d="M584 506q120-40 240 0t230-10v36H584z" fill="#fff" opacity=".3"/>'
    # case: glass top seen at a low angle, with card and cooler underneath
    b += '<g filter="url(#d)"><path d="M182 560h404l52 66H130z" fill="#fff"/></g>'
    b += '<path d="M196 568h376l40 50H156z" fill="#d2d2d7"/>'
    b += f'<path d="M232 574h132l-8 38H206z" fill="{K}"/><path d="M420 574h92l14 38H420z" fill="{K}" opacity=".75"/><ellipse cx="470" cy="593" rx="34" ry="12" fill="#fff" opacity=".35"/>'
    b += '<path d="M330 568h60l-60 50h-60z" fill="#fff" opacity=".35"/>'
    b += '<g filter="url(#d)"><rect x="130" y="624" width="508" height="118" rx="16" fill="#fff"/></g>'
    b += f'<g fill="{K}"><rect x="176" y="742" width="44" height="14" rx="5"/><rect x="548" y="742" width="44" height="14" rx="5"/></g>'
    b += f'<circle cx="196" cy="684" r="31" fill="none" stroke="{K}" stroke-width="2.4" opacity=".16"/>'
    b += f'<path d="M196 706c-30-20-26-42-12-42 7 0 11 5 12 9 1-4 5-9 12-9 14 0 18 22-12 42z" fill="{K}"/>'
    svg('art-pc-gehaeuse.svg', 'Drawing of a flat white PC case with a glass top and a heart button, next to a monitor', b)


# --- Klapptiere: a board with four fold-out animal hooks, keys and a tote bag ---
def klapptiere():
    tiere = (
        (222, (23, 40), 'M-56 -4L-35 52L0 74L35 52L56 -4L56 -73L35 -129L0 -150L-35 -129L-56 -73z M18 -52L36 -17L64 -3L92 -17L110 -52L110 -95L92 -131L64 -144L36 -131L18 -95z M-110 -95L-110 -52L-92 -17L-64 -3L-36 -17L-18 -52L-18 -95L-36 -131L-64 -144L-92 -131z M29 -62L40 -38L59 -29L78 -38L90 -62L90 -92L78 -116L59 -125L40 -116L29 -92z M-90 -92L-90 -62L-78 -38L-59 -29L-40 -38L-29 -62L-29 -92L-40 -116L-59 -125L-78 -116z',
         'M0 -108L-24 -99L-35 -60L-35 -17L-34 0L-29 45L29 45L34 0L35 -17L35 -60L24 -99z M32 -58L44 -34L64 -24L84 -34L96 -58L96 -89L84 -113L64 -123L44 -113L32 -89z M-96 -89L-96 -58L-84 -34L-64 -24L-44 -34L-32 -58L-32 -89L-44 -113L-64 -123L-84 -113z M29 -62L40 -38L59 -29L78 -38L90 -62L90 -92L78 -116L59 -125L40 -116L29 -92z M-90 -92L-90 -62L-78 -38L-59 -29L-40 -38L-29 -62L-29 -92L-40 -116L-59 -125L-78 -116z'),
        (472, (27, 24), 'M-70 20L-43 58L0 72L43 58L70 20L70 -26L43 -64L0 -78L-43 -64L-70 -26z M-49 -39L-30 1L0 16L30 1L49 -39L49 -89L30 -129L0 -144L-30 -129L-49 -89z M-52 -127L-32 -106L0 -98L32 -106L52 -127L52 -154L32 -176L0 -184L-32 -176L-52 -154z M13 -166L50 -147L50 -189L40 -198L34 -195z M-50 -147L-13 -166L-34 -195L-40 -198L-50 -189z',
         'M-43 -18L-43 11L-29 45L29 45L43 11L43 -18L27 -54L-27 -54z M-30 -49L-19 -24L0 -14L19 -24L30 -49L30 -79L19 -104L0 -114L-19 -104L-30 -79z M-35 -132L-22 -117L0 -111L22 -117L35 -132L35 -150L22 -165L0 -170L-22 -165L-35 -150z M13 -166L50 -147L50 -189L40 -198L34 -195z M-50 -147L-13 -166L-34 -195L-40 -198L-50 -189z'),
        (722, (24, 38), 'M-67 -57L-41 -16L0 0L41 -16L67 -57L67 -109L41 -151L0 -166L-41 -151L-67 -109z M-50 23L-31 60L0 74L31 60L50 23L50 -23L31 -60L0 -74L-31 -60L-50 -23z M13 -20L13 -6L22 3L78 4L89 4L97 -4L97 -15L89 -23L36 -29L22 -29z M-89 -23L-97 -15L-97 -4L-89 4L-78 4L-22 3L-13 -6L-13 -20L-22 -29L-36 -29z M68 -16L68 -3L77 5L89 5L98 -3L114 -30L114 -40L107 -47L98 -47L91 -40z M-114 -40L-114 -30L-98 -3L-89 5L-77 5L-68 -3L-68 -16L-91 -40L-98 -47L-107 -47z M13 6L13 20L22 29L71 45L82 45L90 38L90 26L82 19L36 -3L22 -3z M-82 19L-90 26L-90 38L-82 45L-71 45L-22 29L-13 20L-13 6L-22 -3L-36 -3z M62 26L62 38L71 47L83 47L110 31L117 24L117 14L110 7L101 7L71 17z M-110 31L-83 47L-71 47L-62 38L-62 26L-71 17L-101 7L-110 7L-117 14L-117 24z M6 32L6 45L16 55L49 84L60 84L68 76L68 65L39 32L29 22L16 22z M-39 32L-68 65L-68 76L-60 84L-49 84L-16 55L-6 45L-6 32L-16 22L-29 22z M61 85L88 79L95 72L95 62L88 55L78 55L48 56L40 64L40 77L48 85z M-88 79L-61 85L-48 85L-40 77L-40 64L-48 56L-78 55L-88 55L-95 62L-95 72z',
         'M-40 -68L-25 -43L0 -33L25 -43L40 -68L40 -99L25 -124L0 -133L-25 -124L-40 -99z M-34 0L-29 45L29 45L34 0L30 -14L19 -36L0 -44L-19 -36L-30 -14z M13 -20L13 -6L22 3L36 3L87 -2L91 -6L91 -13L87 -18L36 -29L22 -29z M-87 -18L-91 -13L-91 -6L-87 -2L-36 3L-22 3L-13 -6L-13 -20L-22 -29L-36 -29z M68 -16L68 -3L77 5L89 5L98 -3L109 -32L109 -38L105 -42L99 -42L77 -24z M-68 -3L-68 -16L-77 -24L-99 -42L-105 -42L-109 -38L-109 -32L-98 -3L-89 5L-77 5z M13 6L13 20L22 29L73 40L80 40L85 35L85 29L80 24L36 -3L22 -3z M-80 24L-85 29L-85 35L-80 40L-73 40L-22 29L-13 20L-13 6L-22 -3L-36 -3z M62 26L62 38L71 47L83 47L109 26L113 22L113 16L109 12L103 12L71 17z M-62 38L-62 26L-71 17L-103 12L-109 12L-113 16L-113 22L-109 26L-83 47L-71 47z M6 32L6 45L16 55L51 78L58 78L62 74L62 67L39 32L29 22L16 22z M-39 32L-62 67L-62 74L-58 78L-51 78L-16 55L-6 45L-6 32L-16 22L-29 22z M40 64L40 77L48 85L61 85L86 74L90 70L90 64L86 60L61 56L48 56z M-40 77L-40 64L-48 56L-61 56L-86 60L-90 64L-90 70L-86 74L-61 85L-48 85z'),
        (978, (24, 36), 'M-35 -96L-48 -13L-40 54L-19 72L19 72L40 54L48 -13L35 -96L21 -147L-21 -147z M-16 61L-19 -64L-48 -86L-70 -70L-78 -35L-72 10L-46 51z M-75 -67L-67 -22L-19 -16L-19 -96L-43 -122L-64 -106z M-66 -112L-61 -74L-19 -64L-19 -134L-30 -165L-51 -147z M19 -64L16 61L46 51L72 10L78 -35L70 -70L48 -86z M19 -16L67 -22L75 -67L64 -106L43 -122L19 -96z M19 -64L61 -74L66 -112L51 -147L30 -165L19 -134z',
         'M-27 -54L-34 0L-30 46L30 46L34 0L27 -54z'),
    )
    b = (f'<rect x="0" y="790" width="1200" height="110" fill="#f5f5f7"/><rect x="0" y="786" width="1200" height="3" fill="{K}" opacity=".12"/>'
         '<g filter="url(#d)"><rect x="92" y="150" width="1016" height="250" rx="10" fill="#fff"/></g>'
         f'<g fill="none" stroke="{K}" stroke-width="2.4" stroke-linecap="round" opacity=".14"><path d="M112 186c200-10 420 12 640 3s230-6 336 0M112 276c260 9 420-10 620-2s250 8 356 2M112 368c240-8 430 8 640 2s230-5 336 0"/></g>')
    for i, (x, (sx, sz), umriss, kanten) in enumerate(tiere):
        dunkel = i % 2 == 1                     # cat and swan dark, elephant and octopus light
        a, c = (K, '#fff') if dunkel else ('#fff', K)
        b += (f'<g transform="translate({x} 318)"><g filter="url(#{"s" if dunkel else "d"})"><path d="{umriss}" fill="{a}"/></g>'
              f'<path d="{kanten}" fill="none" stroke="{c}" stroke-width="2" stroke-linejoin="round" opacity=".2"/>'
              + ('' if dunkel else f'<circle cx="{-sx*1.6:.0f}" cy="{-sz*1.6:.0f}" r="6" fill="{c}"/><circle cx="{sx*1.6:.0f}" cy="{-sz*1.6:.0f}" r="6" fill="{c}"/>'))
        if i == 1:                              # keys
            b += f'<circle cx="0" cy="34" r="24" fill="none" stroke="{K}" stroke-width="5"/><rect x="-22" y="96" width="44" height="84" rx="9" fill="{K}"/><rect x="-12" y="106" width="24" height="64" rx="5" fill="#fff" opacity=".85"/><path d="M0 58v40" stroke="{K}" stroke-width="5"/>'
        if i == 2:                              # tote bag
            b += ('<path d="M-84 250C-60 130-30 20-14 8M84 250C60 130 30 20 14 8" fill="none" stroke="#fff" stroke-width="10" stroke-linecap="round" filter="url(#d)"/>'
                  '<g filter="url(#d)"><path d="M-112 240h224l12 212a10 10 0 0 1-10 11h-228a10 10 0 0 1-10-11z" fill="#fff"/></g>')
        if i == 3:                              # swan: curved neck instead of a straight hook
            b += f'<g filter="url(#s)"><path d="M10 10C34-20 18-44 2-58S-14-98 8-102" fill="none" stroke="{c}" stroke-width="25" stroke-linecap="round"/><path d="M6-115c22-4 36 8 42 24-16 4-30 4-42 2z" fill="{c}"/></g><circle cx="14" cy="-104" r="3.5" fill="{a}"/></g>'
            continue
        b += f'<g filter="url(#s)"><path d="M-15 8v-92q0-16 15-16t15 16v92q0 14-15 14t-15-14z" fill="{c}"/></g></g>'
    svg('art-klapptiere.svg', 'Drawing of Klapptiere: a wooden board with four fold-out hooks shaped like an elephant, a cat, an octopus and a swan, holding keys and a tote bag', b)


studio()
ws_bench()
ws_printer()
ws_electronics()
kios()
gemcss()
paddisplay()
heimlieger()
lichtbalken()
baeumchen()
pcgehaeuse()
klapptiere()
